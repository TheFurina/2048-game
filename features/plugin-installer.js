const pluginInstallerVersion = '1.2';
window.pluginInstallerVersion = pluginInstallerVersion;
const PLUGIN_INSTALLER_TOOLS_ID = 'plugin-install-tools';
const PLUGIN_DROP_OVERLAY_ID = 'plugin-drop-overlay';
const PLUGIN_INSTALLER_POPUP_ID = 'plugin-installer-popup';
const PLUGIN_INSTALLER_POPUP_KINDS = {
    pending: { icon: 'fa-solid fa-spinner fa-spin', tone: 'text-primary dark:text-dark-primary' },
    success: { icon: 'fa-solid fa-circle-check', tone: 'text-green-600 dark:text-green-400' },
    error: { icon: 'fa-solid fa-triangle-exclamation', tone: 'text-red-500 dark:text-red-400' }
};
let pluginInstallerPopupTimer = null;
let pluginInstallerPopupHideTimer = null;
let pluginInstallerPopupPulseTimer = null;
const pluginInstallerToolsHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs text-gray-500 dark:text-dark-muted" data-i18n="pluginInstallHint"></span>
    </div>
    <input type="file" id="plugin-install-input" accept=".js,text/javascript" class="hidden">
    <span id="plugin-install-status" class="text-xs text-primary dark:text-dark-primary" role="status" aria-live="polite"></span>`;
const pluginInstallerUrls = {};
let pluginInstallerRecords = [];
let pluginInstallerBound = false;
let pluginInstallerBooted = false;
let pluginInstallerReadyPromise = null;
let pluginInstallerObserver = null;
let pluginDropBound = false;
let pluginDropDepth = 0;
function normalizeInstalledPluginRecords(records) {
    if (!Array.isArray(records)) return [];
    return records.filter(function (record) {
        return record && typeof record.name === 'string' && record.name && typeof record.source === 'string' && record.source.trim();
    });
}
function readInstalledPluginRecords() {
    return pluginInstallerRecords.slice();
}
function loadInstalledPluginRecords() {
    if (!window.PluginStorage || typeof window.PluginStorage.loadPlugins !== 'function') {
        return Promise.resolve(pluginInstallerRecords.slice());
    }
    return window.PluginStorage.loadPlugins().then(function (records) {
        pluginInstallerRecords = normalizeInstalledPluginRecords(records);
        return pluginInstallerRecords.slice();
    });
}
function writeInstalledPluginRecords(records) {
    const normalized = normalizeInstalledPluginRecords(records);
    if (!window.PluginStorage || typeof window.PluginStorage.savePlugins !== 'function') {
        return Promise.reject(new Error('plugin storage unavailable'));
    }
    return window.PluginStorage.savePlugins(normalized).then(function () {
        pluginInstallerRecords = normalized;
    });
}
function normalizePluginName(value) {
    const name = String(value || '').trim();
    if (!/^[A-Za-z][A-Za-z0-9_-]{0,49}$/.test(name)) return null;
    return name;
}
function normalizePluginDefinition(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const name = normalizePluginName(raw.name);
    if (!name) return null;
    const domTemplates = raw.domTemplates && typeof raw.domTemplates === 'object' ? raw.domTemplates : {};
    const domMounts = Object.keys(domTemplates).filter(function (selector) {
        return typeof domTemplates[selector] === 'string' && selector.charAt(0) === '#';
    });
    const section = raw.settingsSection && typeof raw.settingsSection === 'object' && raw.settingsSection.id ? {
        id: String(raw.settingsSection.id),
        titleKey: raw.settingsSection.titleKey ? String(raw.settingsSection.titleKey) : null,
        title: raw.settingsSection.title ? String(raw.settingsSection.title) : null,
        icon: raw.settingsSection.icon ? String(raw.settingsSection.icon) : '',
        order: Number.isFinite(Number(raw.settingsSection.order)) ? Number(raw.settingsSection.order) : 90
    } : null;
    return {
        name: name,
        displayName: raw.displayName ? String(raw.displayName) : null,
        version: raw.version ? String(raw.version) : '',
        domTemplates: domTemplates,
        domMounts: domMounts,
        domIds: Array.isArray(raw.domIds) ? raw.domIds.filter(function (id) { return typeof id === 'string' && id; }) : [],
        settingsSection: section,
        i18n: raw.i18n && typeof raw.i18n === 'object' ? raw.i18n : null,
        css: typeof raw.css === 'string' ? raw.css : ''
    };
}
function normalizeStoredDefinition(record) {
    const definition = record.definition && typeof record.definition === 'object' ? record.definition : {};
    return normalizePluginDefinition(Object.assign({}, definition, { name: record.name }));
}
function createPluginBlob(source, name) {
    const code = source + '\n;window[' + JSON.stringify(name) + ']=window.__installedPluginDefinition;';
    return URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
}
function applyInstalledPluginAssets(definition) {
    if (definition.i18n && window.i18n && typeof window.i18n.registerPluginTranslations === 'function') {
        window.i18n.registerPluginTranslations(definition.name, definition.i18n);
    }
    if (!definition.css) return;
    let style = document.head.querySelector('style[data-installed-plugin="' + definition.name + '"]');
    if (!style) {
        style = document.createElement('style');
        style.setAttribute('data-installed-plugin', definition.name);
        document.head.appendChild(style);
    }
    style.textContent = definition.css;
}
function createInstalledPluginEntry(definition, url) {
    return {
        name: definition.name,
        displayName: definition.displayName || null,
        version: definition.version || '',
        src: url,
        export: definition.name,
        check: definition.name,
        required: false,
        kind: 'third-party',
        domMode: definition.domMounts.length ? 'unified' : 'none',
        domMounts: definition.domMounts,
        domIds: definition.domIds,
        init: 'init',
        i18n: [],
        styles: [],
        deferred: false,
        settingsSection: definition.settingsSection,
        moduleApiVersion: 2
    };
}
function isPluginRegistered(name) {
    if (!window.ModuleLoader || typeof ModuleLoader.getManifestEntries !== 'function') return false;
    return ModuleLoader.getManifestEntries().some(function (entry) {
        return entry && entry.name === name;
    });
}
function setSettingsSectionVisible(sectionId, visible) {
    if (!sectionId) return;
    const mount = document.getElementById('settings-module-' + sectionId);
    const category = mount ? mount.closest('.setting-category') : null;
    if (category) category.classList.toggle('hidden', !visible);
}
function removeSettingsSection(sectionId) {
    if (!sectionId) return;
    const mount = document.getElementById('settings-module-' + sectionId);
    const category = mount ? mount.closest('.setting-category') : null;
    if (category) category.remove();
}
function runPluginLifecycle(entry, hook) {
    const ex = entry ? (window[entry.export] || window[entry.name]) : null;
    if (!ex || typeof ex[hook] !== 'function') return;
    try {
        ex[hook]();
    } catch (error) {
        console.warn('[PluginInstaller] "' + hook + '" failed for ' + (entry && entry.name), error);
    }
}
function detachInstalledPlugin(name, record) {
    const entry = window.ModuleLoader && typeof ModuleLoader.getManifestEntries === 'function'
        ? ModuleLoader.getManifestEntries().filter(function (item) { return item && item.name === name; })[0]
        : null;
    const wasDisabled = !!(window.ModuleLoader && typeof ModuleLoader.isPluginDisabled === 'function' && ModuleLoader.isPluginDisabled(name));
    runPluginLifecycle(entry, 'onDisable');
    runPluginLifecycle(entry, 'destroy');
    if (window.ModuleLoader && typeof ModuleLoader.unregisterPlugin === 'function') {
        ModuleLoader.unregisterPlugin(name);
    }
    const sectionId = record && record.definition && record.definition.settingsSection ? record.definition.settingsSection.id : null;
    return { wasDisabled: wasDisabled, sectionId: sectionId };
}
function setInstallerStatus(key, params) {
    const status = document.getElementById('plugin-install-status');
    if (!status) return;
    status.textContent = key && window.i18n ? window.i18n.t(key, params || {}) : '';
}
function ensureInstallerPopup() {
    let popup = document.getElementById(PLUGIN_INSTALLER_POPUP_ID);
    if (popup) return popup;
    popup = document.createElement('div');
    popup.id = PLUGIN_INSTALLER_POPUP_ID;
    popup.className = 'fixed left-1/2 top-8 -translate-x-1/2 z-[60] hidden max-w-[92vw]';
    popup.setAttribute('role', 'status');
    popup.setAttribute('aria-live', 'polite');
    popup.innerHTML = '<div data-installer-popup-card class="flex items-center gap-3 rounded-lg bg-white dark:bg-dark-surface px-5 py-3 shadow-xl border border-gray-200 dark:border-gray-700 transition-all duration-200 ease-out opacity-0 -translate-y-3 scale-95">'
        + '<i data-installer-popup-icon class="fa-solid fa-spinner fa-spin text-primary dark:text-dark-primary transition-transform duration-150"></i>'
        + '<span data-installer-popup-text class="text-sm font-medium text-gray-800 dark:text-dark-text"></span>'
        + '<button type="button" data-installer-popup-close class="ml-1 text-gray-400 hover:text-gray-600 dark:text-dark-muted dark:hover:text-dark-text focus:outline-none hidden"><i class="fa-solid fa-times"></i></button>'
        + '</div>';
    popup.querySelector('[data-installer-popup-close]').addEventListener('click', hideInstallerPopup);
    document.body.appendChild(popup);
    return popup;
}
function showInstallerPopup(kind, key, params, autoHide) {
    if (!document.body) return;
    const popup = ensureInstallerPopup();
    const card = popup.querySelector('[data-installer-popup-card]');
    const meta = PLUGIN_INSTALLER_POPUP_KINDS[kind] || PLUGIN_INSTALLER_POPUP_KINDS.pending;
    const icon = popup.querySelector('[data-installer-popup-icon]');
    const text = popup.querySelector('[data-installer-popup-text]');
    const close = popup.querySelector('[data-installer-popup-close]');
    if (pluginInstallerPopupHideTimer) {
        clearTimeout(pluginInstallerPopupHideTimer);
        pluginInstallerPopupHideTimer = null;
    }
    if (icon) {
        icon.className = meta.icon + ' ' + meta.tone + ' transition-transform duration-150 scale-125';
        if (pluginInstallerPopupPulseTimer) clearTimeout(pluginInstallerPopupPulseTimer);
        pluginInstallerPopupPulseTimer = setTimeout(function () {
            pluginInstallerPopupPulseTimer = null;
            icon.classList.remove('scale-125');
        }, 160);
    }
    if (text) text.textContent = key && window.i18n ? window.i18n.t(key, params || {}) : (key || '');
    if (close) close.classList.toggle('hidden', kind === 'pending');
    const wasHidden = popup.classList.contains('hidden');
    popup.classList.remove('hidden');
    if (card) {
        if (wasHidden) {
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    card.classList.remove('opacity-0', '-translate-y-3', 'scale-95');
                });
            });
        } else {
            card.classList.remove('opacity-0', '-translate-y-3', 'scale-95');
        }
    }
    if (pluginInstallerPopupTimer) {
        clearTimeout(pluginInstallerPopupTimer);
        pluginInstallerPopupTimer = null;
    }
    if (autoHide) {
        pluginInstallerPopupTimer = setTimeout(function () {
            pluginInstallerPopupTimer = null;
            hideInstallerPopup();
        }, autoHide);
    }
}
function hideInstallerPopup() {
    if (pluginInstallerPopupTimer) {
        clearTimeout(pluginInstallerPopupTimer);
        pluginInstallerPopupTimer = null;
    }
    const popup = document.getElementById(PLUGIN_INSTALLER_POPUP_ID);
    if (!popup || popup.classList.contains('hidden')) return;
    const card = popup.querySelector('[data-installer-popup-card]');
    if (card) card.classList.add('opacity-0', '-translate-y-3', 'scale-95');
    if (pluginInstallerPopupHideTimer) clearTimeout(pluginInstallerPopupHideTimer);
    pluginInstallerPopupHideTimer = setTimeout(function () {
        pluginInstallerPopupHideTimer = null;
        popup.classList.add('hidden');
    }, 220);
}
function reportInstallerError(key, params) {
    setInstallerStatus(key, params);
    showInstallerPopup('error', key, params, 2600);
}
function refreshInstallerDividers() {
    if (window.settingsDividers && typeof window.settingsDividers.refresh === 'function') {
        window.settingsDividers.refresh();
    }
}
function getInstalledPluginLabel(record) {
    const definition = record.definition || {};
    const section = definition.settingsSection;
    if (section) {
        if (section.titleKey && window.i18n) {
            const translated = window.i18n.t(section.titleKey);
            if (translated && translated !== '[' + section.titleKey + ']') return translated;
        }
        if (section.title) return section.title;
    }
    return definition.displayName || record.name;
}
let pluginInstallerOperationQueue = Promise.resolve();
function enqueuePluginOperation(operation) {
    const run = pluginInstallerOperationQueue.then(operation, operation);
    pluginInstallerOperationQueue = run.catch(function () {});
    return run;
}
function installPluginSource(source) {
    showInstallerPopup('pending', 'pluginInstalling');
    return enqueuePluginOperation(function () {
        return installPluginSourceNow(source);
    });
}
function installPluginSourceNow(source) {
    const text = String(source || '').trim();
    if (!text) {
        reportInstallerError('pluginInstallInvalid');
        return Promise.reject(new Error('empty plugin source'));
    }
    window.__installedPluginDefinition = null;
    try {
        (new Function(text))();
    } catch (error) {
        window.__installedPluginDefinition = null;
        reportInstallerError('pluginInstallInvalid');
        return Promise.reject(error);
    }
    const definition = normalizePluginDefinition(window.__installedPluginDefinition);
    window.__installedPluginDefinition = null;
    if (!definition) {
        reportInstallerError('pluginInstallInvalid');
        return Promise.reject(new Error('invalid plugin definition'));
    }
    const registered = isPluginRegistered(definition.name);
    return loadInstalledPluginRecords().then(function (currentRecords) {
    const existingRecord = currentRecords.filter(function (record) {
        return record.name === definition.name;
    })[0];
    if (registered && !existingRecord) {
        reportInstallerError('pluginInstallDuplicate');
        return Promise.reject(new Error('duplicate'));
    }
    if (existingRecord) {
        const fromVersion = existingRecord.definition && existingRecord.definition.version ? String(existingRecord.definition.version) : '';
        const label = definition.displayName || definition.name;
        const confirmText = window.i18n
            ? window.i18n.t('pluginUpdateConfirm', { name: label, from: fromVersion || '?', to: definition.version })
            : 'Update ' + label + ' to v' + definition.version + '?';
        if (!window.confirm(confirmText)) {
            setInstallerStatus('');
            hideInstallerPopup();
            return Promise.reject(new Error('cancelled'));
        }
    }
    const records = currentRecords.filter(function (record) {
        return record.name !== definition.name;
    });
    records.push({
        name: definition.name,
        source: text,
        definition: {
            displayName: definition.displayName,
            version: definition.version,
            domTemplates: definition.domTemplates,
            domIds: definition.domIds,
            settingsSection: definition.settingsSection,
            i18n: definition.i18n,
            css: definition.css
        }
    });
    return writeInstalledPluginRecords(records).catch(function (error) {
        hideInstallerPopup();
        throw error;
    }).then(function () {
        let detached = null;
        if (existingRecord && registered) {
            detached = detachInstalledPlugin(definition.name, existingRecord);
        }
        applyInstalledPluginAssets(definition);
        if (pluginInstallerUrls[definition.name]) {
            URL.revokeObjectURL(pluginInstallerUrls[definition.name]);
        }
        const url = createPluginBlob(text, definition.name);
        pluginInstallerUrls[definition.name] = url;
        const wasDisabled = !!(detached && detached.wasDisabled);
        if (window.ModuleLoader && typeof ModuleLoader.setPluginDisabled === 'function') {
            ModuleLoader.setPluginDisabled(definition.name, wasDisabled);
        }
        const newSectionId = definition.settingsSection ? definition.settingsSection.id : null;
        if (detached && detached.sectionId && detached.sectionId !== newSectionId) {
            removeSettingsSection(detached.sectionId);
        }
        window.ModuleLoader.registerPlugin(createInstalledPluginEntry(definition, url));
        if (wasDisabled) setSettingsSectionVisible(newSectionId, false);
        if (existingRecord) {
            setInstallerStatus('pluginUpdateSuccess', { name: definition.displayName || definition.name, version: definition.version });
            showInstallerPopup('success', 'pluginUpdateSuccess', { name: definition.displayName || definition.name, version: definition.version }, 2000);
        } else {
            setInstallerStatus('pluginInstallSuccess', { name: definition.displayName || definition.name });
            showInstallerPopup('success', 'pluginInstallSuccess', { name: definition.displayName || definition.name }, 2000);
        }
        refreshInstallerDividers();
        return definition.name;
    });
    });
}
function uninstallPlugin(name, options) {
    return enqueuePluginOperation(function () {
        return loadInstalledPluginRecords().then(function (records) {
            const record = records.filter(function (item) {
                return item.name === name;
            })[0];
            if (!record) return false;
            if (!options || options.confirm !== false) {
                const label = getInstalledPluginLabel(record);
                const confirmKey = window.i18n ? window.i18n.t('pluginUninstallConfirm', { name: label }) : 'Uninstall ' + label + '?';
                if (!window.confirm(confirmKey)) return false;
            }
            return writeInstalledPluginRecords(records.filter(function (item) {
                return item.name !== name;
            })).then(function () {
                const entry = window.ModuleLoader && typeof ModuleLoader.getManifestEntries === 'function'
                    ? ModuleLoader.getManifestEntries().filter(function (item) { return item && item.name === name; })[0]
                    : null;
                runPluginLifecycle(entry, 'onDisable');
                runPluginLifecycle(entry, 'destroy');
                if (pluginInstallerUrls[name]) {
                    URL.revokeObjectURL(pluginInstallerUrls[name]);
                    delete pluginInstallerUrls[name];
                }
                if (window.ModuleLoader && typeof ModuleLoader.unregisterPlugin === 'function') {
                    ModuleLoader.unregisterPlugin(name);
                } else {
                    if (typeof ModuleLoader.removeDom === 'function') ModuleLoader.removeDom(name);
                    try {
                        delete window[name];
                    } catch (e) {}
                }
                const sectionId = record.definition && record.definition.settingsSection ? record.definition.settingsSection.id : null;
                removeSettingsSection(sectionId);
                setInstallerStatus('pluginUninstallDone', { name: getInstalledPluginLabel(record) });
                refreshInstallerDividers();
                return true;
            });
        });
    });
}
function bootInstalledPlugins() {
    if (pluginInstallerBooted) return pluginInstallerReadyPromise;
    pluginInstallerBooted = true;
    const ready = pluginInstallerReadyPromise || loadInstalledPluginRecords();
    pluginInstallerReadyPromise = ready.then(function (records) {
        if (!window.ModuleLoader) return;
        records.forEach(function (record) {
            const definition = normalizeStoredDefinition(record);
            if (!definition) return;
            if (isPluginRegistered(definition.name)) return;
            applyInstalledPluginAssets(definition);
            const url = createPluginBlob(record.source, definition.name);
            pluginInstallerUrls[definition.name] = url;
            ModuleLoader.registerPlugin(createInstalledPluginEntry(definition, url));
        });
        return records;
    }).catch(function (error) {
        console.warn('[PluginInstaller] Could not load installed plugins', error);
        pluginInstallerRecords = [];
        return [];
    });
    return pluginInstallerReadyPromise;
}
function handleInstallButtonClick() {
    const input = document.getElementById('plugin-install-input');
    if (input) input.click();
}
function handleInstallInputChange(event) {
    const input = event.target;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
        installPluginSource(String(reader.result || '')).catch(function (error) {
            console.warn('[PluginInstaller] install failed', error);
        });
        input.value = '';
    };
    reader.onerror = function () {
        reportInstallerError('pluginInstallInvalid');
        input.value = '';
    };
    reader.readAsText(file);
}
function bindPluginInstallerUi() {
    const button = document.getElementById('plugin-install-button');
    const input = document.getElementById('plugin-install-input');
    if (!button) return;
    if (!button.dataset.pluginInstallBound) {
        button.dataset.pluginInstallBound = 'true';
        button.addEventListener('click', handleInstallButtonClick);
    }
    if (input && !input.dataset.pluginInstallBound) {
        input.dataset.pluginInstallBound = 'true';
        input.addEventListener('change', handleInstallInputChange);
    }
    pluginInstallerBound = true;
}
function isPluginFile(file) {
    if (!file) return false;
    if (/\.js$/i.test(file.name || '')) return true;
    return file.type === 'text/javascript' || file.type === 'application/javascript';
}
function setPluginDropActive(active) {
    const overlay = document.getElementById(PLUGIN_DROP_OVERLAY_ID);
    if (!overlay) return;
    overlay.style.display = active ? 'flex' : 'none';
    overlay.style.pointerEvents = active ? 'auto' : 'none';
}
function ensureDropOverlay() {
    if (document.getElementById(PLUGIN_DROP_OVERLAY_ID)) return;
    const overlay = document.createElement('div');
    overlay.id = PLUGIN_DROP_OVERLAY_ID;
    overlay.className = 'fixed inset-0 flex items-center justify-center border-2 border-dashed border-primary bg-primary/10 text-primary text-sm font-medium pointer-events-none';
    overlay.style.display = 'none';
    overlay.style.boxSizing = 'border-box';
    overlay.style.zIndex = '9999';
    overlay.innerHTML = '<span class="flex items-center gap-2 rounded-xl bg-white/95 dark:bg-dark-surface/95 px-6 py-4 shadow-lg text-primary dark:text-dark-primary"><i class="fa-solid fa-file-arrow-down"></i><span data-i18n="pluginDropHint"></span></span>';
    document.body.appendChild(overlay);
    const label = overlay.querySelector('[data-i18n]');
    if (label && window.i18n) label.textContent = window.i18n.t('pluginDropHint');
}
function readFileAsText(file) {
    return new Promise(function (resolve, reject) {
        const reader = new FileReader();
        reader.onload = function () { resolve(String(reader.result || '')); };
        reader.onerror = function () { reject(reader.error || new Error('read error')); };
        reader.readAsText(file);
    });
}
function installDroppedFiles(files) {
    const plugins = files.filter(isPluginFile);
    if (!plugins.length) {
        reportInstallerError('pluginDropInvalidType');
        return Promise.resolve();
    }
    return plugins.reduce(function (promise, file) {
        return promise.then(function () {
            return readFileAsText(file).then(function (text) {
                return installPluginSource(text);
            }).catch(function (error) {
                console.warn('[PluginInstaller] drop install failed', file.name, error);
            });
        });
    }, Promise.resolve());
}
function hasDraggedFiles(event) {
    const types = event.dataTransfer && event.dataTransfer.types;
    if (!types) return false;
    if (typeof types.contains === 'function') return types.contains('Files');
    return Array.prototype.indexOf.call(types, 'Files') !== -1;
}
function bindPluginDrop() {
    if (pluginDropBound || !document.body) return;
    pluginDropBound = true;
    ensureDropOverlay();
    document.addEventListener('dragenter', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        pluginDropDepth += 1;
        setPluginDropActive(true);
    });
    document.addEventListener('dragover', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    });
    document.addEventListener('dragleave', function (event) {
        if (!hasDraggedFiles(event)) return;
        if (!event.relatedTarget) {
            pluginDropDepth = 0;
            setPluginDropActive(false);
            return;
        }
        pluginDropDepth = Math.max(0, pluginDropDepth - 1);
        if (!pluginDropDepth) setPluginDropActive(false);
    });
    document.addEventListener('drop', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        pluginDropDepth = 0;
        setPluginDropActive(false);
        const files = Array.prototype.slice.call(event.dataTransfer.files || []);
        installDroppedFiles(files);
    });
    window.addEventListener('dragend', function () {
        pluginDropDepth = 0;
        setPluginDropActive(false);
    });
}
function ensureInstallerModalUi() {
    const modal = document.getElementById('plugin-manager-modal');
    if (!modal) return false;
    bindPluginDrop();
    bindPluginInstallerUi();
    if (document.getElementById(PLUGIN_INSTALLER_TOOLS_ID)) return true;
    const list = document.getElementById('plugin-panel-list');
    const body = list && list.parentElement
        ? list.parentElement
        : (modal.querySelector('[data-modal-body]') || modal.querySelector(':scope > div') || modal);
    const tools = document.createElement('div');
    tools.id = PLUGIN_INSTALLER_TOOLS_ID;
    tools.className = 'flex flex-col gap-2 mb-3 px-2 text-left';
    tools.innerHTML = pluginInstallerToolsHtml;
    if (list && list.parentNode === body) body.insertBefore(tools, list);
    else body.insertBefore(tools, body.firstChild);
    bindPluginInstallerUi();
    return true;
}
function watchInstallerModalUi() {
    if (ensureInstallerModalUi()) return;
    if (pluginInstallerObserver || !window.MutationObserver) return;
    pluginInstallerObserver = new MutationObserver(function () {
        if (!ensureInstallerModalUi()) return;
        pluginInstallerObserver.disconnect();
        pluginInstallerObserver = null;
    });
    pluginInstallerObserver.observe(document.body, { childList: true, subtree: true });
}
function initPluginInstaller() {
    bindPluginDrop();
    watchInstallerModalUi();
    pluginInstallerReadyPromise = loadInstalledPluginRecords().catch(function (error) {
        console.warn('[PluginInstaller] Could not load installed plugins', error);
        pluginInstallerRecords = [];
        return [];
    });
    const ready = window.modulesReadyPromise || Promise.resolve();
    ready.then(bootInstalledPlugins, bootInstalledPlugins);
    ready.then(function () {
        if (pluginInstallerReadyPromise && typeof pluginInstallerReadyPromise.then === 'function') {
            return pluginInstallerReadyPromise;
        }
    }).then(function () {
        if (window.pluginPanel && typeof window.pluginPanel.render === 'function') window.pluginPanel.render();
    });
}
window.PluginInstaller = {
    version: pluginInstallerVersion,
    init: initPluginInstaller,
    ready: function () {
        return pluginInstallerReadyPromise || Promise.resolve([]);
    },
    reload: loadInstalledPluginRecords,
    installFromSource: installPluginSource,
    uninstall: uninstallPlugin,
    listInstalled: function () {
        return readInstalledPluginRecords().map(function (record) {
            return { name: record.name, version: record.definition && record.definition.version ? record.definition.version : '' };
        });
    },
    isDomReady: function () {
        return true;
    }
};
window.pluginInstallerModuleLoaded = true;
