const webRTCSyncVersion = '1.2';
window.webRTCSyncVersion = webRTCSyncVersion;
const webRTCSyncDomTemplates = {"#module-dom-root": "        <div id=\"webrtc-modal\" class=\"fixed inset-0 flex items-center justify-center bg-black/50 z-50 hidden\" role=\"dialog\" aria-labelledby=\"webrtc-modal-title\" aria-modal=\"true\">\n            <div class=\"bg-white dark:bg-dark-surface rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto text-center shadow-xl relative transform transition-all duration-300 scale-95 opacity-0\">\n                <h2 id=\"webrtc-modal-title\" class=\"text-2xl font-bold text-secondary dark:text-dark-text mb-4\" data-i18n=\"webrtcModalTitle\"></h2>\n                <button id=\"close-webrtc-modal\" class=\"text-secondary/60 hover:text-secondary focus:outline-none absolute top-5 right-8 text-xl dark:text-dark-muted dark:hover:text-white\" title=\"关闭\">\n                    <i class=\"fa-solid fa-times\"></i>\n                </button>\n                <div id=\"webrtc-select-section\">\n                    <p class=\"text-gray-700 dark:text-dark-muted mb-4\" data-i18n=\"webrtcSelectDesc\"></p>\n                    <div id=\"webrtc-select-actions\" class=\"flex flex-col gap-4 mb-6\">\n                        <button id=\"webrtc-host-button\" class=\"bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-md shadow-md transition-all duration-200\">\n                            <i class=\"fa-solid fa-tower-broadcast mr-2\"></i><span data-i18n=\"webrtcCreateConnection\"></span>\n                        </button>\n                        <button id=\"webrtc-join-button\" class=\"bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 px-6 rounded-md shadow-md transition-all duration-200\">\n                            <i class=\"fa-solid fa-link mr-2\"></i><span data-i18n=\"webrtcJoinConnection\"></span>\n                        </button>\n                    </div>\n                    <div id=\"webrtc-connected-panel\" style=\"display: none;\" class=\"mb-6\">\n                        <p class=\"text-green-600 dark:text-green-400 font-bold mb-2\"><i class=\"fa-solid fa-circle-check mr-1\"></i><span data-i18n=\"webrtcConnected\"></span></p>\n                        <p class=\"text-gray-500 dark:text-dark-muted text-xs mb-4\" data-i18n=\"syncLiveHint\"></p>\n                        <button id=\"webrtc-select-disconnect-button\" class=\"bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-md shadow-md transition-all duration-200\">\n                            <i class=\"fa-solid fa-link-slash mr-2\"></i><span data-i18n=\"disconnectConnection\"></span>\n                        </button>\n                    </div>\n                </div>\n                <div id=\"webrtc-host-section\" style=\"display: none;\">\n                    <p class=\"text-gray-600 dark:text-dark-muted text-sm mb-2\" data-i18n=\"webrtcQuickHostTitle\"></p>\n                    <div class=\"flex justify-center mb-3\">\n                        <div id=\"webrtc-room-code\" class=\"w-full max-w-xs text-center text-3xl font-bold font-mono tracking-[0.3em] text-primary dark:text-dark-primary bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-3 select-all\">------</div>\n                    </div>\n                    <div class=\"flex flex-wrap gap-2 justify-center mb-2\">\n                        <button id=\"webrtc-copy-room-code\" class=\"bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-dark-text text-gray-800 text-sm font-bold py-2 px-4 rounded-md\">\n                            <i class=\"fa-solid fa-copy mr-1\"></i><span data-i18n=\"webrtcCopyRoomCode\"></span>\n                        </button>\n                        <button id=\"webrtc-room-regenerate\" class=\"bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-dark-text text-gray-800 text-sm font-bold py-2 px-4 rounded-md\">\n                            <i class=\"fa-solid fa-rotate-right mr-1\"></i><span data-i18n=\"webrtcRoomRegenerate\"></span>\n                        </button>\n                    </div>\n                    <p id=\"webrtc-room-status\" class=\"text-sm text-gray-500 dark:text-dark-muted whitespace-pre-line mb-4\"></p>\n                    <details id=\"webrtc-host-manual\" class=\"mb-4 text-left\">\n                        <summary class=\"cursor-pointer text-sm text-gray-500 dark:text-dark-muted select-none\" data-i18n=\"webrtcManualMode\"></summary>\n                        <div class=\"mt-3\">\n                            <p class=\"text-gray-600 dark:text-dark-muted text-sm mb-2\" data-i18n=\"webrtcHostStep1\"></p>\n                            <textarea id=\"webrtc-offer-code\" readonly class=\"w-full h-24 p-2 text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-dark-text rounded-md mb-2\"></textarea>\n                            <button id=\"webrtc-copy-offer\" class=\"bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-dark-text text-gray-800 text-sm font-bold py-2 px-4 rounded-md mb-4\">\n                                <i class=\"fa-solid fa-copy mr-1\"></i><span data-i18n=\"webrtcCopyOffer\"></span>\n                            </button>\n                            <p class=\"text-gray-600 dark:text-dark-muted text-sm mb-2\" data-i18n=\"webrtcHostStep2\"></p>\n                            <textarea id=\"webrtc-answer-input\" class=\"w-full h-24 p-2 text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-dark-text rounded-md mb-2\"></textarea>\n                            <button id=\"webrtc-accept-answer-button\" class=\"bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-md mb-4\"><span data-i18n=\"webrtcFinishConnection\"></span></button>\n                            <p id=\"webrtc-host-status\" class=\"text-sm text-gray-500 dark:text-dark-muted whitespace-pre-line\"></p>\n                        </div>\n                    </details>\n                    <button id=\"webrtc-host-back\" class=\"bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-dark-text text-gray-800 font-bold py-3 px-6 rounded-md\"><i class=\"fa-solid fa-arrow-left mr-2\"></i><span data-i18n=\"cancel\"></span></button>\n                </div>\n                <div id=\"webrtc-join-section\" style=\"display: none;\">\n                    <p class=\"text-gray-600 dark:text-dark-muted text-sm mb-2\" data-i18n=\"webrtcQuickJoinTitle\"></p>\n                    <div class=\"flex justify-center mb-3\">\n                        <input id=\"webrtc-room-code-input\" maxlength=\"6\" inputmode=\"numeric\" autocomplete=\"off\" class=\"w-full max-w-xs text-center text-3xl font-bold font-mono tracking-[0.3em] text-secondary dark:text-dark-text bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary\">\n                    </div>\n                    <button id=\"webrtc-join-room-button\" class=\"bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-md mb-2\"><span data-i18n=\"webrtcConnectRoom\"></span></button>\n                    <p id=\"webrtc-join-room-status\" class=\"text-sm text-gray-500 dark:text-dark-muted whitespace-pre-line mb-4\"></p>\n                    <details id=\"webrtc-join-manual\" class=\"mb-4 text-left\">\n                        <summary class=\"cursor-pointer text-sm text-gray-500 dark:text-dark-muted select-none\" data-i18n=\"webrtcManualMode\"></summary>\n                        <div class=\"mt-3\">\n                            <p class=\"text-gray-600 dark:text-dark-muted text-sm mb-2\" data-i18n=\"webrtcJoinPasteOffer\"></p>\n                            <textarea id=\"webrtc-offer-input\" class=\"w-full h-24 p-2 text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-dark-text rounded-md mb-2\"></textarea>\n                            <button id=\"webrtc-generate-answer-button\" class=\"bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-6 rounded-md mb-4\"><span data-i18n=\"webrtcGenerateAnswer\"></span></button>\n                            <div id=\"webrtc-answer-box\" style=\"display: none;\">\n                                <p class=\"text-gray-600 dark:text-dark-muted text-sm mb-2\" data-i18n=\"webrtcJoinStep2\"></p>\n                                <textarea id=\"webrtc-answer-code\" readonly class=\"w-full h-24 p-2 text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-dark-text rounded-md mb-2\"></textarea>\n                                <button id=\"webrtc-copy-answer\" class=\"bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-dark-text text-gray-800 text-sm font-bold py-2 px-4 rounded-md mb-4\">\n                                    <i class=\"fa-solid fa-copy mr-1\"></i><span data-i18n=\"webrtcCopyAnswer\"></span>\n                                </button>\n                            </div>\n                            <p id=\"webrtc-join-status\" class=\"text-sm text-gray-500 dark:text-dark-muted whitespace-pre-line\"></p>\n                        </div>\n                    </details>\n                    <button id=\"webrtc-join-back\" class=\"bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-dark-text text-gray-800 font-bold py-3 px-6 rounded-md\"><i class=\"fa-solid fa-arrow-left mr-2\"></i><span data-i18n=\"cancel\"></span></button>\n                </div>\n                <div id=\"webrtc-connected-section\" style=\"display: none;\">\n                    <p class=\"text-green-600 font-bold mb-4\" data-i18n=\"webrtcConnected\" data-i18n-mode=\"icon+text\"><i class=\"fa-solid fa-circle-check mr-1\"></i></p>\n                    <div class=\"flex items-center justify-center gap-2 mb-2\">\n                        <input type=\"checkbox\" id=\"webrtc-settings-checkbox\" class=\"w-4 h-4 text-primary bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded\" checked>\n                        <label for=\"webrtc-settings-checkbox\" class=\"text-sm text-gray-700 dark:text-dark-text\" data-i18n=\"includeSettings\"></label>\n                    </div>\n                    <div class=\"flex items-center justify-center gap-2 mb-4\">\n                        <input type=\"checkbox\" id=\"webrtc-live-sync-checkbox\" class=\"w-4 h-4 text-primary bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded\" checked>\n                        <label for=\"webrtc-live-sync-checkbox\" class=\"text-sm text-gray-700 dark:text-dark-text\" data-i18n=\"liveSyncData\"></label>\n                    </div>\n                    <button id=\"webrtc-send-button\" class=\"bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-md shadow-md mb-4\">\n                        <i class=\"fa-solid fa-paper-plane mr-2\"></i><span data-i18n=\"webrtcSendData\"></span>\n                    </button>\n                    <p id=\"webrtc-connected-status\" class=\"text-sm text-gray-500 dark:text-dark-muted mb-4\"></p>\n                    <div class=\"flex flex-wrap gap-3 justify-center\">\n                        <button id=\"webrtc-disconnect-button\" class=\"bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-md shadow-md transition-all duration-200\">\n                            <i class=\"fa-solid fa-link-slash mr-2\"></i><span data-i18n=\"disconnectConnection\"></span>\n                        </button>\n                        <button id=\"webrtc-connected-back\" class=\"bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-dark-text text-gray-800 font-bold py-3 px-6 rounded-md\"><i class=\"fa-solid fa-arrow-left mr-2\"></i><span data-i18n=\"cancel\"></span></button>\n                    </div>\n                </div>\n            </div>\n        </div>", "#settings-module-data": "                            <button id=\"webrtc-sync-button\" class=\"flex items-center justify-between w-full px-4 py-3 text-gray-700 dark:text-dark-muted hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-all duration-200 rounded-lg\">\n                                <span class=\"flex items-center\">\n                                    <i class=\"fa-solid fa-wifi w-5 mr-2\"></i>\n                                    <span data-i18n=\"webrtcModalTitle\"></span>\n                                </span>\n                                <span class=\"flex items-center gap-2\">\n                                    <span id=\"webrtc-sync-button-status\" class=\"text-xs font-medium text-gray-400 dark:text-dark-muted\"></span>\n                                    <i class=\"fa-solid fa-chevron-right text-xs\"></i>\n                                </span>\n                            </button>"};
if (window.i18n && typeof window.i18n.registerModule === 'function') {
    window.i18n.registerModule('webrtc');
}
const WEBRTC_ROOM_ID_PREFIX = '2048sync-';
const PEERJS_SCRIPT_URL = 'https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js';
let peerLibPromise = null;
function ensurePeerLib() {
    if (typeof Peer !== 'undefined') return Promise.resolve();
    if (peerLibPromise) return peerLibPromise;
    peerLibPromise = new Promise(function (resolve, reject) {
        const script = document.createElement('script');
        script.src = PEERJS_SCRIPT_URL;
        script.crossOrigin = 'anonymous';
        script.onload = function () { resolve(); };
        script.onerror = function () {
            peerLibPromise = null;
            const err = new Error('PeerJS library failed to load');
            err.type = 'peer-lib-missing';
            reject(err);
        };
        document.head.appendChild(script);
    });
    return peerLibPromise;
}
class WebRTCSync {
    constructor() {
        this.pc = null;
        this.channel = null;
        this.peer = null;
        this.role = null;
        this.roomCode = null;
        this.connected = false;
        this._pendingJoin = null;
        this.onConnected = null;
        this.onMessage = null;
        this.onDisconnected = null;
        this.onSignalingError = null;
    }
    generateRoomCode() {
        let code = '';
        for (let i = 0; i < 6; i++) {
            code += Math.floor(Math.random() * 10).toString();
        }
        return code;
    }
    async createRoom() {
        await ensurePeerLib();
        this.close();
        this.role = 'room-host';
        for (let attempt = 0; attempt < 3; attempt++) {
            const code = this.generateRoomCode();
            try {
                await this._openRoomPeer(code);
                this.roomCode = code;
                return code;
            } catch (err) {
                if (err && err.type === 'unavailable-id' && attempt < 2) {
                    continue;
                }
                throw err;
            }
        }
    }
    _openRoomPeer(code) {
        return new Promise((resolve, reject) => {
            let settled = false;
            let timer = null;
            let peer = null;
            const cleanup = () => {
                if (timer) {
                    clearTimeout(timer);
                    timer = null;
                }
            };
            const fail = (err) => {
                if (settled) {
                    if (this.onSignalingError && this.onSignalingError !== reject) {
                        try { this.onSignalingError(err); } catch (e) {}
                    }
                    return;
                }
                settled = true;
                cleanup();
                try { peer.destroy(); } catch (e) {}
                if (this.peer === peer) {
                    this.peer = null;
                }
                reject(err);
            };
            peer = new Peer(WEBRTC_ROOM_ID_PREFIX + code, { debug: 0 });
            this.peer = peer;
            timer = setTimeout(() => {
                const err = new Error('Signaling server timeout');
                err.type = 'server-error';
                fail(err);
            }, 15000);
            peer.on('open', () => {
                if (settled) return;
                settled = true;
                cleanup();
                peer.on('connection', (conn) => {
                    if (this.channel && this.channel.open) {
                        try { conn.close(); } catch (e) {}
                        return;
                    }
                    this.channel = conn;
                    this.bindPeerChannel(conn);
                });
                resolve();
            });
            peer.on('error', (err) => {
                fail(err || new Error('Peer error'));
            });
        });
    }
    async joinRoom(code) {
        await ensurePeerLib();
        const cleaned = String(code == null ? '' : code).replace(/\D/g, '');
        if (cleaned.length !== 6) {
            const err = new Error('Invalid room code');
            err.type = 'invalid-code';
            throw err;
        }
        this.close();
        this.role = 'room-joiner';
        return new Promise((resolve, reject) => {
            let settled = false;
            let timer = null;
            let peer = null;
            const fail = (err) => {
                if (settled) return;
                settled = true;
                if (timer) clearTimeout(timer);
                try { peer.destroy(); } catch (e) {}
                if (this.peer === peer) {
                    this.peer = null;
                }
                reject(err);
            };
            peer = new Peer({ debug: 0 });
            this.peer = peer;
            timer = setTimeout(() => {
                const err = new Error('Connection timeout');
                err.type = 'peer-unavailable';
                fail(err);
            }, 20000);
            peer.on('open', () => {
                if (settled) return;
                const conn = peer.connect(WEBRTC_ROOM_ID_PREFIX + cleaned, { reliable: true });
                this.channel = conn;
                this.bindPeerChannel(conn);
                this._pendingJoin = () => {
                    if (settled) return;
                    settled = true;
                    if (timer) clearTimeout(timer);
                    resolve();
                };
            });
            peer.on('error', (err) => {
                fail(err || new Error('Peer error'));
            });
        });
    }
    bindPeerChannel(conn) {
        conn.on('open', () => {
            this.connected = true;
            if (this._pendingJoin) {
                const resolve = this._pendingJoin;
                this._pendingJoin = null;
                resolve();
            }
            if (this.onConnected) {
                this.onConnected();
            }
        });
        conn.on('data', (data) => {
            if (this.onMessage) {
                this.onMessage(typeof data === 'string' ? data : JSON.stringify(data));
            }
        });
        conn.on('close', () => {
            this.connected = false;
            if (this.onDisconnected) {
                this.onDisconnected();
            }
        });
        conn.on('error', () => {});
    }
    createPeer() {
        this.close();
        this.pc = new RTCPeerConnection();
        this.pc.ondatachannel = (event) => {
            this.channel = event.channel;
            this.bindChannel();
        };
        this.pc.onconnectionstatechange = () => {
            if (this.pc && (this.pc.connectionState === 'failed' || this.pc.connectionState === 'disconnected' || this.pc.connectionState === 'closed')) {
                this.connected = false;
                if (this.onDisconnected) {
                    this.onDisconnected();
                }
            }
        };
    }
    bindChannel() {
        this.channel.onopen = () => {
            this.connected = true;
            if (this.onConnected) {
                this.onConnected();
            }
        };
        this.channel.onmessage = (event) => {
            if (this.onMessage) {
                this.onMessage(event.data);
            }
        };
        this.channel.onclose = () => {
            this.connected = false;
            if (this.onDisconnected) {
                this.onDisconnected();
            }
        };
    }
    async createOffer() {
        this.createPeer();
        this.role = 'host';
        this.channel = this.pc.createDataChannel('2048-sync');
        this.bindChannel();
        const offer = await this.pc.createOffer();
        await this.pc.setLocalDescription(offer);
        await this.waitIceGathering();
        return this.encodeCode(this.pc.localDescription);
    }
    async acceptAnswer(code) {
        if (!this.pc || this.role !== 'host') {
            throw new Error('No pending offer');
        }
        const desc = JSON.parse(await this.decodeCode(code));
        if (!desc || desc.type !== 'answer') {
            throw new Error('Invalid answer code');
        }
        await this.pc.setRemoteDescription(desc);
        return true;
    }
    async joinWithOffer(code) {
        this.createPeer();
        this.role = 'joiner';
        const desc = JSON.parse(await this.decodeCode(code));
        if (!desc || desc.type !== 'offer') {
            throw new Error('Invalid offer code');
        }
        await this.pc.setRemoteDescription(desc);
        const answer = await this.pc.createAnswer();
        await this.pc.setLocalDescription(answer);
        await this.waitIceGathering();
        return this.encodeCode(this.pc.localDescription);
    }
    waitIceGathering() {
        if (this.pc.iceGatheringState === 'complete') {
            return Promise.resolve();
        }
        return new Promise((resolve) => {
            const finish = () => {
                this.pc.removeEventListener('icegatheringstatechange', onStateChange);
                clearTimeout(timer);
                resolve();
            };
            const onStateChange = () => {
                if (this.pc.iceGatheringState === 'complete') {
                    finish();
                }
            };
            const timer = setTimeout(finish, 3000);
            this.pc.addEventListener('icegatheringstatechange', onStateChange);
        });
    }
    send(message) {
        if (!this.connected || !this.channel) {
            throw new Error('Not connected');
        }
        this.channel.send(JSON.stringify(message));
    }
    sendData(gameData) {
        this.send({ type: 'gameData', data: gameData });
    }
    close() {
        if (this.channel) {
            this.channel.onopen = null;
            this.channel.onmessage = null;
            this.channel.onclose = null;
            try {
                this.channel.close();
            } catch (e) {}
            this.channel = null;
        }
        if (this.pc) {
            this.pc.onconnectionstatechange = null;
            this.pc.ondatachannel = null;
            try {
                this.pc.close();
            } catch (e) {}
            this.pc = null;
        }
        if (this.peer) {
            try {
                this.peer.destroy();
            } catch (e) {}
            this.peer = null;
        }
        this.connected = false;
        this.role = null;
        this.roomCode = null;
        this._pendingJoin = null;
    }
    async encodeCode(desc) {
        const text = JSON.stringify(desc);
        if (typeof CompressionStream === 'undefined') {
            return btoa(unescape(encodeURIComponent(text)));
        }
        const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        const buffer = await new Response(stream).arrayBuffer();
        const bytes = new Uint8Array(buffer);
        let binary = '';
        for (let i = 0; i < bytes.length; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    }
    async decodeCode(code) {
        const binary = atob(code.trim());
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        if (typeof DecompressionStream === 'undefined') {
            return decodeURIComponent(escape(binary));
        }
        try {
            const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            return await new Response(stream).text();
        } catch (e) {
            return decodeURIComponent(escape(binary));
        }
    }
}
window.SyncLive = window.SyncLive || {
    _transports: {},
    _timer: null,
    _saveHookInstalled: false,
    _storageHookInstalled: false,
    register(name, transport) {
        this._transports[name] = transport;
    },
    setIncludeSettings(name, value) {
        const transport = this._transports[name];
        if (transport) {
            transport.includeSettings = !!value;
        }
    },
    setEnabled(name, value) {
        const transport = this._transports[name];
        if (transport) {
            transport.enabled = !!value;
        }
    },
    notifyStateChanged() {
        this._schedule(120);
    },
    notifySettingsChanged() {
        this._schedule(200);
    },
    _schedule(delay) {
        if (!this._hasConnectedTransport()) {
            return;
        }
        clearTimeout(this._timer);
        this._timer = setTimeout(() => this._flush(), delay);
    },
    _hasConnectedTransport() {
        return Object.keys(this._transports).some(name => {
            const transport = this._transports[name];
            return !!(transport && transport.isConnected() && transport.enabled !== false);
        });
    },
    _flush() {
        Object.keys(this._transports).forEach(name => {
            const transport = this._transports[name];
            if (transport && transport.isConnected() && transport.enabled !== false) {
                this._sendTo(transport);
            }
        });
    },
    _sendTo(transport) {
        try {
            const snapshot = getGameDataForExport(transport.includeSettings !== false);
            Promise.resolve(transport.send({ type: 'stateUpdate', data: snapshot })).catch(error => {
                console.warn('Live sync send failed:', error);
                if (transport.onSendError) {
                    transport.onSendError(error);
                }
            });
        } catch (error) {
            console.warn('Live sync snapshot failed:', error);
        }
    },
    handleRemoteMessage(name, message) {
        const transport = this._transports[name];
        if (!message || !message.data || (transport && transport.enabled === false)) {
            return;
        }
        this._applyRemote(message.data);
    },
    _applyRemote(data) {
        const previousRemoteApply = window.__remoteSyncApply;
        window.__remoteSyncApply = true;
        try {
            if (typeof cancelPendingMove === 'function') {
                cancelPendingMove();
            }
            applyImportedData(data);
            if (typeof loadGameState === 'function') {
                loadGameState();
            }
        } catch (error) {
            console.warn('Apply remote sync data failed:', error);
        } finally {
            window.__remoteSyncApply = previousRemoteApply;
        }
    },
    installHooks() {
        if (!this._saveHookInstalled && typeof window.saveGameState === 'function') {
            this._saveHookInstalled = true;
            const originalSave = window.saveGameState;
            window.saveGameState = function() {
                const result = originalSave.apply(this, arguments);
                if (!window.__remoteSyncApply) {
                    window.SyncLive.notifyStateChanged();
                }
                return result;
            };
        }
        if (!this._storageHookInstalled) {
            try {
                const prefix = window.SETTING_PREFIX || '2048-setting-';
                const originalSetItem = localStorage.setItem.bind(localStorage);
                localStorage.setItem = function(key, value) {
                    const result = originalSetItem(key, value);
                    if (!window.__remoteSyncApply && typeof key === 'string' && key.indexOf(prefix) === 0) {
                        window.SyncLive.notifySettingsChanged();
                    }
                    return result;
                };
                this._storageHookInstalled = true;
            } catch (error) {
                console.warn('Install settings sync hook failed:', error);
            }
        }
    }
};
window.SyncIndicator = window.SyncIndicator || {
    connections: {},
    pending: {},
    tipDismissed: false,
    meta: {
        webrtc: { labelKey: 'webrtcConnectedBadge', icon: 'fa-solid fa-wifi' }
    },
    set(name) {
        this.connections[name] = true;
        delete this.pending[name];
        this.render();
    },
    setPending(name, info) {
        this.pending[name] = info || {};
        this.render();
    },
    clearPending(name) {
        if (name) {
            delete this.pending[name];
        } else {
            this.pending = {};
        }
        this.render();
    },
    clear(name) {
        if (name) {
            delete this.connections[name];
            delete this.pending[name];
        } else {
            this.connections = {};
            this.pending = {};
        }
        this.render();
    },
    refresh() {
        this.render();
    },
    render() {
        const indicator = document.getElementById('sync-indicator');
        if (!indicator) {
            return;
        }
        const active = Object.keys(this.connections).filter(name => this.connections[name]);
        const pendingNames = Object.keys(this.pending).filter(name => this.pending[name]);
        if (!active.length && !pendingNames.length) {
            indicator.classList.add('hidden');
            indicator.classList.remove('flex');
            indicator.innerHTML = '';
            return;
        }
        indicator.classList.remove('hidden');
        indicator.classList.add('flex');
        indicator.innerHTML = '';
        const t = key => window.i18n ? window.i18n.t(key) : key;
        pendingNames.forEach(name => {
            const info = this.pending[name] || {};
            const group = document.createElement('span');
            group.className = 'sync-indicator-group flex items-center gap-1';
            const pendingBtn = document.createElement('button');
            pendingBtn.type = 'button';
            pendingBtn.className = 'sync-open flex items-center text-amber-500 dark:text-amber-400 hover:text-amber-600 dark:hover:text-amber-300 font-semibold transition-colors focus:outline-none';
            pendingBtn.dataset.transport = name;
            pendingBtn.dataset.mode = info.mode || 'select';
            pendingBtn.innerHTML = '<i class="' + (info.icon || 'fa-solid fa-wifi') + ' mr-1"></i>';
            const pendingLabel = document.createElement('span');
            pendingLabel.textContent = info.text || t('webrtcStateWaiting');
            pendingBtn.appendChild(pendingLabel);
            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'sync-disconnect text-secondary/40 hover:text-red-500 dark:text-dark-muted/60 dark:hover:text-red-400 transition-colors focus:outline-none';
            cancelBtn.dataset.transport = name;
            cancelBtn.title = t('cancel');
            cancelBtn.textContent = t('cancel');
            group.appendChild(pendingBtn);
            group.appendChild(cancelBtn);
            indicator.appendChild(group);
        });
        active.forEach(name => {
            const meta = this.meta[name];
            const group = document.createElement('span');
            group.className = 'sync-indicator-group flex items-center gap-1';
            if (!this.tipDismissed) {
                const tip = document.createElement('span');
                tip.className = 'sync-tip is-visible';
                tip.setAttribute('role', 'tooltip');
                const tipText = document.createElement('span');
                tipText.textContent = t('syncIndicatorClickTip');
                const tipClose = document.createElement('button');
                tipClose.type = 'button';
                tipClose.className = 'sync-tip-close';
                tipClose.setAttribute('aria-label', t('syncIndicatorTipClose'));
                tipClose.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                tipClose.addEventListener('click', event => {
                    event.stopPropagation();
                    tip.classList.remove('is-visible');
                    window.SyncIndicator.tipDismissed = true;
                });
                tip.appendChild(tipText);
                tip.appendChild(tipClose);
                group.appendChild(tip);
            }
            const openBtn = document.createElement('button');
            openBtn.type = 'button';
            openBtn.className = 'sync-open flex items-center text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-semibold transition-colors focus:outline-none';
            openBtn.dataset.transport = name;
            openBtn.innerHTML = '<i class="fa-solid fa-circle-check mr-1"></i><i class="' + meta.icon + ' mr-1"></i>';
            const label = document.createElement('span');
            label.textContent = t(meta.labelKey);
            openBtn.appendChild(label);
            const disconnectBtn = document.createElement('button');
            disconnectBtn.type = 'button';
            disconnectBtn.className = 'sync-disconnect text-secondary/40 hover:text-red-500 dark:text-dark-muted/60 dark:hover:text-red-400 transition-colors focus:outline-none';
            disconnectBtn.dataset.transport = name;
            disconnectBtn.title = t('disconnectConnection');
            disconnectBtn.textContent = t('disconnect');
            group.appendChild(openBtn);
            group.appendChild(disconnectBtn);
            indicator.appendChild(group);
        });
    }
};
function setupSyncIndicator() {
    const indicator = document.getElementById('sync-indicator');
    if (indicator && !indicator._syncBound) {
        indicator._syncBound = true;
        indicator.addEventListener('click', event => {
            const openBtn = event.target.closest('.sync-open');
            if (openBtn) {
                if (openBtn.dataset.transport === 'webrtc') {
                    showWebRTCModal(openBtn.dataset.mode || 'connected');
                }
                return;
            }
            const disconnectBtn = event.target.closest('.sync-disconnect');
            if (disconnectBtn) {
                const transport = window.SyncLive._transports[disconnectBtn.dataset.transport];
                if (transport && transport.disconnect) {
                    transport.disconnect();
                }
            }
        });
    }
}
let webRTCSyncInstance = null;
let webRTCLastAutoPlayState = null;
let webRTCAutoPlayCommandQueue = Promise.resolve();
let webRTCAutoPlayCommandSequence = 0;
const WEBRTC_AUTO_PLAY_COMMANDS = ['start', 'pause', 'resume', 'stop', 'toggle', 'pauseForGame', 'resumeForGame'];
function isWebRTCHost() {
    return !!(webRTCSyncInstance && (webRTCSyncInstance.role === 'host' || webRTCSyncInstance.role === 'room-host'));
}
function isWebRTCLiveSyncEnabled() {
    if (!webRTCSyncInstance || !webRTCSyncInstance.connected) {
        return false;
    }
    const transport = window.SyncLive && window.SyncLive._transports.webrtc;
    return !transport || transport.enabled !== false;
}
function sendWebRTCMessage(message) {
    if (!isWebRTCLiveSyncEnabled()) {
        return false;
    }
    try {
        webRTCSyncInstance.send(message);
        return true;
    } catch (error) {
        console.warn('WebRTC live message send failed:', error);
        handleWebRTCDisconnected();
        return false;
    }
}
function notifyWebRTCGameEvent(name) {
    if (window.__remoteSyncApply || !isWebRTCLiveSyncEnabled()) {
        return false;
    }
    const message = { type: 'gameEvent', name: name };
    if (name === 'init') {
        message.args = [!!window.gameState.isEndlessMode, window.gameState.gridRows, window.gameState.gridCols];
        message.data = getGameDataForExport(window.SyncLive._transports.webrtc.includeSettings !== false);
    } else if (name === 'continue') {
        message.data = getGameDataForExport(window.SyncLive._transports.webrtc.includeSettings !== false);
    } else if (name === 'pause') {
        message.paused = !!window.gameState.isPaused;
    } else {
        return false;
    }
    return sendWebRTCMessage(message);
}
function applyWebRTCGameEvent(message) {
    if (!message || ['init', 'continue', 'pause'].indexOf(message.name) === -1) {
        return;
    }
    const previousRemoteApply = window.__remoteSyncApply;
    window.__remoteSyncApply = true;
    try {
        if (message.data && typeof cancelPendingMove === 'function') {
            cancelPendingMove();
        }
        if (message.name === 'init') {
            const args = Array.isArray(message.args) ? message.args : [];
            const gridRows = Number(args[1]);
            const gridCols = Number(args[2]);
            if (!Number.isInteger(gridRows) || !Number.isInteger(gridCols) || gridRows < 3 || gridRows > 10 || gridCols < 3 || gridCols > 10) {
                throw new Error('Invalid remote grid size');
            }
            initGame(!!args[0], gridRows, gridCols);
        } else if (message.name === 'continue') {
            continueGame();
        } else if (typeof message.paused === 'boolean' && !!window.gameState.isPaused !== message.paused) {
            togglePause();
        }
        if (message.data) {
            applyImportedData(message.data);
            if (typeof loadGameState === 'function') {
                loadGameState();
            }
        }
    } catch (error) {
        console.warn('Apply remote game event failed:', error);
    } finally {
        window.__remoteSyncApply = previousRemoteApply;
    }
}
function getWebRTCAutoPlayState() {
    if (window.aiAutoPlay && typeof window.aiAutoPlay.getSyncState === 'function') {
        return window.aiAutoPlay.getSyncState();
    }
    return {
        running: false,
        paused: false,
        pausedByGame: false,
        steps: 0,
        failCount: 0,
        stopReason: null
    };
}
function sendWebRTCAutoPlayState(state) {
    if (!isWebRTCLiveSyncEnabled() || !isWebRTCHost()) {
        return false;
    }
    const data = state || getWebRTCAutoPlayState();
    webRTCLastAutoPlayState = data;
    return sendWebRTCMessage({ type: 'autoPlayState', data: data });
}
function sendWebRTCAutoPlayCommand(action) {
    if (window.__remoteSyncApply || !isWebRTCLiveSyncEnabled() || isWebRTCHost() || WEBRTC_AUTO_PLAY_COMMANDS.indexOf(action) === -1) {
        return false;
    }
    return sendWebRTCMessage({ type: 'autoPlayCommand', action: action });
}
function registerWebRTCAutoPlay() {
    const api = window.aiAutoPlay;
    if (!api || typeof api.setSyncMirror !== 'function') {
        return;
    }
    const live = isWebRTCLiveSyncEnabled();
    api.setSyncMirror(live && !isWebRTCHost());
    if (live && !isWebRTCHost() && webRTCLastAutoPlayState && typeof api.applySyncState === 'function') {
        api.applySyncState(webRTCLastAutoPlayState);
    }
    if (live && isWebRTCHost()) {
        sendWebRTCAutoPlayState();
    }
}
function syncWebRTCAutoPlayConnection() {
    webRTCAutoPlayCommandSequence++;
    webRTCLastAutoPlayState = null;
    registerWebRTCAutoPlay();
    if (!isWebRTCLiveSyncEnabled()) {
        return;
    }
    if (isWebRTCHost()) {
        sendWebRTCAutoPlayState();
    } else {
        sendWebRTCMessage({ type: 'autoPlayStateRequest' });
    }
}
function handleWebRTCAutoPlayCommand(action) {
    if (!isWebRTCHost() || WEBRTC_AUTO_PLAY_COMMANDS.indexOf(action) === -1) {
        return;
    }
    const sequence = webRTCAutoPlayCommandSequence;
    webRTCAutoPlayCommandQueue = webRTCAutoPlayCommandQueue.then(async () => {
        if (sequence !== webRTCAutoPlayCommandSequence || !isWebRTCLiveSyncEnabled() || !isWebRTCHost()) {
            return;
        }
        if ((!window.aiAutoPlay || typeof window.aiAutoPlay[action] !== 'function') && window.ModuleLoader && typeof window.ModuleLoader.loadOnDemand === 'function') {
            await window.ModuleLoader.loadOnDemand('aiAutoPlay');
        }
        if (sequence === webRTCAutoPlayCommandSequence && isWebRTCLiveSyncEnabled() && isWebRTCHost() && window.aiAutoPlay && typeof window.aiAutoPlay[action] === 'function') {
            window.aiAutoPlay[action]();
        }
    }).catch(error => {
        console.warn('Apply remote auto play command failed:', error);
    });
}
function handleWebRTCLiveSyncChanged(enabled) {
    if (!enabled) {
        webRTCAutoPlayCommandSequence++;
        webRTCLastAutoPlayState = null;
        if (window.aiAutoPlay && typeof window.aiAutoPlay.setSyncMirror === 'function') {
            window.aiAutoPlay.setSyncMirror(false);
        }
        return;
    }
    syncWebRTCAutoPlayConnection();
}
function webrtcT(key) {
    return window.i18n && window.i18n.t ? window.i18n.t(key) : key;
}
function initWebRTCSync() {
    webRTCSyncInstance = new WebRTCSync();
    webRTCSyncInstance.onConnected = handleWebRTCConnected;
    webRTCSyncInstance.onMessage = handleWebRTCMessage;
    webRTCSyncInstance.onDisconnected = handleWebRTCDisconnected;
    webRTCSyncInstance.onSignalingError = (err) => {
        const modal = document.getElementById('webrtc-modal');
        if (!modal || modal.classList.contains('hidden') || (webRTCSyncInstance && webRTCSyncInstance.connected)) {
            return;
        }
        if (modal._webrtcMode === 'host') {
            setWebrtcStatus('webrtc-room-status', describeWebrtcRoomError(err, webrtcT('webrtcRoomFailed')));
        }
    };
    setupWebRTCUI();
    setupSyncIndicator();
    window.SyncLive.installHooks();
    if (typeof window.saveGameState !== 'function') {
        const retryInstall = () => window.SyncLive.installHooks();
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', retryInstall, { once: true });
        }
        setTimeout(retryInstall, 1000);
    }
    window.SyncLive.register('webrtc', {
        includeSettings: true,
        enabled: true,
        isConnected: () => !!(webRTCSyncInstance && webRTCSyncInstance.connected),
        send: message => Promise.resolve().then(() => webRTCSyncInstance.send(message)),
        disconnect: () => handleWebRTCManualDisconnect(),
        onSendError: () => handleWebRTCDisconnected()
    });
    refreshWebRTCStatus();
}
const WEBRTC_STATUS_META = {
    idle: { key: 'webrtcStateIdle', icon: 'fa-solid fa-wifi', cls: 'text-gray-400 dark:text-dark-muted' },
    hosting: { key: 'webrtcStateWaiting', icon: 'fa-solid fa-tower-broadcast', cls: 'text-amber-500 dark:text-amber-400', mode: 'host' },
    joining: { key: 'webrtcStateConnecting', icon: 'fa-solid fa-link', cls: 'text-amber-500 dark:text-amber-400', mode: 'join' },
    connected: { key: 'webrtcStateConnected', icon: 'fa-solid fa-circle-check', cls: 'text-green-600 dark:text-green-400' }
};
function getWebRTCStatusState() {
    if (!webRTCSyncInstance) {
        return 'idle';
    }
    if (webRTCSyncInstance.connected) {
        return 'connected';
    }
    const peerAlive = !!(webRTCSyncInstance.peer && !webRTCSyncInstance.peer.destroyed);
    const role = webRTCSyncInstance.role;
    if (!peerAlive) {
        return 'idle';
    }
    if (role === 'room-host' || role === 'host') {
        return 'hosting';
    }
    if (role === 'room-joiner' || role === 'joiner') {
        return 'joining';
    }
    return 'idle';
}
function applyWebRTCStatus(state) {
    const meta = WEBRTC_STATUS_META[state] || WEBRTC_STATUS_META.idle;
    const label = webrtcT(meta.key);
    const badge = document.getElementById('webrtc-sync-button-status');
    if (badge) {
        badge.textContent = label;
        badge.className = 'text-xs font-medium ' + meta.cls;
    }
    if (!window.SyncIndicator) {
        return;
    }
    if (meta.mode) {
        window.SyncIndicator.setPending('webrtc', { text: label, icon: meta.icon, mode: meta.mode });
    } else {
        window.SyncIndicator.clearPending('webrtc');
    }
}
function refreshWebRTCStatus() {
    applyWebRTCStatus(getWebRTCStatusState());
}
function handleWebRTCConnected() {
    window.SyncIndicator.set('webrtc');
    applyWebRTCStatus('connected');
    const checkbox = document.getElementById('webrtc-settings-checkbox');
    window.SyncLive.setIncludeSettings('webrtc', checkbox ? checkbox.checked : true);
    const liveSyncCheckbox = document.getElementById('webrtc-live-sync-checkbox');
    window.SyncLive.setEnabled('webrtc', liveSyncCheckbox ? liveSyncCheckbox.checked : true);
    syncWebRTCAutoPlayConnection();
    const modal = document.getElementById('webrtc-modal');
    if (modal && !modal.classList.contains('hidden')) {
        showWebRTCModal('connected');
    }
    setWebrtcStatus('webrtc-connected-status', webrtcT('webrtcConnectedReady'));
}
function handleWebRTCDisconnected() {
    webRTCAutoPlayCommandSequence++;
    webRTCLastAutoPlayState = null;
    if (window.aiAutoPlay && typeof window.aiAutoPlay.setSyncMirror === 'function') {
        window.aiAutoPlay.setSyncMirror(false);
    }
    window.SyncIndicator.clear('webrtc');
    applyWebRTCStatus('idle');
    setWebrtcStatus('webrtc-connected-status', webrtcT('webrtcDisconnected'));
    updateWebRTCSelectPanel();
    const modal = document.getElementById('webrtc-modal');
    if (modal && !modal.classList.contains('hidden') && modal._webrtcMode === 'connected') {
        showWebRTCModal('select');
    }
}
function handleWebRTCManualDisconnect() {
    if (webRTCSyncInstance) {
        webRTCSyncInstance.close();
    }
    handleWebRTCDisconnected();
    const modal = document.getElementById('webrtc-modal');
    if (modal && !modal.classList.contains('hidden')) {
        showWebRTCModal('select');
    }
}
function updateWebRTCSelectPanel() {
    const live = !!(webRTCSyncInstance && webRTCSyncInstance.connected);
    const actions = document.getElementById('webrtc-select-actions');
    const panel = document.getElementById('webrtc-connected-panel');
    if (actions) {
        actions.style.display = live ? 'none' : 'flex';
    }
    if (panel) {
        panel.style.display = live ? 'block' : 'none';
    }
}
function setupWebRTCUI() {
    const webrtcSyncBtn = document.getElementById('webrtc-sync-button');
    const webrtcHostBtn = document.getElementById('webrtc-host-button');
    const webrtcJoinBtn = document.getElementById('webrtc-join-button');
    const webrtcAcceptAnswerBtn = document.getElementById('webrtc-accept-answer-button');
    const webrtcGenerateAnswerBtn = document.getElementById('webrtc-generate-answer-button');
    const webrtcSendBtn = document.getElementById('webrtc-send-button');
    const webrtcCopyOfferBtn = document.getElementById('webrtc-copy-offer');
    const webrtcCopyAnswerBtn = document.getElementById('webrtc-copy-answer');
    const closeWebrtcModal = document.getElementById('close-webrtc-modal');
    const webrtcHostBack = document.getElementById('webrtc-host-back');
    const webrtcJoinBack = document.getElementById('webrtc-join-back');
    const webrtcConnectedBack = document.getElementById('webrtc-connected-back');
    const webrtcCopyRoomCodeBtn = document.getElementById('webrtc-copy-room-code');
    const webrtcRoomRegenerateBtn = document.getElementById('webrtc-room-regenerate');
    const webrtcJoinRoomBtn = document.getElementById('webrtc-join-room-button');
    const webrtcRoomCodeInput = document.getElementById('webrtc-room-code-input');
    const webrtcHostManual = document.getElementById('webrtc-host-manual');
    if (webrtcSyncBtn) {
        webrtcSyncBtn.addEventListener('click', () => {
            const instance = webRTCSyncInstance;
            if (instance && instance.connected) {
                showWebRTCModal('connected');
            } else if (instance && (instance.role === 'room-host' || instance.role === 'host') && ((instance.peer && !instance.peer.destroyed) || instance.pc)) {
                showWebRTCModal('host');
            } else if (instance && (instance.role === 'room-joiner' || instance.role === 'joiner') && ((instance.peer && !instance.peer.destroyed) || instance.pc)) {
                showWebRTCModal('join');
            } else {
                showWebRTCModal('select');
            }
        });
    }
    if (webrtcHostBtn) {
        webrtcHostBtn.addEventListener('click', handleWebRTCHost);
    }
    if (webrtcJoinBtn) {
        webrtcJoinBtn.addEventListener('click', () => {
            resetWebrtcJoinUI();
            showWebRTCModal('join');
        });
    }
    if (webrtcAcceptAnswerBtn) {
        webrtcAcceptAnswerBtn.addEventListener('click', handleWebRTCAcceptAnswer);
    }
    if (webrtcGenerateAnswerBtn) {
        webrtcGenerateAnswerBtn.addEventListener('click', handleWebRTCJoin);
    }
    if (webrtcSendBtn) {
        webrtcSendBtn.addEventListener('click', handleWebRTCSend);
    }
    if (webrtcCopyOfferBtn) {
        webrtcCopyOfferBtn.addEventListener('click', () => {
            copyWebrtcText('webrtc-offer-code');
        });
    }
    if (webrtcCopyAnswerBtn) {
        webrtcCopyAnswerBtn.addEventListener('click', () => {
            copyWebrtcText('webrtc-answer-code');
        });
    }
    if (webrtcCopyRoomCodeBtn) {
        webrtcCopyRoomCodeBtn.addEventListener('click', copyWebrtcRoomCode);
    }
    if (webrtcRoomRegenerateBtn) {
        webrtcRoomRegenerateBtn.addEventListener('click', handleWebRTCHost);
    }
    if (webrtcJoinRoomBtn) {
        webrtcJoinRoomBtn.addEventListener('click', handleWebRTCJoinRoom);
    }
    if (webrtcRoomCodeInput) {
        webrtcRoomCodeInput.addEventListener('input', () => {
            const cleaned = webrtcRoomCodeInput.value.replace(/\D/g, '').slice(0, 6);
            if (cleaned !== webrtcRoomCodeInput.value) {
                webrtcRoomCodeInput.value = cleaned;
            }
        });
        webrtcRoomCodeInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                handleWebRTCJoinRoom();
            }
        });
    }
    if (webrtcHostManual) {
        webrtcHostManual.addEventListener('toggle', () => {
            if (!webrtcHostManual.open) {
                return;
            }
            handleWebRTCHostManualOpen();
        });
    }
    if (closeWebrtcModal) {
        closeWebrtcModal.addEventListener('click', () => {
            hideWebRTCModal();
        });
    }
    ['webrtc-disconnect-button', 'webrtc-select-disconnect-button'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', handleWebRTCManualDisconnect);
        }
    });
    const webrtcSettingsCheckbox = document.getElementById('webrtc-settings-checkbox');
    if (webrtcSettingsCheckbox) {
        webrtcSettingsCheckbox.addEventListener('change', () => {
            window.SyncLive.setIncludeSettings('webrtc', webrtcSettingsCheckbox.checked);
        });
    }
    const webrtcLiveSyncCheckbox = document.getElementById('webrtc-live-sync-checkbox');
    if (webrtcLiveSyncCheckbox) {
        webrtcLiveSyncCheckbox.addEventListener('change', () => {
            window.SyncLive.setEnabled('webrtc', webrtcLiveSyncCheckbox.checked);
            handleWebRTCLiveSyncChanged(webrtcLiveSyncCheckbox.checked);
        });
    }
    if (webrtcHostBack) {
        webrtcHostBack.addEventListener('click', () => {
            showWebRTCModal('select');
        });
    }
    if (webrtcJoinBack) {
        webrtcJoinBack.addEventListener('click', () => {
            showWebRTCModal('select');
        });
    }
    if (webrtcConnectedBack) {
        webrtcConnectedBack.addEventListener('click', () => {
            showWebRTCModal('select');
        });
    }
}
async function handleWebRTCHost() {
    const modal = document.getElementById('webrtc-modal');
    try {
        showWebRTCModal('host');
        resetWebrtcHostUI();
        setWebrtcStatus('webrtc-room-status', webrtcT('webrtcCreatingRoom'));
        const code = await webRTCSyncInstance.createRoom();
        const display = document.getElementById('webrtc-room-code');
        if (display) {
            display.textContent = code;
        }
        if (!modal || modal._webrtcMode === 'host') {
            setWebrtcStatus('webrtc-room-status', webrtcT('webrtcWaitingForPeer'));
        }
        refreshWebRTCStatus();
    } catch (error) {
        console.error('WebRTC room host error:', error);
        setWebrtcStatus('webrtc-room-status', describeWebrtcRoomError(error, webrtcT('webrtcRoomFailed')));
        refreshWebRTCStatus();
    }
}
function resetWebrtcHostUI() {
    const modal = document.getElementById('webrtc-modal');
    if (modal) {
        modal._manualHostReady = false;
    }
    const display = document.getElementById('webrtc-room-code');
    if (display) {
        display.textContent = '------';
    }
    setWebrtcStatus('webrtc-room-status', '');
    const offerCode = document.getElementById('webrtc-offer-code');
    if (offerCode) {
        offerCode.value = '';
    }
    const answerInput = document.getElementById('webrtc-answer-input');
    if (answerInput) {
        answerInput.value = '';
    }
    setWebrtcStatus('webrtc-host-status', '');
}
function resetWebrtcJoinUI() {
    const input = document.getElementById('webrtc-room-code-input');
    if (input) {
        input.value = '';
    }
    setWebrtcStatus('webrtc-join-room-status', '');
}
function describeWebrtcRoomError(error, fallback) {
    const type = error && error.type;
    if (type === 'invalid-code') {
        return webrtcT('webrtcCodeInvalid');
    }
    if (type === 'peer-unavailable') {
        return webrtcT('webrtcPeerUnavailable');
    }
    if (type === 'network' || type === 'server-error' || type === 'socket-error' || type === 'peer-lib-missing') {
        return webrtcT('webrtcServerUnreachable');
    }
    if (type === 'browser-incompatible') {
        return webrtcT('webrtcBrowserIncompatible');
    }
    return fallback + (error && error.message ? ': ' + error.message : '');
}
async function handleWebRTCJoinRoom() {
    const input = document.getElementById('webrtc-room-code-input');
    const code = input ? input.value : '';
    if (code.replace(/\D/g, '').length !== 6) {
        setWebrtcStatus('webrtc-join-room-status', webrtcT('webrtcCodeInvalid'));
        return;
    }
    try {
        setWebrtcStatus('webrtc-join-room-status', webrtcT('webrtcJoiningRoom'));
        applyWebRTCStatus('joining');
        await webRTCSyncInstance.joinRoom(code);
        refreshWebRTCStatus();
    } catch (error) {
        console.error('WebRTC room join error:', error);
        setWebrtcStatus('webrtc-join-room-status', describeWebrtcRoomError(error, webrtcT('webrtcJoinRoomFailed')));
        refreshWebRTCStatus();
    }
}
function copyTextToClipboard(text) {
    const fallbackCopy = () => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
}
function copyWebrtcRoomCode() {
    const display = document.getElementById('webrtc-room-code');
    const code = display ? display.textContent.trim() : '';
    if (!code || code === '------') {
        return;
    }
    copyTextToClipboard(code);
    setWebrtcStatus('webrtc-room-status', webrtcT('webrtcCopied') + ' · ' + webrtcT('webrtcWaitingForPeer'));
}
async function handleWebRTCHostManualOpen() {
    const modal = document.getElementById('webrtc-modal');
    if (modal && modal._manualHostReady) {
        return;
    }
    if (modal) {
        modal._manualHostReady = true;
    }
    try {
        setWebrtcStatus('webrtc-host-status', webrtcT('webrtcGeneratingCode'));
        const code = await webRTCSyncInstance.createOffer();
        document.getElementById('webrtc-offer-code').value = code;
        setWebrtcStatus('webrtc-host-status', webrtcT('webrtcHostInstructions'));
    } catch (error) {
        console.error('WebRTC manual host error:', error);
        setWebrtcStatus('webrtc-host-status', webrtcT('webrtcGenerateFailed') + ': ' + error.message);
        if (modal) {
            modal._manualHostReady = false;
        }
    }
}
async function handleWebRTCAcceptAnswer() {
    try {
        const input = document.getElementById('webrtc-answer-input');
        await webRTCSyncInstance.acceptAnswer(input.value);
        setWebrtcStatus('webrtc-host-status', webrtcT('webrtcConnecting'));
    } catch (error) {
        console.error('WebRTC accept answer error:', error);
        setWebrtcStatus('webrtc-host-status', webrtcT('webrtcInvalidAnswer') + ': ' + error.message);
    }
}
async function handleWebRTCJoin() {
    try {
        setWebrtcStatus('webrtc-join-status', webrtcT('webrtcGeneratingAnswer'));
        const input = document.getElementById('webrtc-offer-input');
        const code = await webRTCSyncInstance.joinWithOffer(input.value);
        document.getElementById('webrtc-answer-code').value = code;
        document.getElementById('webrtc-answer-box').style.display = 'block';
        setWebrtcStatus('webrtc-join-status', webrtcT('webrtcSendAnswerBack'));
    } catch (error) {
        console.error('WebRTC join error:', error);
        setWebrtcStatus('webrtc-join-status', webrtcT('webrtcInvalidOffer') + ': ' + error.message);
    }
}
function getGameDataForExport(includeSettings) {
    const data = {
        version: 1,
        grid: window.gameState.grid,
        score: window.gameState.score,
        bestScore: window.gameState.bestScore,
        gridSize: window.gameState.gridSize,
        gridRows: window.gameState.gridRows,
        gridCols: window.gameState.gridCols,
        difficulty: window.gameState.difficulty,
        isEndlessMode: window.gameState.isEndlessMode,
        gameOver: window.gameState.gameOver,
        gameWon: window.gameState.gameWon,
        history: getHistoryForSync(),
        timestamp: new Date().toISOString()
    };
    if (includeSettings && window.SettingStore) {
        data.settings = window.SettingStore.getAll();
    }
    return data;
}
function getHistoryForSync() {
    if (!Array.isArray(window.gameState.history)) {
        return [];
    }
    return window.gameState.history.map(entry => ({
        grid: entry.grid,
        score: entry.score
    }));
}
function getHistoryFromSync(history, gridRows, gridCols) {
    if (!Array.isArray(history)) {
        return [];
    }
    const result = [];
    history.forEach(entry => {
        if (!entry || !Array.isArray(entry.grid) || entry.grid.length !== gridRows) {
            return;
        }
        if (entry.grid.some(row => !Array.isArray(row) || row.length !== gridCols)) {
            return;
        }
        const score = Number(entry.score);
        result.push({ grid: entry.grid, score: Number.isFinite(score) ? score : 0 });
    });
    return result;
}
function applyImportedData(data) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.grid) || data.grid.length === 0) {
        throw new Error(webrtcT('importFailedGrid'));
    }
    const gridRows = data.gridRows || data.gridSize || data.grid.length;
    const gridCols = data.gridCols || data.gridSize || data.grid[0].length;
    if (data.grid.length !== gridRows || data.grid.some(row => row.length !== gridCols)) {
        throw new Error(webrtcT('importFailedSize'));
    }
    window.gameState.grid = data.grid;
    window.gameState.score = data.score || 0;
    window.gameState.bestScore = data.bestScore || 0;
    window.gameState.gridSize = data.gridSize || Math.max(gridRows, gridCols);
    window.gameState.gridRows = gridRows;
    window.gameState.gridCols = gridCols;
    window.gameState.difficulty = data.difficulty || 'medium';
    window.gameState.isEndlessMode = !!data.isEndlessMode;
    window.gameState.gameOver = !!data.gameOver;
    window.gameState.gameWon = !!data.gameWon;
    window.gameState.history = getHistoryFromSync(data.history, gridRows, gridCols);
    if (typeof saveGameState === 'function') {
        saveGameState();
    }
    if (data.settings && window.SettingStore) {
        let settingsChanged = false;
        Object.keys(data.settings).forEach(key => {
            const value = data.settings[key];
            if (value !== null && value !== undefined && window.SettingStore.get(key) !== value) {
                window.SettingStore.set(key, value);
                settingsChanged = true;
            }
        });
        if (settingsChanged && typeof importSettingsToGameState === 'function' && typeof SETTINGS_CONFIG !== 'undefined') {
            importSettingsToGameState(SETTINGS_CONFIG);
            if (typeof updateSettingsUI === 'function') {
                updateSettingsUI(SETTINGS_CONFIG);
            }
            if (typeof handleThemeChange === 'function') {
                handleThemeChange(localStorage.getItem('2048-setting-theme'));
            }
            if (typeof handleLanguageChange === 'function') {
                handleLanguageChange(localStorage.getItem('2048-setting-language'));
            }
        }
    }
}
function handleWebRTCSend() {
    try {
        const includeSettings = document.getElementById('webrtc-settings-checkbox').checked;
        const gameData = getGameDataForExport(includeSettings);
        webRTCSyncInstance.sendData(gameData);
        setWebrtcStatus('webrtc-connected-status', webrtcT('webrtcDataSent'));
    } catch (error) {
        console.error('WebRTC send error:', error);
        setWebrtcStatus('webrtc-connected-status', webrtcT('webrtcSendFailed') + ': ' + error.message);
    }
}
function handleWebRTCMessage(raw) {
    try {
        const message = JSON.parse(raw);
        if (message.type === 'gameEvent') {
            if (isWebRTCLiveSyncEnabled()) {
                applyWebRTCGameEvent(message);
            }
            return;
        }
        if (message.type === 'autoPlayStateRequest') {
            if (isWebRTCLiveSyncEnabled() && isWebRTCHost()) {
                sendWebRTCAutoPlayState();
            }
            return;
        }
        if (message.type === 'autoPlayState') {
            if (isWebRTCLiveSyncEnabled() && !isWebRTCHost() && message.data && typeof message.data === 'object') {
                webRTCLastAutoPlayState = message.data;
                if (window.aiAutoPlay && typeof window.aiAutoPlay.applySyncState === 'function') {
                    window.aiAutoPlay.setSyncMirror(true);
                    window.aiAutoPlay.applySyncState(message.data);
                }
            }
            return;
        }
        if (message.type === 'autoPlayCommand') {
            if (isWebRTCLiveSyncEnabled()) {
                handleWebRTCAutoPlayCommand(message.action);
            }
            return;
        }
        if (message.type === 'stateUpdate') {
            window.SyncLive.handleRemoteMessage('webrtc', message);
            return;
        }
        if (message.type === 'gameData') {
            const apply = window.confirm(webrtcT('webrtcConfirmApply'));
            if (apply) {
                window.__remoteSyncApply = true;
                try {
                    applyImportedData(message.data);
                } finally {
                    window.__remoteSyncApply = false;
                }
                if (typeof loadGameState === 'function') {
                    loadGameState();
                }
                alert(window.i18n.t('importSuccess'));
            }
        }
    } catch (error) {
        console.error('WebRTC message error:', error);
    }
}
function setWebrtcStatus(id, text) {
    const el = document.getElementById(id);
    if (el) {
        el.textContent = text;
    }
}
function copyWebrtcText(elementId) {
    const textarea = document.getElementById(elementId);
    if (!textarea || !textarea.value) {
        return;
    }
    textarea.select();
    copyTextToClipboard(textarea.value);
    textarea.blur();
}
function showWebRTCModal(mode) {
    const modal = document.getElementById('webrtc-modal');
    if (!modal) {
        return;
    }
    const sections = {
        select: 'webrtc-select-section',
        host: 'webrtc-host-section',
        join: 'webrtc-join-section',
        connected: 'webrtc-connected-section'
    };
    const isOpen = !modal.classList.contains('hidden');
    if (typeof addOpenModal === 'function') addOpenModal('webrtc-modal');
    if (isOpen && modal._webrtcMode === mode) {
        return;
    }
    Object.values(sections).forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = 'none';
            el.classList.remove('webrtc-section-in');
        }
    });
    const target = document.getElementById(sections[mode]);
    if (target) {
        target.style.display = 'block';
    }
    modal._webrtcMode = mode;
    updateWebRTCSelectPanel();
    if (isOpen) {
        if (target) {
            void target.offsetWidth;
            target.classList.add('webrtc-section-in');
        }
        return;
    }
    modal.classList.remove('hidden');
    modal.classList.remove('modal-backdrop-fade-out');
    const box = modal.firstElementChild;
    clearTimeout(modal._hideTimer);
    box.classList.remove('scale-100', 'opacity-100');
    box.classList.add('scale-95', 'opacity-0');
    void box.offsetWidth;
    requestAnimationFrame(() => {
        box.classList.remove('scale-95', 'opacity-0');
        box.classList.add('scale-100', 'opacity-100');
    });
}
function hideWebRTCModal() {
    const modal = document.getElementById('webrtc-modal');
    if (modal) {
        if (typeof removeOpenModal === 'function') removeOpenModal('webrtc-modal');
        const box = modal.firstElementChild;
        box.classList.remove('scale-100', 'opacity-100');
        box.classList.add('scale-95', 'opacity-0');
        modal.classList.add('modal-backdrop-fade-out');
        modal._hideTimer = setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('modal-backdrop-fade-out');
        }, 300);
    }
}
window.webrtcSync = {
    version: webRTCSyncVersion,
    init: initWebRTCSync,
    notifyGameEvent: notifyWebRTCGameEvent,
    sendAutoPlayState: sendWebRTCAutoPlayState,
    sendAutoPlayCommand: sendWebRTCAutoPlayCommand,
    registerAutoPlay: registerWebRTCAutoPlay,
    isHost: isWebRTCHost,
    isLiveSyncEnabled: isWebRTCLiveSyncEnabled,
    refreshStatus: refreshWebRTCStatus,
    domTemplates: webRTCSyncDomTemplates,
    selfParts: ['syncIndicator'],
    isDomReady: function () {
        return !!document.getElementById('webrtc-modal') && !!document.getElementById('webrtc-sync-button');
    },
    get instance() {
        return webRTCSyncInstance;
    }
};
if (typeof window.registerModuleModal === 'function') {
    window.registerModuleModal('webrtc-modal', {
        close: function () {
            hideWebRTCModal();
        }
    });
}
