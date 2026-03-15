// ─── ANALYTICS PAGE ───────────────────────────────────────────────────────────
function renderAnalytics() {
    const config = SYSTEM_MAP[state.module];
    const kpis = state.language==='ar' ? config.kpis.ar : config.kpis.en;
    const mod = state.module;
    const color = config.color;

    const kpiCards = kpis.map(k => `
        <div class="stat-card bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div class="flex items-start justify-between mb-4">
                <div class="p-3 rounded-2xl" style="background:${color}18; color:${color}">
                    <i data-lucide="${k.icon}" size="22"></i>
                </div>
                <span class="badge ${k.delta.startsWith('+')?'badge-green':'badge-red'}">${k.delta}</span>
            </div>
            <p class="text-3xl font-black text-mantiq-navy dark:text-white mb-1 count-up">${k.value}</p>
            <p class="text-slate-500 text-xs font-bold uppercase tracking-widest">${k.label}</p>
        </div>
    `).join('');

    // Performance bars
    const perfItems = {
        [MODULES.CRM]: [
            { label:_t('Lead Conversion Rate','معدل تحويل العملاء'), val:62, color:'#38bdf8' },
            { label:_t('Pipeline Coverage','تغطية المسار'), val:78, color:'#818cf8' },
            { label:_t('Activity Completion','إتمام الأنشطة'), val:85, color:'#34d399' },
            { label:_t('Customer Retention','الاحتفاظ بالعملاء'), val:91, color:'#fb923c' }
        ],
        [MODULES.HR]: [
            { label:_t('Attendance Rate','معدل الحضور'), val:94, color:'#a78bfa' },
            { label:_t('Payroll Accuracy','دقة الرواتب'), val:99, color:'#34d399' },
            { label:_t('Time-to-Fill (Recruitment)','معدل شغل الشواغر'), val:72, color:'#38bdf8' },
            { label:_t('Employee Retention Rate','معدل الاستبقاء'), val:88, color:'#fb923c' }
        ],
        [MODULES.FINANCE]: [
            { label:_t('Invoice Collection Rate','معدل تحصيل الفواتير'), val:87, color:'#34d399' },
            { label:_t('Budget Utilization','استخدام الميزانية'), val:73, color:'#38bdf8' },
            { label:_t('Tax Compliance','الامتثال الضريبي'), val:100, color:'#818cf8' },
            { label:_t('Gross Margin','هامش الربح الإجمالي'), val:47, color:'#fb923c' }
        ],
        [MODULES.SALES]: [
            { label:_t('Quota Attainment','تحقيق الحصة'), val:78, color:'#fb923c' },
            { label:_t('Win Rate','معدل الفوز'), val:62, color:'#34d399' },
            { label:_t('Lead Response Time','سرعة الاستجابة للعملاء'), val:88, color:'#38bdf8' },
            { label:_t('Customer Satisfaction','رضا العملاء'), val:92, color:'#818cf8' }
        ],
        [MODULES.ACADEMY]: [
            { label:_t('Attendance Rate','معدل الحضور'), val:91, color:'#a78bfa' },
            { label:_t('Fee Collection Rate','معدل تحصيل الرسوم'), val:84, color:'#34d399' },
            { label:_t('Teacher Retention','استبقاء المعلمين'), val:96, color:'#38bdf8' },
            { label:_t('Student Pass Rate','معدل نجاح الطلاب'), val:88, color:'#fb923c' }
        ]
    };

    const perf = (perfItems[mod]||[]).map(p=>`
        <div class="mb-5">
            <div class="flex justify-between mb-2">
                <span class="text-sm font-bold text-slate-700 dark:text-slate-200">${p.label}</span>
                <span class="text-sm font-black" style="color:${p.color}">${p.val}%</span>
            </div>
            <div class="kpi-bar"><div class="kpi-bar-fill" style="width:${p.val}%; background:linear-gradient(90deg, ${p.color}, ${p.color}aa)"></div></div>
        </div>
    `).join('');

    // Chart layout per module
    let chartGrid = '';
    if (mod === MODULES.CRM) chartGrid = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Monthly Leads','العملاء الشهريين')}</h4>
                <div class="chart-container"><canvas id="chart-monthly" data-chart></canvas></div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Lead Sources','مصادر العملاء')}</h4>
                <div class="chart-container"><canvas id="chart-sources" data-chart></canvas></div>
            </div>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 mb-6">
            <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Pipeline Stage Distribution','توزيع مراحل المسار')}</h4>
            <div class="chart-container"><canvas id="chart-pipeline" data-chart></canvas></div>
        </div>
    `;

    if (mod === MODULES.HR) chartGrid = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Headcount Growth','نمو عدد الموظفين')}</h4>
                <div class="chart-container"><canvas id="chart-headcount" data-chart></canvas></div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Weekly Attendance %','نسبة الحضور الأسبوعي')}</h4>
                <div class="chart-container"><canvas id="chart-attendance" data-chart></canvas></div>
            </div>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 mb-6">
            <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Employees by Department','الموظفين حسب القسم')}</h4>
            <div class="chart-container"><canvas id="chart-departments" data-chart></canvas></div>
        </div>
    `;

    if (mod === MODULES.FINANCE) chartGrid = `
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 mb-6">
            <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Cash Flow Analysis (K EGP)','تحليل التدفق النقدي (ألف ج.م)')}</h4>
            <div class="chart-container"><canvas id="chart-cashflow" data-chart></canvas></div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Expense Breakdown','توزيع المصاريف')}</h4>
                <div class="chart-container"><canvas id="chart-expenses-breakdown" data-chart></canvas></div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Revenue Trend (K EGP)','اتجاه الإيراد (ألف ج.م)')}</h4>
                <div class="chart-container"><canvas id="chart-revenue" data-chart></canvas></div>
            </div>
        </div>
    `;

    if (mod === MODULES.SALES) chartGrid = `
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 mb-6">
            <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Revenue Trend (K EGP)','اتجاه الإيراد (ألف ج.م)')}</h4>
            <div class="chart-container"><canvas id="chart-revenue" data-chart></canvas></div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Revenue by Sales Rep (K EGP)','الإيراد حسب المندوب')}</h4>
                <div class="chart-container"><canvas id="chart-reps" data-chart></canvas></div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Revenue by Product Mix','الإيراد حسب المنتج')}</h4>
                <div class="chart-container"><canvas id="chart-products" data-chart></canvas></div>
            </div>
        </div>
    `;

    if (mod === MODULES.ACADEMY) chartGrid = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Student Enrollment Trend','اتجاه التسجيل')}</h4>
                <div class="chart-container"><canvas id="chart-enrollment" data-chart></canvas></div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Monthly Revenue (K EGP)','الإيرادات الشهرية (ألف ج.م)')}</h4>
                <div class="chart-container"><canvas id="chart-edu-revenue" data-chart></canvas></div>
            </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Students by Grade','الطلاب حسب المستوى')}</h4>
                <div class="chart-container"><canvas id="chart-grades" data-chart></canvas></div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
                <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-6">${_t('Weekly Attendance %','نسبة الحضور الأسبوعي')}</h4>
                <div class="chart-container"><canvas id="chart-edu-attendance" data-chart></canvas></div>
            </div>
        </div>
    `;

    return `
        <div class="mb-8">
            <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter mb-2">${ut('analytics')}</h2>
            <p class="text-slate-500 text-sm font-medium">${_t('Live performance metrics & visual insights','مؤشرات الأداء الحية والرؤى البيانية')}</p>
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">${kpiCards}</div>
        ${chartGrid}
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800">
            <h4 class="font-black text-sm uppercase tracking-widest text-slate-500 mb-8">${_t('Key Performance Indicators','مؤشرات الأداء الرئيسية')}</h4>
            ${perf}
        </div>
    `;
}
// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function renderDashboard() {
    if (state.module === MODULES.ACADEMY) return renderEduDashboard();
    const config = SYSTEM_MAP[state.module];
    const kpis = state.language==='ar' ? config.kpis.ar : config.kpis.en;
    const color = config.color;

    const kpiCards = kpis.map(k=>`
        <div class="stat-card bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div class="flex items-center justify-between mb-4">
                <div class="p-3 rounded-2xl" style="background:${color}18; color:${color}"><i data-lucide="${k.icon}" size="20"></i></div>
                <span class="badge ${k.delta.includes('+')?'badge-green':'badge-red'}">${k.delta}</span>
            </div>
            <p class="text-3xl font-black text-mantiq-navy dark:text-white mb-1">${k.value}</p>
            <p class="text-slate-500 text-xs font-bold uppercase tracking-widest">${k.label}</p>
        </div>
    `).join('');

    const recentNav = config.nav.filter(n=>n.id!=='dashboard' && !n.isAnalytics).slice(0,4);
    const quickLinks = recentNav.map(n=>`
        <button onclick="setPage('${n.id}')" class="flex items-center gap-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-mantiq-cyan hover:bg-sky-50 dark:hover:bg-slate-800 transition-all text-${state.language==='ar'?'right':'left'} w-full">
            <div class="p-2.5 rounded-xl" style="background:${color}18; color:${color}"><i data-lucide="${n.icon}" size="18"></i></div>
            <div>
                <p class="font-black text-sm text-mantiq-navy dark:text-white">${_t(n.label.en,n.label.ar)}</p>
                <p class="text-xs text-slate-400">${_t('View records →','عرض السجلات ←')}</p>
            </div>
        </button>
    `).join('');

    return `
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">${kpiCards}</div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 bg-white dark:bg-slate-900 rounded-[3rem] p-10 border border-slate-200 dark:border-slate-800 text-center shadow-sm flex flex-col items-center justify-center min-h-[300px]">
                <div class="w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 animate-pulse" style="background:${color}18; color:${color}">
                    <i data-lucide="${config.icon}" size="40"></i>
                </div>
                <h2 class="text-4xl font-black text-mantiq-navy dark:text-white mb-4 uppercase tracking-tighter">${ut('controlCenter')}</h2>
                <p class="text-slate-500 dark:text-slate-400 text-base max-w-md leading-relaxed">${_t(config.description.en, config.description.ar)}</p>
                <button onclick="setPage('analytics')" class="mt-8 px-8 py-4 rounded-2xl font-black text-sm text-white shadow-xl" style="background:${color}">
                    ${_t('View Analytics →','عرض التحليلات ←')}
                </button>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 class="font-black text-xs uppercase tracking-[0.2em] text-slate-400 mb-6">${_t('Quick Access','وصول سريع')}</h3>
                <div class="space-y-3">${quickLinks}</div>
            </div>
        </div>
    `;
}
// ─── TABLE VIEW ───────────────────────────────────────────────────────────────
function renderTable() {
    const currentNav = SYSTEM_MAP[state.module].nav.find(n=>n.id===state.page);
    const pageData = state.data[state.module][state.page] || [];
    const cols = _t(currentNav.tableCols.en, currentNav.tableCols.ar);
    const colsKeys = currentNav.tableCols.en;

    const rowsHtml = pageData.map((row,idx)=>`
        <tr class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all border-b border-slate-50 dark:border-slate-800 last:border-0">
            ${colsKeys.map(k=>`
                <td class="px-8 py-5 text-sm font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                    ${isStatusCol(k) ? badgeHtml(row[k]||'-') : (row[k]||'-')}
                </td>
            `).join('')}
            <td class="px-8 py-5 whitespace-nowrap">
                <div class="flex ${state.language==='en'?'justify-end':'justify-start'} gap-2">
                    <button onclick="pushNotify('${_t('View Only Mode','وضع العرض فقط')}')" class="p-2 rounded-xl hover:bg-sky-50 dark:hover:bg-slate-700 text-mantiq-cyan transition-colors"><i data-lucide="eye" size="16"></i></button>
                    <button onclick="handleDelete(${idx})" class="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-slate-700 text-slate-400 hover:text-rose-500 transition-colors"><i data-lucide="trash-2" size="16"></i></button>
                </div>
            </td>
        </tr>
    `).join('');

    return `
        <div class="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
            <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t(currentNav.label.en,currentNav.label.ar)}</h2>
            <div class="flex gap-3">
                <button onclick="pushNotify('${ut('export')}...')" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-4 rounded-2xl font-black text-sm text-slate-600 dark:text-slate-300 shadow-sm flex items-center gap-2">
                    <i data-lucide="download" size="15"></i>${ut('export')}
                </button>
                <button onclick="state.isModalOpen=true; render();" class="bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy px-8 py-4 rounded-2xl font-black text-sm shadow-xl flex items-center gap-2">
                    <i data-lucide="plus" size="15"></i>${ut('addRecord')}
                </button>
            </div>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden overflow-x-auto custom-scrollbar">
            <table class="w-full text-left border-collapse" dir="${state.language==='ar'?'rtl':'ltr'}">
                <thead class="bg-slate-50/70 dark:bg-slate-800/50 text-[10px] uppercase tracking-[0.2em] font-black text-slate-500">
                    <tr>
                        ${cols.map(c=>`<th class="px-8 py-6 whitespace-nowrap">${c}</th>`).join('')}
                        <th class="px-8 py-6 ${state.language==='en'?'text-right':'text-left'}">${ut('action')}</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml||`<tr><td colspan="20" class="p-20 text-center italic text-slate-400">${_t('No records found','لا توجد سجلات')}</td></tr>`}</tbody>
            </table>
        </div>
    `;
}
// ─── MODAL ────────────────────────────────────────────────────────────────────
function renderModal() {
    const currentNav = SYSTEM_MAP[state.module].nav.find(n=>n.id===state.page);
    const colsEn = currentNav.tableCols.en;
    const colsAr = currentNav.tableCols.ar;
    const inputs = colsEn.map((col,idx)=>`
        <div class="flex flex-col gap-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">${_t(col,colsAr[idx])}</label>
            <input type="text" name="${col}" placeholder="${_t('Enter ','أدخل ')+_t(col,colsAr[idx])}" class="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 text-sm font-bold text-mantiq-navy dark:text-white outline-none focus:ring-2 focus:ring-mantiq-cyan focus:border-transparent" />
        </div>
    `).join('');
    return `
        <div class="fixed inset-0 z-[101] flex items-center justify-center p-6 modal-overlay fade-in">
            <div class="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[2.5rem] p-10 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[85vh] overflow-y-auto custom-scrollbar">
                <div class="flex justify-between items-start mb-8">
                    <div>
                        <h2 class="text-2xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${ut('addRecord')}</h2>
                        <p class="text-slate-500 text-xs mt-1 uppercase font-bold tracking-widest">${_t(currentNav.label.en,currentNav.label.ar)}</p>
                    </div>
                    <button onclick="state.isModalOpen=false; render();" class="text-slate-400 hover:text-rose-500 transition-colors p-2"><i data-lucide="x" size="24"></i></button>
                </div>
                <form id="add-record-form" onsubmit="handleAddData(event)" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    ${inputs}
                    <div class="md:col-span-2 flex gap-3 mt-4">
                        <button type="button" onclick="state.isModalOpen=false; render();" class="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-5 rounded-2xl font-black text-sm uppercase">${ut('cancel')}</button>
                        <button type="submit" class="flex-1 bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy py-5 rounded-2xl font-black text-sm uppercase shadow-xl">${ut('submit')}</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}
