// ─── DEMO RENDERERS ────────────────────────────────────────────────────────────
// Rich purpose-built views for every page across CRM, HR, Finance, Sales, Academy.
// Each renderer replaces the generic table with contextual UI suited to its data.
// ──────────────────────────────────────────────────────────────────────────────

// ══════════════════════════════════════════════════════════════════════════════
// SHARED HELPERS
// ══════════════════════════════════════════════════════════════════════════════

function _pageHeader(title, subtitle, color, actionLabel, actionFn) {
    return `
        <div class="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-8">
            <div>
                <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${title}</h2>
                ${subtitle ? `<p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">${subtitle}</p>` : ''}
            </div>
            <div class="flex gap-3 flex-shrink-0">
                <button onclick="pushNotify('${_t('Exporting...','جاري التصدير...')}')" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-2xl font-black text-xs text-slate-600 dark:text-slate-300 shadow-sm flex items-center gap-2">
                    <i data-lucide="download" size="14"></i>${ut('export')}
                </button>
                ${actionLabel ? `<button onclick="${actionFn}" class="text-white px-7 py-3 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2" style="background:${color||'#001e3c'}">
                    <i data-lucide="plus" size="14"></i>${actionLabel}
                </button>` : ''}
            </div>
        </div>`;
}

function _statRow(stats) {
    return `<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        ${stats.map(s=>`
        <div class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <p class="text-[10px] font-black uppercase tracking-widest mb-2" style="color:${s.color||'#38bdf8'}">${s.label}</p>
            <p class="text-2xl font-black text-mantiq-navy dark:text-white">${s.value}</p>
        </div>`).join('')}
    </div>`;
}

function _searchBar(placeholder, extraFilters='') {
    return `
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-4 mb-6 flex flex-wrap gap-3 items-center shadow-sm">
            <div class="flex-1 min-w-48 relative">
                <i data-lucide="search" class="absolute ${state.language==='en'?'left-4':'right-4'} top-1/2 -translate-y-1/2 text-slate-400" style="width:15px;height:15px;"></i>
                <input type="text" placeholder="${placeholder}" class="w-full bg-slate-50 dark:bg-slate-800 ${state.language==='en'?'pl-11':'pr-11'} px-4 py-3 rounded-xl text-sm outline-none font-bold" />
            </div>
            ${extraFilters}
        </div>`;
}

function _richTable(cols, rows, colWidths) {
    return `
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse" dir="${state.language==='ar'?'rtl':'ltr'}">
                    <thead class="bg-slate-50/80 dark:bg-slate-800/60 text-[10px] uppercase tracking-[0.18em] font-black text-slate-400 border-b border-slate-100 dark:border-slate-800">
                        <tr>${cols.map(c=>`<th class="px-7 py-5 whitespace-nowrap">${c}</th>`).join('')}<th class="px-7 py-5 ${state.language==='en'?'text-right':'text-left'}">${ut('action')}</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/60">
                        ${rows||`<tr><td colspan="${cols.length+1}" class="py-20 text-center text-slate-300 dark:text-slate-600 italic font-bold">${_t('No records found','لا توجد سجلات')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>`;
}

function _actionBtns(idx, eyeFn) {
    return `<div class="flex ${state.language==='en'?'justify-end':'justify-start'} gap-1.5">
        ${eyeFn ? `<button onclick="${eyeFn}" class="p-2 rounded-xl hover:bg-sky-50 dark:hover:bg-slate-700 transition-colors" style="color:#38bdf8"><i data-lucide="eye" size="15"></i></button>` : ''}
        <button onclick="handleDelete(${idx})" class="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-slate-700 text-slate-300 hover:text-rose-500 transition-colors"><i data-lucide="trash-2" size="15"></i></button>
    </div>`;
}

function _progressBar(val, color, max=100) {
    const pct = Math.min(100, Math.round((parseFloat(val)||0)/max*100));
    return `<div class="flex items-center gap-3">
        <div class="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div class="h-full rounded-full transition-all" style="width:${pct}%;background:${color}"></div>
        </div>
        <span class="text-xs font-black w-10 text-right" style="color:${color}">${val}</span>
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// CRM RENDERERS
// ══════════════════════════════════════════════════════════════════════════════

function renderCrmCustomers() {
    const data = state.data[MODULES.CRM].customers || [];
    const color = '#38bdf8';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white flex-shrink-0" style="background:${color}">${(r.Company||'?').charAt(0)}</div>
                    <div>
                        <p class="text-sm font-black text-mantiq-navy dark:text-white">${r.Company||'-'}</p>
                        <p class="text-[10px] text-slate-400 font-bold">${r['Customer ID']||''}</p>
                    </div>
                </div>
            </td>
            <td class="px-7 py-4 text-xs font-bold text-slate-500">${r.Industry||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-slate-500">${r.Email||'-'}</td>
            <td class="px-7 py-4"><span class="px-3 py-1 rounded-xl text-[10px] font-black" style="background:${color}18;color:${color}">${r.Segment||'-'}</span></td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.LTV||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Customers','العملاء'), data.length+' '+_t('accounts','حساب'), color, _t('Add Customer','إضافة عميل'), "state.isModalOpen=true;render()")
        + _searchBar(_t('Search customers...','ابحث عن عميل...'))
        + _richTable([_t('Company','الشركة'),_t('Industry','القطاع'),_t('Email','البريد'),_t('Segment','الشريحة'),_t('LTV','القيمة'),_t('Status','الحالة')], rows);
}

function renderCrmContacts() {
    const data = state.data[MODULES.CRM].contacts || [];
    const color = '#38bdf8';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm text-white" style="background:linear-gradient(135deg,${color},#0284c7)">${(r.Name||'?').charAt(0)}</div>
                    <div>
                        <p class="text-sm font-black text-mantiq-navy dark:text-white">${r.Name||'-'}</p>
                        <p class="text-[10px] text-slate-400 font-bold uppercase">${r['Job Title']||''}</p>
                    </div>
                </div>
            </td>
            <td class="px-7 py-4 text-xs font-bold text-slate-500">${r.Company||'-'}</td>
            <td class="px-7 py-4">
                <a class="text-xs font-bold text-mantiq-cyan">${r.Mobile||'-'}</a>
            </td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Last Contact']||'-'}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Contacts','جهات الاتصال'), data.length+' '+_t('contacts','جهة'), color, _t('Add Contact','إضافة جهة اتصال'), "state.isModalOpen=true;render()")
        + _searchBar(_t('Search contacts...','ابحث عن جهة اتصال...'))
        + _richTable([_t('Name','الاسم'),_t('Company','الشركة'),_t('Mobile','الجوال'),_t('Last Contact','آخر تواصل')], rows);
}

function renderCrmDeals() {
    const data = state.data[MODULES.CRM].deals || [];
    const color = '#38bdf8';
    const totalVal = data.reduce((s,r)=>s+(parseFloat((r.Value||'').replace(/[^0-9.]/g,''))||0),0);
    const won = data.filter(r=>(r.Stage||'').toLowerCase().includes('won')).length;
    const stats = [
        {label:_t('Total Deals','إجمالي الصفقات'), value:data.length, color},
        {label:_t('Pipeline Value','قيمة المسار'), value:(totalVal/1000).toFixed(0)+'K EGP', color:'#34d399'},
        {label:_t('Closed Won','مغلقة-فوز'), value:won, color:'#34d399'},
        {label:_t('Avg Probability','متوسط الاحتمال'), value:'64%', color:'#fb923c'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 font-black text-xs text-slate-400">${r['Deal ID']||'-'}</td>
            <td class="px-7 py-4">
                <p class="text-sm font-black text-mantiq-navy dark:text-white">${r['Deal Name']||'-'}</p>
                <p class="text-[10px] text-slate-400">${r.Account||''}</p>
            </td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Value||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Stage||'-')}</td>
            <td class="px-7 py-4">${_progressBar(r['Probability']||'0%', color)}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Close Date']||'-'}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Deals','الصفقات'), data.length+' '+_t('active deals','صفقة نشطة'), color, _t('Add Deal','إضافة صفقة'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('ID','المعرف'),_t('Deal','الصفقة'),_t('Value','القيمة'),_t('Stage','المرحلة'),_t('Probability','الاحتمال'),_t('Close Date','إغلاق')], rows);
}

function renderCrmActivities() {
    const data = state.data[MODULES.CRM].activities || [];
    const color = '#38bdf8';
    const iconMap = {'Call':'phone-call','Email':'mail','Demo':'monitor','Meeting':'users','Follow-up':'refresh-cw'};
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4">
                <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-xl flex items-center justify-center" style="background:${color}18;color:${color}">
                        <i data-lucide="${iconMap[r.Type]||'activity'}" size="13"></i>
                    </div>
                    <span class="text-xs font-black uppercase">${r.Type||'-'}</span>
                </div>
            </td>
            <td class="px-7 py-4 text-sm font-bold text-mantiq-navy dark:text-white">${r.Subject||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-slate-500">${r['Assigned To']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Due Date']||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black uppercase px-2 py-1 rounded-lg ${(r.Priority||'').toLowerCase()==='high'?'bg-rose-50 text-rose-500 dark:bg-rose-950/40':'bg-slate-100 dark:bg-slate-800 text-slate-500'}">${r.Priority||'-'}</span></td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Pending')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Activities','الأنشطة'), _t('Calls · Emails · Demos · Meetings','مكالمات · بريد · عروض · اجتماعات'), color, _t('Log Activity','تسجيل نشاط'), "state.isModalOpen=true;render()")
        + _richTable([_t('Type','النوع'),_t('Subject','الموضوع'),_t('Assigned To','المسؤول'),_t('Due Date','الموعد'),_t('Priority','الأولوية'),_t('Status','الحالة')], rows);
}

function renderCrmCommunication() {
    const data = state.data[MODULES.CRM].communication || [];
    const color = '#38bdf8';
    const typeIcon = {'Email':'mail','Call':'phone-call','SMS':'message-circle','Meeting':'calendar'};
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Log ID']||'-'}</td>
            <td class="px-7 py-4">
                <div class="flex items-center gap-2">
                    <i data-lucide="${typeIcon[r.Type]||'message-circle'}" size="14" style="color:${color}"></i>
                    <span class="text-xs font-black uppercase text-slate-600 dark:text-slate-300">${r.Type||'-'}</span>
                </div>
            </td>
            <td class="px-7 py-4 text-sm font-bold text-mantiq-navy dark:text-white">${r['From/To']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Subject||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Duration||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Date||'-'}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Communication Log','سجل التواصل'), data.length+' '+_t('entries','سجل'), color, _t('Log Entry','تسجيل تواصل'), "state.isModalOpen=true;render()")
        + _richTable([_t('ID','المعرف'),_t('Type','النوع'),_t('From/To','من/إلى'),_t('Subject','الموضوع'),_t('Duration','المدة'),_t('Date','التاريخ')], rows);
}

function renderCrmReports() {
    const data = state.data[MODULES.CRM].reports || [];
    const color = '#38bdf8';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r['Report Type']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Period||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r.Value||'-'}</td>
            <td class="px-7 py-4">
                <span class="text-xs font-black ${(r['Growth %']||'').startsWith('+')?'text-emerald-600':'text-rose-500'}">${r['Growth %']||'-'}</span>
            </td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Generated By']||'-'}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('CRM Reports','تقارير العملاء'), _t('Performance summaries','ملخصات الأداء'), color, _t('Generate Report','إنشاء تقرير'), "pushNotify('"+_t('Generating report...','جاري إنشاء التقرير...')+"')")
        + _richTable([_t('Report','التقرير'),_t('Period','الفترة'),_t('Value','القيمة'),_t('Growth','النمو'),_t('By','بواسطة')], rows);
}

// ══════════════════════════════════════════════════════════════════════════════
// HR RENDERERS
// ══════════════════════════════════════════════════════════════════════════════

function renderHrDirectory() {
    const data = state.data[MODULES.HR].directory || [];
    const color = '#a78bfa';
    const active = data.filter(r=>r.Status==='Active').length;
    const stats = [
        {label:_t('Total Staff','إجمالي الموظفين'), value:data.length, color},
        {label:_t('Active','نشط'), value:active, color:'#34d399'},
        {label:_t('Departments','الأقسام'), value:[...new Set(data.map(r=>r.Dept))].length, color:'#38bdf8'},
        {label:_t('Contract Types','أنواع العقود'), value:[...new Set(data.map(r=>r.Contract))].length, color:'#fb923c'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm text-white flex-shrink-0" style="background:${color}">${(r['Full Name']||'?').charAt(0)}</div>
                    <div>
                        <p class="text-sm font-black text-mantiq-navy dark:text-white">${r['Full Name']||'-'}</p>
                        <p class="text-[10px] text-slate-400 font-bold">${r['E-ID']||''}</p>
                    </div>
                </div>
            </td>
            <td class="px-7 py-4"><p class="text-xs font-black text-mantiq-navy dark:text-white">${r['Job Title']||'-'}</p><p class="text-[10px] text-slate-400">${r.Grade||''}</p></td>
            <td class="px-7 py-4"><span class="px-2 py-1 rounded-lg text-[10px] font-black bg-purple-50 dark:bg-purple-950/30 text-purple-600">${r.Dept||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-500">${r['Direct Manager']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Hire Date']||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-slate-500">${r.Contract||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Employee Directory','دليل الموظفين'), data.length+' '+_t('employees','موظف'), color, _t('Add Employee','إضافة موظف'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _searchBar(_t('Search employees...','ابحث عن موظف...'))
        + _richTable([_t('Employee','الموظف'),_t('Role & Grade','المنصب والدرجة'),_t('Dept','القسم'),_t('Manager','المدير'),_t('Hired','التعيين'),_t('Contract','العقد'),_t('Status','الحالة')], rows);
}

function renderHrAttendance() {
    const data = state.data[MODULES.HR].attendance || [];
    const color = '#a78bfa';
    const late = data.filter(r=>parseInt(r['Late Mins']||0)>0).length;
    const ot   = data.filter(r=>parseFloat(r['Overtime Hrs']||0)>0).length;
    const stats = [
        {label:_t('Records Today','سجلات اليوم'), value:data.length, color},
        {label:_t('Late Arrivals','متأخرون'), value:late, color:'#f87171'},
        {label:_t('Overtime Staff','إضافي'), value:ot, color:'#fb923c'},
        {label:_t('Avg Hours','متوسط الساعات'), value:'8.4h', color:'#34d399'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs text-slate-400 font-bold">${r.Date||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Employee||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600">${r.Shift||'-'}</span></td>
            <td class="px-7 py-4 text-xs font-bold text-emerald-600">${r.In||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-rose-500">${r.Out||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r.Hours||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black ${parseFloat(r['Overtime Hrs']||0)>0?'text-amber-600':'text-slate-400'}">${r['Overtime Hrs']||'0h'}</span></td>
            <td class="px-7 py-4"><span class="text-[10px] font-black ${parseInt(r['Late Mins']||0)>0?'text-rose-500 bg-rose-50 dark:bg-rose-950/30 px-2 py-0.5 rounded-lg':'text-slate-400'}">${parseInt(r['Late Mins']||0)>0?(r['Late Mins']+'min'):_t('On Time','في الوقت')}</span></td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Present')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Attendance','الحضور والانصراف'), _t('Daily shift records','سجلات الورديات اليومية'), color, _t('Add Record','إضافة سجل'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('Date','التاريخ'),_t('Employee','الموظف'),_t('Dept','القسم'),_t('Shift','الوردية'),_t('In','دخول'),_t('Out','خروج'),_t('Hours','الساعات'),_t('OT','إضافي'),_t('Late','تأخر'),_t('Status','الحالة')], rows);
}

function renderHrLeaves() {
    const data = state.data[MODULES.HR].leaves || [];
    const color = '#a78bfa';
    const pending = data.filter(r=>(r.Status||'').toLowerCase()==='pending').length;
    const approved = data.filter(r=>(r.Status||'').toLowerCase()==='approved').length;
    const stats = [
        {label:_t('Total Requests','إجمالي الطلبات'), value:data.length, color},
        {label:_t('Pending Approval','في الانتظار'), value:pending, color:'#fb923c'},
        {label:_t('Approved','معتمدة'), value:approved, color:'#34d399'},
        {label:_t('Avg Balance','متوسط الرصيد'), value:'14 days', color:'#38bdf8'}
    ];
    const typeColor = {Annual:'#34d399', Sick:'#f87171', Emergency:'#fb923c', Unpaid:'#94a3b8', Maternity:'#818cf8'};
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Leave ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Employee||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4"><span class="px-3 py-1 rounded-full text-[9px] font-black" style="background:${typeColor[r.Type]||'#38bdf8'}20;color:${typeColor[r.Type]||'#38bdf8'}">${r.Type||'-'}</span></td>
            <td class="px-7 py-4 text-xs font-bold" style="color:${color}">${r['Balance Left']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Start||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.End||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Days||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r['Approved By']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Pending')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Leave Management','إدارة الإجازات'), _t('Requests · Approvals · Balances','الطلبات · الموافقات · الأرصدة'), color, _t('New Request','طلب جديد'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('ID','المعرف'),_t('Employee','الموظف'),_t('Dept','القسم'),_t('Type','النوع'),_t('Balance','الرصيد'),_t('Start','البداية'),_t('End','النهاية'),_t('Days','الأيام'),_t('Approved By','معتمد من'),_t('Status','الحالة')], rows);
}

function renderHrPayroll() {
    const data = state.data[MODULES.HR].payroll || [];
    const color = '#a78bfa';
    const totalNet = data.reduce((s,r)=>s+(parseFloat((r['Net Pay']||'').replace(/[^0-9.]/g,''))||0),0);
    const stats = [
        {label:_t('Total Net Pay','إجمالي الصافي'), value:(totalNet/1000).toFixed(0)+'K EGP', color:'#34d399'},
        {label:_t('Employees on Run','الموظفون'), value:data.length, color},
        {label:_t('Approved','معتمد'), value:data.filter(r=>(r.Status||'').toLowerCase()==='approved').length, color:'#38bdf8'},
        {label:_t('Transferred','محوّل'), value:data.filter(r=>(r.Status||'').toLowerCase()==='paid').length, color:'#fb923c'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs text-slate-400">${r.Month||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Employee||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Base||'-'}</td>
            <td class="px-7 py-4 text-xs text-emerald-600 font-bold">+${r['Housing Allow.']||'0'}</td>
            <td class="px-7 py-4 text-xs text-emerald-600 font-bold">+${r['Overtime Pay']||'0'}</td>
            <td class="px-7 py-4 text-xs font-bold ${r.Bonus&&r.Bonus!=='0 EGP'?'text-amber-500':'text-slate-400'}">+${r.Bonus||'0'}</td>
            <td class="px-7 py-4 text-xs text-rose-500 font-bold">-${r.Deductions||'0'}</td>
            <td class="px-7 py-4 text-xs text-rose-500 font-bold">-${r['Income Tax']||'0'}</td>
            <td class="px-7 py-4 text-lg font-black" style="color:${color}">${r['Net Pay']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Draft')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Payroll','مسير الرواتب'), _t('Monthly payroll run','مسير الرواتب الشهري'), color, _t('Run Payroll','تشغيل المسير'), "pushNotify('"+_t('Payroll run initiated...','بدأ تشغيل المسير...')+"')")
        + _statRow(stats)
        + _richTable([_t('Month','الشهر'),_t('Employee','الموظف'),_t('Dept','القسم'),_t('Base','الأساسي'),_t('Housing','السكن'),_t('OT Pay','إضافي'),_t('Bonus','مكافأة'),_t('Deduct.','خصومات'),_t('Tax','ضريبة'),_t('Net Pay','الصافي'),_t('Status','الحالة')], rows);
}

function renderHrContracts() {
    const data = state.data[MODULES.HR].contracts || [];
    const color = '#a78bfa';
    const expiring = data.filter(r=>{
        const d=new Date(r['Renewal Date']||''); const n=new Date();
        return d>n && (d-n)<30*24*60*60*1000;
    }).length;
    const stats = [
        {label:_t('Total Contracts','إجمالي العقود'), value:data.length, color},
        {label:_t('Expiring Soon','تنتهي قريبًا'), value:expiring, color:'#fb923c'},
        {label:_t('Active','نشطة'), value:data.filter(r=>r.Status==='Active').length, color:'#34d399'},
        {label:_t('Contract Types','أنواع العقود'), value:[...new Set(data.map(r=>r.Type))].length, color:'#38bdf8'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Contract ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Employee||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4"><span class="px-2 py-1 rounded-lg text-[10px] font-black" style="background:${color}18;color:${color}">${r.Type||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Start||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Probation End']||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-amber-600">${r['Renewal Date']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r['Notice Period']||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-0.5 rounded-lg ${r.Documents==='Complete'?'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30':'bg-amber-50 text-amber-600 dark:bg-amber-950/30'}">${r.Documents||'-'}</span></td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Contracts','العقود والتعيينات'), _t('Employment contracts & renewal tracker','عقود التوظيف ومتابعة التجديد'), color, _t('New Contract','عقد جديد'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('ID','المعرف'),_t('Employee','الموظف'),_t('Dept','القسم'),_t('Type','النوع'),_t('Start','البداية'),_t('Probation End','نهاية التجربة'),_t('Renewal','التجديد'),_t('Notice','الإشعار'),_t('Documents','المستندات'),_t('Status','الحالة')], rows);
}

function renderHrRecruitment() {
    const data = state.data[MODULES.HR].recruitment || [];
    const color = '#a78bfa';
    const stageColors = {Sourcing:'#38bdf8',Screening:'#fb923c',Interview:'#818cf8','Offer Sent':'#f472b6',Hired:'#34d399',Rejected:'#f87171'};
    const stats = [
        {label:_t('Open Requisitions','طلبات مفتوحة'), value:data.length, color},
        {label:_t('Total Applicants','إجمالي المتقدمين'), value:data.reduce((s,r)=>s+(parseInt(r['# Applied'])||0),0), color:'#38bdf8'},
        {label:_t('Interviews Held','مقابلات أُجريت'), value:data.reduce((s,r)=>s+(parseInt(r['# Interviewed'])||0),0), color:'#fb923c'},
        {label:_t('Hired','تم التعيين'), value:data.filter(r=>r.Stage==='Hired').length, color:'#34d399'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Req-ID']||'-'}</td>
            <td class="px-7 py-4"><p class="text-sm font-black text-mantiq-navy dark:text-white">${r['Job Title']||'-'}</p><p class="text-[10px] text-slate-400">${r.Level||''}</p></td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4">
                <div class="flex items-center gap-2">
                    <span class="text-sm font-black" style="color:${color}">${r['# Applied']||0}</span>
                    <span class="text-slate-300">→</span>
                    <span class="text-sm font-black text-amber-500">${r['# Screened']||0}</span>
                    <span class="text-slate-300">→</span>
                    <span class="text-sm font-black text-purple-500">${r['# Interviewed']||0}</span>
                </div>
            </td>
            <td class="px-7 py-4"><span class="px-3 py-1 rounded-full text-[9px] font-black" style="background:${stageColors[r.Stage]||'#38bdf8'}20;color:${stageColors[r.Stage]||'#38bdf8'}">${r.Stage||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Hiring Manager']||'-'}</td>
            <td class="px-7 py-4"><span class="text-xs font-black ${parseInt(r['Days Open']||0)>30?'text-rose-500':'text-emerald-600'}">${r['Days Open']||0}d</span></td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Recruitment','التوظيف'), _t('Open positions & applicant pipeline','المناصب المفتوحة ومسار المتقدمين'), color, _t('New Requisition','طلب توظيف جديد'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('Req-ID','المعرف'),_t('Position','المنصب'),_t('Dept','القسم'),_t('Pipeline (Applied→Screen→Interview)','المسار'),_t('Stage','المرحلة'),_t('Hiring Mgr','مدير التوظيف'),_t('Days Open','أيام مفتوحة'),_t('Status','الحالة')], rows);
}

function renderHrPerformance() {
    const data = state.data[MODULES.HR].performance || [];
    const color = '#a78bfa';
    const gradeColors = {Excellent:'#34d399','Very Good':'#38bdf8',Good:'#fb923c','Needs Improvement':'#f87171',Outstanding:'#818cf8'};
    const actionColors = {Promotion:'#34d399','Salary Increase':'#38bdf8',PIP:'#f87171',Commendation:'#818cf8','No Change':'#94a3b8'};
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs text-slate-400 font-bold">${r['Review ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Employee||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Period||'-'}</td>
            <td class="px-7 py-4">
                <div class="flex flex-col gap-1">
                    <div class="flex justify-between text-[10px] font-black">
                        <span class="text-slate-400">${_t('Self','ذاتي')}</span><span style="color:${color}">${r['Self Score']||'-'}</span>
                    </div>
                    <div class="flex justify-between text-[10px] font-black">
                        <span class="text-slate-400">${_t('Mgr','المدير')}</span><span style="color:#38bdf8">${r['Mgr Score']||'-'}</span>
                    </div>
                </div>
            </td>
            <td class="px-7 py-4">${_progressBar(r['KPI %']||'0%', color)}</td>
            <td class="px-7 py-4"><span class="px-3 py-1.5 rounded-xl text-[9px] font-black" style="background:${gradeColors[r['Overall Grade']]||'#38bdf8'}20;color:${gradeColors[r['Overall Grade']]||'#38bdf8'}">${r['Overall Grade']||'-'}</span></td>
            <td class="px-7 py-4"><span class="px-2 py-1 rounded-lg text-[9px] font-black" style="background:${actionColors[r['Next Action']]||'#94a3b8'}15;color:${actionColors[r['Next Action']]||'#94a3b8'}">${r['Next Action']||'-'}</span></td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Pending')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Performance Reviews','تقييم الأداء'), _t('KPI scores · Calibration · Next actions','نقاط الأداء · المعايرة · الإجراءات التالية'), color, _t('New Review','تقييم جديد'), "state.isModalOpen=true;render()")
        + _richTable([_t('ID','المعرف'),_t('Employee','الموظف'),_t('Dept','القسم'),_t('Period','الفترة'),_t('Scores','النقاط'),_t('KPI %','نسبة الأداء'),_t('Grade','الدرجة'),_t('Next Action','الإجراء التالي'),_t('Status','الحالة')], rows);
}

function renderHrTraining() {
    const data = state.data[MODULES.HR].training || [];
    const color = '#a78bfa';
    const totalCost = data.reduce((s,r)=>s+(parseFloat((r['Cost (EGP)']||'').replace(/[^0-9.]/g,''))||0),0);
    const stats = [
        {label:_t('Active Courses','الدورات النشطة'), value:data.length, color},
        {label:_t('Total Enrolled','إجمالي المسجلين'), value:data.reduce((s,r)=>s+(parseInt(r.Enrolled)||0),0), color:'#38bdf8'},
        {label:_t('Completed','مكتملون'), value:data.reduce((s,r)=>s+(parseInt(r.Completed)||0),0), color:'#34d399'},
        {label:_t('Total Cost','إجمالي التكلفة'), value:(totalCost/1000).toFixed(0)+'K EGP', color:'#fb923c'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Course ID']||'-'}</td>
            <td class="px-7 py-4"><p class="text-sm font-black text-mantiq-navy dark:text-white">${r['Training Name']||'-'}</p><p class="text-[10px] text-slate-400">${r.Provider||''}</p></td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-1 rounded-lg ${r.Mandatory==='Yes'?'bg-rose-50 text-rose-600 dark:bg-rose-950/30':'bg-slate-100 dark:bg-slate-800 text-slate-500'}">${r.Mandatory==='Yes'?_t('Mandatory','إلزامي'):_t('Optional','اختياري')}</span></td>
            <td class="px-7 py-4">
                ${_progressBar(
                    Math.round(((parseInt(r.Completed)||0)/(parseInt(r.Enrolled)||1))*100)+'%',
                    color
                )}
            </td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r['Cost (EGP)']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Cert Expiry']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Training & Development','التدريب والتطوير'), _t('Courses · Enrollments · Certifications','الدورات · التسجيل · الشهادات'), color, _t('Add Course','إضافة دورة'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('ID','المعرف'),_t('Course','الدورة'),_t('Required','الإلزامية'),_t('Completion','الإتمام'),_t('Cost','التكلفة'),_t('Cert Expiry','انتهاء الشهادة'),_t('Status','الحالة')], rows);
}

function renderHrViolations() {
    const data = state.data[MODULES.HR].violations || [];
    const color = '#a78bfa';
    const sevColors = {'Verbal Warning':'#fb923c','Written Warning':'#f87171','Final Warning':'#dc2626','Suspension':'#7f1d1d','Termination':'#450a0a'};
    const stats = [
        {label:_t('Total Incidents','إجمالي المخالفات'), value:data.length, color},
        {label:_t('Verbal Warnings','تحذيرات شفهية'), value:data.filter(r=>r.Severity==='Verbal Warning').length, color:'#fb923c'},
        {label:_t('Written Warnings','تحذيرات مكتوبة'), value:data.filter(r=>r.Severity==='Written Warning').length, color:'#f87171'},
        {label:_t('Resolved','محلولة'), value:data.filter(r=>(r.Status||'').toLowerCase()==='resolved').length, color:'#34d399'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Ref #']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Employee||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600">${r['Incident Type']||'-'}</span></td>
            <td class="px-7 py-4"><span class="text-[9px] font-black px-3 py-1 rounded-full" style="background:${sevColors[r.Severity]||'#fb923c'}20;color:${sevColors[r.Severity]||'#fb923c'}">${r.Severity||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Incident Date']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r['Action Taken']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Issued By']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Resolved By']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Open')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Violations & Discipline','المخالفات والإجراءات التأديبية'), _t('Full disciplinary audit trail','سجل تأديبي كامل'), color, _t('Log Incident','تسجيل مخالفة'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('Ref','المرجع'),_t('Employee','الموظف'),_t('Dept','القسم'),_t('Type','النوع'),_t('Severity','الخطورة'),_t('Date','التاريخ'),_t('Action','الإجراء'),_t('Issued By','صادر من'),_t('Resolved','تاريخ الحل'),_t('Status','الحالة')], rows);
}

function renderHrOffboarding() {
    const data = state.data[MODULES.HR].offboarding || [];
    const color = '#a78bfa';
    const reasonColors = {Resignation:'#fb923c',Termination:'#f87171',Retirement:'#38bdf8','End of Contract':'#818cf8','Mutual Agreement':'#34d399'};
    const stats = [
        {label:_t('Total Exits','إجمالي المغادرات'), value:data.length, color},
        {label:_t('Resignations','استقالات'), value:data.filter(r=>r.Reason==='Resignation').length, color:'#fb923c'},
        {label:_t('Clearance Complete','تخليص مكتمل'), value:data.filter(r=>r.Clearance==='Complete').length, color:'#34d399'},
        {label:_t('Certs Issued','شهادات صدرت'), value:data.filter(r=>r.Certificate==='Issued').length, color:'#38bdf8'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Exit ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Employee||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Dept||'-'}</td>
            <td class="px-7 py-4"><span class="text-[9px] font-black px-3 py-1 rounded-full" style="background:${reasonColors[r.Reason]||'#94a3b8'}18;color:${reasonColors[r.Reason]||'#94a3b8'}">${r.Reason||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Last Day']||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-0.5 rounded-lg ${r.Clearance==='Complete'?'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30':'bg-amber-50 text-amber-600 dark:bg-amber-950/30'}">${r.Clearance||'-'}</span></td>
            <td class="px-7 py-4 text-xs font-bold" style="color:${color}">${r['Exit Interview']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-emerald-600">${r['Final Settlement']||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black ${r.Certificate==='Issued'?'text-emerald-600':'text-amber-500'}">${r.Certificate||'-'}</span></td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'In Progress')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Offboarding','إنهاء الخدمة'), _t('Exit workflow · Clearance · Final settlement','سير عمل الخروج · التخليص · التسوية النهائية'), color, _t('New Exit','إضافة مغادرة'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('ID','المعرف'),_t('Employee','الموظف'),_t('Dept','القسم'),_t('Reason','السبب'),_t('Last Day','آخر يوم'),_t('Clearance','التخليص'),_t('Exit Score','تقييم الخروج'),_t('Settlement','التسوية'),_t('Certificate','الشهادة'),_t('Status','الحالة')], rows);
}

function renderHrReports() {
    const data = state.data[MODULES.HR].hr_reports || [];
    const color = '#a78bfa';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Report ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r['Report Name']||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-1 rounded-lg" style="background:${color}18;color:${color}">${r.Category||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Period||'-'}</td>
            <td class="px-7 py-4 text-xl font-black text-mantiq-navy dark:text-white">${r['Key Metric']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Benchmark||'-'}</td>
            <td class="px-7 py-4 text-xs font-black ${(r.Variance||'').startsWith('+')?'text-emerald-600':'text-rose-500'}">${r.Variance||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i, "pushNotify('"+_t('Generating...','جاري الإنشاء...')+"')")}</td>
        </tr>`).join('');
    return _pageHeader(_t('HR Reports','تقارير الموارد البشرية'), _t('Strategic metrics · Benchmarks · Variances','مؤشرات استراتيجية · معايير · انحرافات'), color, _t('Export All','تصدير الكل'), "pushNotify('"+_t('Exporting reports...','تصدير التقارير...')+"')")
        + _richTable([_t('ID','المعرف'),_t('Report','التقرير'),_t('Category','الفئة'),_t('Period','الفترة'),_t('Key Metric','المؤشر'),_t('Benchmark','المعيار'),_t('Variance','الفرق'),_t('Status','الحالة')], rows);
}

