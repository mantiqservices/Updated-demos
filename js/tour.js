// ─── TOUR SYSTEM ──────────────────────────────────────────────────────────────
const TOUR_STEPS = {
    [MODULES.CRM]: [
        { page:'dashboard',     selector:null, title:{en:'Welcome to CRM Tracker',ar:'مرحبًا في متتبع العملاء'}, body:{en:'Your command center. See live KPIs — total leads, active deals, win rate, and pipeline value — all updating in real-time.',ar:'مركز القيادة. شاهد مؤشرات الأداء الحية — إجمالي العملاء والصفقات النشطة ومعدل الفوز وقيمة المسار — تتحدث فورًا.'} },
        { page:'leads',         selector:'.pipeline-board', title:{en:'Lead Pipeline (Kanban)',ar:'مسار العملاء (كانبان)'}, body:{en:'Every lead lives in a stage column. Click a stage button on a card to advance or return it. Click the card itself to open full details.',ar:'كل عميل يعيش في عمود مرحلته. انقر زر المرحلة على البطاقة للتقدم أو الرجوع. انقر البطاقة لفتح التفاصيل الكاملة.'} },
        { page:'deals',         selector:'table', title:{en:'Deals Table',ar:'جدول الصفقات'}, body:{en:'Each row is an open deal with its account, value, stage, probability, and expected close date. Click Add Record to log a new opportunity.',ar:'كل صف صفقة مفتوحة بحسابها وقيمتها ومرحلتها واحتمالية الإغلاق. انقر إضافة سجل لتسجيل فرصة جديدة.'} },
        { page:'activities',    selector:'table', title:{en:'Activity Log',ar:'سجل الأنشطة'}, body:{en:'Log every touchpoint — calls, emails, demos, and follow-ups. Set priority and due date so the team stays on track.',ar:'سجّل كل نقطة تواصل — مكالمات وبريد وعروض ومتابعات. حدد الأولوية والموعد حتى يبقى الفريق على المسار.'} },
        { page:'analytics',     selector:null, title:{en:'Analytics & Charts',ar:'التحليلات والرسوم البيانية'}, body:{en:'Monthly lead trends, lead source breakdown, and pipeline stage distribution — all visual. KPI progress bars show health at a glance.',ar:'اتجاهات العملاء الشهرية ومصادرهم وتوزيع مراحل المسار — كلها مرئية. أشرطة KPI تظهر الصحة بنظرة واحدة.'} }
    ],
    [MODULES.HR]: [
        { page:'dashboard',    selector:null,   title:{en:'HR Command Center',ar:'مركز قيادة الموارد البشرية'}, body:{en:'Live KPIs: total headcount, employees on leave today, this month\'s payroll total, and open vacancies — with delta vs last period.',ar:'مؤشرات حية: إجمالي الموظفين والغائبين اليوم وإجمالي الرواتب الشهري والشواغر المفتوحة — مع الفرق مقارنة بالفترة الماضية.'} },
        { page:'directory',    selector:'table', title:{en:'Employee Directory',ar:'دليل الموظفين'}, body:{en:'Every employee\'s full profile: NID, nationality, job grade, direct manager, contract type, and status. Add, search, or filter by dept instantly.',ar:'الملف الكامل لكل موظف: الهوية الوطنية والجنسية والدرجة الوظيفية والمدير المباشر ونوع العقد والحالة. أضف أو ابحث أو فلتر حسب القسم فورًا.'} },
        { page:'attendance',   selector:'table', title:{en:'Shift Attendance Tracking',ar:'تتبع حضور الورديات'}, body:{en:'Every daily punch is logged with shift type, actual hours, overtime hours, and late minutes. Deviations are auto-highlighted for supervisors to review.',ar:'كل تسجيل يومي مُدوَّن بنوع الوردية والساعات الفعلية والإضافي ودقائق التأخير. الانحرافات مُبرزة تلقائيًا لمراجعة المشرفين.'} },
        { page:'payroll',      selector:'table', title:{en:'Full Payroll Processing',ar:'معالجة الرواتب الكاملة'}, body:{en:'Every pay component in one row: base, housing, transport, overtime, bonus, deductions, social insurance, and income tax. Status flows Draft → Approved → Transferred.',ar:'كل مكون راتب في صف واحد: الأساسي والسكن والمواصلات والإضافي والمكافأة والخصومات والتأمينات وضريبة الدخل. الحالة من مسودة إلى معتمد إلى محوّل.'} },
        { page:'violations',   selector:'table', title:{en:'Violations & Disciplinary',ar:'المخالفات والإجراءات التأديبية'}, body:{en:'Complete disciplinary audit trail: incident type, severity level (verbal → written → final warning → suspension → termination), action taken, and resolution. Full legal protection.',ar:'سجل تأديبي كامل: نوع المخالفة ودرجة الخطورة (شفهي ← مكتوب ← نهائي ← إيقاف ← إنهاء) والإجراء المتخذ والحل. حماية قانونية كاملة.'} },
        { page:'offboarding',  selector:'table', title:{en:'Offboarding & Exit',ar:'إنهاء الخدمة والخروج'}, body:{en:'Structured exit workflow: reason, last working day, per-department clearance status, exit interview score, final settlement, and experience certificate issuance — all in one record.',ar:'سير عمل منظم للخروج: السبب وآخر يوم وحالة تخليص كل قسم ونقاط مقابلة الخروج والتسوية النهائية وإصدار شهادة الخبرة — كل ذلك في سجل واحد.'} },
        { page:'analytics',    selector:null,    title:{en:'HR Analytics',ar:'تحليلات الموارد البشرية'}, body:{en:'Headcount growth trend, weekly attendance rates, and employees by department — three charts that give the full workforce picture at a glance.',ar:'اتجاه نمو القوى العاملة ومعدلات الحضور الأسبوعية والموظفين حسب القسم — ثلاثة رسوم بيانية تعطي الصورة الكاملة للقوى العاملة دفعة واحدة.'} }
    ],
    [MODULES.FINANCE]: [
        { page:'dashboard',     selector:null, title:{en:'Welcome to Finance Tracker',ar:'مرحبًا في متتبع المالية'}, body:{en:'Live financials at a glance: MTD revenue, expenses, net profit, and outstanding invoices — with growth deltas vs last month.',ar:'المالية الحية بنظرة واحدة: الإيرادات والمصاريف والربح الصافي والفواتير المعلقة — مع نسب النمو مقارنة بالشهر الماضي.'} },
        { page:'invoices',      selector:'table', title:{en:'Tax-Compliant Invoices',ar:'الفواتير المتوافقة ضريبيًا'}, body:{en:'VAT 14% is auto-calculated on every invoice. Track how much is paid vs outstanding per client. Export to PDF with one click.',ar:'ضريبة القيمة المضافة 14% تُحسب تلقائيًا على كل فاتورة. تتبع المدفوع والمعلق لكل عميل. صدّر PDF بنقرة واحدة.'} },
        { page:'expenses',      selector:'table', title:{en:'Expense Management',ar:'إدارة المصاريف'}, body:{en:'Every outgoing payment is logged with vendor, category, VAT, method, and approver. Attach receipts and route for approval.',ar:'كل مدفوعات صادرة مُسجَّلة بالمورد والفئة والضريبة والطريقة والمعتمد. أرفق الإيصالات ووجّه للموافقة.'} },
        { page:'budgeting',     selector:'table', title:{en:'Budget vs Actual',ar:'الميزانية مقابل الفعلي'}, body:{en:'Set annual and quarterly budgets per category. Usage % updates as expenses are logged. Alerts fire automatically at 80% consumption.',ar:'ضع ميزانيات سنوية وفصلية لكل فئة. نسبة الاستخدام تتحدث مع تسجيل المصاريف. تنبيهات تلقائية عند 80%.'} },
        { page:'profitloss',    selector:'table', title:{en:'P&L Statement',ar:'بيان الأرباح والخسائر'}, body:{en:'Live P&L with current vs last period comparison. Drill into any line item — gross profit, EBITDA, net profit — for full transaction detail.',ar:'بيان الأرباح والخسائر الحي مع مقارنة الفترة الحالية بالماضية. انقر على أي بند للتفاصيل الكاملة.'} },
        { page:'analytics',     selector:null, title:{en:'Finance Analytics',ar:'التحليلات المالية'}, body:{en:'Cash flow inflow vs outflow over 6 months, expense category breakdown pie, and revenue trend line — full picture in seconds.',ar:'التدفق النقدي الوارد والصادر على 6 أشهر وتوزيع فئات المصاريف واتجاه الإيراد — الصورة الكاملة في ثوانٍ.'} }
    ],
    [MODULES.SALES]: [
        { page:'dashboard',     selector:null, title:{en:'Welcome to Sales Tracker',ar:'مرحبًا في متتبع المبيعات'}, body:{en:'MTD revenue, orders closed, quota attainment %, and average deal size — live at the top. Use quick-access links to jump to any section.',ar:'الإيراد الشهري والطلبات المغلقة ونسبة تحقيق الحصة ومتوسط الصفقة — حية في الأعلى. استخدم الوصول السريع للانتقال لأي قسم.'} },
        { page:'leads',         selector:'.pipeline-board', title:{en:'Sales Lead Pipeline',ar:'مسار عملاء المبيعات'}, body:{en:'Move leads across New → Contacted → Qualified → Proposal → Won. Click any card to view full details and contacts.',ar:'حرّك العملاء عبر جديد → تواصل → مؤهل → عرض → فوز. انقر أي بطاقة لعرض التفاصيل الكاملة وجهات الاتصال.'} },
        { page:'quotations',    selector:'table', title:{en:'Quotations',ar:'عروض الأسعار'}, body:{en:'Build professional quotes with line items and discount rules. Click "Convert to Order" once the client confirms.',ar:'أنشئ عروض احترافية بالبنود وقواعد الخصم. انقر "تحويل لطلب" بعد تأكيد العميل.'} },
        { page:'targets',       selector:'table', title:{en:'Sales Targets',ar:'أهداف المبيعات'}, body:{en:'Each rep\'s monthly target, achieved revenue, variance, and % attainment in one view. Color-coded — green is on track, red needs attention.',ar:'هدف كل مندوب الشهري والإيراد المحقق والفرق والنسبة في مكان واحد. ألوان — أخضر على المسار، أحمر يحتاج اهتمامًا.'} },
        { page:'commissions',   selector:'table', title:{en:'Commission Calculation',ar:'حساب العمولات'}, body:{en:'Commissions auto-calculated from closed revenue and rate tier. Status moves Draft → Approved → Paid each pay cycle.',ar:'العمولات تُحسب تلقائيًا من الإيراد المغلق وشريحة النسبة. الحالة تنتقل من مسودة إلى معتمد إلى مدفوع كل دورة.'} },
        { page:'analytics',     selector:null, title:{en:'Sales Analytics',ar:'تحليلات المبيعات'}, body:{en:'Revenue trend, per-rep performance bar, and product mix doughnut. Spot your top performer and best-selling category instantly.',ar:'اتجاه الإيراد وأداء كل مندوب وتوزيع المنتجات. اكتشف أفضل مندوب وأكثر منتج مبيعًا فورًا.'} }
    ],
    [MODULES.ACADEMY]: [
        { page:'dashboard',       selector:null,   title:{en:'Academy Overview',ar:'نظرة عامة على المركز'}, body:{en:'Live KPIs at a glance: total students, teachers, monthly revenue, and today\'s scheduled lectures — all on one screen.',ar:'مؤشرات أداء حية: إجمالي الطلاب والمعلمين والإيرادات الشهرية ومحاضرات اليوم — كل ذلك في شاشة واحدة.'} },
        { page:'edu_students',    selector:'table', title:{en:'Student Roster',ar:'قائمة الطلاب'}, body:{en:'Every enrolled student with their ID, grade, age, and phone number. Click the eye icon on any row to open their full profile and attendance history.',ar:'جميع الطلاب المسجلين بمعرّفاتهم ومستوياتهم وعمرهم ورقم الهاتف. انقر أيقونة العرض لفتح الملف الكامل وسجل الحضور.'} },
        { page:'edu_teachers',    selector:null,    title:{en:'Teachers\' Hub',ar:'مركز المعلمين'}, body:{en:'Each teacher has a profile card. Click any card to see their full weekly schedule and attendance history — useful for HR and supervision.',ar:'لكل معلم بطاقة ملف. انقر أي بطاقة لعرض جدوله الأسبوعي الكامل وسجل حضوره — مفيد للموارد البشرية والإشراف.'} },
        { page:'edu_attendance',  selector:null,    title:{en:'Attendance Tracking',ar:'تسجيل الحضور'}, body:{en:'Select a date, category (students or teachers), and lecture. Mark each person present or absent, add absence notes, and save with one click.',ar:'اختر التاريخ والفئة (طلاب أو معلمون) والمحاضرة. ضع علامة حضور أو غياب لكل شخص وأضف ملاحظة وأحفظ بنقرة واحدة.'} },
        { page:'edu_income',      selector:'table', title:{en:'Income Entries',ar:'سجل الإيرادات'}, body:{en:'Log every payment received from students — tuition, registration, activities. Category and subcategory come from your Settings configuration.',ar:'سجّل كل مبلغ مستلم من الطلاب — رسوم وتسجيل وأنشطة. الفئة والفئة الفرعية من إعدادات النظام.'} },
        { page:'edu_cashflow',    selector:null,    title:{en:'Cash Flow View',ar:'التدفق المالي'}, body:{en:'Combined inflow + outflow sorted by date. Filter by type or category to see exactly where money comes from and where it goes.',ar:'الوارد والصادر معًا مرتبان بالتاريخ. فلتر بالنوع أو الفئة لترى بالضبط مصادر المال وأين يذهب.'} },
        { page:'analytics',       selector:null,    title:{en:'Academy Analytics',ar:'تحليلات المركز'}, body:{en:'Enrollment growth line, monthly revenue bar, students-per-grade breakdown, and weekly attendance rate — four charts giving you the full picture.',ar:'منحنى نمو التسجيل وإيرادات شهرية وتوزيع الطلاب بالمستوى ونسبة الحضور الأسبوعي — أربعة رسوم بيانية تعطيك الصورة كاملة.'} }
    ]
};

