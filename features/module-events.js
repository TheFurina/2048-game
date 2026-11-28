const moduleEventsVersion = '1.0';
window.moduleEventsVersion = moduleEventsVersion;
(function () {
    'use strict';
    const handlers = Object.create(null);
    const retained = Object.create(null);
    const hooks = Object.create(null);
    let hookOrder = 0;
    function warn(error) {
        if (window.console && typeof console.warn === 'function') {
            console.warn('[ModuleHooks]', error);
        }
    }
    function on(name, handler, options) {
        if (typeof name !== 'string' || typeof handler !== 'function') return function () {};
        if (!handlers[name]) handlers[name] = [];
        handlers[name].push(handler);
        if (options && options.replay && Object.prototype.hasOwnProperty.call(retained, name)) {
            try {
                handler(retained[name]);
            } catch (error) {
                warn(error);
            }
        }
        return function () {
            off(name, handler);
        };
    }
    function off(name, handler) {
        const list = handlers[name];
        if (!list) return;
        const index = list.indexOf(handler);
        if (index >= 0) list.splice(index, 1);
    }
    function emit(name, payload, options) {
        if (options && options.retain) retained[name] = payload;
        const list = handlers[name];
        if (!list || list.length === 0) return;
        list.slice().forEach(function (handler) {
            try {
                handler(payload);
            } catch (error) {
                warn(error);
            }
        });
    }
    function getLast(name) {
        return Object.prototype.hasOwnProperty.call(retained, name) ? retained[name] : undefined;
    }
    function registerHook(name, handler, priority) {
        if (typeof name !== 'string' || typeof handler !== 'function') return function () {};
        if (!hooks[name]) hooks[name] = [];
        const entry = {
            handler: handler,
            priority: typeof priority === 'number' ? priority : 0,
            order: hookOrder++
        };
        hooks[name].push(entry);
        hooks[name].sort(function (a, b) {
            if (b.priority !== a.priority) return b.priority - a.priority;
            return a.order - b.order;
        });
        return function () {
            const list = hooks[name];
            if (!list) return;
            const index = list.indexOf(entry);
            if (index >= 0) list.splice(index, 1);
        };
    }
    function invokeHook(name, ctx, fallback) {
        const list = hooks[name];
        if (!list || list.length === 0) return fallback;
        const snapshot = list.slice();
        for (let i = 0; i < snapshot.length; i++) {
            try {
                const result = snapshot[i].handler(ctx);
                if (result !== undefined) return result;
            } catch (error) {
                warn(error);
            }
        }
        return fallback;
    }
    function reduce(name, initial, ctx) {
        const list = hooks[name];
        let value = initial;
        if (!list || list.length === 0) return value;
        list.slice().forEach(function (entry) {
            try {
                const result = entry.handler(value, ctx);
                if (result !== undefined) value = result;
            } catch (error) {
                warn(error);
            }
        });
        return value;
    }
    function createScope() {
        const disposers = [];
        return {
            on: function (name, handler, options) {
                const dispose = on(name, handler, options);
                disposers.push(dispose);
                return dispose;
            },
            registerHook: function (name, handler, priority) {
                const dispose = registerHook(name, handler, priority);
                disposers.push(dispose);
                return dispose;
            },
            emit: emit,
            invokeHook: invokeHook,
            dispose: function () {
                while (disposers.length) {
                    const dispose = disposers.pop();
                    try { dispose(); } catch (error) { warn(error); }
                }
            }
        };
    }
    window.ModuleHooks = {
        version: moduleEventsVersion,
        on: on,
        off: off,
        emit: emit,
        getLast: getLast,
        registerHook: registerHook,
        invokeHook: invokeHook,
        reduce: reduce,
        createScope: createScope
    };
    window.moduleEventsModuleLoaded = true;
})();