// ─── MOBILE NAV ───────────────────────────────────────────────────────────────
function renderMobileNav() {
    const config = SYSTEM_MAP[state.module];
    return `
        <div class="fixed inset-0 z-[100] lg:hidden">
            <div class="absolute inset-0 bg-mantiq-navy/60 backdrop-blur-sm" onclick="state.isMobileMenuOpen=false; render();"></div>
            <div class="absolute ${state.language==='en'?'left-0':'right-0'} top-0 h-full w-4/5 max-w-xs bg-white dark:bg-slate-900 shadow-2xl flex flex-col fade-in">
                <div class="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    ${getLogo("h-6 text-lg")}
                    <button onclick="state.isMobileMenuOpen=false; render();" class="p-2 text-slate-400"><i data-lucide="x" size="24"></i></button>
                </div>
                <nav class="flex-1 p-6 space-y-1 overflow-y-auto custom-scrollbar">
                    ${config.nav.map(item=>`
                        <button onclick="setPage('${item.id}')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${state.page===item.id?'bg-mantiq-cyan text-white shadow-md':'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}">
                            <i data-lucide="${item.icon}" size="18"></i><span>${_t(item.label.en,item.label.ar)}</span>
                        </button>
                    `).join('')}
                </nav>
                <div class="p-8 border-t border-slate-100 dark:border-slate-800">
                    <button onclick="setModule(MODULES.LANDING)" class="w-full py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 font-black text-xs uppercase text-rose-500">
                        ${_t('Exit System','خروج من النظام')}
                    </button>
                </div>
            </div>
        </div>
    `;
}
// ─── MAIN APP ─────────────────────────────────────────────────────────────────
function renderApp() {
    const config = SYSTEM_MAP[state.module];
    const currentNavItem = config.nav.find(n=>n.id===state.page);
    const navHtml = config.nav.map(item=>`
        <button onclick="setPage('${item.id}')" class="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${state.page===item.id ? 'bg-mantiq-cyan text-white shadow-lg shadow-sky-500/30 '+(state.language==='en'?'translate-x-1':'-translate-x-1') : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}">
            <i data-lucide="${item.icon}" size="18"></i>
            <span class="whitespace-nowrap overflow-hidden text-ellipsis">${_t(item.label.en,item.label.ar)}</span>
            ${item.isAnalytics ? `<span class="ml-auto badge badge-blue">${_t('New','جديد')}</span>` : ''}
        </button>
    `).join('');

    return `
        <div class="flex bg-slate-50 dark:bg-slate-950 h-screen overflow-hidden">
            <aside class="hidden lg:flex w-80 h-screen fixed ${state.language==='en'?'left-0 border-r':'right-0 border-l'} top-0 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30 flex-col">
                <div class="p-10 border-b border-slate-200 dark:border-slate-800">
                    <button onclick="setModule(MODULES.LANDING)">${getLogo("h-8 text-xl")}</button>
                </div>
                <nav class="flex-1 p-6 space-y-1 overflow-y-auto custom-scrollbar">
                    <p class="px-6 py-4 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 opacity-60">${_t(config.title.en,config.title.ar)}</p>
                    ${navHtml}
                </nav>
                <div class="p-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-2xl bg-mantiq-navy text-white flex items-center justify-center font-black shadow-lg text-sm">AS</div>
                        <div class="flex-1 min-w-0">
                            <p class="text-sm font-black text-mantiq-navy dark:text-white truncate uppercase">${_t('Ahmed Sharaf','أحمد شرف')}</p>
                            <p class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">${ut('role')}</p>
                        </div>
                        <button onclick="toggleDarkMode()" class="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                            <i data-lucide="${state.darkMode?'sun':'moon'}" size="16"></i>
                        </button>
                    </div>
                </div>
            </aside>

            <div class="flex-1 ${state.language==='en'?'lg:pl-80':'lg:pr-80'} h-screen overflow-y-auto custom-scrollbar">
                <header class="h-28 bg-white/80 dark:bg-slate-950/80 backdrop-blur-3xl border-b border-slate-200 dark:border-slate-800 items-center justify-between px-14 sticky top-0 z-20 hidden lg:flex">
                    <div>
                        <div class="flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">
                            <span>${ut('demoEnv')}</span>
                            <i data-lucide="chevron-right" size="12" class="${state.language==='ar'?'rotate-180':''}"></i>
                            <span class="font-bold" style="color:${config.color}">${_t(config.title.en,config.title.ar)}</span>
                        </div>
                        <h1 class="text-3xl font-black text-mantiq-navy dark:text-white capitalize tracking-tighter">${_t(currentNavItem.label.en, currentNavItem.label.ar)}</h1>
                    </div>
                    <div class="flex items-center gap-4">
                        <button onclick="setLanguage('${state.language==='en'?'ar':'en'}')" class="font-black text-xs uppercase px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            ${state.language==='en'?'Arabic':'English'}
                        </button>
                        <button onclick="state.showTourInvite=true; render();" class="flex items-center gap-1.5 font-black text-xs uppercase px-4 py-2 rounded-xl transition-colors text-white" style="background:${config.color}44; color:${config.color}; border: 1.5px solid ${config.color}55;">
                            <i data-lucide="map" size="14"></i>${_t('Tour','جولة')}
                        </button>
                        <button class="relative p-3 text-slate-400 hover:text-mantiq-cyan" onclick="pushNotify('${_t('No new notifications','لا توجد إشعارات جديدة')}')">
                            <i data-lucide="bell" size="22"></i>
                            <span class="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-950"></span>
                        </button>
                        <button onclick="setModule(MODULES.LANDING)" class="p-3 text-slate-400 hover:text-rose-500 transition-colors"><i data-lucide="log-out" size="22"></i></button>
                    </div>
                </header>

                <!-- Mobile Header -->
                <div class="lg:hidden flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30">
                    <button onclick="setModule(MODULES.LANDING)">${getLogo("h-6 text-lg")}</button>
                    <button onclick="toggleMobileMenu()" class="p-2 bg-mantiq-cyan text-white rounded-lg shadow-lg"><i data-lucide="menu" size="18"></i></button>
                </div>

                <main class="p-6 md:p-14 max-w-[1600px] mx-auto fade-in">
                    ${renderWorkspace()}
                </main>
            </div>
        </div>
        ${state.isMobileMenuOpen ? renderMobileNav() : ''}
        ${state.isModalOpen ? (state.addLeadMode ? renderAddLeadModal() : renderModal()) : ''}
        ${state.openLeadId ? renderLeadDrawer() : ''}
    `;
}

