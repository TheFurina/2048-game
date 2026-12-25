const storageSchemaVersion = '1.1';
window.storageSchemaVersion = storageSchemaVersion;
(function () {
    'use strict';
    function isObject(value) {
        return !!value && typeof value === 'object' && !Array.isArray(value);
    }
    function parse(raw) {
        if (typeof raw !== 'string' || raw.trim() === '') {
            return { ok: false, reason: 'empty', data: null };
        }
        let data;
        try {
            data = JSON.parse(raw);
        } catch (e) {
            return { ok: false, reason: 'parse', data: null, error: e };
        }
        if (!isObject(data)) {
            return { ok: false, reason: 'shape', data: null };
        }
        return { ok: true, data: data };
    }
    function read(key) {
        let raw = null;
        try {
            raw = localStorage.getItem(key);
        } catch (e) {
            return { ok: false, reason: 'unavailable', data: null, error: e };
        }
        if (raw === null) {
            return { ok: false, reason: 'missing', data: null };
        }
        return parse(raw);
    }
    function write(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }
    function localize(key, params) {
        try {
            if (window.i18n && typeof window.i18n.t === 'function') {
                const text = window.i18n.t(key, params || {});
                if (text) return text;
            }
        } catch (e) {}
        return key;
    }
    function notifySaveCorrupted() {
        try {
            window.alert(localize('storageCorruptedTitle') + '\n\n' + localize('storageCorruptedText'));
        } catch (e) {}
    }
    window.StorageSchema = {
        version: storageSchemaVersion,
        read: read,
        write: write,
        notifySaveCorrupted: notifySaveCorrupted
    };
})();