let tourState = { active:false, stepIndex:0, mod:null };

function startTour() {
    state.showTourInvite = false;
    tourState = { active:true, stepIndex:0, mod:state.module };
    const firstStep = (TOUR_STEPS[tourState.mod]||[])[0];
    if (firstStep) { state.page = firstStep.page; }
    render();
    setTimeout(renderTourStep, 280);
}

function skipTour() {
    state.showTourInvite = false;
    tourState.active = false;
    document.getElementById('tour-bubble')?.remove();
    document.getElementById('tour-spotlight')?.remove();
    render();
}

function tourNext() {
    const steps = TOUR_STEPS[tourState.mod] || [];
    if (tourState.stepIndex < steps.length - 1) {
        tourState.stepIndex++;
        const step = steps[tourState.stepIndex];
        state.page = step.page;
        render();
        setTimeout(renderTourStep, 320);
    } else {
        tourState.active = false;
        document.getElementById('tour-bubble')?.remove();
        document.getElementById('tour-spotlight')?.remove();
        pushNotify(_t('Tour complete! Explore freely.','انتهت الجولة! استكشف بحرية.'));
    }
}

function tourPrev() {
    if (tourState.stepIndex > 0) {
        tourState.stepIndex--;
        const steps = TOUR_STEPS[tourState.mod] || [];
        const step = steps[tourState.stepIndex];
        state.page = step.page;
        render();
        setTimeout(renderTourStep, 320);
    }
}

