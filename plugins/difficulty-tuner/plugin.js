const difficultyTunerVersion = '1.0';
window.difficultyTunerVersion = difficultyTunerVersion;
const DIFFICULTY_TUNER_STORAGE_KEY = '2048-plugin-difficulty-tuner';
const DIFFICULTY_TUNER_LEVELS = ['easy', 'medium', 'hard'];
const difficultyTunerDomTemplates = {
    '#settings-module-difficultyTuner': `
        <div class="difficulty-tuner flex flex-col gap-3 px-2 py-2 text-left">
            <p class="text-xs text-gray-500 dark:text-dark-muted" data-i18n="difficultyTunerDesc"></p>
            <div class="flex flex-col gap-3">
                <div class="difficulty-tuner-level flex flex-wrap items-center justify-between gap-2">
                    <span class="text-sm text-gray-700 dark:text-dark-muted" data-i18n="easy"></span>
                    <div class="flex items-center gap-3">
                        <label class="flex items-center gap-1 text-xs text-gray-500 dark:text-dark-muted">
                            <span data-i18n="difficultyTunerFourChance"></span>
                            <input type="number" id="difficulty-tuner-easy-four" class="difficulty-tuner-input w-16 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs" min="0" max="100" step="1">
                            <span>%</span>
                        </label>
                        <label class="flex items-center gap-1 text-xs text-gray-500 dark:text-dark-muted">
                            <span data-i18n="difficultyTunerScoreMultiplier"></span>
                            <input type="number" id="difficulty-tuner-easy-multiplier" class="difficulty-tuner-input w-16 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs" min="0.1" max="10" step="0.1">
                            <span>×</span>
                        </label>
                    </div>
                </div>
                <div class="difficulty-tuner-level flex flex-wrap items-center justify-between gap-2">
                    <span class="text-sm text-gray-700 dark:text-dark-muted" data-i18n="medium"></span>
                    <div class="flex items-center gap-3">
                        <label class="flex items-center gap-1 text-xs text-gray-500 dark:text-dark-muted">
                            <span data-i18n="difficultyTunerFourChance"></span>
                            <input type="number" id="difficulty-tuner-medium-four" class="difficulty-tuner-input w-16 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs" min="0" max="100" step="1">
                            <span>%</span>
                        </label>
                        <label class="flex items-center gap-1 text-xs text-gray-500 dark:text-dark-muted">
                            <span data-i18n="difficultyTunerScoreMultiplier"></span>
                            <input type="number" id="difficulty-tuner-medium-multiplier" class="difficulty-tuner-input w-16 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs" min="0.1" max="10" step="0.1">
                            <span>×</span>
                        </label>
                    </div>
                </div>
                <div class="difficulty-tuner-level flex flex-wrap items-center justify-between gap-2">
                    <span class="text-sm text-gray-700 dark:text-dark-muted" data-i18n="hard"></span>
                    <div class="flex items-center gap-3">
                        <label class="flex items-center gap-1 text-xs text-gray-500 dark:text-dark-muted">
                            <span data-i18n="difficultyTunerFourChance"></span>
                            <input type="number" id="difficulty-tuner-hard-four" class="difficulty-tuner-input w-16 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs" min="0" max="100" step="1">
                            <span>%</span>
                        </label>
                        <label class="flex items-center gap-1 text-xs text-gray-500 dark:text-dark-muted">
                            <span data-i18n="difficultyTunerScoreMultiplier"></span>
                            <input type="number" id="difficulty-tuner-hard-multiplier" class="difficulty-tuner-input w-16 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs" min="0.1" max="10" step="0.1">
                            <span>×</span>
                        </label>
                    </div>
                </div>
            </div>
            <div class="flex items-center justify-between gap-2">
                <span id="difficulty-tuner-status" class="text-xs text-primary dark:text-dark-primary" role="status" aria-live="polite"></span>
                <button type="button" id="difficulty-tuner-reset" class="px-3 py-1 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-md text-xs transition-colors"><span data-i18n="reset"></span></button>
            </div>
        </div>`
};
let difficultyTunerBaseline = null;
let difficultyTunerBound = false;
let difficultyTunerHookBound = false;
function difficultyTunerGame() {
    try {
        if (typeof config !== 'undefined' && config && config.difficultySettings) return config;
    } catch (e) {}
    return window.gameConfig || null;
}
function clampDifficultyTunerNumber(value, min, max, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, number));
}
function captureDifficultyTunerBaseline() {
    if (difficultyTunerBaseline) return;
    const game = difficultyTunerGame();
    if (!game) return;
    const result = {};
    DIFFICULTY_TUNER_LEVELS.forEach(function (level) {
        const source = game.difficultySettings[level] || {};
        result[level] = {
            fourProbability: source.fourProbability,
            scoreMultiplier: source.scoreMultiplier
        };
    });
    difficultyTunerBaseline = result;
}
function readDifficultyTunerState() {
    if (window.StorageSchema && typeof window.StorageSchema.read === 'function') {
        const stored = window.StorageSchema.read(DIFFICULTY_TUNER_STORAGE_KEY);
        return stored.ok ? stored.data : null;
    }
    try {
        const raw = localStorage.getItem(DIFFICULTY_TUNER_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}
function saveDifficultyTunerState(overrides) {
    if (window.StorageSchema && typeof window.StorageSchema.write === 'function') {
        window.StorageSchema.write(DIFFICULTY_TUNER_STORAGE_KEY, overrides);
        return;
    }
    try {
        localStorage.setItem(DIFFICULTY_TUNER_STORAGE_KEY, JSON.stringify(overrides));
    } catch (e) {}
}
function normalizeDifficultyTunerState(data) {
    const result = {};
    if (!data || typeof data !== 'object') return result;
    DIFFICULTY_TUNER_LEVELS.forEach(function (level) {
        const source = data[level];
        if (!source || typeof source !== 'object') return;
        const entry = {};
        if (source.fourProbability !== undefined) {
            entry.fourProbability = clampDifficultyTunerNumber(source.fourProbability, 0, 1, 0.1);
        }
        if (source.scoreMultiplier !== undefined) {
            entry.scoreMultiplier = clampDifficultyTunerNumber(source.scoreMultiplier, 0.1, 10, 1);
        }
        if (Object.keys(entry).length) result[level] = entry;
    });
    return result;
}
function applyDifficultyTunerOverrides(overrides) {
    const game = difficultyTunerGame();
    if (!game) return;
    DIFFICULTY_TUNER_LEVELS.forEach(function (level) {
        const target = game.difficultySettings[level];
        const source = overrides[level];
        if (!target || !source) return;
        if (source.fourProbability !== undefined) target.fourProbability = source.fourProbability;
        if (source.scoreMultiplier !== undefined) target.scoreMultiplier = source.scoreMultiplier;
    });
}
function restoreDifficultyTunerBaseline() {
    const game = difficultyTunerGame();
    if (!game || !difficultyTunerBaseline) return;
    DIFFICULTY_TUNER_LEVELS.forEach(function (level) {
        const target = game.difficultySettings[level];
        const base = difficultyTunerBaseline[level];
        if (!target || !base) return;
        if (base.fourProbability !== undefined) target.fourProbability = base.fourProbability;
        if (base.scoreMultiplier !== undefined) target.scoreMultiplier = base.scoreMultiplier;
    });
}
function setDifficultyTunerStatus(key) {
    const status = document.getElementById('difficulty-tuner-status');
    if (!status) return;
    status.textContent = key && window.i18n ? window.i18n.t(key) : '';
}
function renderDifficultyTuner(overrides) {
    DIFFICULTY_TUNER_LEVELS.forEach(function (level) {
        const base = difficultyTunerBaseline ? difficultyTunerBaseline[level] : null;
        const current = Object.assign({}, base, overrides[level] || {});
        const fourInput = document.getElementById('difficulty-tuner-' + level + '-four');
        const multiplierInput = document.getElementById('difficulty-tuner-' + level + '-multiplier');
        if (fourInput) {
            fourInput.value = String(Math.round((Number(current.fourProbability) || 0) * 100));
        }
        if (multiplierInput) {
            multiplierInput.value = String(Number(current.scoreMultiplier) || 1);
        }
    });
}
function collectDifficultyTunerOverrides() {
    const result = {};
    DIFFICULTY_TUNER_LEVELS.forEach(function (level) {
        const fourInput = document.getElementById('difficulty-tuner-' + level + '-four');
        const multiplierInput = document.getElementById('difficulty-tuner-' + level + '-multiplier');
        const entry = {};
        if (fourInput) {
            entry.fourProbability = clampDifficultyTunerNumber(Number(fourInput.value) / 100, 0, 1, 0.1);
        }
        if (multiplierInput) {
            entry.scoreMultiplier = clampDifficultyTunerNumber(multiplierInput.value, 0.1, 10, 1);
        }
        result[level] = entry;
    });
    return result;
}
function handleDifficultyTunerChange() {
    const overrides = collectDifficultyTunerOverrides();
    saveDifficultyTunerState(overrides);
    applyDifficultyTunerOverrides(overrides);
    renderDifficultyTuner(overrides);
    setDifficultyTunerStatus('difficultyTunerApplied');
}
function handleDifficultyTunerReset() {
    try {
        localStorage.removeItem(DIFFICULTY_TUNER_STORAGE_KEY);
    } catch (e) {}
    restoreDifficultyTunerBaseline();
    renderDifficultyTuner({});
    setDifficultyTunerStatus('difficultyTunerResetDone');
}
function handleDifficultyTunerSettingsReset() {
    restoreDifficultyTunerBaseline();
    renderDifficultyTuner({});
    setDifficultyTunerStatus('');
}
function bindDifficultyTunerUi() {
    if (difficultyTunerBound) return;
    const mount = document.getElementById('settings-module-difficultyTuner');
    if (!mount) return;
    difficultyTunerBound = true;
    mount.addEventListener('change', handleDifficultyTunerChange);
    const resetButton = document.getElementById('difficulty-tuner-reset');
    if (resetButton) resetButton.addEventListener('click', handleDifficultyTunerReset);
}
function unbindDifficultyTunerUi() {
    const mount = document.getElementById('settings-module-difficultyTuner');
    if (mount) mount.removeEventListener('change', handleDifficultyTunerChange);
    const resetButton = document.getElementById('difficulty-tuner-reset');
    if (resetButton) resetButton.removeEventListener('click', handleDifficultyTunerReset);
    difficultyTunerBound = false;
}
function registerDifficultyTunerHooks() {
    if (difficultyTunerHookBound) return;
    if (!window.ModuleHooks || typeof window.ModuleHooks.on !== 'function') return;
    difficultyTunerHookBound = true;
    window.ModuleHooks.on('settings:reset', handleDifficultyTunerSettingsReset);
}
function setupDifficultyTuner() {
    captureDifficultyTunerBaseline();
    const overrides = normalizeDifficultyTunerState(readDifficultyTunerState());
    applyDifficultyTunerOverrides(overrides);
    renderDifficultyTuner(overrides);
    bindDifficultyTunerUi();
    registerDifficultyTunerHooks();
}
window.difficultyTuner = {
    version: difficultyTunerVersion,
    domTemplates: difficultyTunerDomTemplates,
    isDomReady: function () {
        return !!document.getElementById('difficulty-tuner-easy-four')
            && !!document.getElementById('difficulty-tuner-hard-multiplier')
            && !!document.getElementById('difficulty-tuner-reset');
    },
    init: setupDifficultyTuner,
    onEnable: setupDifficultyTuner,
    onDisable: function () {
        unbindDifficultyTunerUi();
        restoreDifficultyTunerBaseline();
    },
    destroy: function () {
        unbindDifficultyTunerUi();
    }
};
window.difficultyTunerModuleLoaded = true;