function renderHrSettings() {
    const data = state.data[MODULES.HR].hr_settings || [];
    const color = '#a78bfa';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Policy ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r['Policy Name']||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-1 rounded-lg" style="background:${color}18;color:${color}">${r.Category||'-'}</span></td>
            <td class="px-7 py-4 text-lg font-black text-mantiq-navy dark:text-white">${r.Value||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Unit||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r['Applies To']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Effective Date']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Last Updated']||'-'}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('HR Settings','إعدادات الموارد البشرية'), _t('Policies · Rules · Org configuration','السياسات · القواعد · إعدادات المؤسسة'), color, _t('Add Policy','إضافة سياسة'), "state.isModalOpen=true;render()")
        + _richTable([_t('ID','المعرف'),_t('Policy Name','اسم السياسة'),_t('Category','الفئة'),_t('Value','القيمة'),_t('Unit','الوحدة'),_t('Applies To','تطبق على'),_t('Effective','تاريخ النفاذ'),_t('Updated','آخر تحديث')], rows);
}

// ══════════════════════════════════════════════════════════════════════════════
// FINANCE RENDERERS
// ══════════════════════════════════════════════════════════════════════════════

function renderFinanceIncome() {
    const data = state.data[MODULES.FINANCE].income || [];
    const color = '#34d399';
    const total = data.reduce((s,r)=>s+(parseFloat((r.Amount||'').replace(/[^0-9.]/g,''))||0),0);
    const stats = [
        {label:_t('Total Income','إجمالي الإيرادات'), value:(total/1000).toFixed(0)+'K EGP', color},
        {label:_t('Records','السجلات'), value:data.length, color:'#38bdf8'},
        {label:_t('Categories','الفئات'), value:[...new Set(data.map(r=>r.Category))].length, color:'#fb923c'},
        {label:_t('Avg per Entry','متوسط كل سجل'), value:data.length?(total/data.length/1000).toFixed(1)+'K':'0', color:'#818cf8'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Income ID']||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-1 rounded-lg" style="background:${color}18;color:${color}">${r.Category||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Source||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Client||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-emerald-600">${r.Amount||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Tax||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r.Net||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Date||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Received')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Income','الإيرادات'), _t('All incoming payments & revenue entries','جميع المدفوعات والإيرادات الواردة'), color, _t('Add Income','إضافة إيراد'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('ID','المعرف'),_t('Category','الفئة'),_t('Source','المصدر'),_t('Client','العميل'),_t('Amount','المبلغ'),_t('Tax','الضريبة'),_t('Net','الصافي'),_t('Date','التاريخ'),_t('Status','الحالة')], rows);
}

function renderFinanceExpenses() {
    const data = state.data[MODULES.FINANCE].expenses || [];
    const color = '#34d399';
    const total = data.reduce((s,r)=>s+(parseFloat((r.Amount||'').replace(/[^0-9.]/g,''))||0),0);
    const stats = [
        {label:_t('Total Expenses','إجمالي المصاريف'), value:(total/1000).toFixed(0)+'K EGP', color:'#f87171'},
        {label:_t('Records','السجلات'), value:data.length, color:'#38bdf8'},
        {label:_t('Approved','معتمدة'), value:data.filter(r=>(r.Status||'').toLowerCase()==='approved').length, color},
        {label:_t('Pending','في الانتظار'), value:data.filter(r=>(r.Status||'').toLowerCase()==='pending').length, color:'#fb923c'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Expense ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Vendor||'-'}</td>
            <td class="px-7 py-4"><span class="text-[10px] font-black px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600">${r.Category||'-'}</span></td>
            <td class="px-7 py-4 text-sm font-black text-rose-500">-${r.Amount||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.VAT||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-slate-500">${r.Method||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Approved By']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Pending')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Expenses','المصاريف'), _t('Outgoing payments · Approvals · VAT tracking','المدفوعات الصادرة · الموافقات · تتبع ضريبة القيمة المضافة'), color, _t('Add Expense','إضافة مصروف'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('ID','المعرف'),_t('Vendor','المورد'),_t('Category','الفئة'),_t('Amount','المبلغ'),_t('VAT','ضريبة'),_t('Method','الطريقة'),_t('Approved By','معتمد من'),_t('Status','الحالة')], rows);
}

function renderFinanceInvoices() {
    const data = state.data[MODULES.FINANCE].invoices || [];
    const color = '#34d399';
    const outstanding = data.filter(r=>(r.Status||'').toLowerCase()==='pending'||r.Status==='In Review').length;
    const stats = [
        {label:_t('Total Invoices','إجمالي الفواتير'), value:data.length, color},
        {label:_t('Outstanding','معلقة'), value:outstanding, color:'#fb923c'},
        {label:_t('Paid','مدفوعة'), value:data.filter(r=>(r.Status||'').toLowerCase()==='paid').length, color},
        {label:_t('Overdue','متأخرة'), value:data.filter(r=>(r.Status||'').toLowerCase()==='rejected').length, color:'#f87171'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Inv #']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Client||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Issue Date']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Due Date']||'-'}</td>
            <td class="px-7 py-4 text-sm font-bold text-slate-600 dark:text-slate-300">${r.Subtotal||'-'}</td>
            <td class="px-7 py-4 text-xs text-amber-500 font-bold">+${r['VAT 14%']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r.Total||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-emerald-600">${r.Paid||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Pending')}</td>
            <td class="px-7 py-4">${_actionBtns(i, "pushNotify('"+_t('Opening invoice...','فتح الفاتورة...')+"')")}</td>
        </tr>`).join('');
    return _pageHeader(_t('Invoices','الفواتير'), _t('Tax-compliant · VAT 14% auto-calculated','متوافقة ضريبيًا · ضريبة القيمة المضافة 14% تُحسب تلقائيًا'), color, _t('New Invoice','فاتورة جديدة'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('Inv #','رقم الفاتورة'),_t('Client','العميل'),_t('Issued','الإصدار'),_t('Due','الاستحقاق'),_t('Subtotal','الأساسي'),_t('VAT 14%','ضريبة'),_t('Total','الإجمالي'),_t('Paid','المدفوع'),_t('Status','الحالة')], rows);
}

function renderFinanceBudgeting() {
    const data = state.data[MODULES.FINANCE].budgeting || [];
    const color = '#34d399';
    const rows = data.map((r,i)=>{
        const usagePct = parseFloat((r['Usage %']||'0').replace('%',''))||0;
        const barColor = usagePct>=90?'#f87171':usagePct>=70?'#fb923c':color;
        return `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Category||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r['Annual Budget']||'-'}</td>
            <td class="px-7 py-4 text-sm font-bold text-slate-500">${r['Q1 Budget']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-rose-500">${r['Actual Spent']||'-'}</td>
            <td class="px-7 py-4 text-xs ${(r.Variance||'').startsWith('+')?'text-emerald-600':'text-rose-500'} font-black">${r.Variance||'-'}</td>
            <td class="px-7 py-4 min-w-[160px]">${_progressBar(r['Usage %']||'0%', barColor)}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`;}).join('');
    return _pageHeader(_t('Budgeting','الميزانية'), _t('Budget vs Actual · Usage % · Alerts at 80%','الميزانية مقابل الفعلي · نسبة الاستخدام · تنبيهات عند 80%'), color, _t('Set Budget','تحديد ميزانية'), "state.isModalOpen=true;render()")
        + _richTable([_t('Category','الفئة'),_t('Annual Budget','الميزانية السنوية'),_t('Q1 Budget','ر.الأول'),_t('Actual Spent','المنفق'),_t('Variance','الفرق'),_t('Usage %','نسبة الاستخدام')], rows);
}

function renderFinanceProfitloss() {
    const data = state.data[MODULES.FINANCE].profitloss || [];
    const color = '#34d399';
    const rows = data.map((r,i)=>{
        const isPos = !((r.Variance||'').startsWith('-'));
        return `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Label||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r['This Period']||'-'}</td>
            <td class="px-7 py-4 text-sm font-bold text-slate-400">${r['Last Period']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black ${isPos?'text-emerald-600':'text-rose-500'}">${r.Variance||'-'}</td>
            <td class="px-7 py-4 text-sm font-black ${isPos?'text-emerald-600':'text-rose-500'}">${r['Variance %']||'-'}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`;}).join('');
    return _pageHeader(_t('P&L Statement','بيان الأرباح والخسائر'), _t('Current vs last period · Period-over-period comparison','الفترة الحالية مقابل السابقة'), color, _t('Export P&L','تصدير بيان الأرباح'), "pushNotify('"+_t('Exporting P&L...','تصدير بيان الأرباح...')+"')")
        + _richTable([_t('Line Item','البند'),_t('This Period','هذه الفترة'),_t('Last Period','الفترة الماضية'),_t('Variance','الفرق'),_t('Variance %','نسبة الفرق')], rows);
}

// ══════════════════════════════════════════════════════════════════════════════
// SALES RENDERERS
// ══════════════════════════════════════════════════════════════════════════════

function renderSalesOpportunities() {
    const data = state.data[MODULES.SALES].opportunities || [];
    const color = '#fb923c';
    const totalVal = data.reduce((s,r)=>s+(parseFloat((r.Value||'').replace(/[^0-9.]/g,''))||0),0);
    const stats = [
        {label:_t('Open Opportunities','فرص مفتوحة'), value:data.length, color},
        {label:_t('Pipeline Value','قيمة المسار'), value:(totalVal/1000).toFixed(0)+'K EGP', color:'#34d399'},
        {label:_t('Avg Probability','متوسط الاحتمال'), value:'67%', color:'#38bdf8'},
        {label:_t('Closing This Month','إغلاق هذا الشهر'), value:data.filter(r=>(r['Close Date']||'').includes('2025-03')).length, color:'#818cf8'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Project||'-'}</td>
            <td class="px-7 py-4 text-sm font-bold text-slate-600 dark:text-slate-300">${r.Client||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r.Value||'-'}</td>
            <td class="px-7 py-4">${_progressBar(r['Prob %']||'0%', color)}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Rep||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Close Date']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Opportunities','الفرص البيعية'), _t('Pipeline · Probabilities · Forecasts','المسار · الاحتماليات · التوقعات'), color, _t('Add Opportunity','إضافة فرصة'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('Opportunity','الفرصة'),_t('Client','العميل'),_t('Value','القيمة'),_t('Probability','الاحتمال'),_t('Sales Rep','المندوب'),_t('Close Date','الإغلاق'),_t('Status','الحالة')], rows);
}

function renderSalesQuotations() {
    const data = state.data[MODULES.SALES].quotations || [];
    const color = '#fb923c';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Quote ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Client||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Items||'-'}</td>
            <td class="px-7 py-4 text-sm font-bold text-slate-500">${r.Subtotal||'-'}</td>
            <td class="px-7 py-4 text-xs text-emerald-600 font-bold">${r.Discount||'0%'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r['Grand Total']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Valid Until']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Draft')}</td>
            <td class="px-7 py-4">${_actionBtns(i, "pushNotify('"+_t('Converting to order...','تحويل لطلب...')+"')")}</td>
        </tr>`).join('');
    return _pageHeader(_t('Quotations','عروض الأسعار'), _t('Draft → Sent → Accepted → Converted','مسودة → مرسل → مقبول → محوّل'), color, _t('New Quote','عرض سعر جديد'), "state.isModalOpen=true;render()")
        + _richTable([_t('Quote ID','المعرف'),_t('Client','العميل'),_t('Items','البنود'),_t('Subtotal','الأساسي'),_t('Discount','الخصم'),_t('Grand Total','الإجمالي'),_t('Valid Until','صالح حتى'),_t('Status','الحالة')], rows);
}

function renderSalesOrders() {
    const data = state.data[MODULES.SALES].orders || [];
    const color = '#fb923c';
    const stats = [
        {label:_t('Total Orders','إجمالي الطلبات'), value:data.length, color},
        {label:_t('Processing','في المعالجة'), value:data.filter(r=>(r.Status||'').toLowerCase()==='pending').length, color:'#38bdf8'},
        {label:_t('Delivered','مُسلَّمة'), value:data.filter(r=>(r.Status||'').toLowerCase()==='completed').length, color:'#34d399'},
        {label:_t('Total Revenue','إجمالي الإيراد'), value:data.reduce((s,r)=>s+(parseFloat((r.Total||'').replace(/[^0-9.]/g,''))||0),0)/1000+'K EGP', color}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-xs font-bold text-slate-400">${r['Order ID']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Customer||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Items||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r.Total||'-'}</td>
            <td class="px-7 py-4 text-xs font-bold text-slate-500">${r.Payment||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r['Delivery Date']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Pending')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Orders','الطلبات'), _t('Confirmed orders · Delivery tracking','الطلبات المؤكدة · تتبع التسليم'), color, _t('New Order','طلب جديد'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('Order ID','المعرف'),_t('Customer','العميل'),_t('Items','البنود'),_t('Total','الإجمالي'),_t('Payment','الدفع'),_t('Delivery','التسليم'),_t('Status','الحالة')], rows);
}

function renderSalesProducts() {
    const data = state.data[MODULES.SALES].products || [];
    const color = '#fb923c';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4">
                <div class="w-10 h-10 rounded-2xl flex items-center justify-center" style="background:${color}18;color:${color}">
                    <i data-lucide="package" size="16"></i>
                </div>
            </td>
            <td class="px-7 py-4"><p class="text-sm font-black text-mantiq-navy dark:text-white">${r.Name||'-'}</p><p class="text-[10px] text-slate-400">${r.SKU||''}</p></td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Category||'-'}</td>
            <td class="px-7 py-4"><span class="text-xs font-black ${parseInt((r.Stock||'0 units').replace(/\D/g,''))<50?'text-rose-500':'text-emerald-600'}">${r.Stock||'-'}</span></td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r['Unit Price']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Cost||'-'}</td>
            <td class="px-7 py-4">${_progressBar(r['Margin %']||'0%', color)}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Products & Services','المنتجات والخدمات'), data.length+' '+_t('SKUs in catalog','منتج في الكتالوج'), color, _t('Add Product','إضافة منتج'), "state.isModalOpen=true;render()")
        + _searchBar(_t('Search products...','ابحث عن منتج...'))
        + _richTable(['',_t('Product','المنتج'),_t('Category','الفئة'),_t('Stock','المخزون'),_t('Unit Price','سعر الوحدة'),_t('Cost','التكلفة'),_t('Margin %','هامش الربح')], rows);
}

function renderSalesTargets() {
    const data = state.data[MODULES.SALES].targets || [];
    const color = '#fb923c';
    const rows = data.map((r,i)=>{
        const pct = parseFloat((r['% Achieved']||'0').replace('%',''))||0;
        const barColor = pct>=100?'#34d399':pct>=75?color:'#f87171';
        return `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r['Sales Rep']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Period||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-slate-600 dark:text-slate-300">${r['Target Revenue']||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-emerald-600">${r.Achieved||'-'}</td>
            <td class="px-7 py-4 text-xs ${(r.Variance||'').startsWith('-')?'text-rose-500':'text-emerald-600'} font-black">${r.Variance||'-'}</td>
            <td class="px-7 py-4 min-w-[160px]">${_progressBar(r['% Achieved']||'0%', barColor)}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`;}).join('');
    return _pageHeader(_t('Sales Targets','أهداف المبيعات'), _t('Rep-level quotas · Attainment · Variance','الأهداف على مستوى المندوب · الإنجاز · الفرق'), color, _t('Set Target','تحديد هدف'), "state.isModalOpen=true;render()")
        + _richTable([_t('Sales Rep','المندوب'),_t('Period','الفترة'),_t('Target','الهدف'),_t('Achieved','المحقق'),_t('Variance','الفرق'),_t('Attainment %','نسبة التحقيق'),_t('Status','الحالة')], rows);
}

function renderSalesCommissions() {
    const data = state.data[MODULES.SALES].commissions || [];
    const color = '#fb923c';
    const totalPayout = data.reduce((s,r)=>s+(parseFloat((r['Net Comm']||'').replace(/[^0-9.]/g,''))||0),0);
    const stats = [
        {label:_t('Total Payout','إجمالي العمولات'), value:(totalPayout/1000).toFixed(0)+'K EGP', color},
        {label:_t('Reps on Commission','المندوبون'), value:data.length, color:'#38bdf8'},
        {label:_t('Paid Out','مدفوع'), value:data.filter(r=>(r.Status||'').toLowerCase()==='paid').length, color:'#34d399'},
        {label:_t('Pending','في الانتظار'), value:data.filter(r=>(r.Status||'').toLowerCase()==='pending').length, color:'#818cf8'}
    ];
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r['Rep Name']||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Month||'-'}</td>
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r.Revenue||'-'}</td>
            <td class="px-7 py-4 text-xs font-black text-amber-500">${r['Rate %']||'-'}</td>
            <td class="px-7 py-4 text-sm font-bold text-slate-500">${r['Gross Comm']||'-'}</td>
            <td class="px-7 py-4 text-xs ${(r.Adjustments||'').startsWith('-')?'text-rose-500':'text-emerald-600'} font-bold">${r.Adjustments||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r['Net Comm']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Draft')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Commissions','العمولات'), _t('Auto-calculated payouts · Draft → Approved → Paid','عمولات محسوبة تلقائيًا · مسودة → معتمد → مدفوع'), color, _t('Add Commission','إضافة عمولة'), "state.isModalOpen=true;render()")
        + _statRow(stats)
        + _richTable([_t('Rep','المندوب'),_t('Month','الشهر'),_t('Revenue','الإيراد'),_t('Rate','النسبة'),_t('Gross','الإجمالي'),_t('Adj.','التعديلات'),_t('Net','الصافي'),_t('Status','الحالة')], rows);
}

