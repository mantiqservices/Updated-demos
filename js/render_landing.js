// ─── LOGO ─────────────────────────────────────────────────────────────────────
function getLogo(cls='h-8') {
    return `<div class="flex items-center gap-1 ${cls}"><span class="text-[1.2em] font-black tracking-tight text-mantiq-navy dark:text-white uppercase">MANTIQ</span></div>`;
}

// ─── LANDING ──────────────────────────────────────────────────────────────────
function renderLanding() {
    const cards = Object.entries(SYSTEM_MAP).map(([id,cfg])=>`
        <button onclick="setModule('${id}')" class="group bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-slate-200 dark:border-slate-800 shadow-sm card-glow transition-all text-${state.language==='ar'?'right':'left'} flex flex-col hover:-translate-y-2">
            <div class="p-4 md:p-6 rounded-2xl md:rounded-[2rem] inline-block mb-6 md:mb-10 shadow-xl group-hover:scale-110 transition-transform" style="background:${cfg.color}22; color:${cfg.color}">
                <i data-lucide="${cfg.icon}" class="w-6 h-6 md:w-9 md:h-9"></i>
            </div>
            <h3 class="text-2xl md:text-3xl font-extrabold text-mantiq-navy dark:text-white mb-2 md:mb-3 uppercase tracking-tighter leading-none">${_t(cfg.title.en,cfg.title.ar)}</h3>
            <p class="text-slate-500 dark:text-slate-400 text-xs md:text-sm mb-8 md:mb-12 flex-1 leading-relaxed">${_t(cfg.description.en,cfg.description.ar)}</p>
            <div class="flex items-center font-black text-[10px] md:text-xs uppercase tracking-widest" style="color:${cfg.color}">
                ${ut('launch')} <i data-lucide="arrow-right" class="mx-2 w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-3 transition-transform ${state.language==='ar'?'rotate-180':''}"></i>
            </div>
        </button>
    `).join('');

    return `
        <div class="min-h-screen flex flex-col items-center justify-center py-20 px-6 md:p-8 fade-in bg-slate-50 dark:bg-slate-950 overflow-y-auto overflow-x-hidden">
            <div class="absolute top-6 right-6 md:top-10 md:right-10 flex gap-4 z-50">
                <button onclick="setLanguage('${state.language==='en'?'ar':'en'}')" class="px-5 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-black text-xs uppercase tracking-tighter text-mantiq-navy dark:text-white">
                    ${state.language==='en'?'Arabic':'English'}
                </button>
                <button onclick="toggleDarkMode()" class="p-3 md:p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full shadow-xl hover:scale-110 transition-all">
                    <i data-lucide="${state.darkMode?'sun':'moon'}" class="w-6 h-6 ${state.darkMode?'text-amber-400':'text-mantiq-cyan'}"></i>
                </button>
            </div>
            <div class="text-center mb-12 md:mb-20 max-w-4xl pt-10">
                <div class="flex justify-center mb-6 md:mb-10 scale-125 md:scale-150">${getLogo("h-10 md:h-16 text-2xl md:text-5xl")}</div>
                <h1 class="text-4xl md:text-7xl font-black text-mantiq-navy dark:text-white mb-4 md:mb-6 tracking-tight leading-none uppercase">${ut('subtitle')}</h1>
                <p class="text-slate-500 dark:text-slate-400 text-sm md:text-xl font-medium px-4 md:px-12 leading-relaxed max-w-2xl mx-auto">${ut('description')}</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full max-w-7xl relative z-10 pb-12">${cards}</div>
        </div>
    `;
}
