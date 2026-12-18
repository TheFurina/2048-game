const moduleBridgeVersion = '1.5';
window.moduleBridgeVersion = moduleBridgeVersion;
(function () {
    'use strict';
    window.__detectLoadingLang = function () {
        var lang = 'auto';
        try {
            lang = localStorage.getItem(window.SETTING_PREFIX + 'language') || 'auto';
        } catch (e) {}
        if (lang === 'auto') {
            var browserLang = (navigator.language || navigator.userLanguage || '').split('-')[0];
            if (browserLang === 'en') lang = 'en';
            else if (browserLang === 'ja') lang = 'ja';
            else lang = 'zh';
        }
        return lang;
    };
    window.__loadingErrorTexts = {
        zh: {
            title: '资源加载失败',
            detail: '请检查网络连接后刷新页面',
            loaderDetail: '模块加载器加载失败，请检查网络连接后刷新页面',
            reload: '重新加载'
        },
        en: {
            title: 'Failed to load resources',
            detail: 'Check your network connection and refresh the page',
            loaderDetail: 'The module loader failed to load. Check your network and refresh the page',
            reload: 'Reload'
        },
        ja: {
            title: 'リソースの読み込みに失敗しました',
            detail: 'ネットワーク接続を確認してページを更新してください',
            loaderDetail: 'モジュールローダーの読み込みに失敗しました。ネットワーク接続を確認してページを更新してください',
            reload: '再読み込み'
        }
    };
    window.__getLoadingErrorTexts = function () {
        var lang = window.__detectLoadingLang();
        var fallback = window.__loadingErrorTexts[lang] || window.__loadingErrorTexts.zh;
        if (window.i18n && typeof window.i18n.t === 'function') {
            var pick = function (key, value) {
                var translated = window.i18n.t(key);
                return translated && translated !== key ? translated : value;
            };
            return {
                title: pick('loadingFailed', fallback.title),
                detail: pick('loadingFailedDetail', fallback.detail),
                loaderDetail: pick('moduleLoaderFailedDetail', fallback.loaderDetail),
                reload: pick('reloadPage', fallback.reload)
            };
        }
        return fallback;
    };
    if (typeof ModuleLoader === 'undefined' || !window.moduleLoaderModuleLoaded) {
        window.modulesReadyPromise = Promise.reject(new Error('Module loader failed to load'));
        window.coreModulesReadyPromise = window.modulesReadyPromise;
        return;
    }
    var modalHooks = {};
    var DEFAULT_KEY_BINDINGS = {
        up: 'w',
        down: 's',
        left: 'a',
        right: 'd',
        pause: 'p',
        undo: 'z',
        restart: 'r',
        newGame: 'n',
        endless: 'e',
        grid: 'g',
        aiAnalyze: 'l',
        aiAutoPlay: 't'
    };
    function moduleMissingAlert(key) {
        alert(window.i18n && typeof window.i18n.t === 'function' ? window.i18n.t(key) : key);
    }
    function resolveDefaultAction(key) {
        var actions = Object.keys(DEFAULT_KEY_BINDINGS);
        for (var i = 0; i < actions.length; i++) {
            if (DEFAULT_KEY_BINDINGS[actions[i]] === key) return actions[i];
        }
        return null;
    }
    function registerModuleFallbacks() {
        ModuleLoader.registerFallback('dataTransfer', {
            exportGameData: function() { moduleMissingAlert('dataTransferModuleMissing'); },
            importGameData: function() { moduleMissingAlert('dataTransferModuleMissing'); },
            exportGameDataAsLink: function() { moduleMissingAlert('dataTransferModuleMissing'); },
            exportGameDataAsFile: function() { moduleMissingAlert('dataTransferModuleMissing'); },
            copyDataToClipboard: function() { moduleMissingAlert('dataTransferModuleMissing'); },
            isDomReady: function() { return false; },
            domTemplates: {}
        });
        ModuleLoader.registerFallback('customSelect', {
            init: function() {},
            isDomReady: function() { return true; }
        });
        ModuleLoader.registerFallback('customTheme', {
            setupThemeCustomizer: function() { moduleMissingAlert('customThemeModuleMissing'); },
            loadCustomTheme: function() { moduleMissingAlert('customThemeModuleMissing'); },
            resetCustomTheme: function() { moduleMissingAlert('customThemeModuleMissing'); },
            isDomReady: function() { return false; },
            domTemplates: {}
        });
        ModuleLoader.registerFallback('aiRequest', {
            getConfig: function() { return { baseUrl: 'https://api.openai.com/v1', apiKey: '', model: 'gpt-4o-mini', temperature: 0.7, maxTokens: 500 }; },
            saveConfig: function() { return false; },
            validateConfig: function() { return []; },
            sendRequest: function() { return { success: false, error: 'aiApiModuleMissing' }; },
            setupSettings: function() {},
            isDomReady: function() { return false; },
            domTemplates: {}
        });
        ModuleLoader.registerFallback('aiAnalysis', {
            setupAiAnalysis: function() {},
            analyzeGameState: function() { moduleMissingAlert('aiAnalysisModuleMissing'); },
            requestGameAnalysis: function() {},
            isDomReady: function() { return false; },
            domTemplates: {}
        });
        ModuleLoader.registerFallback('aiAutoPlay', {
            init: function() {},
            isActive: function() { return false; },
            stop: function() {},
            resumeForGame: function() {},
            isDomReady: function() { return false; }
        });
        ModuleLoader.registerFallback('webrtcSync', {
            init: function() { console.warn('WebRTC sync module not found. Please ensure features/webrtc-sync.js file exists.'); },
            isDomReady: function() { return false; },
            domTemplates: {}
        });
        ModuleLoader.registerFallback('keybindings', {
            resolveAction: resolveDefaultAction,
            isCapturing: function() { return false; },
            reset: function() {},
            render: function() {},
            isDomReady: function() { return false; },
            domTemplates: {}
        });
        ModuleLoader.registerFallback('fullscreenMode', {
            init: function() {},
            isDomReady: function() { return false; }
        });
        ModuleLoader.registerFallback('i18n', {
            t: function(key) { return key; },
            init: function() {},
            isDomReady: function() { return true; }
        });
    }
    function exposeModuleGlobals() {
        var mappings = [
            ['dataTransfer', ['exportGameData', 'importGameData', 'exportGameDataAsLink', 'exportGameDataAsFile', 'copyDataToClipboard']],
            ['customTheme', ['setupThemeCustomizer', 'loadCustomTheme', 'resetCustomTheme']],
            ['aiAnalysis', ['setupAiAnalysis', 'analyzeGameState', 'requestGameAnalysis']],
            ['aiRequest', ['setupAiRequestSettings']]
        ];
        mappings.forEach(function (pair) {
            var source = window[pair[0]];
            if (!source) return;
            pair[1].forEach(function (fn) {
                if (typeof window[fn] !== 'function' && typeof source[fn] === 'function') {
                    window[fn] = source[fn];
                }
            });
        });
        if (typeof window.setupAiRequestSettings !== 'function' && window.aiRequest && typeof window.aiRequest.setupSettings === 'function') {
            window.setupAiRequestSettings = window.aiRequest.setupSettings;
        }
    }
    function ensureLoadingOverlay() {
        var overlay = document.getElementById('module-loading-overlay');
        if (overlay) return overlay;
        overlay = document.createElement('div');
        overlay.id = 'module-loading-overlay';
        overlay.className = 'fixed inset-0 z-[9998] hidden items-center justify-center bg-black/30 dark:bg-black/50';
        overlay.setAttribute('aria-live', 'polite');
        overlay.innerHTML = '<div class="flex items-center gap-3 rounded-lg bg-white/95 dark:bg-dark-surface/95 px-5 py-4 shadow-xl"><div class="loading-spinner"></div><span class="text-secondary/80 dark:text-dark-muted text-base font-medium"></span></div>';
        document.body.appendChild(overlay);
        return overlay;
    }
    var moduleLoadingCount = 0;
    function showModuleLoading() {
        if (document.getElementById('loading-screen')) return;
        moduleLoadingCount++;
        if (moduleLoadingCount !== 1) return;
        var overlay = ensureLoadingOverlay();
        var label = overlay.querySelector('span');
        if (label) {
            label.textContent = window.i18n && typeof window.i18n.t === 'function' ? window.i18n.t('moduleLoading') : '正在加载模块...';
        }
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
    }
    function hideModuleLoading() {
        if (moduleLoadingCount === 0) return Promise.resolve();
        moduleLoadingCount = Math.max(0, moduleLoadingCount - 1);
        if (moduleLoadingCount > 0) return Promise.resolve();
        var overlay = document.getElementById('module-loading-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
            overlay.classList.remove('flex');
        }
        return Promise.resolve();
    }
    function ensureModules(names) {
        if (typeof names === 'string') names = [names];
        if (!Array.isArray(names) || names.length === 0) return Promise.resolve([]);
        if (typeof ModuleLoader === 'undefined' || typeof ModuleLoader.loadOnDemand !== 'function') {
            return Promise.reject(new Error('ModuleLoader on-demand loading is unavailable'));
        }
        var pendingModules = names.filter(function (name) {
            if (name === 'customTheme') return window.customThemeLoaded !== true;
            return typeof window[name] === 'undefined';
        });
        var loadingShown = false;
        if (pendingModules.length > 0) {
            showModuleLoading();
            loadingShown = true;
        }
        return Promise.all(names.map(function (name) {
            return ModuleLoader.loadOnDemand(name).catch(function (error) {
                console.warn('[2048] Optional module failed to load: ' + name, error);
                return null;
            });
        })).then(function (result) {
            exposeModuleGlobals();
            if (window.customSelect && typeof window.customSelect.init === 'function') {
                try {
                    window.customSelect.init();
                } catch (error) {
                    ensureNativeSelectFallback();
                }
            }
            ensureNativeSelectFallback();
            if (!loadingShown) return result;
            return hideModuleLoading().then(function () {
                return result;
            });
        }, function (error) {
            if (!loadingShown) throw error;
            return hideModuleLoading().then(function () {
                throw error;
            });
        });
    }
    window.ensureModules = ensureModules;
    function getGameSnapshot() {
        var state = window.gameState || {};
        var grid = Array.isArray(state.grid) ? state.grid : [];
        return {
            grid: grid.map(function (row) {
                return Array.isArray(row) ? row.map(function (cell) { return cell ? cell.value : 0; }) : [];
            }),
            score: state.score || 0,
            bestScore: state.bestScore || 0,
            gridRows: state.gridRows || grid.length,
            gridCols: state.gridCols || (grid[0] ? grid[0].length : 0),
            difficulty: state.difficulty || null,
            isEndlessMode: !!state.isEndlessMode,
            gameOver: !!state.gameOver,
            gameWon: !!state.gameWon,
            canUndo: Array.isArray(state.history) && state.history.length > 0
        };
    }
    function getAiModule() {
        if (window.aiRequest && typeof window.aiRequest.sendRequest === 'function') {
            return Promise.resolve(window.aiRequest);
        }
        return ensureModules(['aiRequest']).then(function () {
            if (window.aiRequest && typeof window.aiRequest.sendRequest === 'function') return window.aiRequest;
            return null;
        });
    }
    function aiUnavailableResult() {
        return {
            success: false,
            error: 'aiApiModuleMissing'
        };
    }
    function normalizePluginAiOptions(options) {
        return options && typeof options === 'object' ? options : {};
    }
    var pluginAi = {
        ready: function () {
            return getAiModule().then(function (ai) { return !!ai; });
        },
        getStatus: function () {
            if (window.aiRequest && typeof window.aiRequest.getStatus === 'function') {
                return Object.assign({ loaded: true }, window.aiRequest.getStatus());
            }
            return {
                loaded: false,
                configured: null,
                errors: [],
                model: null,
                baseUrl: null,
                hasApiKey: null
            };
        },
        getConfig: function () {
            if (window.aiRequest && typeof window.aiRequest.getConfig === 'function') {
                return window.aiRequest.getConfig();
            }
            return null;
        },
        chat: function (messages, options) {
            return getAiModule().then(function (ai) {
                if (!ai) return aiUnavailableResult();
                return ai.sendRequest(messages, null, normalizePluginAiOptions(options));
            });
        },
        ask: function (prompt, options) {
            return getAiModule().then(function (ai) {
                if (!ai) return aiUnavailableResult();
                return ai.ask(prompt, normalizePluginAiOptions(options));
            });
        },
        analyze: function (options) {
            var requestOptions = normalizePluginAiOptions(options);
            return getAiModule().then(function (ai) {
                if (!ai) return { success: false, error: 'aiApiModuleMissing' };
                return ensureModules(['aiAnalysis']);
            }).then(function (loaded) {
                if (!loaded || !window.aiAnalysis || typeof window.aiAnalysis.requestGameAnalysis !== 'function') {
                    return { success: false, error: 'aiAnalysisModuleMissing' };
                }
                var language = window.i18n && typeof window.i18n.getLang === 'function'
                    ? window.i18n.getLang()
                    : 'zh';
                var state = window.gameState;
                if (!state) return { success: false, error: 'gameStateUnavailable' };
                return window.aiAnalysis.requestGameAnalysis(state, language, {
                    bestMoveOnly: requestOptions.bestMoveOnly === true
                }).then(function (result) {
                    if (!result || !result.success) return result;
                    var data = result.data || {};
                    return {
                        success: true,
                        analysis: data,
                        bestMove: data.bestMove || null,
                        rawAnalysis: result.rawMessage || '',
                        usage: result.usage || null
                    };
                });
            });
        }
    };
    var gameAPI = {
        version: '1.0',
        ai: pluginAi,
        getGameState: getGameSnapshot
    };
    window.GameAPI = gameAPI;
    window.pluginAPI = gameAPI;
    function getModulePreloadList() {
        var preload = [];
        try {
            if (localStorage.getItem('2048-setting-theme') === 'custom') preload.push('customTheme');
        } catch (e) {}
        if (window.location.hash.indexOf('#data=') === 0) preload.push('dataTransfer');
        return preload;
    }
    window.getModulePreloadList = getModulePreloadList;
    function ensureAnchorModules(anchor, eventName) {
        return ensureModules(ModuleLoader.getLoadOnModules(anchor, eventName));
    }
    function ensureSettingsModules() {
        return ensureAnchorModules('settings', 'click');
    }
    window.ensureSettingsModules = ensureSettingsModules;
    function resolveSectionOrder(section) {
        if (!section || section.order === undefined || section.order === null || section.order === '') return 90;
        var order = Number(section.order);
        return Number.isFinite(order) ? order : 90;
    }
    function createSettingsSection(section, entry) {
        var category = document.createElement('div');
        category.className = 'setting-category';
        category.dataset.settingsSection = section.id;
        category.dataset.settingsOrder = String(resolveSectionOrder(section));
        var title = document.createElement('h3');
        title.className = 'text-base font-semibold text-secondary mb-2 text-left category-title flex items-center';
        if (section.icon) {
            var icon = document.createElement('i');
            var iconClasses = String(section.icon);
            if (iconClasses.indexOf('fa-solid') === -1 && iconClasses.indexOf('fa-regular') === -1 && iconClasses.indexOf('fa-brands') === -1) {
                iconClasses = 'fa-solid ' + iconClasses;
            }
            icon.className = iconClasses + ' mr-2';
            title.appendChild(icon);
        }
        var label = document.createElement('span');
        if (section.titleKey) label.setAttribute('data-i18n', section.titleKey);
        else if (section.title) label.textContent = section.title;
        else if (entry && entry.displayName) label.textContent = String(entry.displayName);
        title.appendChild(label);
        category.appendChild(title);
        var card = document.createElement('div');
        card.className = 'bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-2 shadow-sm';
        var mount = document.createElement('div');
        mount.id = 'settings-module-' + section.id;
        card.appendChild(mount);
        category.appendChild(card);
        return category;
    }
    function ensureModuleSections(entries) {
        var modal = document.getElementById('settings-modal');
        if (!modal) return;
        var container = modal.querySelector('.flex.flex-col.gap-3');
        if (!container) return;
        var anchor = document.getElementById('version-info');
        var seen = {};
        var sections = [];
        (entries || []).forEach(function (entry) {
            var section = entry && entry.settingsSection;
            if (!section || typeof section !== 'object' || !section.id || seen[section.id]) return;
            seen[section.id] = true;
            sections.push({ section: section, entry: entry });
        });
        sections.sort(function (a, b) {
            return resolveSectionOrder(a.section) - resolveSectionOrder(b.section);
        });
        sections.forEach(function (item) {
            var section = item.section;
            if (document.getElementById('settings-module-' + section.id)) return;
            var category = createSettingsSection(section, item.entry);
            if (ModuleLoader && typeof ModuleLoader.isPluginDisabled === 'function' && ModuleLoader.isPluginDisabled(item.entry.name)) {
                category.classList.add('hidden');
            }
            if (anchor && anchor.parentNode === container) container.insertBefore(category, anchor);
            else container.appendChild(category);
        });
        reorderSettingsSections();
    }
    function reorderSettingsSections() {
        var modal = document.getElementById('settings-modal');
        if (!modal) return;
        var container = modal.querySelector('.flex.flex-col.gap-3');
        if (!container) return;
        var categories = [];
        var anchor = null;
        Array.prototype.forEach.call(container.children, function (child) {
            if (child.classList.contains('setting-category')) {
                categories.push(child);
            } else if (!anchor) {
                anchor = child;
            }
        });
        if (categories.length < 2) return;
        categories.sort(function (a, b) {
            return (Number(a.dataset.settingsOrder) || 0) - (Number(b.dataset.settingsOrder) || 0);
        });
        categories.forEach(function (category) {
            if (anchor && anchor.parentNode === container) container.insertBefore(category, anchor);
            else container.appendChild(category);
        });
    }
    window.addEventListener('module:plugin-registered', function (event) {
        var entry = event && event.detail ? event.detail.entry : null;
        if (entry) ensureModuleSections([entry]);
    });
    window.addEventListener('module:manifest-loaded', function (event) {
        var detail = event && event.detail ? event.detail : null;
        if (detail && detail.entries) {
            ensureModuleSections(detail.entries);
            return;
        }
        if (ModuleLoader && typeof ModuleLoader.getManifestEntries === 'function') {
            ensureModuleSections(ModuleLoader.getManifestEntries());
        }
    });
    function ensureModuleDom() {
        if (!document.getElementById('module-dom-root')) {
            var root = document.createElement('div');
            root.id = 'module-dom-root';
            var main = document.querySelector('main') || document.body;
            main.appendChild(root);
        }
        ensureLoadingOverlay();
        var modal = document.getElementById('settings-modal');
        if (!modal) return;
        var themeToggle = document.getElementById('theme-toggle');
        if (!document.getElementById('settings-module-appearance')) {
            var appearanceCategory = themeToggle ? themeToggle.closest('.setting-category') : null;
            var appearanceCard = appearanceCategory ? appearanceCategory.lastElementChild : null;
            if (appearanceCard) {
                var appearanceMount = document.createElement('div');
                appearanceMount.id = 'settings-module-appearance';
                appearanceCard.appendChild(appearanceMount);
            }
        }
    }
    function ensureNativeSelectFallback() {
        if (window.customSelectReady) return;
        if (!window.__moduleLoadAllSettled) return;
        var wrappers = document.querySelectorAll('.custom-select');
        for (var i = 0; i < wrappers.length; i++) {
            var wrapper = wrappers[i];
            var parent = wrapper.parentElement;
            if (!parent) continue;
            var nativeSelect = parent.querySelector('select');
            if (!nativeSelect) continue;
            wrapper.dataset.nativeFallback = 'true';
            wrapper.style.display = 'none';
            nativeSelect.style.display = '';
        }
    }
    window.ensureNativeSelectFallback = ensureNativeSelectFallback;
    function bindPluginButtons() {
        var aiAnalysisButton = document.getElementById('ai-analysis-button');
        if (aiAnalysisButton && !aiAnalysisButton.dataset.moduleBound) {
            aiAnalysisButton.dataset.moduleBound = '1';
            aiAnalysisButton.addEventListener('click', function (event) {
                if (window.aiAnalysis) return;
                event.preventDefault();
                event.stopImmediatePropagation();
                ensureAnchorModules('ai-analysis', 'click').then(function () {
                    if (window.aiAnalysis) aiAnalysisButton.click();
                });
            }, true);
        }
    }
    var moduleActions = {
        aiAnalyze: {
            deps: ['aiRequest', 'aiAnalysis', 'aiAutoPlay'],
            isReady: function () { return typeof window.analyzeGameState === 'function'; },
            run: function () { if (typeof window.analyzeGameState === 'function') window.analyzeGameState(); }
        },
        aiAutoPlay: {
            deps: ['aiAutoPlay'],
            isReady: function () { return !!(window.aiAutoPlay && typeof window.aiAutoPlay.toggle === 'function'); },
            run: function () { if (window.aiAutoPlay && typeof window.aiAutoPlay.toggle === 'function') window.aiAutoPlay.toggle(); }
        }
    };
    function runModuleAction(action, event) {
        if (event && (event.ctrlKey || event.metaKey || event.altKey)) return false;
        var definition = moduleActions[action];
        if (!definition) return false;
        if (definition.isReady()) {
            definition.run();
            return true;
        }
        ensureModules(definition.deps).then(function () {
            if (definition.isReady()) definition.run();
        });
        return true;
    }
    window.runModuleAction = runModuleAction;
    if (window.ModuleHooks) {
        window.ModuleHooks.registerHook('input:action', function (ctx) {
            if (!ctx) return false;
            return runModuleAction(ctx.action, ctx.event);
        });
        window.ModuleHooks.registerHook('theme:apply', function (ctx) {
            if (!ctx || ctx.theme !== 'custom') return false;
            var earlyStyle = document.getElementById('early-custom-theme');
            if (earlyStyle) earlyStyle.remove();
            if (!ctx.silent) moduleMissingAlert('customThemeModuleMissing');
            return false;
        }, -100);
    }
    window.registerModuleModal = function (modalId, hooks) {
        modalHooks[modalId] = hooks || {};
    };
    window.getModuleModal = function (modalId) {
        return modalHooks[modalId] || null;
    };
    window.isBlockingModuleModalOpen = function () {
        var ids = Object.keys(modalHooks);
        for (var i = 0; i < ids.length; i++) {
            var hook = modalHooks[ids[i]];
            if (!hook || hook.blocksMove !== true || typeof hook.isOpen !== 'function') continue;
            var modal = document.getElementById(ids[i]);
            if (modal && hook.isOpen(modal)) return true;
        }
        return false;
    };
    registerModuleFallbacks();
    var resolveReady;
    var rejectReady;
    window.modulesReadyPromise = new Promise(function (resolve, reject) {
        resolveReady = resolve;
        rejectReady = reject;
    });
    window.coreModulesReadyPromise = typeof ModuleLoader.getCoreReady === 'function'
        ? ModuleLoader.getCoreReady()
        : window.modulesReadyPromise;
    function boot() {
        ensureModuleDom();
        ModuleLoader.loadAll().then(function () {
            exposeModuleGlobals();
            bindPluginButtons();
            ensureNativeSelectFallback();
            resolveReady();
        }).catch(function (error) {
            console.error('Module loading failed:', error);
            var requiredFailures = (error && error.failures) || (ModuleLoader && ModuleLoader.getRequiredFailures ? ModuleLoader.getRequiredFailures() : []);
            var detailMsg = requiredFailures && requiredFailures.length
                ? requiredFailures.map(function (f) { return f.name + ': ' + (f.error || f.reason); }).join('; ')
                : (error && error.message ? error.message : '');
            if (detailMsg && error) {
                try { error.message = error.message + ' [' + detailMsg + ']'; } catch (e) {}
            }
            var show = function () {
                if (typeof window.__showLoadingFailure !== 'function') return;
                var text = window.__getLoadingFailureTexts();
                window.__showLoadingFailure(text.detail + (detailMsg ? ' (' + detailMsg + ')' : ''));
            };
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', show);
            } else {
                show();
            }
            rejectReady(error);
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }
})();