function renderSalesCustomers() {
    const data = state.data[MODULES.SALES].customers || [];
    const color = '#fb923c';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white" style="background:${color}">${(r.Company||'?').charAt(0)}</div>
                    <span class="text-sm font-black text-mantiq-navy dark:text-white">${r.Company||'-'}</span>
                </div>
            </td>
            <td class="px-7 py-4 text-xs text-slate-500">${r.Contact||'-'}</td>
            <td class="px-7 py-4"><span class="px-2 py-1 rounded-lg text-[10px] font-black" style="background:${color}18;color:${color}">${r.Segment||'-'}</span></td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Region||'-'}</td>
            <td class="px-7 py-4 text-xs text-slate-400">${r.Since||'-'}</td>
            <td class="px-7 py-4 text-sm font-black" style="color:${color}">${r['Lifetime Value']||'-'}</td>
            <td class="px-7 py-4">${badgeHtml(r.Status||'Active')}</td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Customers','العملاء'), data.length+' '+_t('accounts · Segments · LTV','حساب · شرائح · القيمة الإجمالية'), color, _t('Add Customer','إضافة عميل'), "state.isModalOpen=true;render()")
        + _searchBar(_t('Search customers...','ابحث عن عميل...'))
        + _richTable([_t('Company','الشركة'),_t('Contact','جهة الاتصال'),_t('Segment','الشريحة'),_t('Region','المنطقة'),_t('Since','منذ'),_t('Lifetime Value','القيمة الإجمالية'),_t('Status','الحالة')], rows);
}

