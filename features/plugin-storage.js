const pluginStorageVersion = '1.0';
window.pluginStorageVersion = pluginStorageVersion;
function createPluginStorage(options) {
    const opts = options || {};
    const root = opts.root || window;
    const indexedDb = Object.prototype.hasOwnProperty.call(opts, 'indexedDB') ? opts.indexedDB : root.indexedDB;
    const localStorageApi = Object.prototype.hasOwnProperty.call(opts, 'localStorage') ? opts.localStorage : root.localStorage;
    const databaseName = opts.databaseName || '2048-plugin-storage';
    const databaseVersion = opts.databaseVersion || 1;
    const storeName = opts.storeName || 'keyvalue';
    const stateKey = opts.stateKey || 'installed-plugins';
    const metaKey = opts.metaKey || 'migration-meta';
    const probeKey = opts.probeKey || 'indexeddb-probe';
    const legacyKey = opts.legacyKey || '2048-installed-plugins';
    const probeTimeout = Number.isFinite(opts.probeTimeout) ? opts.probeTimeout : 1500;
    let db = null;
    let readyPromise = null;
    let mode = 'pending';
    let fallbackRecords = null;
    function localize(key, fallback) {
        try {
            if (root.i18n && typeof root.i18n.t === 'function') {
                const text = root.i18n.t(key);
                if (text && text !== '[' + key + ']') return text;
            }
        } catch (error) {}
        return fallback;
    }
    function notify(kind, error) {
        let key = 'pluginStorageWriteError';
        let fallback = 'Plugin data could not be saved. Your changes were not applied. Check browser storage permission and available space, then try again.';
        if (kind === 'quota') {
            key = 'pluginStorageQuotaError';
            fallback = 'Plugin storage is full or blocked by the browser. Your changes were not applied. Free some browser storage space or check privacy mode, then try again.';
        } else if (kind === 'migration') {
            key = 'pluginStorageMigrationError';
            fallback = 'Legacy plugin data could not be migrated. The original data is still kept in browser storage. Free space and reload to try again.';
        } else if (kind === 'read') {
            key = 'pluginStorageReadError';
            fallback = 'Plugin data could not be read. Check browser storage permission or available space, then reload.';
        }
        const message = localize(key, fallback);
        try {
            if (typeof opts.notify === 'function') opts.notify(message, kind, error);
            else if (typeof root.alert === 'function') root.alert(message);
        } catch (notifyError) {}
    }
    function isQuotaError(error) {
        return !!error && (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED' || error.code === 22 || error.code === 1014);
    }
    function notifyWriteError(error) {
        notify(isQuotaError(error) ? 'quota' : 'write', error);
    }
    function extractRecords(value) {
        if (Array.isArray(value)) return value;
        if (value && Array.isArray(value.plugins)) return value.plugins;
        if (typeof value === 'string') {
            try {
                const parsed = JSON.parse(value);
                if (parsed && Array.isArray(parsed.plugins)) return parsed.plugins;
            } catch (error) {}
        }
        return [];
    }
    function readLegacy() {
        if (!localStorageApi) return { raw: null, records: [] };
        let raw = null;
        try {
            raw = localStorageApi.getItem(legacyKey);
        } catch (error) {
            return { raw: null, records: [], error: error };
        }
        if (raw === null || raw === '') return { raw: raw, records: [] };
        try {
            const parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.plugins)) return { raw: raw, records: null };
            return { raw: raw, records: parsed.plugins };
        } catch (error) {
            return { raw: raw, records: null };
        }
    }
    function signatureOf(raw) {
        let hash = 2166136261;
        for (let i = 0; i < raw.length; i++) {
            hash ^= raw.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return (hash >>> 0).toString(16).padStart(8, '0') + '-' + raw.length.toString(36);
    }
    function mergeRecords(baseRecords, incomingRecords) {
        const byName = new Map();
        const names = [];
        [baseRecords, incomingRecords].forEach(function (records) {
            if (!Array.isArray(records)) return;
            records.forEach(function (record) {
                if (!record || typeof record.name !== 'string' || !record.name) return;
                if (!byName.has(record.name)) names.push(record.name);
                byName.set(record.name, record);
            });
        });
        return names.map(function (name) {
            return byName.get(name);
        });
    }
    function openDatabase() {
        return new Promise(function (resolve) {
            let settled = false;
            let request = null;
            const timer = setTimeout(function () {
                finish(false, null);
            }, probeTimeout);
            function finish(available, database) {
                if (settled) {
                    if (!available && database) {
                        try { database.close(); } catch (error) {}
                    }
                    return;
                }
                settled = true;
                clearTimeout(timer);
                if (!available && database) {
                    try { database.close(); } catch (error) {}
                }
                resolve(available ? database : null);
            }
            if (!indexedDb || typeof indexedDb.open !== 'function') {
                finish(false, null);
                return;
            }
            try {
                request = indexedDb.open(databaseName, databaseVersion);
            } catch (error) {
                finish(false, null);
                return;
            }
            request.onupgradeneeded = function () {
                try {
                    const database = request.result;
                    if (!database.objectStoreNames.contains(storeName)) database.createObjectStore(storeName);
                } catch (error) {
                    finish(false, request.result || null);
                }
            };
            request.onblocked = function () {
                finish(false, request.result || null);
            };
            request.onerror = function () {
                finish(false, request.result || null);
            };
            request.onsuccess = function () {
                const database = request.result;
                if (settled) {
                    try { database.close(); } catch (error) {}
                    return;
                }
                try {
                    const transaction = database.transaction(storeName, 'readwrite');
                    const store = transaction.objectStore(storeName);
                    store.put({ checkedAt: Date.now() }, probeKey);
                    store.delete(probeKey);
                    transaction.oncomplete = function () {
                        database.onversionchange = function () {
                            database.close();
                            if (db === database) db = null;
                        };
                        finish(true, database);
                    };
                    transaction.onerror = function () {
                        finish(false, database);
                    };
                    transaction.onabort = function () {
                        finish(false, database);
                    };
                } catch (error) {
                    finish(false, database);
                }
            };
        });
    }
    function removeLegacyAfterMigration() {
        if (!localStorageApi) return;
        try {
            localStorageApi.removeItem(legacyKey);
        } catch (error) {
            console.warn('[PluginStorage] Could not remove migrated legacy plugin data', error);
        }
    }
    function migrateLegacy() {
        const legacy = readLegacy();
        if (!legacy.raw || !Array.isArray(legacy.records)) return Promise.resolve();
        const signature = signatureOf(legacy.raw);
        return new Promise(function (resolve, reject) {
            let settled = false;
            let state = null;
            let meta = null;
            const transaction = db.transaction(storeName, 'readwrite');
            const store = transaction.objectStore(storeName);
            function fail(error) {
                if (settled) return;
                settled = true;
                reject(error || transaction.error || new Error('migration failed'));
            }
            transaction.oncomplete = function () {
                if (settled) return;
                settled = true;
                removeLegacyAfterMigration();
                resolve();
            };
            transaction.onabort = function () { fail(); };
            transaction.onerror = function () { fail(); };
            const stateRequest = store.get(stateKey);
            stateRequest.onerror = function () { fail(stateRequest.error); };
            stateRequest.onsuccess = function () {
                state = stateRequest.result;
                const metaRequest = store.get(metaKey);
                metaRequest.onerror = function () { fail(metaRequest.error); };
                metaRequest.onsuccess = function () {
                    try {
                        meta = metaRequest.result || {};
                        const signatures = Array.isArray(meta.signatures) ? meta.signatures.slice() : [];
                        if (signatures.indexOf(signature) === -1) {
                            const merged = mergeRecords(legacy.records, extractRecords(state));
                            store.put({ formatVersion: 1, plugins: merged, savedAt: Date.now() }, stateKey);
                            signatures.push(signature);
                            store.put({ signatures: signatures }, metaKey);
                        }
                    } catch (error) {
                        fail(error);
                    }
                };
            };
        });
    }
    function init() {
        if (readyPromise) return readyPromise;
        readyPromise = openDatabase().then(function (database) {
            if (!database) {
                mode = 'local';
                return mode;
            }
            db = database;
            mode = 'indexeddb';
            return migrateLegacy().catch(function (error) {
                console.warn('[PluginStorage] Legacy plugin migration failed', error);
                notify('migration', error);
                mode = 'local';
                const legacy = readLegacy();
                fallbackRecords = Array.isArray(legacy.records) ? legacy.records : [];
                return getState().then(function (state) {
                    fallbackRecords = mergeRecords(fallbackRecords, extractRecords(state));
                }).catch(function () {});
            }).then(function () {
                return mode;
            });
        }).catch(function (error) {
            console.warn('[PluginStorage] IndexedDB initialization failed', error);
            mode = 'local';
            return mode;
        });
        return readyPromise;
    }
    function getState() {
        return new Promise(function (resolve, reject) {
            try {
                const request = db.transaction(storeName, 'readonly').objectStore(storeName).get(stateKey);
                request.onsuccess = function () { resolve(request.result); };
                request.onerror = function () { reject(request.error || new Error('read failed')); };
            } catch (error) {
                reject(error);
            }
        });
    }
    function putState(payload) {
        return new Promise(function (resolve, reject) {
            try {
                const transaction = db.transaction(storeName, 'readwrite');
                transaction.objectStore(storeName).put(payload, stateKey);
                transaction.oncomplete = function () { resolve(); };
                transaction.onabort = function () { reject(transaction.error || new Error('write aborted')); };
                transaction.onerror = function () { reject(transaction.error || new Error('write failed')); };
            } catch (error) {
                reject(error);
            }
        });
    }
    function loadPlugins() {
        return init().then(function () {
            if (mode === 'indexeddb') {
                return getState().then(function (state) {
                    return extractRecords(state);
                }).catch(function (error) {
                    notify('read', error);
                    throw error;
                });
            }
            if (!localStorageApi) return [];
            if (fallbackRecords) return fallbackRecords.slice();
            try {
                const raw = localStorageApi.getItem(legacyKey);
                return raw ? extractRecords(raw) : [];
            } catch (error) {
                notify('read', error);
                throw error;
            }
        });
    }
    function savePlugins(records) {
        return init().then(function () {
            const payload = { formatVersion: 1, plugins: records, savedAt: Date.now() };
            if (mode === 'indexeddb') {
                return putState(payload).catch(function (error) {
                    notifyWriteError(error);
                    throw error;
                });
            }
            if (!localStorageApi) {
                const error = new Error('localStorage unavailable');
                notifyWriteError(error);
                throw error;
            }
            try {
                const raw = JSON.stringify({ formatVersion: 1, plugins: records, savedAt: Date.now() });
                localStorageApi.setItem(legacyKey, raw);
                if (fallbackRecords) fallbackRecords = records.slice();
            } catch (error) {
                notifyWriteError(error);
                throw error;
            }
        });
    }
    return {
        version: pluginStorageVersion,
        init: init,
        loadPlugins: loadPlugins,
        savePlugins: savePlugins,
        getMode: function () { return mode; },
        getLegacyKey: function () { return legacyKey; }
    };
}
const pluginStorage = createPluginStorage();
window.PluginStorage = pluginStorage;
window.PluginStorage.create = createPluginStorage;
window.pluginStorageModuleLoaded = true;
pluginStorage.init().catch(function () {});
