const pluginPanelVersion = '1.0';
window.pluginPanelVersion = pluginPanelVersion;
const pluginPanelDomTemplates = {
    '#settings-module-plugins': `        <button id="plugin-manager-button" class="flex items-center justify-between w-full px-4 py-3 text-gray-700 dark:text-dark-muted hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-all duration-200 rounded-lg">
            <span class="flex items-center">
                <i class="fa-solid fa-puzzle-piece w-5 mr-2"></i>
                <span data-i18n="pluginManagerOpen"></span>
            </span>
            <i class="fa-solid fa-chevron-right text-xs"></i>
        </button>`,
    '#module-dom-root': `        <div id="plugin-manager-modal" data-no-autofocus="true" class="fixed inset-0 flex items-center justify-center bg-black/50 z-50 hidden" role="dialog" aria-labelledby="plugin-manager-modal-title" aria-modal="true">
            <div class="relative bg-gray-50 dark:bg-dark-surface rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto text-center shadow-xl transform transition-all duration-300 scale-95 opacity-0">
                <h2 id="plugin-manager-modal-title" class="text-2xl font-bold text-secondary dark:text-dark-text mb-4" data-i18n="pluginManagerSection"></h2>
                <div id="plugin-panel-list" class="flex flex-col gap-2 text-left"></div>
                <p class="text-xs text-gray-500 dark:text-dark-muted mt-3 text-left" data-i18n="pluginPanelHint"></p>
                <div class="flex justify-center mt-6">
                    <button id="close-plugin-manager-button" class="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-md text-sm transition-colors flex items-center justify-center gap-2 w-[100px]"><i class="fa-solid fa-check"></i><span data-i18n="done"></span></button>
                </div>
                <button id="close-plugin-manager-x" class="text-secondary/60 hover:text-secondary focus:outline-none absolute top-3 right-3 text-xl dark:text-dark-muted dark:hover:text-white">
                    <i class="fa-solid fa-times"></i>
                </button>
            </div>
        </div>`
};
let pluginPanelBound = false;
function getPluginVersion(item) {
    const ex = window[item.export] || window[item.name];
    return ex && ex.version ? String(ex.version) : '';
}
function getPluginStatusKey(item) {
    if (!item.enabled) return 'pluginStatusDisabled';
    if (item.status === 'failed') return 'pluginStatusFailed';
    if (item.loaded) return 'pluginStatusLoaded';
    return 'pluginStatusPending';
}
function getPluginDisplayName(item) {
    const section = item.settingsSection;
    if (section) {
        if (section.titleKey && window.i18n) {
            const translated = window.i18n.t(section.titleKey);
            if (translated && translated !== '[' + section.titleKey + ']') return translated;
        }
        if (section.title) return section.title;
    }
    return item.displayName || item.name;
}
function createPluginRow(item) {
    const row = document.createElement('div');
    row.className = 'flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700';
    row.dataset.pluginName = item.name;
    const info = document.createElement('div');
    info.className = 'flex flex-col text-left min-w-0';
    const nameNode = document.createElement('span');
    nameNode.className = 'text-gray-700 dark:text-dark-muted truncate';
    nameNode.textContent = getPluginDisplayName(item);
    info.appendChild(nameNode);
    const metaNode = document.createElement('span');
    metaNode.className = 'text-xs text-gray-500 dark:text-dark-muted mt-0.5';
    const version = getPluginVersion(item);
    const statusKey = getPluginStatusKey(item);
    metaNode.setAttribute('data-plugin-status', statusKey);
    if (version) {
        const versionNode = document.createElement('span');
        versionNode.textContent = 'v' + version + ' · ';
        metaNode.appendChild(versionNode);
    }
    const statusNode = document.createElement('span');
    statusNode.setAttribute('data-i18n', statusKey);
    statusNode.textContent = window.i18n.t(statusKey);
    metaNode.appendChild(statusNode);
    info.appendChild(metaNode);
    row.appendChild(info);
    const toggleLabel = document.createElement('label');
    toggleLabel.className = 'relative inline-flex items-center cursor-pointer flex-shrink-0';
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.className = 'sr-only peer';
    toggle.checked = !!item.enabled;
    toggle.dataset.pluginToggle = item.name;
    const track = document.createElement('div');
    track.className = 'w-11 h-6 bg-gray-300 dark:bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[\'\'] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary peer-checked:hover:bg-primary/90 transition-all duration-300 hover:shadow-md dark:hover:bg-gray-500 dark:hover:shadow-lg';
    toggle.addEventListener('change', function () {
        toggle.disabled = true;
        const task = toggle.checked
            ? window.PluginManager.enable(item.name)
            : Promise.resolve(window.PluginManager.disable(item.name));
        Promise.resolve(task).then(function () {
            renderPluginPanel();
            if (window.settingsDividers && typeof window.settingsDividers.refresh === 'function') {
                window.settingsDividers.refresh();
            }
        });
    });
    toggleLabel.appendChild(toggle);
    toggleLabel.appendChild(track);
    row.appendChild(toggleLabel);
    return row;
}
function renderPluginPanel() {
    const listNode = document.getElementById('plugin-panel-list');
    if (!listNode) return;
    const items = window.PluginManager && typeof window.PluginManager.list === 'function'
        ? window.PluginManager.list()
        : [];
    listNode.textContent = '';
    if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'px-2 py-3 text-sm text-gray-500 dark:text-dark-muted text-center';
        empty.setAttribute('data-i18n', 'pluginPanelEmpty');
        empty.textContent = window.i18n.t('pluginPanelEmpty');
        listNode.appendChild(empty);
        return;
    }
    items.forEach(function (item) {
        listNode.appendChild(createPluginRow(item));
    });
}
function openPluginManagerModal() {
    renderPluginPanel();
    if (typeof window.showModal === 'function') {
        window.showModal('plugin-manager-modal');
        return;
    }
    const modal = document.getElementById('plugin-manager-modal');
    if (modal) modal.classList.remove('hidden');
}
function closePluginManagerModal() {
    if (typeof window.hideModal === 'function') {
        window.hideModal('plugin-manager-modal');
        return;
    }
    const modal = document.getElementById('plugin-manager-modal');
    if (modal) modal.classList.add('hidden');
}
function initPluginPanel() {
    renderPluginPanel();
    const openButton = document.getElementById('plugin-manager-button');
    const closeButton = document.getElementById('close-plugin-manager-button');
    const closeX = document.getElementById('close-plugin-manager-x');
    const modal = document.getElementById('plugin-manager-modal');
    if (closeX && window.i18n) closeX.setAttribute('aria-label', window.i18n.t('pluginPanelClose'));
    if (!pluginPanelBound && openButton) {
        pluginPanelBound = true;
        openButton.addEventListener('click', openPluginManagerModal);
        if (closeButton) closeButton.addEventListener('click', closePluginManagerModal);
        if (closeX) closeX.addEventListener('click', closePluginManagerModal);
        if (modal) {
            modal.addEventListener('click', function (event) {
                if (event.target === modal) closePluginManagerModal();
            });
        }
        if (typeof window.registerModuleModal === 'function') {
            window.registerModuleModal('plugin-manager-modal', {
                isOpen: function (node) {
                    return !node.classList.contains('hidden');
                },
                close: closePluginManagerModal,
                lockScroll: true,
                blocksMove: true
            });
        }
        if (window.ModuleHooks) {
            window.ModuleHooks.on('plugin:enabled', renderPluginPanel);
            window.ModuleHooks.on('plugin:disabled', renderPluginPanel);
        }
        window.addEventListener('module:plugin-registered', renderPluginPanel);
        window.addEventListener('module:manifest-loaded', renderPluginPanel);
    }
}
window.pluginPanel = {
    version: pluginPanelVersion,
    domTemplates: pluginPanelDomTemplates,
    init: initPluginPanel,
    render: renderPluginPanel,
    open: openPluginManagerModal,
    close: closePluginManagerModal,
    domMode: 'unified',
    isDomReady: function () {
        return !!document.getElementById('plugin-manager-button')
            && !!document.getElementById('plugin-panel-list');
    }
};
