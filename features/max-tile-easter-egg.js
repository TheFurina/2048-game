const maxTileEasterEggVersion = '1.0';
window.maxTileEasterEggVersion = maxTileEasterEggVersion;
if (window.i18n && typeof window.i18n.registerModule === 'function') {
    window.i18n.registerModule('maxTileEgg');
}
const MAX_TILE_TARGET_ROWS = 4;
const MAX_TILE_TARGET_COLS = 4;
const MAX_TILE_TARGET_VALUE = 131072;
const maxTileEasterEggDomTemplates = {
    '#module-dom-root': `
        <div id="max-tile-easter-egg-modal" class="fixed inset-0 flex items-center justify-center bg-black/70 hidden" role="dialog" aria-modal="true" aria-labelledby="max-tile-easter-egg-title">
            <div class="max-tile-egg-card">
                <div class="max-tile-egg-aurora"></div>
                <div class="max-tile-egg-rays"></div>
                <div class="max-tile-egg-sparkles">
                    <span class="max-tile-egg-spark" style="left:10%;top:16%;animation-delay:0s"></span>
                    <span class="max-tile-egg-spark" style="left:24%;top:34%;animation-delay:.6s"></span>
                    <span class="max-tile-egg-spark" style="left:18%;top:62%;animation-delay:1.1s"></span>
                    <span class="max-tile-egg-spark" style="left:32%;top:78%;animation-delay:.3s"></span>
                    <span class="max-tile-egg-spark" style="left:70%;top:22%;animation-delay:.9s"></span>
                    <span class="max-tile-egg-spark" style="left:82%;top:44%;animation-delay:1.4s"></span>
                    <span class="max-tile-egg-spark" style="left:76%;top:70%;animation-delay:.5s"></span>
                    <span class="max-tile-egg-spark" style="left:88%;top:82%;animation-delay:1.8s"></span>
                    <span class="max-tile-egg-spark" style="left:50%;top:8%;animation-delay:1.2s"></span>
                    <span class="max-tile-egg-spark" style="left:58%;top:88%;animation-delay:.7s"></span>
                </div>
                <div class="max-tile-egg-tile-wrap">
                    <div id="max-tile-easter-egg-tile" class="tile tile-131072 tile-super tile-5digit tile-6digit max-tile-egg-tile">131072<span class="max-tile-egg-max-label">MAX</span></div>
                </div>
                <h2 id="max-tile-easter-egg-title" class="max-tile-egg-title" data-i18n="maxTileEggTitle"></h2>
                <p class="max-tile-egg-text" data-i18n="maxTileEggText"></p>
                <div class="max-tile-egg-actions">
                    <button id="max-tile-easter-egg-share" type="button" class="max-tile-egg-share-button">
                        <i class="fa-solid fa-share-nodes"></i><span data-i18n="maxTileEggShare"></span>
                    </button>
                    <button id="max-tile-easter-egg-close" type="button" class="max-tile-egg-button">
                        <i class="fa-solid fa-star"></i><span data-i18n="maxTileEggClose"></span>
                    </button>
                </div>
            </div>
        </div>`
};
(function () {
    'use strict';
    let bound = false;
    let shownThisGame = false;
    let hideTimer = null;
    function getModal() {
        return document.getElementById('max-tile-easter-egg-modal');
    }
    function isTargetSize() {
        const gs = window.gameState || {};
        const rows = Number(gs.gridRows) || Number(gs.gridSize);
        const cols = Number(gs.gridCols) || Number(gs.gridSize);
        return rows === MAX_TILE_TARGET_ROWS && cols === MAX_TILE_TARGET_COLS;
    }
    function generateShareCanvas() {
        const shareApi = window.shareVictory;
        const canvas = shareApi.generateCanvas();
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const fontFamily = 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
        const headerGradient = ctx.createLinearGradient(0, 0, width, 176);
        headerGradient.addColorStop(0, '#241541');
        headerGradient.addColorStop(0.5, '#4a148c');
        headerGradient.addColorStop(1, '#120a2b');
        ctx.fillStyle = headerGradient;
        ctx.fillRect(0, 0, width, 176);
        const tileSize = 112;
        const tileX = 142;
        const tileY = 32;
        ctx.fillStyle = shareApi.getTileColor(MAX_TILE_TARGET_VALUE, 'backgroundColor');
        shareApi.fillRoundRect(ctx, tileX, tileY, tileSize, tileSize, 14);
        ctx.fillStyle = shareApi.getTileColor(MAX_TILE_TARGET_VALUE, 'color');
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 27px ' + fontFamily;
        ctx.fillText(String(MAX_TILE_TARGET_VALUE), tileX + tileSize / 2, tileY + tileSize / 2 + 2);
        ctx.fillStyle = '#ffe98a';
        ctx.font = '800 48px ' + fontFamily;
        ctx.fillText(window.i18n.t('maxTileEggTitle'), 650, 68);
        ctx.fillStyle = '#e7dcff';
        ctx.font = '500 27px ' + fontFamily;
        ctx.fillText(window.i18n.t('maxTileEggShareSubtitle'), 650, 124);
        ctx.strokeStyle = '#ffd54a';
        ctx.lineWidth = 12;
        ctx.strokeRect(6, 6, width - 12, canvas.height - 12);
        return canvas;
    }
    function shareAchievement() {
        const button = document.getElementById('max-tile-easter-egg-share');
        if (!window.shareVictory || typeof window.shareVictory.shareCanvas !== 'function') {
            alert(window.i18n.t('shareVictoryFailed'));
            return Promise.resolve(false);
        }
        const gameState = window.gameState || {};
        return window.shareVictory.shareCanvas(generateShareCanvas(), {
            button: button,
            filePrefix: '2048-max-tile-131072',
            title: window.i18n.t('maxTileEggTitle'),
            text: window.i18n.t('maxTileEggShareText', { score: gameState.score || 0 }),
            failureMessage: window.i18n.t('shareVictoryFailed')
        });
    }
    function show() {
        const modal = getModal();
        if (!modal) return false;
        const alreadyOpen = modal.classList.contains('is-visible');
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
        modal.classList.remove('hidden');
        requestAnimationFrame(function () {
            modal.classList.add('is-visible');
        });
        const closeButton = document.getElementById('max-tile-easter-egg-close');
        if (closeButton) {
            try {
                closeButton.focus({ preventScroll: true });
            } catch (error) {
                closeButton.focus();
            }
        }
        if (!alreadyOpen && window.soundEffects && typeof window.soundEffects.play === 'function') {
            window.soundEffects.play('egg');
        }
        if (navigator.vibrate) {
            try {
                navigator.vibrate([80, 40, 80, 40, 160]);
            } catch (error) {}
        }
        return true;
    }
    function hide() {
        const modal = getModal();
        if (!modal) return false;
        modal.classList.remove('is-visible');
        if (hideTimer) {
            clearTimeout(hideTimer);
        }
        hideTimer = setTimeout(function () {
            hideTimer = null;
            if (!modal.classList.contains('is-visible')) {
                modal.classList.add('hidden');
            }
        }, 320);
        return true;
    }
    function reset() {
        shownThisGame = false;
    }
    function handleMerge(payload) {
        if (shownThisGame) return;
        if (!payload || typeof payload.value !== 'number') return;
        if (payload.value < MAX_TILE_TARGET_VALUE) return;
        if (!isTargetSize()) return;
        shownThisGame = true;
        setTimeout(show, 0);
    }
    function trigger() {
        return show();
    }
    function init() {
        reset();
        if (bound) return;
        const modal = getModal();
        if (!modal) return;
        const closeButton = document.getElementById('max-tile-easter-egg-close');
        const shareButton = document.getElementById('max-tile-easter-egg-share');
        if (closeButton) {
            closeButton.addEventListener('click', hide);
        }
        if (shareButton) {
            shareButton.addEventListener('click', shareAchievement);
        }
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && modal.classList.contains('is-visible')) {
                hide();
            }
        });
        if (typeof window.registerModuleModal === 'function') {
            window.registerModuleModal('max-tile-easter-egg-modal', {
                blocksMove: true,
                isOpen: function (element) {
                    return !!element && element.classList.contains('is-visible');
                }
            });
        }
        if (window.ModuleHooks) {
            window.ModuleHooks.on('game:merge', handleMerge);
            window.ModuleHooks.on('game:init', reset);
        }
        bound = true;
    }
    window.maxTileEasterEgg = {
        version: maxTileEasterEggVersion,
        init: init,
        show: show,
        hide: hide,
        trigger: trigger,
        reset: reset,
        share: shareAchievement,
        generateShareCanvas: generateShareCanvas,
        domTemplates: maxTileEasterEggDomTemplates
    };
    window.maxTileEasterEggModuleLoaded = true;
})();
