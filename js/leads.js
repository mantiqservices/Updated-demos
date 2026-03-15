// ─── LEAD DETAIL DRAWER ───────────────────────────────────────────────────────
function openLeadDetail(leadId) {
    state.openLeadId = leadId;
    render();
    // Don't scroll — drawer overlays
}

function closeLeadDetail() {
    state.openLeadId = null;
    render();
}

function renderLeadDrawer() {
    const store = getLeadStore();
    const lead = store.find(l => l.id === state.openLeadId);
    if (!lead) return '';

    const stage = LEAD_STAGES.find(s => s.id === lead.stage) || LEAD_STAGES[0];
    const scoreColor = lead.score >= 80 ? '#34d399' : lead.score >= 60 ? '#fb923c' : '#f87171';
    const nextStage = LEAD_STAGES.find(s => s.id === stage.next);
    const prevStage = LEAD_STAGES.find(s => s.id === stage.prev);

    // Fake contacts tied to the lead
    const contacts = [
        { name: lead.name, role: _t('Primary Contact','جهة الاتصال الرئيسية'), phone: lead.phone, email: lead.name.toLowerCase().replace(' ','.') + '@' + lead.company.toLowerCase().replace(/ /g,'') + '.com', avatar: lead.name.slice(0,2).toUpperCase() },
        { name: lead.assignedTo, role: _t('Assigned Rep','المندوب المسؤول'), phone: '0100' + Math.floor(1000000 + (lead.score * 12345) % 9000000), email: lead.assignedTo.toLowerCase() + '@mantiq.io', avatar: lead.assignedTo.slice(0,2).toUpperCase() }
    ];

    // Activity timeline
    const activities = [
        { icon:'mail',        color:'#38bdf8', label:_t('Email sent','تم إرسال بريد'),           time:_t('2 days ago','منذ يومين'),   note: _t('Introduction email sent to '+lead.name, 'تم إرسال بريد تعريفي لـ '+lead.name) },
        { icon:'phone-call',  color:'#818cf8', label:_t('Call made','مكالمة هاتفية'),             time:_t('1 day ago','منذ يوم'),      note: _t('Discussed requirements, high interest shown.','تمت المناقشة، أبدى اهتماماً كبيراً.') },
        { icon:'file-text',   color:'#fb923c', label:_t('Note added','ملاحظة مضافة'),             time:_t('5 hrs ago','منذ 5 ساعات'), note: _t('Budget confirmed: ' + lead.value, 'الميزانية المؤكدة: ' + lead.value) },
        { icon:'user-check',  color:'#34d399', label:_t('Stage updated','تحديث المرحلة'),         time:_t('Just now','الآن'),          note: _t('Moved to ' + stage.label.en, 'نُقل إلى ' + stage.label.ar) }
    ];

    const infoRows = [
        { label:_t('Lead ID','المعرف'),          val: lead.id },
        { label:_t('Company','الشركة'),           val: lead.company },
        { label:_t('Source','المصدر'),             val: lead.source },
        { label:_t('Deal Value','قيمة الصفقة'),   val: lead.value },
        { label:_t('Lead Score','نقاط العميل'),   val: `<span style="color:${scoreColor};font-weight:900">${lead.score}/100</span>` },
        { label:_t('Created','تاريخ الإنشاء'),    val: lead.createdAt },
        { label:_t('Assigned To','المسؤول'),      val: lead.assignedTo }
    ];

    return `
        <div class="lead-drawer-overlay" onclick="closeLeadDetail()"></div>
        <div class="lead-drawer custom-scrollbar" onclick="event.stopPropagation()">
            <!-- Header -->
            <div class="sticky top-0 z-10 bg-white dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-100 dark:border-slate-800 px-8 py-6 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-2xl flex items-center justify-center text-white text-sm font-black" style="background:${stage.color}">${lead.name.slice(0,2).toUpperCase()}</div>
                    <div>
                        <p class="font-black text-mantiq-navy dark:text-white text-base leading-tight">${lead.name}</p>
                        <p class="text-xs text-slate-400 font-bold">${lead.company}</p>
                    </div>
                </div>
                <button onclick="closeLeadDetail()" class="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors">
                    <i data-lucide="x" size="20"></i>
                </button>
            </div>

            <div class="p-8 space-y-8">
                <!-- Stage badge + transfer -->
                <div>
                    <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">${_t('Current Stage','المرحلة الحالية')}</p>
                    <div class="flex flex-wrap items-center gap-2 mb-4">
                        <span class="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-black text-white" style="background:${stage.color}">
                            <i data-lucide="${stage.icon}" size="14"></i>${_t(stage.label.en, stage.label.ar)}
                        </span>
                    </div>
                    <!-- Stage progress bar -->
                    <div class="flex items-center gap-1 mb-4">
                        ${LEAD_STAGES.filter(s=>!['won','lost'].includes(s.id)).map(s => {
                            const stageIdx = LEAD_STAGES.filter(x=>!['won','lost'].includes(x.id)).findIndex(x=>x.id===s.id);
                            const currentIdx = LEAD_STAGES.filter(x=>!['won','lost'].includes(x.id)).findIndex(x=>x.id===lead.stage);
                            const isPast = stageIdx <= currentIdx;
                            return `<div class="flex-1 h-2 rounded-full transition-all" style="background:${isPast ? s.color : (state.darkMode?'#1e293b':'#e2e8f0')}"></div>`;
                        }).join('<div class="w-1"></div>')}
                    </div>
                    <!-- Transfer buttons -->
                    <div class="flex flex-wrap gap-2">
                        ${prevStage ? `<button onclick="transferLead('${lead.id}','${prevStage.id}'); state.openLeadId='${lead.id}';" class="transfer-btn text-white text-xs px-4 py-2" style="background:${prevStage.color}88">← ${_t(prevStage.label.en,prevStage.label.ar)}</button>` : ''}
                        ${nextStage ? `<button onclick="transferLead('${lead.id}','${nextStage.id}'); state.openLeadId='${lead.id}';" class="transfer-btn text-white text-xs px-4 py-2" style="background:${nextStage.color}">${_t(nextStage.label.en,nextStage.label.ar)} →</button>` : ''}
                        ${stage.id === 'proposal' ? `<button onclick="transferLead('${lead.id}','lost'); state.openLeadId='${lead.id}';" class="transfer-btn text-white text-xs px-4 py-2" style="background:#f87171">✕ ${_t('Mark Lost','تسجيل خسارة')}</button>` : ''}
                    </div>
                </div>

                <!-- Lead Info -->
                <div>
                    <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">${_t('Lead Details','تفاصيل العميل')}</p>
                    <div class="bg-slate-50 dark:bg-slate-800/50 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
                        ${infoRows.map(r=>`
                            <div class="flex justify-between items-center px-5 py-3.5">
                                <span class="text-xs font-bold text-slate-400 uppercase tracking-wide">${r.label}</span>
                                <span class="text-sm font-black text-mantiq-navy dark:text-white text-right">${r.val}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Contacts -->
                <div>
                    <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">${_t('Contacts','جهات الاتصال')}</p>
                    <div class="space-y-3">
                        ${contacts.map(c=>`
                            <div class="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl px-5 py-4">
                                <div class="w-10 h-10 rounded-xl bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy flex items-center justify-center font-black text-xs flex-shrink-0">${c.avatar}</div>
                                <div class="flex-1 min-w-0">
                                    <p class="text-sm font-black text-mantiq-navy dark:text-white">${c.name}</p>
                                    <p class="text-[11px] text-slate-400 font-bold">${c.role}</p>
                                    <p class="text-[11px] text-mantiq-cyan font-bold truncate">${c.email}</p>
                                </div>
                                <div class="flex gap-2 flex-shrink-0">
                                    <button onclick="pushNotify('${_t('Calling','جاري الاتصال')} ${c.phone}')" class="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-700 text-slate-400 hover:text-mantiq-cyan transition-colors">
                                        <i data-lucide="phone" size="15"></i>
                                    </button>
                                    <button onclick="pushNotify('${_t('Opening email for','فتح بريد')} ${c.name}')" class="p-2 rounded-xl hover:bg-white dark:hover:bg-slate-700 text-slate-400 hover:text-mantiq-cyan transition-colors">
                                        <i data-lucide="mail" size="15"></i>
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Activity Timeline -->
                <div>
                    <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">${_t('Activity Timeline','سجل النشاط')}</p>
                    <div class="space-y-0">
                        ${activities.map((a, idx) => `
                            <div class="flex gap-4">
                                <div class="flex flex-col items-center">
                                    <div class="timeline-dot" style="background:${a.color}"></div>
                                    ${idx < activities.length-1 ? '<div class="timeline-line"></div>' : ''}
                                </div>
                                <div class="pb-5 flex-1 min-w-0">
                                    <div class="flex items-center justify-between mb-1">
                                        <div class="flex items-center gap-1.5">
                                            <i data-lucide="${a.icon}" size="13" style="color:${a.color}"></i>
                                            <span class="text-xs font-black text-mantiq-navy dark:text-white">${a.label}</span>
                                        </div>
                                        <span class="text-[10px] text-slate-400 font-bold whitespace-nowrap">${a.time}</span>
                                    </div>
                                    <p class="text-[11px] text-slate-500 leading-relaxed">${a.note}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex gap-3 pb-4">
                    <button onclick="pushNotify('${_t('Opening task creator...','فتح منشئ المهام...')}')" class="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-xs uppercase">
                        <i data-lucide="clipboard-list" size="14"></i>${_t('Add Task','إضافة مهمة')}
                    </button>
                    <button onclick="pushNotify('${_t('Opening note editor...','فتح محرر الملاحظات...')}')" class="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-xs uppercase">
                        <i data-lucide="sticky-note" size="14"></i>${_t('Add Note','إضافة ملاحظة')}
                    </button>
                    <button onclick="deleteLeadFromPipeline('${lead.id}'); closeLeadDetail();" class="py-4 px-4 rounded-2xl bg-red-50 dark:bg-red-950/40 text-rose-500 font-black">
                        <i data-lucide="trash-2" size="16"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function badgeHtml(val) {
    const v = (val || '').toLowerCase();
    let cls = 'badge-blue';
    if (['active','paid','approved','completed','closed won','verified'].some(s=>v.includes(s))) cls='badge-green';
    else if (['pending','in review','proposal','discovery'].some(s=>v.includes(s))) cls='badge-amber';
    else if (['closed lost','terminated','rejected','failed'].some(s=>v.includes(s))) cls='badge-red';
    return `<span class="badge ${cls}">${val}</span>`;
}

function isStatusCol(col) {
    return ['status','stage','clearance'].some(s=>col.toLowerCase().includes(s));
}
// ─── LEAD PIPELINE ACTIONS ────────────────────────────────────────────────────
function getLeadStore() {
    return state.module === MODULES.CRM ? state.leads.crm : state.leads.sales;
}

function transferLead(leadId, toStage) {
    const store = getLeadStore();
    const lead = store.find(l => l.id === leadId);
    if (!lead) return;
    const fromStage = LEAD_STAGES.find(s => s.id === lead.stage);
    const toStageObj = LEAD_STAGES.find(s => s.id === toStage);
    lead.stage = toStage;
    const fromLabel = _t(fromStage.label.en, fromStage.label.ar);
    const toLabel   = _t(toStageObj.label.en, toStageObj.label.ar);
    pushNotify(`${lead.name} → ${toLabel}`);
    render();
}

function addLeadFromModal(data) {
    const store = getLeadStore();
    store.unshift({
        id: '#L-' + (3000 + store.length),
        name: data.name || _t('New Lead','عميل جديد'),
        company: data.company || '-',
        phone: data.phone || '-',
        source: data.source || 'Manual',
        value: data.value || '0 EGP',
        score: parseInt(data.score) || 50,
        assignedTo: data.assignedTo || 'Unassigned',
        stage: 'new',
        createdAt: new Date().toISOString().slice(0,10)
    });
    pushNotify(_t('Lead added to pipeline ✓','تم إضافة العميل للمسار ✓'));
    state.isModalOpen = false;
    render();
}

function deleteLeadFromPipeline(leadId) {
    if (state.module === MODULES.CRM) {
        state.leads.crm = state.leads.crm.filter(l => l.id !== leadId);
    } else {
        state.leads.sales = state.leads.sales.filter(l => l.id !== leadId);
    }
    pushNotify(_t('Lead removed.','تم حذف العميل.'));
    render();
}
// ─── LEADS PIPELINE RENDER ────────────────────────────────────────────────────
function renderLeadsPipeline() {
    const store = getLeadStore();
    const isDark = state.darkMode;

    // Summary counters per stage
    const stageCounts = {};
    LEAD_STAGES.forEach(s => { stageCounts[s.id] = store.filter(l=>l.stage===s.id).length; });
    const totalValue = store.filter(l=>l.stage!=='lost').reduce((sum,l)=>{
        const n = parseInt((l.value||'').replace(/[^0-9]/g,'')) || 0;
        return sum + n;
    }, 0);

    // Top summary bar
    const summaryHtml = `
        <div class="flex flex-wrap gap-3 mb-8">
            ${LEAD_STAGES.map(s=>`
                <div class="flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-black" style="border-color:${s.color}30; background:${isDark?s.darkBg:s.bg}; color:${s.color}">
                    <i data-lucide="${s.icon}" size="13"></i>
                    <span>${_t(s.label.en,s.label.ar)}</span>
                    <span class="ml-1 px-2 py-0.5 rounded-full text-white text-[10px]" style="background:${s.color}">${stageCounts[s.id]}</span>
                </div>
            `).join('')}
            <div class="ml-auto flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy text-xs font-black">
                <i data-lucide="trending-up" size="13"></i>
                <span>${_t('Pipeline Total:','إجمالي المسار:')} ${Math.round(totalValue/1000)}K EGP</span>
            </div>
        </div>
    `;

    // Kanban columns
    const columnsHtml = LEAD_STAGES.map(stage => {
        const leads = store.filter(l => l.stage === stage.id);

        const cardsHtml = leads.map(lead => {
            const scoreColor = lead.score >= 80 ? '#34d399' : lead.score >= 60 ? '#fb923c' : '#f87171';
            const nextStage = LEAD_STAGES.find(s=>s.id===stage.next);
            const prevStage = LEAD_STAGES.find(s=>s.id===stage.prev);

            return `
                <div class="pipeline-card" onclick="openLeadDetail('${lead.id}')">
                    <div class="flex items-start justify-between mb-2">
                        <div>
                            <p class="font-black text-sm text-mantiq-navy dark:text-white leading-tight">${lead.name}</p>
                            <p class="text-[11px] text-slate-500 mt-0.5">${lead.company}</p>
                        </div>
                        <button onclick="event.stopPropagation(); deleteLeadFromPipeline('${lead.id}')" class="text-slate-300 hover:text-rose-400 transition-colors p-1 -mt-1 -mr-1">
                            <i data-lucide="x" size="13"></i>
                        </button>
                    </div>
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-[10px] font-bold text-slate-400">${lead.source}</span>
                        <span class="text-[10px] font-black" style="color:${scoreColor}">${_t('Score','نقاط')}: ${lead.score}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-black text-mantiq-navy dark:text-white">${lead.value}</span>
                        <span class="text-[10px] text-slate-400 font-bold">${lead.assignedTo}</span>
                    </div>
                    <div class="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800" onclick="event.stopPropagation()">
                        ${prevStage ? `
                            <button onclick="transferLead('${lead.id}','${prevStage.id}')"
                                class="transfer-btn text-white"
                                style="background:${prevStage.color}bb; font-size:9px; padding:4px 9px;">
                                ← ${_t(prevStage.label.en, prevStage.label.ar)}
                            </button>
                        ` : ''}
                        ${nextStage ? `
                            <button onclick="transferLead('${lead.id}','${nextStage.id}')"
                                class="transfer-btn text-white"
                                style="background:${nextStage.color}; font-size:9px; padding:4px 9px;">
                                ${_t(nextStage.label.en, nextStage.label.ar)} →
                            </button>
                        ` : ''}
                        ${stage.id === 'proposal' ? `
                            <button onclick="transferLead('${lead.id}','lost')"
                                class="transfer-btn text-white"
                                style="background:#f87171; font-size:9px; padding:4px 9px;">
                                ✕ ${_t('Lost','خسارة')}
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('') || `<div class="text-center py-8 text-slate-300 dark:text-slate-700 text-xs font-bold">${_t('No leads','لا يوجد')}</div>`;

        return `
            <div class="pipeline-col">
                <div class="pipeline-col-header" style="background:${isDark?stage.darkBg:stage.bg}; color:${stage.color}">
                    <div class="flex items-center gap-2">
                        <i data-lucide="${stage.icon}" size="14"></i>
                        <span>${_t(stage.label.en, stage.label.ar)}</span>
                    </div>
                    <span class="w-6 h-6 flex items-center justify-center rounded-full text-white text-[10px] font-black" style="background:${stage.color}">${leads.length}</span>
                </div>
                ${cardsHtml}
            </div>
        `;
    }).join('');

    return `
        <div class="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
            <div>
                <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Lead Pipeline','مسار العملاء')}</h2>
                <p class="text-slate-400 text-xs font-bold mt-1">${_t('Transfer leads across stages by clicking the stage buttons on each card','انقل العملاء بين المراحل بالضغط على أزرار المرحلة في كل بطاقة')}</p>
            </div>
            <div class="flex gap-3">
                <button onclick="state.leadsView='table'; render();" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3.5 rounded-2xl font-black text-xs text-slate-500 flex items-center gap-2">
                    <i data-lucide="list" size="14"></i>${_t('Table View','عرض جدول')}
                </button>
                <button onclick="state.isModalOpen=true; state.addLeadMode=true; render();" class="bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy px-6 py-3.5 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2">
                    <i data-lucide="plus" size="14"></i>${_t('Add Lead','إضافة عميل')}
                </button>
            </div>
        </div>
        ${summaryHtml}
        <div class="pipeline-board">${columnsHtml}</div>
    `;
}

function renderLeadsTable() {
    const store = getLeadStore();

    const rowsHtml = store.map((lead, idx) => {
        const stage = LEAD_STAGES.find(s=>s.id===lead.stage) || LEAD_STAGES[0];
        const scoreColor = lead.score >= 80 ? '#34d399' : lead.score >= 60 ? '#fb923c' : '#f87171';
        const nextStage = LEAD_STAGES.find(s=>s.id===stage.next);
        return `
            <tr class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all border-b border-slate-100 dark:border-slate-800 last:border-0 cursor-pointer" onclick="openLeadDetail('${lead.id}')">
                <td class="px-8 py-5 text-sm font-black text-slate-500 whitespace-nowrap">${lead.id}</td>
                <td class="px-8 py-5 whitespace-nowrap">
                    <div>
                        <p class="text-sm font-black text-mantiq-navy dark:text-white">${lead.name}</p>
                        <p class="text-xs text-slate-400">${lead.company}</p>
                    </div>
                </td>
                <td class="px-8 py-5 text-sm font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">${lead.phone}</td>
                <td class="px-8 py-5 text-sm font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">${lead.source}</td>
                <td class="px-8 py-5 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black text-white" style="background:${stage.color}">
                        <i data-lucide="${stage.icon}" size="10"></i>${_t(stage.label.en,stage.label.ar)}
                    </span>
                </td>
                <td class="px-8 py-5 text-sm font-bold whitespace-nowrap" style="color:${scoreColor}">${lead.score}</td>
                <td class="px-8 py-5 text-sm font-black text-mantiq-navy dark:text-white whitespace-nowrap">${lead.value}</td>
                <td class="px-8 py-5 text-sm font-bold text-slate-500 whitespace-nowrap">${lead.assignedTo}</td>
                <td class="px-8 py-5 whitespace-nowrap" onclick="event.stopPropagation()">
                    <div class="flex gap-2">
                        ${nextStage ? `<button onclick="transferLead('${lead.id}','${nextStage.id}')" class="transfer-btn text-white text-[9px]" style="background:${nextStage.color}">→ ${_t(nextStage.label.en,nextStage.label.ar)}</button>` : '<span class="text-xs text-slate-300 font-bold">—</span>'}
                        <button onclick="deleteLeadFromPipeline('${lead.id}')" class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-slate-700 text-slate-400 hover:text-rose-500 transition-colors"><i data-lucide="trash-2" size="14"></i></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    const headers = _t(
        ['ID','Name','Phone','Source','Stage','Score','Value','Assigned To','Actions'],
        ['المعرف','الاسم','الهاتف','المصدر','المرحلة','النقاط','القيمة','المسؤول','إجراءات']
    );

    return `
        <div class="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
            <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Leads — Table View','العملاء — عرض الجدول')}</h2>
            <div class="flex gap-3">
                <button onclick="state.leadsView='pipeline'; render();" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3.5 rounded-2xl font-black text-xs text-slate-500 flex items-center gap-2">
                    <i data-lucide="kanban" size="14"></i>${_t('Pipeline View','عرض المسار')}
                </button>
                <button onclick="pushNotify('${_t('Exporting...','تصدير...')}')" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3.5 rounded-2xl font-black text-xs text-slate-500 flex items-center gap-2">
                    <i data-lucide="download" size="14"></i>${ut('export')}
                </button>
                <button onclick="state.isModalOpen=true; state.addLeadMode=true; render();" class="bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy px-6 py-3.5 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2">
                    <i data-lucide="plus" size="14"></i>${_t('Add Lead','إضافة عميل')}
                </button>
            </div>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden overflow-x-auto custom-scrollbar">
            <table class="w-full text-left border-collapse" dir="${state.language==='ar'?'rtl':'ltr'}">
                <thead class="bg-slate-50/70 dark:bg-slate-800/50 text-[10px] uppercase tracking-[0.2em] font-black text-slate-500">
                    <tr>${headers.map(h=>`<th class="px-8 py-6 whitespace-nowrap">${h}</th>`).join('')}</tr>
                </thead>
                <tbody>${rowsHtml || `<tr><td colspan="9" class="p-20 text-center italic text-slate-400">${_t('No leads found','لا توجد عملاء')}</td></tr>`}</tbody>
            </table>
        </div>
    `;
}
// ─── LEAD ADD MODAL ───────────────────────────────────────────────────────────
function renderAddLeadModal() {
    const fields = [
        { key:'name',       label:{en:'Full Name',ar:'الاسم الكامل'} },
        { key:'company',    label:{en:'Company',ar:'الشركة'} },
        { key:'phone',      label:{en:'Phone',ar:'الهاتف'} },
        { key:'source',     label:{en:'Source',ar:'المصدر'} },
        { key:'value',      label:{en:'Deal Value (EGP)',ar:'قيمة الصفقة'} },
        { key:'score',      label:{en:'Lead Score (1-100)',ar:'نقاط العميل'} },
        { key:'assignedTo', label:{en:'Assigned To',ar:'المسؤول'} }
    ];
    return `
        <div class="fixed inset-0 z-[101] flex items-center justify-center p-6 modal-overlay fade-in">
            <div class="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[2.5rem] p-10 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[85vh] overflow-y-auto custom-scrollbar">
                <div class="flex justify-between items-start mb-8">
                    <div>
                        <h2 class="text-2xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Add New Lead','إضافة عميل جديد')}</h2>
                        <p class="text-slate-500 text-xs mt-1 font-bold">${_t('Will be placed in New stage','سيُضاف في مرحلة الجديد')}</p>
                    </div>
                    <button onclick="state.isModalOpen=false; state.addLeadMode=false; render();" class="text-slate-400 hover:text-rose-500 p-2"><i data-lucide="x" size="24"></i></button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    ${fields.map(f=>`
                        <div class="flex flex-col gap-2">
                            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">${_t(f.label.en,f.label.ar)}</label>
                            <input id="lf-${f.key}" type="text" placeholder="${_t(f.label.en,f.label.ar)}" class="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 text-sm font-bold text-mantiq-navy dark:text-white outline-none focus:ring-2 focus:ring-mantiq-cyan" />
                        </div>
                    `).join('')}
                    <div class="md:col-span-2 flex gap-3 mt-4">
                        <button onclick="state.isModalOpen=false; state.addLeadMode=false; render();" class="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-5 rounded-2xl font-black text-sm uppercase">${ut('cancel')}</button>
                        <button onclick="addLeadFromModal({name:document.getElementById('lf-name').value,company:document.getElementById('lf-company').value,phone:document.getElementById('lf-phone').value,source:document.getElementById('lf-source').value,value:document.getElementById('lf-value').value,score:document.getElementById('lf-score').value,assignedTo:document.getElementById('lf-assignedTo').value})" class="flex-1 bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy py-5 rounded-2xl font-black text-sm uppercase shadow-xl">${_t('Add to Pipeline','إضافة للمسار')}</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}
