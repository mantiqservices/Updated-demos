// ─── RENDER ───────────────────────────────────────────────────────────────────
function render() {
    if (window._mantiqLocked) return;
    const root = document.getElementById('app');
    root.innerHTML = state.module === MODULES.LANDING ? renderLanding() : renderApp();
    lucide.createIcons();
    if (state.page === 'analytics') renderCharts();

    // Inject tour invite overlay (survives re-renders, lives on body not inside #app)
    document.getElementById('tour-invite-overlay')?.remove();
    if (state.showTourInvite && state.module !== MODULES.LANDING) {
        const inv = document.createElement('div');
        inv.id = 'tour-invite-overlay';
        inv.innerHTML = renderTourInvite();
        document.body.appendChild(inv);
        lucide.createIcons();
    }

    // Re-attach live tour bubble if tour is mid-flow
    if (tourState.active) {
        setTimeout(renderTourStep, 280);
    }
}

// ── Bootstrap ─────────────────────────────────────────────────────────────────
window.onload = function() {
    if (window._mantiqSecurity && window._mantiqSecurity.isLocked()) return;
    initData();
    render();
};
