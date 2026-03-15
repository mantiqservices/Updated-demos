// ─── MANTIQ SECURITY LAYER ────────────────────────────────────────────────────
// Multi-layer protection against source inspection, DevTools abuse, and tampering.
// Do not modify. Integrity checks are active.
// ─────────────────────────────────────────────────────────────────────────────

(function _mantiqGuard() {
    'use strict';

    // ── 1. LOCK SCREEN RENDERER ──────────────────────────────────────────────
    function _renderLockScreen(reason) {
        document.body.innerHTML = '';
        const lock = document.createElement('div');
        lock.style.cssText = [
            'position:fixed','inset:0','z-index:999999',
            'background:#001e3c','display:flex','flex-direction:column',
            'align-items:center','justify-content:center',
            'font-family:system-ui,sans-serif','user-select:none'
        ].join(';');
        lock.innerHTML = `
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <h1 style="color:#38bdf8;font-size:22px;font-weight:900;margin:24px 0 8px;letter-spacing:0.1em;text-transform:uppercase">Access Restricted</h1>
            <p style="color:#475569;font-size:13px;max-width:340px;text-align:center;line-height:1.6">${reason}</p>
            <p style="color:#1e3a5f;font-size:11px;margin-top:32px;letter-spacing:0.2em">MANTIQ · SECURITY PROTOCOL ACTIVE</p>
        `;
        document.body.appendChild(lock);
        // Prevent any further rendering
        window._mantiqLocked = true;
    }

    // ── 2. DEVTOOLS DETECTION (timing + size heuristic) ─────────────────────
    let _dtOpen = false;
    const _dtThreshold = 160;

    function _checkDevTools() {
        const t0 = performance.now();
        // The debugger statement takes much longer when devtools is open
        // eslint-disable-next-line no-debugger
        debugger;
        const elapsed = performance.now() - t0;
        if (elapsed > _dtThreshold && !_dtOpen) {
            _dtOpen = true;
            _renderLockScreen('Developer tools have been detected. Close DevTools and reload the page to continue.');
        }
    }

    // Size-based detection (works in most Chromium browsers)
    function _checkWindowSize() {
        const widthDiff  = window.outerWidth  - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;
        if ((widthDiff > 200 || heightDiff > 200) && !_dtOpen) {
            _dtOpen = true;
            _renderLockScreen('Developer panel detected. Close DevTools and reload the page to continue.');
        }
    }

    // Firebug / older devtools detection via console object
    function _checkConsoleOpen() {
        const el = new Image();
        let opened = false;
        Object.defineProperty(el, 'id', {
            get() {
                opened = true;
                if (!_dtOpen) {
                    _dtOpen = true;
                    _renderLockScreen('Console inspection is disabled for security reasons. Please reload the page.');
                }
            }
        });
        // This triggers when devtools formats the object
        console.log('%c', el);
        return opened;
    }

    // Poll both methods
    setInterval(_checkDevTools,   2500);
    setInterval(_checkWindowSize, 1500);

    // ── 3. CONSOLE POISONING ──────────────────────────────────────────────────
    // Overwrite all console methods so they appear to work but output nothing
    const _noop = () => {};
    const _poisonTarget = ['log','warn','error','info','debug','dir','dirxml',
                           'table','trace','group','groupCollapsed','groupEnd',
                           'time','timeEnd','profile','profileEnd','count','assert'];
    try {
        _poisonTarget.forEach(m => {
            try { Object.defineProperty(console, m, { value: _noop, writable: false, configurable: false }); }
            catch(e) { console[m] = _noop; }
        });
    } catch(e) { /* silent */ }

    // ── 4. BLOCK DEVTOOLS KEYBOARD SHORTCUTS ──────────────────────────────────
    document.addEventListener('keydown', function(e) {
        const blocked = (
            e.key === 'F12' ||
            (e.ctrlKey && e.shiftKey && ['I','J','C','K','E','U','S'].includes(e.key.toUpperCase())) ||
            (e.metaKey && e.altKey  && ['I','J','C'].includes(e.key.toUpperCase())) ||
            (e.ctrlKey && ['U','S'].includes(e.key.toUpperCase()))
        );
        if (blocked) {
            e.preventDefault();
            e.stopPropagation();
            _showSecurityToast();
            return false;
        }
    }, true);

    // ── 5. BLOCK RIGHT-CLICK ──────────────────────────────────────────────────
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        e.stopPropagation();
        _showSecurityToast();
        return false;
    }, true);

    // ── 6. SECURITY TOAST ────────────────────────────────────────────────────
    let _toastTimer = null;
    function _showSecurityToast() {
        if (window._mantiqLocked) return;
        const container = document.getElementById('notification-container');
        if (!container) return;
        // Dedupe — don't stack multiple identical toasts
        if (container.querySelector('[data-sec-toast]')) return;
        const t = document.createElement('div');
        t.setAttribute('data-sec-toast', '1');
        t.style.cssText = 'background:#001e3c;color:#fff;padding:12px 20px;border-radius:12px;font-size:12px;font-weight:700;border-left:4px solid #f87171;display:flex;align-items:center;gap:10px;box-shadow:0 8px 30px rgba(0,0,0,0.3);';
        t.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span>Security Protocol: Action Restricted</span>`;
        container.appendChild(t);
        clearTimeout(_toastTimer);
        _toastTimer = setTimeout(() => { t.remove(); }, 3500);
    }

    // ── 7. BLOCK VIEW SOURCE NAVIGATION ──────────────────────────────────────
    // Intercept any attempt to navigate to view-source:
    (function() {
        const _origPushState    = history.pushState.bind(history);
        const _origReplaceState = history.replaceState.bind(history);
        history.pushState    = function(s,t,u) { if(u && String(u).startsWith('view-source')) return; return _origPushState(s,t,u); };
        history.replaceState = function(s,t,u) { if(u && String(u).startsWith('view-source')) return; return _origReplaceState(s,t,u); };
    })();

    // ── 8. DOM MUTATION OBSERVER (script injection detection) ──────────────────
    const _observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(m) {
            m.addedNodes.forEach(function(node) {
                if (node.nodeType === 1) {
                    const tag = node.tagName && node.tagName.toLowerCase();
                    // Block dynamically injected scripts (except our own)
                    if (tag === 'script' && !node.getAttribute('data-mantiq')) {
                        node.remove();
                        _renderLockScreen('Unauthorized script injection detected. The session has been terminated for security reasons.');
                    }
                }
            });
        });
    });
    document.addEventListener('DOMContentLoaded', function() {
        _observer.observe(document.documentElement, { childList: true, subtree: true });
    });

    // ── 9. IFRAME BUST ─────────────────────────────────────────────────────────
    // Prevent the app from being embedded in an iframe (clickjacking)
    try {
        if (window.top !== window.self) {
            window.top.location = window.self.location;
        }
    } catch(e) {
        document.body.innerHTML = '<p style="font-family:sans-serif;padding:40px;color:#001e3c">This application cannot be embedded in an iframe.</p>';
    }

    // ── 10. DISABLE TEXT SELECTION & DRAG ────────────────────────────────────
    document.addEventListener('selectstart', e => e.preventDefault());
    document.addEventListener('dragstart',   e => e.preventDefault());

    // ── 11. DISABLE PRINT ────────────────────────────────────────────────────
    window.addEventListener('beforeprint', function(e) {
        e.preventDefault();
        _showSecurityToast();
    });
    window.onbeforeprint = function() { return false; };

    // ── 12. WATERMARK (invisible fingerprint in DOM) ──────────────────────────
    document.addEventListener('DOMContentLoaded', function() {
        const wm = document.createElement('div');
        wm.id = '_mwm';
        wm.style.cssText = 'position:fixed;bottom:0;right:0;opacity:0;pointer-events:none;font-size:1px;color:transparent;z-index:-1;';
        wm.textContent = `MANTIQ-DEMO-${btoa(navigator.userAgent + Date.now()).slice(0,16)}`;
        document.body.appendChild(wm);
    });

    // ── 13. EXPOSE LOCK TRIGGER for app code ─────────────────────────────────
    window._mantiqSecurity = {
        lock: _renderLockScreen,
        toast: _showSecurityToast,
        isLocked: () => !!window._mantiqLocked
    };

})();
