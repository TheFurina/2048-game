const storageSchemaVersion = '1.0';
window.storageSchemaVersion = storageSchemaVersion;
(function () {
    'use strict';
    const FORMAT_VERSION = 1;
    const VERSION_FIELD = 'formatVersion';
    function isObject(value) {
        return !!value && typeof value === 'object' && !Array.isArray(value);
    }
    function withFormatVersion(value) {
        if (!isObject(value)) return value;
        const result = {};
        Object.keys(value).forEach(function (key) {
            result[key] = value[key];
        });
        result[VERSION_FIELD] = FORMAT_VERSION;
        return result;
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
        if (data[VERSION_FIELD] === undefined) {
            return { ok: true, legacy: true, version: null, data: data };
        }
        const version = Number(data[VERSION_FIELD]);
        if (!Number.isFinite(version) || version < 1) {
            return { ok: false, reason: 'version', data: null };
        }
        if (version > FORMAT_VERSION) {
            return { ok: false, reason: 'future', version: version, data: null };
        }
        return { ok: true, legacy: false, version: version, data: data };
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
        localStorage.setItem(key, JSON.stringify(withFormatVersion(value)));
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
    function notifySaveCorrupted(reason, version) {
        let message = localize('storageCorruptedText');
        if (reason === 'future') {
            message = localize('storageVersionUnsupported', {
                version: version || '?',
                supported: FORMAT_VERSION
            });
        }
        try {
            window.alert(localize('storageCorruptedTitle') + '\n\n' + message);
        } catch (e) {}
    }
    window.StorageSchema = {
        version: storageSchemaVersion,
        FORMAT_VERSION: FORMAT_VERSION,
        VERSION_FIELD: VERSION_FIELD,
        read: read,
        write: write,
        notifySaveCorrupted: notifySaveCorrupted
    };
})();
