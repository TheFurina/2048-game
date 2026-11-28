const settingsDividersVersion = '1.0';
window.settingsDividersVersion = settingsDividersVersion;
(function () {
    'use strict';
    const DIVIDER_CLASS = 'setting-divider';
    const GROUP_SELECTOR = '.setting-category > div, [id^="settings-module-"], [data-divider-group], .module-dom';
    let observer = null;
    let scheduled = false;
    let applying = false;
    function isDivider(element) {
        return !!(element.classList && element.classList.contains(DIVIDER_CLASS));
    }
    function hasVisibleContent(element) {
        if (isDivider(element)) return false;
        if (element.classList.contains('hidden')) return false;
        if (window.getComputedStyle(element).display === 'none') return false;
        if (!element.children.length) return element.textContent.trim().length > 0;
        for (let i = 0; i < element.children.length; i++) {
            if (hasVisibleContent(element.children[i])) return true;
        }
        return false;
    }
    function isHidden(element) {
        return !element || !hasVisibleContent(element);
    }
    function createDivider(item) {
        const style = (item.getAttribute('data-divider-style') || '').toLowerCase();
        const extraClass = item.getAttribute('data-divider-class') || '';
        const divider = document.createElement('div');
        divider.className = 'setting-divider border-b border-gray-200 dark:border-gray-700 my-3 mx-2';
        divider.setAttribute('aria-hidden', 'true');
        if (style === 'dashed') divider.style.borderTopStyle = 'dashed';
        else if (style === 'dotted') divider.style.borderTopStyle = 'dotted';
        else if (style === 'none') divider.classList.add('hidden');
        extraClass.split(/\s+/).forEach(function (name) {
            if (name) divider.classList.add(name);
        });
        return divider;
    }
    function applyGroup(group) {
        group.querySelectorAll(':scope > .' + DIVIDER_CLASS).forEach(function (divider) {
            divider.remove();
        });
        const items = [];
        Array.prototype.forEach.call(group.children, function (child) {
            if (!isDivider(child)) items.push(child);
        });
        let previousVisible = false;
        items.forEach(function (item, index) {
            if (index > 0 && previousVisible && !isHidden(item) && item.getAttribute('data-divider') !== 'none') {
                group.insertBefore(createDivider(item), item);
            }
            if (!isHidden(item)) previousVisible = true;
        });
    }
    function applyAll() {
        if (applying) return;
        const modal = document.getElementById('settings-modal');
        if (!modal) return;
        applying = true;
        if (observer) observer.disconnect();
        try {
            modal.querySelectorAll(GROUP_SELECTOR).forEach(applyGroup);
        } finally {
            if (observer) observe();
            applying = false;
        }
    }
    function schedule() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(function () {
            scheduled = false;
            applyAll();
        });
    }
    function observe() {
        const modal = document.getElementById('settings-modal');
        if (!modal) return;
        observer.observe(modal, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    function init() {
        if (!window.MutationObserver) {
            applyAll();
            return;
        }
        if (!observer) observer = new MutationObserver(schedule);
        observe();
        schedule();
    }
    window.settingsDividers = {
        version: settingsDividersVersion,
        init: init,
        refresh: applyAll,
        domMode: 'none',
        isDomReady: function () { return true; }
    };
})();