function renderTourStep() {
    document.getElementById('tour-bubble')?.remove();
    document.getElementById('tour-spotlight')?.remove();

    const steps = TOUR_STEPS[tourState.mod] || [];
    if (!steps.length) return;
    const step = steps[tourState.stepIndex];
    const isLast = tourState.stepIndex === steps.length - 1;
    const isFirst = tourState.stepIndex === 0;

    // Spotlight
    const spotlight = document.createElement('div');
    spotlight.id = 'tour-spotlight';
    spotlight.className = 'tour-spotlight';
    const targetEl = step.selector ? document.querySelector(step.selector) : null;
    if (targetEl) {
        const r = targetEl.getBoundingClientRect();
        spotlight.style.top    = (r.top - 8) + 'px';
        spotlight.style.left   = (r.left - 8) + 'px';
        spotlight.style.width  = (r.width + 16) + 'px';
        spotlight.style.height = (r.height + 16) + 'px';
    } else {
        spotlight.style.display = 'none';
    }
    document.body.appendChild(spotlight);

    // Bubble
    const bubble = document.createElement('div');
    bubble.id = 'tour-bubble';
    bubble.className = 'tour-bubble';
    if (state.darkMode) bubble.classList.add('dark');
    bubble.innerHTML = `
        <div class="flex items-center gap-3 mb-4">
            <div class="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-black flex-shrink-0" style="background:${SYSTEM_MAP[tourState.mod]?.color||'#38bdf8'}">${tourState.stepIndex+1}</div>
            <h3 class="font-black text-mantiq-navy dark:text-white text-base leading-tight" style="color:${state.darkMode?'#f1f5f9':'#001e3c'}">${_t(step.title.en,step.title.ar)}</h3>
        </div>
        <p class="text-sm leading-relaxed mb-6" style="color:${state.darkMode?'#94a3b8':'#64748b'}">${_t(step.body.en,step.body.ar)}</p>
        <div class="flex items-center justify-between gap-3">
            <div class="flex gap-1.5">
                ${steps.map((_,idx)=>`<div class="w-2 h-2 rounded-full transition-all" style="background:${idx===tourState.stepIndex?(SYSTEM_MAP[tourState.mod]?.color||'#38bdf8'):(state.darkMode?'#334155':'#e2e8f0')}"></div>`).join('')}
            </div>
            <div class="flex gap-2">
                <button onclick="skipTour()" style="padding:8px 16px; border-radius:12px; font-size:11px; font-weight:800; text-transform:uppercase; background:${state.darkMode?'#1e293b':'#f1f5f9'}; color:${state.darkMode?'#94a3b8':'#64748b'}; border:none; cursor:pointer;">${_t('Skip Tour','تخطي الجولة')}</button>
                ${!isFirst?`<button onclick="tourPrev()" style="padding:8px 16px; border-radius:12px; font-size:11px; font-weight:800; text-transform:uppercase; background:${state.darkMode?'#1e293b':'#f1f5f9'}; color:${state.darkMode?'#94a3b8':'#64748b'}; border:none; cursor:pointer;">← ${_t('Back','رجوع')}</button>`:''}
                <button onclick="tourNext()" style="padding:8px 20px; border-radius:12px; font-size:11px; font-weight:800; text-transform:uppercase; background:${SYSTEM_MAP[tourState.mod]?.color||'#38bdf8'}; color:#fff; border:none; cursor:pointer;">${isLast ? _t('Finish ✓','إنهاء ✓') : _t('Next →','التالي →')}</button>
            </div>
        </div>
    `;
    // Position bubble — below spotlight or bottom-left
    if (targetEl) {
        const r = targetEl.getBoundingClientRect();
        const topPos = Math.min(r.bottom + 16, window.innerHeight - 220);
        const leftPos = Math.max(16, Math.min(r.left, window.innerWidth - 360));
        bubble.style.top  = topPos + 'px';
        bubble.style.left = leftPos + 'px';
    } else {
        bubble.style.bottom = '40px';
        bubble.style.left   = state.language==='ar' ? 'auto' : '50%';
        bubble.style.right  = state.language==='ar' ? '50%' : 'auto';
        bubble.style.transform = 'translateX(-50%)';
    }
    document.body.appendChild(bubble);
    lucide.createIcons();
}

