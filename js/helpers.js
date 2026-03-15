// ─── HELPERS ──────────────────────────────────────────────────────────────────
function pushNotify(msg) {
    const c = document.getElementById('notification-container');
    const t = document.createElement('div');
    t.className = 'toast-note bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border-l-4 border-mantiq-cyan fade-in';
    t.innerHTML = `<i data-lucide="shield-check" class="text-mantiq-cyan w-4 h-4 flex-shrink-0"></i><span class="text-sm font-bold">${msg}</span>`;
    c.appendChild(t);
    lucide.createIcons();
    // After 3 seconds, add hiding class then remove
    setTimeout(() => {
        t.classList.add('hiding');
        setTimeout(() => t.remove(), 520);
    }, 3000);
}
