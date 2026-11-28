const pluginInstallerVersion = '1.0';
window.pluginInstallerVersion = pluginInstallerVersion;
const PLUGIN_INSTALLER_STORAGE_KEY = '2048-installed-plugins';
const PLUGIN_INSTALLER_TOOLS_ID = 'plugin-install-tools';
const pluginInstallerToolsHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs text-gray-500 dark:text-dark-muted" data-i18n="pluginInstallHint"></span>
        <button type="button" id="plugin-install-button" class="px-3 py-1 bg-primary hover:bg-primary/90 text-white rounded-md text-xs transition-colors"><i class="fa-solid fa-file-arrow-up mr-1"></i><span data-i18n="pluginInstallButton"></span></button>
    </div>
    <input type="file" id="plugin-install-input" accept=".js,text/javascript" class="hidden">
    <div id="plugin-installed-list" class="flex flex-col gap-1"></div>
    <span id="plugin-install-status" class="text-xs text-primary dark:text-dark-primary" role="status" aria-live="polite"></span>`;
const pluginInstallerUrls = {};
let pluginInstallerRecords = [];
let pluginInstallerBound = false;
let pluginInstallerBooted = false;
let pluginInstallerObserver = null;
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
function renderInstalledPluginList() {
    const list = document.getElementById('plugin-installed-list');
    if (!list) return;
    list.innerHTML = '';
    const records = pluginInstallerRecords.length ? pluginInstallerRecords : readInstalledPluginRecords();
    records.forEach(function (record) {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between gap-2';
        const label = document.createElement('span');
        label.className = 'text-xs text-gray-600 dark:text-dark-muted truncate';
        const version = record.definition && record.definition.version ? record.definition.version : '';
        label.textContent = getInstalledPluginLabel(record) + (version ? ' v' + version : '');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'text-xs text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300';
        button.setAttribute('data-installed-plugin-uninstall', record.name);
        button.textContent = window.i18n ? window.i18n.t('pluginUninstallButton') : 'Uninstall';
        row.appendChild(label);
        row.appendChild(button);
        list.appendChild(row);
    });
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
    if (isPluginRegistered(definition.name)) {
        setInstallerStatus('pluginInstallDuplicate');
        return Promise.reject(new Error('duplicate'));
    }
    applyInstalledPluginAssets(definition);
    const records = readInstalledPluginRecords().filter(function (record) {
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
    if (window.ModuleLoader && typeof ModuleLoader.setPluginDisabled === 'function') {
        ModuleLoader.setPluginDisabled(definition.name, false);
    }
    window.ModuleLoader.registerPlugin(createInstalledPluginEntry(definition, url));
    renderInstalledPluginList();
    setInstallerStatus('pluginInstallSuccess', { name: definition.displayName || definition.name });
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
    writeInstalledPluginRecords(readInstalledPluginRecords().filter(function (item) {
        return item.name !== name;
    }));
    if (pluginInstallerUrls[name]) {
        URL.revokeObjectURL(pluginInstallerUrls[name]);
        delete pluginInstallerUrls[name];
    }
    if (window.ModuleLoader && typeof ModuleLoader.removeDom === 'function') {
        ModuleLoader.removeDom(name);
    }
    const sectionId = record.definition && record.definition.settingsSection ? record.definition.settingsSection.id : null;
    if (sectionId) {
        const mount = document.getElementById('settings-module-' + sectionId);
        const category = mount ? mount.closest('.setting-category') : null;
        if (category) category.remove();
    }
    try {
        delete window[name];
    } catch (e) {}
    renderInstalledPluginList();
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
    renderInstalledPluginList();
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
function handleInstalledListClick(event) {
    const target = event.target.closest('[data-installed-plugin-uninstall]');
    if (!target) return;
    uninstallPlugin(target.getAttribute('data-installed-plugin-uninstall'));
}
function bindPluginInstallerUi() {
    if (pluginInstallerBound) return;
    const button = document.getElementById('plugin-install-button');
    if (!button) return;
    pluginInstallerBound = true;
    button.addEventListener('click', handleInstallButtonClick);
    const input = document.getElementById('plugin-install-input');
    if (input) input.addEventListener('change', handleInstallInputChange);
    const list = document.getElementById('plugin-installed-list');
    if (list) list.addEventListener('click', handleInstalledListClick);
}
function ensureInstallerModalUi() {
    const modal = document.getElementById('plugin-manager-modal');
    if (!modal) return false;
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
    renderInstalledPluginList();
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