function renderTourInvite() {
    const config = SYSTEM_MAP[state.module];
    return `
        <div class="tour-invite" id="tour-invite">
            <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 max-w-md w-full mx-6 border border-slate-200 dark:border-slate-800 shadow-2xl text-center fade-in">
                <div class="w-16 h-16 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-white" style="background:${config.color}">
                    <i data-lucide="${config.icon}" size="32"></i>
                </div>
                <h2 class="text-2xl font-black text-mantiq-navy dark:text-white mb-3 uppercase tracking-tighter">${_t('Take a Quick Tour?','هل تريد جولة سريعة؟')}</h2>
                <p class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8">${_t('We\'ll walk you through the key features of the '+config.title.en+' — takes about 2 minutes.','سنأخذك عبر الميزات الرئيسية لـ '+config.title.ar+' — يستغرق حوالي دقيقتين.')}</p>
                <div class="flex gap-3">
                    <button onclick="skipTour()" class="flex-1 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-sm uppercase">${_t('Skip','تخطي')}</button>
                    <button onclick="startTour()" class="flex-1 py-4 rounded-2xl text-white font-black text-sm uppercase shadow-xl" style="background:${config.color}">${_t('Start Tour →','ابدأ الجولة →')}</button>
                </div>
            </div>
        </div>
    `;
}
