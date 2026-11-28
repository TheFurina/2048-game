const modalLayoutVersion = '1.0';
window.modalLayoutVersion = modalLayoutVersion;
(function () {
    'use strict';
    let observer = null;
    function resolveLayoutMode(modal) {
        const value = (modal.getAttribute('data-modal-layout') || '').toLowerCase();
        if (value === 'none' || value === 'off' || value === 'manual') return 'none';
        if (value === 'scroll' || value === 'fixed' || value === 'force') return 'scroll';
        return 'auto';
    }
    function isScrollCard(card) {
        if (!card || card.tagName !== 'DIV') return false;
        const style = window.getComputedStyle(card);
        return style.overflowY === 'auto' || style.overflowY === 'scroll' || card.classList.contains('overflow-y-auto');
    }
    function normalizeAiAnalysis(modal) {
        const card = modal.querySelector('.ai-analysis-content');
        if (!card) return;
        modal.dataset.modalLayout = '1';
        const title = card.querySelector('.ai-analysis-title');
        const close = card.querySelector('#close-ai-modal');
        if (title) {
            title.classList.add('modal-header');
            title.remove();
        }
        if (close) close.remove();
        const body = document.createElement('div');
        body.className = 'ai-analysis-body';
        body.setAttribute('data-modal-body', '1');
        while (card.firstChild) body.appendChild(card.firstChild);
        if (title) card.appendChild(title);
        if (close) card.appendChild(close);
        card.appendChild(body);
    }
    function normalizeModal(modal) {
        if (!modal || modal.dataset.modalLayout === '1') return;
        const mode = resolveLayoutMode(modal);
        if (mode === 'none') return;
        if (modal.id === 'ai-analysis-modal') {
            normalizeAiAnalysis(modal);
            return;
        }
        const card = modal.firstElementChild;
        if (mode === 'auto' && !isScrollCard(card)) return;
        const title = card.querySelector(':scope > h2:first-child');
        if (!title) return;
        modal.dataset.modalLayout = '1';
        card.classList.add('modal-card');
        const close = card.querySelector('button.absolute');
        const header = document.createElement('div');
        header.className = close
            ? 'modal-header flex items-center justify-between gap-2 px-6 py-4 text-left'
            : 'modal-header flex items-center justify-center gap-2 px-6 py-4 text-center';
        title.classList.remove('mb-4');
        header.appendChild(title);
        if (close) {
            close.classList.remove('absolute', 'top-5', 'right-8', 'top-3', 'right-3');
            header.appendChild(close);
        }
        const body = document.createElement('div');
        body.className = 'flex-1 overflow-y-auto p-6';
        body.setAttribute('data-modal-body', '1');
        while (card.firstChild) body.appendChild(card.firstChild);
        card.classList.remove('p-6', 'p-3', 'p-2', 'p-1', 'overflow-y-auto');
        card.classList.add('p-0', 'overflow-hidden', 'flex', 'flex-col');
        card.appendChild(header);
        card.appendChild(body);
    }
    function scan(root) {
        if (!root || root.nodeType !== 1) return;
        if (root.matches('[role="dialog"]')) normalizeModal(root);
        root.querySelectorAll('[role="dialog"]').forEach(normalizeModal);
    }
    function init() {
        document.querySelectorAll('[role="dialog"]').forEach(normalizeModal);
        if (observer || !window.MutationObserver) return;
        observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (mutation) {
                Array.prototype.forEach.call(mutation.addedNodes, scan);
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }
    window.ModalLayout = {
        version: modalLayoutVersion,
        init: init,
        refresh: function () {
            document.querySelectorAll('[role="dialog"]').forEach(normalizeModal);
        },
        isDomReady: function () {
            return true;
        }
    };
    window.modalLayoutLoaded = true;
})();
