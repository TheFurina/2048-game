const customThemeBootVersion = '1.3';
window.customThemeBootVersion = customThemeBootVersion;
(function() {
    function opVal(values, longKey, shortKey) {
        if (values[longKey] !== undefined) return values[longKey];
        return values[shortKey];
    }
    function op2hex(op) {
        var v = parseInt(op, 10);
        if (isNaN(v)) return 'ff';
        return Math.floor((Math.max(0, Math.min(100, v)) / 100) * 255).toString(16).padStart(2, '0');
    }
    function parseHexColor(color) {
        var hex = String(color == null ? '' : color).trim();
        if (hex.charAt(0) !== '#') hex = '#' + hex;
        if (/^#[0-9A-Fa-f]{3}$/.test(hex)) {
            hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
        }
        if (/^#[0-9A-Fa-f]{6}$/.test(hex)) return { rgb: hex, alpha: 1 };
        if (/^#[0-9A-Fa-f]{8}$/.test(hex)) return { rgb: hex.slice(0, 7), alpha: parseInt(hex.slice(7, 9), 16) / 255 };
        return { rgb: '#000000', alpha: 1 };
    }
    function composeColor(hex, opacityPercent) {
        var parsed = parseHexColor(hex);
        var slider = 1;
        if (opacityPercent !== undefined && opacityPercent !== null && opacityPercent !== '') {
            var n = Number(opacityPercent);
            if (!isNaN(n)) slider = Math.max(0, Math.min(100, n)) / 100;
        }
        var alpha = Math.round(parsed.alpha * slider * 1000) / 1000;
        var r = parseInt(parsed.rgb.slice(1, 3), 16);
        var g = parseInt(parsed.rgb.slice(3, 5), 16);
        var b = parseInt(parsed.rgb.slice(5, 7), 16);
        return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
    }
    window.__customThemeBoot = {
        opVal: opVal,
        opacityToHex: op2hex,
        parseHexColor: parseHexColor,
        composeColor: composeColor
    };
    function getDefaultLoadingColors(isDark) {
        return isDark
            ? {
                bg: '#121212',
                title: '#e0e0e0',
                detail: '#9e9e9e',
                primary: '#ffb74d',
                text: '#9e9e9e',
                spinnerTrack: '#546e7a',
                spinnerTop: '#ffb74d',
                tiles: {
                    2: { bg: '#424242', text: '#e0e0e0' },
                    4: { bg: '#546e7a', text: '#e0e0e0' },
                    8: { bg: '#ff8a65', text: '#212121' },
                    16: { bg: '#ff7043', text: '#212121' }
                }
            }
            : {
                bg: '#faf8ef',
                title: '#8f7a66',
                detail: '#8f7a66',
                primary: '#faa31b',
                text: '#8f7a66',
                spinnerTrack: '#cdc1b4',
                spinnerTop: '#faa31b',
                tiles: {
                    2: { bg: '#eee4da', text: '#776e65' },
                    4: { bg: '#ede0c8', text: '#776e65' },
                    8: { bg: '#f2b179', text: '#f9f6f2' },
                    16: { bg: '#f59563', text: '#f9f6f2' }
                }
            };
    }
    window.__resolveLoadingTheme = function () {
        var theme = 'auto';
        var palette = 'auto';
        try {
            theme = localStorage.getItem('2048-setting-theme') || 'auto';
            palette = localStorage.getItem('2048-setting-custom-theme-palette') || 'auto';
        } catch (e) {}
        var prefersDark = false;
        try {
            prefersDark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
        } catch (e) {}
        var isDark = theme === 'dark' || (theme !== 'custom' && theme !== 'light' && prefersDark);
        var defaults = getDefaultLoadingColors(isDark);
        var colors = Object.assign({}, defaults);
        if (theme === 'custom') {
            if (palette === 'dark') isDark = true;
            else if (palette === 'light') isDark = false;
            else isDark = prefersDark;
            defaults = getDefaultLoadingColors(isDark);
            colors = Object.assign({}, defaults);
            var data = null;
            try {
                data = JSON.parse(localStorage.getItem('2048-setting-custom-theme') || 'null');
            } catch (e) {}
            var values = data ? (isDark ? (data.dark || data.light) : (data.light || data.dark)) : null;
            if (values) {
                var bgHex = values.bgColor || defaults.bg;
                var secHex = values.secondaryColor || defaults.title;
                var primHex = values.primaryColor || defaults.primary;
                var cellHex = values.cellEmptyColor || defaults.spinnerTrack;
                var bgOp = opVal(values, 'bgColorOpacity', 'bgOpacity');
                var secOp = opVal(values, 'secondaryColorOpacity', 'secondaryOpacity');
                var primOp = opVal(values, 'primaryColorOpacity', 'primaryOpacity');
                var cellOp = opVal(values, 'cellEmptyColorOpacity', 'cellEmptyOpacity');
                var secNum = parseInt(secOp, 10);
                if (isNaN(secNum)) secNum = 100;
                colors.bg = composeColor(bgHex, bgOp);
                colors.title = composeColor(secHex, secOp);
                colors.detail = composeColor(secHex, secOp);
                colors.primary = composeColor(primHex, primOp);
                colors.text = composeColor(secHex, Math.round(secNum * 0.8));
                colors.spinnerTrack = composeColor(cellHex, cellOp);
                colors.spinnerTop = composeColor(primHex, primOp);
                colors.tiles = {
                    2: { bg: values.tile2Bg || defaults.tiles[2].bg, text: values.tile2Text || defaults.tiles[2].text },
                    4: { bg: values.tile4Bg || defaults.tiles[4].bg, text: values.tile4Text || defaults.tiles[4].text },
                    8: { bg: values.tile8Bg || defaults.tiles[8].bg, text: values.tile8Text || defaults.tiles[8].text },
                    16: { bg: values.tile16Bg || defaults.tiles[16].bg, text: values.tile16Text || defaults.tiles[16].text }
                };
            }
        }
        return { dark: isDark, colors: colors };
    };
    try {
        var savedTheme = localStorage.getItem('2048-setting-theme') || 'auto';
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var isDark = false;
        if (savedTheme === 'dark') isDark = true;
        else if (savedTheme === 'light') isDark = false;
        else if (savedTheme === 'custom') {
            var palettePref = localStorage.getItem('2048-setting-custom-theme-palette') || 'auto';
            if (palettePref === 'dark') isDark = true;
            else if (palettePref === 'light') isDark = false;
            else isDark = prefersDark;
        }
        else isDark = prefersDark;
        if (isDark) document.documentElement.classList.add('dark');
        if (savedTheme === 'custom') {
            var raw = localStorage.getItem('2048-setting-custom-theme');
            if (raw) {
                var data = JSON.parse(raw);
                function buildThemeBlock(selector, values) {
                    var block = '';
                    if (!values) return block;
                    var bgOpacity = opVal(values, 'bgColorOpacity', 'bgOpacity');
                    var primaryOpacity = opVal(values, 'primaryColorOpacity', 'primaryOpacity');
                    var secondaryOpacity = opVal(values, 'secondaryColorOpacity', 'secondaryOpacity');
                    var gridOpacity = opVal(values, 'gridColorOpacity', 'gridOpacity');
                    var cellOpacity = opVal(values, 'cellEmptyColorOpacity', 'cellEmptyOpacity');
                    if (values.bgColor) {
                        block += selector + '{background-color:' + values.bgColor + op2hex(bgOpacity) + ' !important;}';
                        block += selector + ' .bg-bg{background-color:' + values.bgColor + op2hex(bgOpacity) + ' !important;}';
                    }
                    if (values.primaryColor) block += selector + ' .bg-primary{background-color:' + values.primaryColor + op2hex(primaryOpacity) + ' !important;}';
                    if (values.secondaryColor) {
                        block += selector + ' .text-secondary{color:' + values.secondaryColor + op2hex(secondaryOpacity) + ' !important;}';
                        block += selector + ' .text-secondary\\/80{color:' + values.secondaryColor + op2hex(Math.round(parseInt(secondaryOpacity) * 0.8)) + ' !important;}';
                        block += selector + ' .text-secondary\\/60{color:' + values.secondaryColor + op2hex(Math.round(parseInt(secondaryOpacity) * 0.6)) + ' !important;}';
                    }
                    if (values.gridColor) block += selector + ' .bg-grid{background-color:' + values.gridColor + op2hex(gridOpacity) + ' !important;}';
                    [2, 4, 8, 16].forEach(function(value) {
                        var bg = values['tile' + value + 'Bg'];
                        var text = values['tile' + value + 'Text'];
                        if (bg) block += selector + ' .loading-tile-' + value + '{background-color:' + bg + ' !important;}';
                        if (text) block += selector + ' .loading-tile-' + value + '{color:' + text + ' !important;}';
                    });
                    if (values.cellEmptyColor) block += selector + ' .loading-spinner{border-color:' + values.cellEmptyColor + op2hex(cellOpacity) + ' !important;}';
                    if (values.primaryColor) block += selector + ' .loading-spinner{border-top-color:' + values.primaryColor + op2hex(primaryOpacity) + ' !important;}';
                    return block;
                }
                var lightValues = data.light || data;
                var darkValues = data.dark || null;
                var css = buildThemeBlock('body.bg-bg', lightValues);
                css += buildThemeBlock('html.dark body.bg-bg', darkValues);
                if (css) {
                    var s = document.createElement('style');
                    s.id = 'early-custom-theme';
                    s.textContent = css;
                    document.head.appendChild(s);
                }
            }
        }
    } catch (e) {}
})();
