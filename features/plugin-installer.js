const pluginInstallerVersion = '1.1';
window.pluginInstallerVersion = pluginInstallerVersion;
const PLUGIN_INSTALLER_STORAGE_KEY = '2048-installed-plugins';
const PLUGIN_INSTALLER_TOOLS_ID = 'plugin-install-tools';
const PLUGIN_DROP_OVERLAY_ID = 'plugin-drop-overlay';
const pluginInstallerToolsHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs text-gray-500 dark:text-dark-muted" data-i18n="pluginInstallHint"></span>
        <button type="button" id="plugin-install-button" class="px-3 py-1 bg-primary hover:bg-primary/90 text-white rounded-md text-xs transition-colors"><i class="fa-solid fa-file-arrow-up mr-1"></i><span data-i18n="pluginInstallButton"></span></button>
    </div>
    <input type="file" id="plugin-install-input" accept=".js,text/javascript" class="hidden">
    <span id="plugin-install-status" class="text-xs text-primary dark:text-dark-primary" role="status" aria-live="polite"></span>`;
const pluginInstallerUrls = {};
let pluginInstallerRecords = [];
let pluginInstallerBound = false;
let pluginInstallerBooted = false;
let pluginInstallerObserver = null;
let pluginDropBound = false;
let pluginDropDepth = 0;
function readInstalledPluginRecords() {
    let records = [];
    if (window.StorageSchema && typeof window.StorageSchema.read === 'function') {
        const stored = window.StorageSchema.read(PLUGIN_INSTALLER_STORAGE_KEY);
        if (stored && stored.ok && stored.data && Array.isArray(stored.data.plugins)) {
            records = stored.data.plugins;
        }
    } else {
        try {
            const raw = localStorage.getItem(PLUGIN_INSTALLER_STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : null;
            if (parsed && Array.isArray(parsed.plugins)) records = parsed.plugins;
        } catch (e) {
            records = [];
        }
    }
    return records.filter(function (record) {
        return record && typeof record.name === 'string' && record.name && typeof record.source === 'string' && record.source.trim();
    });
}
function writeInstalledPluginRecords(records) {
    pluginInstallerRecords = records;
    if (window.StorageSchema && typeof window.StorageSchema.write === 'function') {
        window.StorageSchema.write(PLUGIN_INSTALLER_STORAGE_KEY, { plugins: records });
        return;
    }
    try {
        localStorage.setItem(PLUGIN_INSTALLER_STORAGE_KEY, JSON.stringify({ plugins: records, formatVersion: 1 }));
    } catch (e) {}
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
        version: raw.version ? String(raw.version) : '1.0',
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
function installPluginSource(source) {
    const text = String(source || '').trim();
    if (!text) return Promise.reject(new Error('empty plugin source'));
    window.__installedPluginDefinition = null;
    try {
        (new Function(text))();
    } catch (error) {
        window.__installedPluginDefinition = null;
        setInstallerStatus('pluginInstallInvalid');
        return Promise.reject(error);
    }
    const definition = normalizePluginDefinition(window.__installedPluginDefinition);
    window.__installedPluginDefinition = null;
    if (!definition) {
        setInstallerStatus('pluginInstallInvalid');
        return Promise.reject(new Error('invalid plugin definition'));
    }
    const registered = isPluginRegistered(definition.name);
    const currentRecords = readInstalledPluginRecords();
    const existingRecord = currentRecords.filter(function (record) {
        return record.name === definition.name;
    })[0];
    if (registered && !existingRecord) {
        setInstallerStatus('pluginInstallDuplicate');
        return Promise.reject(new Error('duplicate'));
    }
    let detached = null;
    if (existingRecord) {
        const fromVersion = existingRecord.definition && existingRecord.definition.version ? String(existingRecord.definition.version) : '';
        const label = definition.displayName || definition.name;
        const confirmText = window.i18n
            ? window.i18n.t('pluginUpdateConfirm', { name: label, from: fromVersion || '?', to: definition.version })
            : 'Update ' + label + ' to v' + definition.version + '?';
        if (!window.confirm(confirmText)) {
            setInstallerStatus('');
            return Promise.reject(new Error('cancelled'));
        }
        if (registered) {
            detached = detachInstalledPlugin(definition.name, existingRecord);
        }
    }
    applyInstalledPluginAssets(definition);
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
    writeInstalledPluginRecords(records);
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
    } else {
        setInstallerStatus('pluginInstallSuccess', { name: definition.displayName || definition.name });
    }
    refreshInstallerDividers();
    return Promise.resolve(definition.name);
}
function uninstallPlugin(name, options) {
    const record = readInstalledPluginRecords().filter(function (item) {
        return item.name === name;
    })[0];
    if (!record) return false;
    if (!options || options.confirm !== false) {
        const label = getInstalledPluginLabel(record);
        const confirmKey = window.i18n ? window.i18n.t('pluginUninstallConfirm', { name: label }) : 'Uninstall ' + label + '?';
        if (!window.confirm(confirmKey)) return false;
    }
    const entry = window.ModuleLoader && typeof ModuleLoader.getManifestEntries === 'function'
        ? ModuleLoader.getManifestEntries().filter(function (item) { return item && item.name === name; })[0]
        : null;
    runPluginLifecycle(entry, 'onDisable');
    runPluginLifecycle(entry, 'destroy');
    writeInstalledPluginRecords(readInstalledPluginRecords().filter(function (item) {
        return item.name !== name;
    }));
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
}
function bootInstalledPlugins() {
    if (pluginInstallerBooted) return;
    pluginInstallerBooted = true;
    pluginInstallerRecords = readInstalledPluginRecords();
    if (!window.ModuleLoader) return;
    pluginInstallerRecords.forEach(function (record) {
        const definition = normalizeStoredDefinition(record);
        if (!definition) return;
        if (isPluginRegistered(definition.name)) return;
        if (typeof ModuleLoader.isPluginDisabled === 'function' && ModuleLoader.isPluginDisabled(definition.name)) return;
        applyInstalledPluginAssets(definition);
        const url = createPluginBlob(record.source, definition.name);
        pluginInstallerUrls[definition.name] = url;
        ModuleLoader.registerPlugin(createInstalledPluginEntry(definition, url));
    });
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
        setInstallerStatus('pluginInstallInvalid');
        input.value = '';
    };
    reader.readAsText(file);
}
function bindPluginInstallerUi() {
    if (pluginInstallerBound) return;
    const button = document.getElementById('plugin-install-button');
    if (!button) return;
    pluginInstallerBound = true;
    button.addEventListener('click', handleInstallButtonClick);
    const input = document.getElementById('plugin-install-input');
    if (input) input.addEventListener('change', handleInstallInputChange);
}
function isPluginFile(file) {
    if (!file) return false;
    if (/\.js$/i.test(file.name || '')) return true;
    return file.type === 'text/javascript' || file.type === 'application/javascript';
}
function setPluginDropActive(active) {
    const overlay = document.getElementById(PLUGIN_DROP_OVERLAY_ID);
    if (!overlay) return;
    if (active) {
        const modal = overlay.closest('[role="dialog"]');
        const card = modal ? modal.firstElementChild : null;
        if (card && typeof card.getBoundingClientRect === 'function') {
            const rect = card.getBoundingClientRect();
            overlay.style.left = rect.left + 'px';
            overlay.style.top = rect.top + 'px';
            overlay.style.width = rect.width + 'px';
            overlay.style.height = rect.height + 'px';
            overlay.style.borderRadius = window.getComputedStyle(card).borderRadius;
        }
    }
    overlay.style.display = active ? 'flex' : 'none';
    overlay.style.pointerEvents = active ? 'auto' : 'none';
}
function ensureDropOverlay(modal) {
    if (document.getElementById(PLUGIN_DROP_OVERLAY_ID)) return;
    const card = modal.firstElementChild;
    if (!card) return;
    const overlay = document.createElement('div');
    overlay.id = PLUGIN_DROP_OVERLAY_ID;
    overlay.className = 'fixed z-20 flex items-center justify-center border-2 border-dashed border-primary bg-primary/10 text-primary text-sm font-medium pointer-events-none';
    overlay.style.display = 'none';
    overlay.style.boxSizing = 'border-box';
    overlay.innerHTML = '<span class="flex items-center gap-2"><i class="fa-solid fa-file-arrow-down"></i><span data-i18n="pluginDropHint"></span></span>';
    modal.appendChild(overlay);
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
        setInstallerStatus('pluginDropInvalidType');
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
function bindPluginDrop(modal) {
    if (pluginDropBound || !modal) return;
    pluginDropBound = true;
    ensureDropOverlay(modal);
    const overlay = document.getElementById(PLUGIN_DROP_OVERLAY_ID);
    if (!overlay) return;
    modal.addEventListener('dragenter', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        pluginDropDepth += 1;
        setPluginDropActive(true);
    });
    modal.addEventListener('dragover', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    });
    modal.addEventListener('dragleave', function (event) {
        if (!hasDraggedFiles(event)) return;
        pluginDropDepth = Math.max(0, pluginDropDepth - 1);
        if (!pluginDropDepth) setPluginDropActive(false);
    });
    overlay.addEventListener('dragover', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        event.stopPropagation();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
        setPluginDropActive(true);
    });
    overlay.addEventListener('drop', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        event.stopPropagation();
        pluginDropDepth = 0;
        setPluginDropActive(false);
        const files = Array.prototype.slice.call(event.dataTransfer.files || []);
        installDroppedFiles(files);
    });
    modal.addEventListener('drop', function (event) {
        if (!hasDraggedFiles(event)) return;
        event.preventDefault();
        pluginDropDepth = 0;
        setPluginDropActive(false);
    });
    modal.addEventListener('dragend', function () {
        pluginDropDepth = 0;
        setPluginDropActive(false);
    });
}
function ensureInstallerModalUi() {
    const modal = document.getElementById('plugin-manager-modal');
    if (!modal) return false;
    bindPluginDrop(modal);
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
    pluginInstallerRecords = readInstalledPluginRecords();
    watchInstallerModalUi();
    const ready = window.modulesReadyPromise || Promise.resolve();
    ready.then(bootInstalledPlugins, bootInstalledPlugins);
}
window.PluginInstaller = {
    version: pluginInstallerVersion,
    init: initPluginInstaller,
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