function renderSalesReports() {
    const data = state.data[MODULES.SALES].reports || [];
    const color = '#fb923c';
    const rows = data.map((r,i)=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <td class="px-7 py-4 text-sm font-black text-mantiq-navy dark:text-white">${r['KPI Indicator']||'-'}</td>
            <td class="px-7 py-4 text-xl font-black" style="color:${color}">${r['Current Value']||'-'}</td>
            <td class="px-7 py-4 text-sm font-bold text-slate-400">${r.Target||'-'}</td>
            <td class="px-7 py-4 min-w-[140px]">${_progressBar(r['Attainment %']||'0%', color)}</td>
            <td class="px-7 py-4"><span class="text-sm font-black ${(r.Trend||'').includes('Up')?'text-emerald-600':'text-rose-500'}">${r.Trend||'-'}</span></td>
            <td class="px-7 py-4">${_actionBtns(i)}</td>
        </tr>`).join('');
    return _pageHeader(_t('Sales Reports','تقارير المبيعات'), _t('KPI scorecard · Attainment · Trends','بطاقة الأداء · التحقيق · الاتجاهات'), color, _t('Export','تصدير'), "pushNotify('"+_t('Exporting...','جاري التصدير...')+"')")
        + _richTable([_t('KPI Indicator','مؤشر الأداء'),_t('Current Value','القيمة'),_t('Target','الهدف'),_t('Attainment %','نسبة التحقيق'),_t('Trend','الاتجاه')], rows);
}

