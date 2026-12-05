const pluginManagerVersion = '1.1';
window.pluginManagerVersion = pluginManagerVersion;
(function () {
    'use strict';
    function getEntries() {
        if (!window.ModuleLoader || typeof ModuleLoader.getManifestEntries !== 'function') return [];
        return ModuleLoader.getManifestEntries();
    }
    function findEntry(name) {
        const entries = getEntries();
        for (let i = 0; i < entries.length; i++) {
            if (entries[i].name === name) return entries[i];
        }
        return null;
    }
    function getExport(entry) {
        if (!entry) return null;
        return window[entry.export] || window[entry.name] || null;
    }
    function callLifecycle(entry, hook) {
        const ex = getExport(entry);
        if (!ex || typeof ex[hook] !== 'function') return undefined;
        try {
            return ex[hook]();
        } catch (error) {
            console.warn('[PluginManager] "' + hook + '" failed for ' + entry.name, error);
            return undefined;
        }
    }
    function setSectionHidden(entry, hidden) {
        const sectionId = entry && entry.settingsSection ? entry.settingsSection.id : null;
        if (!sectionId) return;
        const mount = document.getElementById('settings-module-' + sectionId);
        const category = mount ? mount.closest('.setting-category') : null;
        if (category) category.classList.toggle('hidden', hidden);
    }
    function isThirdParty(entry) {
        return !!(entry && entry.kind === 'third-party');
    }
    function isEnabled(name) {
        const entry = findEntry(name);
        if (!isThirdParty(entry)) return false;
        return !ModuleLoader.isPluginDisabled(name);
    }
    function disable(name) {
        const entry = findEntry(name);
        if (!isThirdParty(entry)) {
            console.warn('[PluginManager] Only third-party plugins support disable: ' + name);
            return false;
        }
        callLifecycle(entry, 'onDisable');
        callLifecycle(entry, 'destroy');
        if (typeof ModuleLoader.removeDom === 'function') ModuleLoader.removeDom(name);
        setSectionHidden(entry, true);
        ModuleLoader.setPluginDisabled(name, true);
        if (window.ModuleHooks) window.ModuleHooks.emit('plugin:disabled', { name: name });
        return true;
    }
    function enable(name) {
        const entry = findEntry(name);
        if (!isThirdParty(entry)) {
            console.warn('[PluginManager] Only third-party plugins support enable: ' + name);
            return Promise.resolve(false);
        }
        ModuleLoader.setPluginDisabled(name, false);
        setSectionHidden(entry, false);
        const loaded = typeof ModuleLoader.isLoaded === 'function' && ModuleLoader.isLoaded(name);
        const task = loaded
            ? ModuleLoader.injectDom(name).then(function () {
                callLifecycle(entry, 'onEnable');
                return true;
            })
            : ModuleLoader.loadOnDemand(name, true).then(function () {
                return true;
            });
        return task.then(function (result) {
            if (window.ModuleHooks) window.ModuleHooks.emit('plugin:enabled', { name: name });
            return result;
        }).catch(function (error) {
            console.warn('[PluginManager] Failed to enable ' + name, error);
            return false;
        });
    }
    function list() {
        return getEntries().filter(isThirdParty).map(function (entry) {
            const enabled = !ModuleLoader.isPluginDisabled(entry.name);
            const loaded = typeof ModuleLoader.isLoaded === 'function' && ModuleLoader.isLoaded(entry.name);
            return {
                name: entry.name,
                displayName: entry.displayName || null,
                version: entry.version || null,
                export: entry.export,
                enabled: enabled,
                loaded: loaded,
                status: !enabled && !loaded ? 'disabled' : ModuleLoader.getStatus(entry.name),
                settingsSection: entry.settingsSection || null
            };
        });
    }
    function register(entry) {
        if (!window.ModuleLoader || typeof ModuleLoader.registerPlugin !== 'function') return null;
        return ModuleLoader.registerPlugin(entry);
    }
    function registerMany(entries) {
        if (!window.ModuleLoader || typeof ModuleLoader.registerPlugins !== 'function') return [];
        return ModuleLoader.registerPlugins(entries);
    }
    function refreshSections() {
        if (typeof window.settingsDividers === 'object' && window.settingsDividers && typeof window.settingsDividers.refresh === 'function') {
            window.settingsDividers.refresh();
        }
    }
    window.PluginManager = {
        version: pluginManagerVersion,
        list: list,
        enable: enable,
        disable: disable,
        register: register,
        registerMany: registerMany,
        isEnabled: isEnabled,
        refreshSections: refreshSections
    };
    window.pluginManagerModuleLoaded = true;
})();