function renderWorkspace() {
    if (state.page === 'dashboard') return renderDashboard();
    if (state.page === 'analytics') return renderAnalytics();

    // ── CRM ──────────────────────────────────────────────────────────────────
    if (state.module === MODULES.CRM) {
        if (state.page === 'leads')         return state.leadsView === 'table' ? renderLeadsTable() : renderLeadsPipeline();
        if (state.page === 'customers')     return renderCrmCustomers();
        if (state.page === 'contacts')      return renderCrmContacts();
        if (state.page === 'deals')         return renderCrmDeals();
        if (state.page === 'activities')    return renderCrmActivities();
        if (state.page === 'communication') return renderCrmCommunication();
        if (state.page === 'reports')       return renderCrmReports();
    }

    // ── HR ───────────────────────────────────────────────────────────────────
    if (state.module === MODULES.HR) {
        if (state.page === 'directory')    return renderHrDirectory();
        if (state.page === 'attendance')   return renderHrAttendance();
        if (state.page === 'leaves')       return renderHrLeaves();
        if (state.page === 'payroll')      return renderHrPayroll();
        if (state.page === 'contracts')    return renderHrContracts();
        if (state.page === 'recruitment')  return renderHrRecruitment();
        if (state.page === 'performance')  return renderHrPerformance();
        if (state.page === 'training')     return renderHrTraining();
        if (state.page === 'violations')   return renderHrViolations();
        if (state.page === 'offboarding')  return renderHrOffboarding();
        if (state.page === 'hr_reports')   return renderHrReports();
        if (state.page === 'hr_settings')  return renderHrSettings();
    }

    // ── FINANCE ───────────────────────────────────────────────────────────────
    if (state.module === MODULES.FINANCE) {
        if (state.page === 'income')       return renderFinanceIncome();
        if (state.page === 'expenses')     return renderFinanceExpenses();
        if (state.page === 'invoices')     return renderFinanceInvoices();
        if (state.page === 'budgeting')    return renderFinanceBudgeting();
        if (state.page === 'profitloss')   return renderFinanceProfitloss();
    }

    // ── SALES ─────────────────────────────────────────────────────────────────
    if (state.module === MODULES.SALES) {
        if (state.page === 'leads')         return state.leadsView === 'table' ? renderLeadsTable() : renderLeadsPipeline();
        if (state.page === 'opportunities') return renderSalesOpportunities();
        if (state.page === 'quotations')    return renderSalesQuotations();
        if (state.page === 'orders')        return renderSalesOrders();
        if (state.page === 'products')      return renderSalesProducts();
        if (state.page === 'targets')       return renderSalesTargets();
        if (state.page === 'commissions')   return renderSalesCommissions();
        if (state.page === 'customers')     return renderSalesCustomers();
        if (state.page === 'reports')       return renderSalesReports();
    }

    // ── ACADEMY ───────────────────────────────────────────────────────────────
    if (state.module === MODULES.ACADEMY) {
        if (state.page === 'edu_students')   return state.edu.viewingStudentId ? renderEduStudentProfile() : renderEduStudentsList();
        if (state.page === 'edu_teachers')   return renderEduTeachers();
        if (state.page === 'edu_attendance') return renderEduAttendance();
        if (state.page === 'edu_cashflow')   return renderEduCashflow();
        if (state.page === 'edu_config')     return renderEduConfig();
    }

    // Fallback generic table for any remaining pages
    return renderTable();
}

