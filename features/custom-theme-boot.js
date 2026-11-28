const customThemeBootVersion = '1.2';
window.customThemeBootVersion = customThemeBootVersion;
(function() {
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
        var colors = isDark
            ? { bg: '#121212', title: '#e0e0e0', detail: '#9e9e9e', primary: '#ffb74d' }
            : { bg: '#faf8ef', title: '#8f7a66', detail: '#8f7a66', primary: '#faa31b' };
        if (theme === 'custom') {
            if (palette === 'dark') isDark = true;
            else if (palette === 'light') isDark = false;
            else isDark = prefersDark;
            var data = null;
            try {
                data = JSON.parse(localStorage.getItem('2048-setting-custom-theme') || 'null');
            } catch (e) {}
            var values = data ? (isDark ? (data.dark || data.light) : (data.light || data.dark)) : null;
            if (values) {
                colors = {
                    bg: values.bgColor || colors.bg,
                    title: values.secondaryColor || colors.title,
                    detail: values.secondaryColor || colors.detail,
                    primary: values.primaryColor || colors.primary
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
                function op2hex(op) {
                    var v = parseInt(op, 10);
                    if (isNaN(v)) return 'ff';
                    return Math.floor((v / 100) * 255).toString(16).padStart(2, '0');
                }
                function opVal(values, longKey, shortKey) {
                    if (values[longKey] !== undefined) return values[longKey];
                    return values[shortKey];
                }
                function buildThemeBlock(selector, values) {
                    var block = '';
                    if (!values) return block;
                    var bgOpacity = opVal(values, 'bgColorOpacity', 'bgOpacity');
                    var primaryOpacity = opVal(values, 'primaryColorOpacity', 'primaryOpacity');
                    var secondaryOpacity = opVal(values, 'secondaryColorOpacity', 'secondaryOpacity');
                    var gridOpacity = opVal(values, 'gridColorOpacity', 'gridOpacity');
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
