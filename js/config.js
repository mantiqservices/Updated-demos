// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const MODULES = { LANDING:'landing', CRM:'crm', SALES:'sales', HR:'hr', FINANCE:'finance', ACADEMY:'academy' };

const UI = {
    en: {
        subtitle:"For Business Services Demos",
        description:"All Systems can be customized based on your Budget, Needs, Operation of your Department, Users and your data size.",
        launch:"Demo",dashboard:"Dashboard",controlCenter:"Control Center",
        active:"Active",growth:"Growth",volume:"Volume",assets:"Assets",status:"Status",
        verified:"Verified",demoEnv:"Demo Environment",search:"Global search...",
        export:"Export",addRecord:"Add Record",cancel:"Cancel",confirm:"Confirm",
        syncing:"Syncing",returnHome:"Return Home",restricted:"Security: Restricted action.",
        blocked:"Security Protocol: Developer Access Blocked.",role:"Super Admin",
        action:"Action",submit:"Submit Data",analytics:"Analytics",overview:"Overview",trends:"Trends"
    },
    ar: {
        subtitle:"لخدمات الأعمال",
        description:"انظمة لادارة اقسام شركتك بدقة وكفاءة عالية.",
        launch:"لرؤية عينة",dashboard:"لوحة القيادة",controlCenter:"مركز التحكم",
        active:"نشط",growth:"النمو",volume:"الحجم",assets:"الأصول",status:"الحالة",
        verified:"تم التحقق",demoEnv:"بيئة العرض",search:"بحث شامل...",
        export:"سحب البيانات",addRecord:"إضافة سجل",cancel:"إلغاء",confirm:"تأكيد",
        syncing:"جاري المزامنة",returnHome:"العودة للرئيسية",restricted:"أمن: إجراء مقيد.",
        blocked:"بروتوكول أمن: تم حظر وصول المطورين.",role:"مدير نظام",
        action:"الإجراء",submit:"إرسال البيانات",analytics:"التحليلات",overview:"نظرة عامة",trends:"الاتجاهات"
    }
};

// ─── SYSTEM MAP ───────────────────────────────────────────────────────────────
const SYSTEM_MAP = {
    [MODULES.CRM]: {
        title:{ en:"CRM Tracker", ar:"متتبع العملاء" },
        description:{ en:"Optimize customer relationships, track leads from prospect to deal, and visualize your sales pipeline with precision.", ar:"حسّن علاقات العملاء، وتتبع العملاء المحتملين من البداية حتى إغلاق الصفقة." },
        icon: 'users',
        color: '#38bdf8',
        kpis: {
            en: [
                { label:'Total Leads', value:'1,240', delta:'+12%', icon:'user-plus', color:'blue' },
                { label:'Active Deals', value:'84', delta:'+5%', icon:'briefcase', color:'green' },
                { label:'Win Rate', value:'62%', delta:'+3%', icon:'trophy', color:'amber' },
                { label:'Pipeline Value', value:'4.2M EGP', delta:'+18%', icon:'trending-up', color:'green' }
            ],
            ar: [
                { label:'إجمالي العملاء المحتملين', value:'1,240', delta:'+12%', icon:'user-plus', color:'blue' },
                { label:'الصفقات النشطة', value:'84', delta:'+5%', icon:'briefcase', color:'green' },
                { label:'معدل الفوز', value:'62%', delta:'+3%', icon:'trophy', color:'amber' },
                { label:'قيمة المسار', value:'4.2M ج.م', delta:'+18%', icon:'trending-up', color:'green' }
            ]
        },
        charts: {
            pipeline: { labels:['Discovery','Proposal','Negotiation','Closed Won','Closed Lost'], data:[28,19,14,18,5] },
            monthly: { labels:['Oct','Nov','Dec','Jan','Feb','Mar'], data:[320,410,390,480,520,610] },
            sources: { labels:['Website','Referral','Cold Call','Social','Event'], data:[35,25,15,18,7] }
        },
        nav:[
            { id:'dashboard', label:{en:'Dashboard',ar:'لوحة القيادة'}, icon:'layout-dashboard' },
            { id:'analytics', label:{en:'Analytics',ar:'التحليلات'}, icon:'bar-chart-3', isAnalytics:true },
            { id:'leads', label:{en:'Leads',ar:'العملاء المحتملون'}, icon:'user-plus',
              tour:{en:'Track every lead from first contact to closed deal. Use the Kanban board to drag leads across stages.',ar:'تتبع كل عميل من أول تواصل حتى إغلاق الصفقة. استخدم لوحة كانبان للتنقل بين المراحل.'},
              tableCols:{ en:['Lead ID','Name','Company','Phone','Source','Stage','Score','Status'], ar:['المعرف','الاسم','الشركة','الهاتف','المصدر','المرحلة','النقاط','الحالة'] } },
            { id:'customers', label:{en:'Customers',ar:'العملاء'}, icon:'users',
              tour:{en:'Your converted accounts. View lifetime value, segment, and relationship history per customer.',ar:'عملاؤك المحوّلون. اعرض القيمة العمرية والشريحة وتاريخ العلاقة لكل عميل.'},
              tableCols:{ en:['Customer ID','Company','Industry','Email','Segment','LTV','Status'], ar:['المعرف','الشركة','الصناعة','البريد','الشريحة','القيمة','الحالة'] } },
            { id:'contacts', label:{en:'Contacts',ar:'جهات الاتصال'}, icon:'phone',
              tour:{en:'All people linked to your accounts. Call, email or schedule meetings directly from here.',ar:'جميع الأشخاص المرتبطين بحساباتك. اتصل أو أرسل بريدًا أو جدول اجتماعات مباشرة.'},
              tableCols:{ en:['Contact ID','Name','Job Title','Company','Mobile','Last Contact'], ar:['المعرف','الاسم','المنصب','الشركة','الهاتف','آخر تواصل'] } },
            { id:'deals', label:{en:'Deals',ar:'الصفقات'}, icon:'briefcase',
              tour:{en:'Monitor open deals, their value, probability, and expected close dates. Update stage as negotiations progress.',ar:'راقب الصفقات المفتوحة وقيمتها واحتمالية الإغلاق. حدّث المرحلة مع تقدم المفاوضات.'},
              tableCols:{ en:['Deal ID','Deal Name','Account','Value','Stage','Probability','Close Date'], ar:['المعرف','العنوان','الحساب','القيمة','المرحلة','الاحتمالية','الإغلاق'] } },
            { id:'activities', label:{en:'Activities',ar:'الأنشطة'}, icon:'clipboard-list',
              tour:{en:'Log every call, meeting, email and task. Set priorities and due dates so nothing slips through.',ar:'سجّل كل مكالمة واجتماع وبريد ومهمة. حدد الأولويات والمواعيد حتى لا يفوتك شيء.'},
              tableCols:{ en:['Activity ID','Type','Subject','Assigned To','Due Date','Priority','Status'], ar:['المعرف','النوع','الموضوع','المسؤول','الموعد','الأولوية','الحالة'] } },
            { id:'communication', label:{en:'Communication Log',ar:'سجل التواصل'}, icon:'mail',
              tour:{en:'Full email and call history per account. Use filters to find any interaction instantly.',ar:'سجل كامل للبريد والمكالمات لكل حساب. استخدم الفلاتر للعثور على أي تفاعل فورًا.'},
              tableCols:{ en:['Log ID','Type','From/To','Subject','Duration','Date'], ar:['المعرف','النوع','من/إلى','الموضوع','المدة','التاريخ'] } },
            { id:'reports', label:{en:'Reports',ar:'التقارير'}, icon:'file-text',
              tour:{en:'Generate win/loss, pipeline, and activity reports. Export to PDF or Excel for management reviews.',ar:'أنشئ تقارير الفوز والخسارة والمسار والأنشطة. صدّرها PDF أو Excel للاستعراضات الإدارية.'},
              tableCols:{ en:['Report Type','Period','Value','Growth %','Generated By'], ar:['نوع التقرير','الفترة','القيمة','النمو','المنشئ'] } },
            { id:'settings', label:{en:'User Roles',ar:'أدوار المستخدمين'}, icon:'settings',
              tour:{en:'Define who can see and edit what. Assign roles from Admin to Read-Only per module.',ar:'حدد من يمكنه رؤية وتعديل ماذا. عيّن أدوارًا من المدير إلى القراءة فقط لكل وحدة.'},
              tableCols:{ en:['User Name','Email','Role','Module Access','Status'], ar:['الاسم','البريد','الدور','صلاحية الوحدات','الحالة'] } }
        ]
    },

    [MODULES.HR]: {
        title:{ en:"HR System", ar:"نظام الموارد البشرية" },
        description:{ en:"End-to-end HR management — hiring, attendance, payroll, performance, disciplinary, and offboarding in one unified system.", ar:"إدارة موارد بشرية شاملة — التوظيف والحضور والرواتب والأداء والإجراءات التأديبية وإنهاء الخدمة في نظام موحد." },
        icon: 'users-round',
        color: '#a78bfa',
        kpis: {
            en: [
                { label:'Total Employees',    value:'248',      delta:'+4',   icon:'users',        color:'blue' },
                { label:'On Leave Today',     value:'12',       delta:'-2',   icon:'calendar',     color:'amber' },
                { label:'Monthly Payroll',    value:'1.84M EGP',delta:'+2%',  icon:'wallet',       color:'green' },
                { label:'Open Vacancies',     value:'9',        delta:'+3',   icon:'user-plus',    color:'blue' }
            ],
            ar: [
                { label:'إجمالي الموظفين',    value:'248',      delta:'+4',   icon:'users',        color:'blue' },
                { label:'في إجازة اليوم',     value:'12',       delta:'-2',   icon:'calendar',     color:'amber' },
                { label:'الرواتب الشهرية',    value:'1.84M ج.م',delta:'+2%',  icon:'wallet',       color:'green' },
                { label:'شواغر مفتوحة',       value:'9',        delta:'+3',   icon:'user-plus',    color:'blue' }
            ]
        },
        charts: {
            headcount:   { labels:['Oct','Nov','Dec','Jan','Feb','Mar'], data:[230,235,238,242,245,248] },
            departments: { labels:['Engineering','Sales','Finance','HR','Operations','Marketing'], data:[42,55,28,18,65,40] },
            attendance:  { labels:['Mon','Tue','Wed','Thu','Sun'], data:[96,94,97,91,89] }
        },
        nav:[
            { id:'dashboard',   label:{en:'Dashboard',ar:'لوحة القيادة'},              icon:'layout-dashboard' },
            { id:'analytics',   label:{en:'Analytics',ar:'التحليلات'},                 icon:'bar-chart-3', isAnalytics:true },

            // ── Workforce ──────────────────────────────────────────────────
            { id:'directory',   label:{en:'Employee Directory',ar:'دليل الموظفين'},    icon:'users',
              tour:{en:'Complete employee roster. Every record includes personal data, emergency contact, job grade, direct manager, NID, and contract type. Click any row for the full profile.',ar:'سجل الموظفين الكامل. كل سجل يتضمن البيانات الشخصية وجهة الاتصال للطوارئ والدرجة الوظيفية والمدير المباشر والهوية الوطنية ونوع العقد.'},
              tableCols:{ en:['E-ID','Full Name','Nationality','NID','Job Title','Grade','Dept','Direct Manager','Mobile','Hire Date','Contract','Status'], ar:['المعرف','الاسم الكامل','الجنسية','الهوية','المنصب','الدرجة','القسم','المدير المباشر','الجوال','تاريخ التعيين','العقد','الحالة'] } },

            { id:'attendance',  label:{en:'Attendance',ar:'الحضور والانصراف'},         icon:'clock',
              tour:{en:'Daily shift records: punch-in/out, shift type, actual hours worked, overtime, and late/early-leave flags. Deviations are auto-highlighted so supervisors can act instantly.',ar:'سجلات الوردية اليومية: وقت الدخول والخروج ونوع الوردية والساعات الفعلية والإضافي وتنبيهات التأخير أو الانصراف المبكر. الانحرافات مُبرزة تلقائيًا ليتصرف المشرفون فورًا.'},
              tableCols:{ en:['Date','Employee','Dept','Shift','In','Out','Hours','Overtime Hrs','Late Mins','Status'], ar:['التاريخ','الموظف','القسم','الوردية','دخول','خروج','الساعات','إضافي','تأخر (دقيقة)','الحالة'] } },

            { id:'leaves',      label:{en:'Leave Management',ar:'إدارة الإجازات'},     icon:'calendar',
              tour:{en:'Full leave lifecycle: request → manager approval → HR review → active. Balances are deducted automatically. Sick leave requires a medical note; emergency leave triggers an auto-notification.',ar:'دورة حياة الإجازة الكاملة: طلب ← موافقة المدير ← مراجعة HR ← مفعّل. الأرصدة تُخصم تلقائيًا. إجازة المرض تستلزم تقرير طبي؛ الطارئة تولّد إشعارًا تلقائيًا.'},
              tableCols:{ en:['Leave ID','Employee','Dept','Type','Balance Left','Start','End','Days','Approved By','Status'], ar:['المعرف','الموظف','القسم','النوع','الرصيد المتبقي','البداية','النهاية','الأيام','معتمد من','الحالة'] } },

            { id:'payroll',     label:{en:'Payroll',ar:'مسير الرواتب'},               icon:'wallet',
              tour:{en:'Monthly payroll run showing base salary, housing & transport allowances, overtime pay, bonus, deductions, social insurance, income tax, and net pay. Status flows Draft → Approved → Transferred.',ar:'مسير الرواتب الشهري يظهر الراتب الأساسي وبدلات السكن والمواصلات وأجر الإضافي والمكافأة والخصومات والتأمينات الاجتماعية وضريبة الدخل وصافي الراتب. الحالة تسير من مسودة إلى معتمد إلى محوّل.'},
              tableCols:{ en:['Month','Employee','Dept','Base','Housing Allow.','Transport Allow.','Overtime Pay','Bonus','Deductions','Social Ins.','Income Tax','Net Pay','Bank','Status'], ar:['الشهر','الموظف','القسم','الأساسي','بدل سكن','بدل مواصلات','أجر إضافي','مكافأة','خصومات','تأمينات','ضريبة','الصافي','البنك','الحالة'] } },

            { id:'contracts',   label:{en:'Contracts',ar:'العقود والتعيينات'},         icon:'file-badge',
              tour:{en:'Track every employment contract: type, probation end date, renewal date, and notice period. Contracts expiring within 30 days are highlighted amber. Renew or terminate directly from this page.',ar:'تتبع كل عقد توظيف: النوع وتاريخ انتهاء التجربة وتاريخ التجديد وفترة الإشعار. العقود التي تنتهي خلال 30 يومًا مُبرزة باللون الأصفر. جدّد أو أنهِ مباشرةً من هذه الصفحة.'},
              tableCols:{ en:['Contract ID','Employee','Dept','Type','Start','Probation End','Renewal Date','Notice Period','Salary Grade','Documents','Status'], ar:['المعرف','الموظف','القسم','النوع','البداية','نهاية التجربة','تاريخ التجديد','فترة الإشعار','الدرجة','المستندات','الحالة'] } },

            // ── Talent ──────────────────────────────────────────────────────
            { id:'recruitment', label:{en:'Recruitment',ar:'التوظيف'},                 icon:'user-search',
              tour:{en:'Pipeline view of all open positions. Each job card tracks applicant count, stage (Sourcing → Screened → Interview → Offer → Hired), time-to-fill, and hiring manager. Convert offer-accepted applicants to employees with one click.',ar:'عرض مسار لجميع المناصب المفتوحة. كل بطاقة وظيفة تتتبع عدد المتقدمين والمرحلة (الاستقطاب → الغربلة → المقابلة → العرض → التعيين) والوقت المستغرق ومدير التوظيف. حوّل المتقدمين المقبولين لموظفين بنقرة واحدة.'},
              tableCols:{ en:['Req-ID','Job Title','Dept','Level','# Applied','# Screened','# Interviewed','Stage','Hiring Manager','Days Open','Status'], ar:['المعرف','المنصب','القسم','المستوى','المتقدمون','المُغرْبَلون','المُقابَلون','المرحلة','مدير التوظيف','أيام مفتوحة','الحالة'] } },

            { id:'performance', label:{en:'Performance Reviews',ar:'تقييم الأداء'},   icon:'star',
              tour:{en:'Structured review cycles (quarterly/annual). Each review captures employee self-score, manager score, KPI achievement %, behaviour rating, calibrated overall grade, and next-action (promotion, salary increase, PIP, no change).',ar:'دورات تقييم منظمة (فصلية/سنوية). كل تقييم يسجل التقييم الذاتي وتقييم المدير ونسبة تحقيق مؤشرات الأداء وتقييم السلوك والدرجة الإجمالية المعايَرة والإجراء التالي (ترقية، زيادة راتب، خطة تحسين، لا تغيير).'},
              tableCols:{ en:['Review ID','Employee','Dept','Period','Self Score','Mgr Score','KPI %','Behaviour','Overall Grade','Next Action','Status'], ar:['المعرف','الموظف','القسم','الفترة','التقييم الذاتي','تقييم المدير','نسبة الأداء','السلوك','الدرجة الإجمالية','الإجراء التالي','الحالة'] } },

            { id:'training',    label:{en:'Training & Development',ar:'التدريب والتطوير'}, icon:'graduation-cap',
              tour:{en:'Training catalogue with enrolment tracking. Every course shows provider, type (mandatory/optional), enrolled vs completed, cost, and certification expiry date. Link courses to performance gaps or role requirements.',ar:'كتالوج التدريب مع تتبع التسجيل. كل دورة تظهر المزود والنوع (إلزامية/اختيارية) والمسجلين مقابل المكتملين والتكلفة وتاريخ انتهاء الشهادة. اربط الدورات بفجوات الأداء أو متطلبات الدور.'},
              tableCols:{ en:['Course ID','Training Name','Provider','Type','Mandatory','Enrolled','Completed','Cost (EGP)','Cert Expiry','Status'], ar:['المعرف','الدورة','المزود','النوع','إلزامية','المسجلون','المكتملون','التكلفة','انتهاء الشهادة','الحالة'] } },

            // ── Discipline & Exit ───────────────────────────────────────────
            { id:'violations',  label:{en:'Violations & Discipline',ar:'المخالفات والإجراءات التأديبية'}, icon:'shield-alert',
              tour:{en:'Log every disciplinary incident: type (attendance, misconduct, policy breach, performance), severity (verbal warning → written → final warning → suspension → termination), action taken, and resolution date. Full audit trail for legal protection.',ar:'سجّل كل حادثة تأديبية: النوع (حضور، سلوك، خرق السياسة، أداء) والخطورة (تحذير شفهي ← مكتوب ← نهائي ← إيقاف ← إنهاء) والإجراء المتخذ وتاريخ الحل. سجل مراجعة كامل للحماية القانونية.'},
              tableCols:{ en:['Ref #','Employee','Dept','Incident Type','Severity','Incident Date','Action Taken','Issued By','Resolved By','Status'], ar:['المرجع','الموظف','القسم','نوع المخالفة','الخطورة','تاريخ الحادثة','الإجراء المتخذ','صادر من','تاريخ الحل','الحالة'] } },

            { id:'offboarding', label:{en:'Offboarding',ar:'إنهاء الخدمة'},            icon:'log-out',
              tour:{en:'Structured offboarding checklist per departing employee: reason (resignation/termination/retirement), last working day, clearance status for each department, exit interview score, final settlement amount, and certificate of experience issuance.',ar:'قائمة تحقق إنهاء خدمة منظمة لكل موظف مغادر: السبب (استقالة/إنهاء/تقاعد) وآخر يوم عمل وحالة تخليص كل قسم ونقاط مقابلة الخروج وقيمة التسوية النهائية وإصدار شهادة الخبرة.'},
              tableCols:{ en:['Exit ID','Employee','Dept','Reason','Last Day','Notice Given','Clearance','Exit Interview','Final Settlement','Certificate','Status'], ar:['المعرف','الموظف','القسم','السبب','آخر يوم','تم الإشعار','التخليص','مقابلة الخروج','التسوية النهائية','الشهادة','الحالة'] } },

            // ── Reporting & Config ──────────────────────────────────────────
            { id:'hr_reports',  label:{en:'HR Reports',ar:'تقارير الموارد البشرية'},   icon:'bar-chart-2',
              tour:{en:'Pre-built strategic reports: headcount by dept/grade, turnover rate by period, cost-per-hire, absenteeism rate, payroll cost vs revenue %, training ROI, and promotion rate. All exportable to PDF or Excel.',ar:'تقارير استراتيجية جاهزة: القوى العاملة حسب القسم/الدرجة، معدل الدوران بالفترة، تكلفة التوظيف، معدل الغياب، نسبة تكلفة الرواتب إلى الإيراد، عائد التدريب، ومعدل الترقية. كلها قابلة للتصدير.'},
              tableCols:{ en:['Report ID','Report Name','Category','Period','Key Metric','Value','Benchmark','Variance','Status'], ar:['المعرف','اسم التقرير','الفئة','الفترة','المؤشر الرئيسي','القيمة','المعيار','الفرق','الحالة'] } },

            { id:'hr_settings', label:{en:'HR Settings',ar:'إعدادات الموارد البشرية'}, icon:'settings-2',
              tour:{en:'Define org-wide HR policies: working hours, overtime multiplier, annual leave entitlement by grade, medical leave cap, social insurance rates, income tax brackets, and approval hierarchies for leave, payroll, and disciplinary actions.',ar:'عرّف سياسات الموارد البشرية على مستوى المؤسسة: ساعات العمل ومضاعف الإضافي واستحقاق الإجازة السنوية حسب الدرجة وحد إجازة المرض ونسب التأمينات الاجتماعية وشرائح ضريبة الدخل وتسلسل الموافقات.'},
              tableCols:{ en:['Policy ID','Policy Name','Category','Value','Unit','Applies To','Effective Date','Last Updated'], ar:['المعرف','اسم السياسة','الفئة','القيمة','الوحدة','تطبق على','تاريخ النفاذ','آخر تحديث'] } }
        ]
    },

    [MODULES.FINANCE]: {
        title:{ en:"Finance Tracker", ar:"المالية" },
        description:{ en:"Advanced financial management for income, expenses, invoices, and cash flow with full EGP tax compliance.", ar:"إدارة مالية متقدمة لتتبع الإيرادات والمصاريف والفواتير مع الامتثال الضريبي الكامل." },
        icon: 'trending-up',
        color: '#34d399',
        kpis: {
            en: [
                { label:'Total Revenue (MTD)', value:'3.6M EGP', delta:'+22%', icon:'arrow-up-right', color:'green' },
                { label:'Total Expenses (MTD)', value:'1.9M EGP', delta:'+8%', icon:'arrow-down-right', color:'red' },
                { label:'Net Profit', value:'1.7M EGP', delta:'+38%', icon:'bar-chart-2', color:'green' },
                { label:'Outstanding Invoices', value:'420K EGP', delta:'-5%', icon:'file-signature', color:'amber' }
            ],
            ar: [
                { label:'الإيرادات (الشهر)', value:'3.6M ج.م', delta:'+22%', icon:'arrow-up-right', color:'green' },
                { label:'المصاريف (الشهر)', value:'1.9M ج.م', delta:'+8%', icon:'arrow-down-right', color:'red' },
                { label:'صافي الربح', value:'1.7M ج.م', delta:'+38%', icon:'bar-chart-2', color:'green' },
                { label:'فواتير معلقة', value:'420K ج.م', delta:'-5%', icon:'file-signature', color:'amber' }
            ]
        },
        charts: {
            cashflow: { labels:['Oct','Nov','Dec','Jan','Feb','Mar'], inflow:[2800,3100,2950,3400,3600,3800], outflow:[1700,1850,1780,1900,1850,1950] },
            expenses: { labels:['Salaries','Rent','Marketing','Utilities','Logistics','Other'], data:[45,15,12,8,10,10] },
            revenue: { labels:['Oct','Nov','Dec','Jan','Feb','Mar'], data:[2800,3100,2950,3400,3600,3800] }
        },
        nav:[
            { id:'dashboard', label:{en:'Dashboard',ar:'لوحة القيادة'}, icon:'layout-dashboard' },
            { id:'analytics', label:{en:'Analytics',ar:'التحليلات'}, icon:'bar-chart-3', isAnalytics:true },
            { id:'income', label:{en:'Income',ar:'الإيرادات'}, icon:'arrow-up-right',
              tour:{en:'Record every revenue entry with category, client, VAT, and net amount. Linked to invoices automatically.',ar:'سجّل كل إيراد بالفئة والعميل وضريبة القيمة المضافة والصافي. مرتبط بالفواتير تلقائيًا.'},
              tableCols:{ en:['Income ID','Category','Source','Client','Amount','Tax','Net','Date','Status'], ar:['المعرف','الفئة','المصدر','العميل','المبلغ','الضريبة','الصافي','التاريخ','الحالة'] } },
            { id:'expenses', label:{en:'Expenses',ar:'المصاريف'}, icon:'arrow-down-right',
              tour:{en:'Log and approve all outgoing payments. Attach receipts, categorize by cost center, and track VAT.',ar:'سجّل واعتمد جميع المدفوعات الصادرة. أرفق الإيصالات وصنّف حسب مركز التكلفة وتتبع الضريبة.'},
              tableCols:{ en:['Expense ID','Vendor','Category','Amount','VAT','Method','Approved By','Status'], ar:['المعرف','المورد','الفئة','المبلغ','ضريبة','الطريقة','المعتمد','الحالة'] } },
            { id:'invoices', label:{en:'Invoices',ar:'الفواتير'}, icon:'file-signature',
              tour:{en:'Create and send tax-compliant invoices. VAT 14% auto-calculated. Track paid vs outstanding per client.',ar:'أنشئ وأرسل فواتير متوافقة ضريبيًا. ضريبة 14% تُحسب تلقائيًا. تتبع المدفوع والمعلق لكل عميل.'},
              tableCols:{ en:['Inv #','Client','Issue Date','Due Date','Subtotal','VAT 14%','Total','Paid','Status'], ar:['رقم الفاتورة','العميل','الإصدار','الموعد','الأساسي','ضريبة 14%','الإجمالي','المدفوع','الحالة'] } },
            { id:'bills', label:{en:'Bills Payable',ar:'الفواتير المستحقة'}, icon:'receipt',
              tour:{en:'Track what you owe vendors. Get alerts on upcoming due dates to avoid late payment penalties.',ar:'تتبع ما تدين به للموردين. تلقّ تنبيهات قبل مواعيد الاستحقاق لتجنب غرامات التأخير.'},
              tableCols:{ en:['Bill #','Vendor','Category','Issue Date','Due Date','Amount','Status'], ar:['رقم الفاتورة','المورد','الفئة','الإصدار','الموعد','المبلغ','الحالة'] } },
            { id:'payments', label:{en:'Payments',ar:'المدفوعات'}, icon:'credit-card',
              tour:{en:'Full payment log — bank transfers, cash, checks and digital wallets. Auto-reconciles with invoices and bills.',ar:'سجل مدفوعات كامل — تحويلات بنكية ونقد وشيكات ومحافظ رقمية. تسوية تلقائية مع الفواتير.'},
              tableCols:{ en:['Payment ID','Type','Payer/Payee','Amount','Method','Reference','Date'], ar:['المعرف','النوع','المرسل/المستلم','المبلغ','الطريقة','المرجع','التاريخ'] } },
            { id:'wallets', label:{en:'Accounts & Wallets',ar:'الحسابات والمحافظ'}, icon:'wallet',
              tour:{en:'View real-time balances across all your bank accounts and digital wallets. Supports multi-currency.',ar:'اعرض الأرصدة الفورية لجميع حساباتك البنكية ومحافظك الرقمية. يدعم العملات المتعددة.'},
              tableCols:{ en:['Account Name','Bank','Type','Currency','Balance','Last Txn'], ar:['اسم الحساب','البنك','النوع','العملة','الرصيد','آخر معاملة'] } },
            { id:'budgeting', label:{en:'Budgeting',ar:'الميزانية'}, icon:'pie-chart',
              tour:{en:'Set annual budgets per category and track actual spend in real-time. Alerts fire when 80% is consumed.',ar:'ضع ميزانيات سنوية لكل فئة وتتبع الإنفاق الفعلي فورًا. تنبيهات عند استهلاك 80%.'},
              tableCols:{ en:['Category','Annual Budget','Q1 Budget','Actual Spent','Variance','Usage %'], ar:['الفئة','الميزانية السنوية','ميزانية ر.1','المنفق','الفرق','الاستخدام'] } },
            { id:'taxes', label:{en:'Tax Filing',ar:'الضرائب'}, icon:'shield-check',
              tour:{en:'Track VAT, income tax, and withholding. Filing deadlines are highlighted. Export e-filing data directly.',ar:'تتبع ضريبة القيمة المضافة وضريبة الدخل والخصم عند المنبع. مواعيد التقديم مُبرزة. صدّر بيانات التقديم الإلكتروني مباشرة.'},
              tableCols:{ en:['Period','Tax Type','Base Amount','Rate','Tax Amount','Filed Date','Status'], ar:['الفترة','النوع','الأساس','النسبة','المبلغ','تاريخ التقديم','الحالة'] } },
            { id:'profitloss', label:{en:'P&L Statement',ar:'الأرباح والخسائر'}, icon:'bar-chart-2',
              tour:{en:'Live profit & loss with period-over-period comparison. Drill down into any line item for transaction details.',ar:'بيان أرباح وخسائر حي مع مقارنة فترة بفترة. انقر على أي بند للتفاصيل.'},
              tableCols:{ en:['Label','This Period','Last Period','Variance','Variance %'], ar:['البند','الفترة الحالية','الفترة الماضية','الفرق','النسبة'] } },
            { id:'settings', label:{en:'Finance Settings',ar:'الإعدادات'}, icon:'settings',
              tour:{en:'Set base currency, fiscal year, tax rates, payment terms, and approval thresholds for your finance team.',ar:'اضبط العملة الأساسية والسنة المالية ومعدلات الضريبة وشروط الدفع وحدود الموافقة.'},
              tableCols:{ en:['Option','Category','Value','Currency','Last Updated'], ar:['الخيار','الفئة','القيمة','العملة','آخر تحديث'] } }
        ]
    },

    [MODULES.SALES]: {
        title:{ en:"Sales Tracker", ar:"المبيعات" },
        description:{ en:"Boost your sales performance with opportunity management, quotations, orders, and sales targets.", ar:"عزز أداء مبيعاتك باستخدام أدوات قوية لإدارة الفرص وعروض الأسعار والأهداف." },
        icon: 'shopping-cart',
        color: '#fb923c',
        kpis: {
            en: [
                { label:'Revenue (MTD)', value:'2.1M EGP', delta:'+16%', icon:'trending-up', color:'green' },
                { label:'Orders Closed', value:'138', delta:'+9%', icon:'package', color:'blue' },
                { label:'Quota Attainment', value:'78%', delta:'+4%', icon:'target', color:'amber' },
                { label:'Avg Deal Size', value:'52K EGP', delta:'+7%', icon:'dollar-sign', color:'green' }
            ],
            ar: [
                { label:'الإيراد (الشهر)', value:'2.1M ج.م', delta:'+16%', icon:'trending-up', color:'green' },
                { label:'الطلبات المغلقة', value:'138', delta:'+9%', icon:'package', color:'blue' },
                { label:'تحقيق الحصة', value:'78%', delta:'+4%', icon:'target', color:'amber' },
                { label:'متوسط حجم الصفقة', value:'52K ج.م', delta:'+7%', icon:'dollar-sign', color:'green' }
            ]
        },
        charts: {
            revenue: { labels:['Oct','Nov','Dec','Jan','Feb','Mar'], data:[1600,1800,1700,1950,2000,2100] },
            reps: { labels:['Ahmed','Sara','Kareem','Mona','Omar'], data:[420,380,510,290,390] },
            products: { labels:['Software','Hardware','Services','Consulting','Support'], data:[38,22,20,12,8] }
        },
        nav:[
            { id:'dashboard', label:{en:'Dashboard',ar:'لوحة القيادة'}, icon:'layout-dashboard' },
            { id:'analytics', label:{en:'Analytics',ar:'التحليلات'}, icon:'bar-chart-3', isAnalytics:true },
            { id:'leads', label:{en:'Leads',ar:'العملاء المهتمون'}, icon:'user-plus',
              tour:{en:'Incoming leads with scores and source tracking. Use the Kanban pipeline to move them toward a deal.',ar:'العملاء الواردون مع نقاط ومصادر. استخدم لوحة كانبان لتحريكهم نحو الصفقة.'},
              tableCols:{ en:['Name','Phone','Source','Assigned To','Score','Stage','Status'], ar:['الاسم','الهاتف','المصدر','المسؤول','النقاط','المرحلة','الحالة'] } },
            { id:'opportunities', label:{en:'Opportunities',ar:'الفرص'}, icon:'briefcase',
              tour:{en:'High-value prospects with win probability. Weighted pipeline gives an accurate forecast of likely revenue.',ar:'عملاء محتملون بقيمة عالية مع احتمالية الفوز. المسار الموزون يعطي توقعات دقيقة للإيراد المحتمل.'},
              tableCols:{ en:['Project','Client','Value','Prob %','Rep','Close Date','Status'], ar:['المشروع','العميل','القيمة','الاحتمالية','المندوب','تاريخ الإغلاق','الحالة'] } },
            { id:'quotations', label:{en:'Quotations',ar:'عروض الأسعار'}, icon:'file-text',
              tour:{en:'Build and send professional quotations with line items, discounts, and validity dates. One-click convert to order.',ar:'أنشئ وأرسل عروض أسعار احترافية بالبنود والخصومات وتواريخ الصلاحية. تحويل للطلب بنقرة واحدة.'},
              tableCols:{ en:['Quote ID','Client','Items','Subtotal','Discount','Grand Total','Valid Until','Status'], ar:['المعرف','العميل','العناصر','الأساسي','الخصم','الإجمالي','صلاحية','الحالة'] } },
            { id:'orders', label:{en:'Orders',ar:'الطلبات'}, icon:'package',
              tour:{en:'Confirmed sales orders with delivery scheduling. Status auto-updates from Processing → Shipped → Delivered.',ar:'طلبات المبيعات المؤكدة مع جدولة التسليم. الحالة تتحدث تلقائيًا من معالجة إلى شحن إلى تسليم.'},
              tableCols:{ en:['Order ID','Customer','Items','Total','Payment','Delivery Date','Status'], ar:['المعرف','العميل','العناصر','الإجمالي','الدفع','موعد التوصيل','الحالة'] } },
            { id:'products', label:{en:'Products & Services',ar:'المنتجات والخدمات'}, icon:'layers',
              tour:{en:'Your full catalog with live stock levels, unit cost, and margin %. Flag items as active or discontinued.',ar:'كتالوجك الكامل مع مستويات المخزون الحية وسعر التكلفة ونسبة الهامش. صنّف العناصر نشطة أو موقوفة.'},
              tableCols:{ en:['Name','SKU','Category','Stock','Unit Price','Cost','Margin %'], ar:['الاسم','SKU','الفئة','المخزون','سعر البيع','التكلفة','الهامش'] } },
            { id:'targets', label:{en:'Sales Targets',ar:'الأهداف'}, icon:'target',
              tour:{en:'Set monthly and quarterly targets per rep. Achievement % updates in real-time as orders close.',ar:'حدد أهدافًا شهرية وفصلية لكل مندوب. نسبة الإنجاز تتحدث فوريًا مع إغلاق الطلبات.'},
              tableCols:{ en:['Sales Rep','Period','Target Revenue','Achieved','Variance','% Achieved','Status'], ar:['المندوب','الفترة','المستهدف','المحقق','الفرق','النسبة','الحالة'] } },
            { id:'commissions', label:{en:'Commissions',ar:'العمولات'}, icon:'dollar-sign',
              tour:{en:'Auto-calculate rep commissions based on closed revenue and rate tiers. Mark as paid once processed.',ar:'احسب عمولات المندوبين تلقائيًا بناءً على الإيراد المغلق وشرائح النسب. سجّلها مدفوعة بعد المعالجة.'},
              tableCols:{ en:['Rep Name','Month','Revenue','Rate %','Gross Comm','Adjustments','Net Comm','Status'], ar:['المندوب','الشهر','الإيراد','النسبة','الإجمالي','التعديلات','الصافي','الحالة'] } },
            { id:'customers', label:{en:'Customers',ar:'العملاء'}, icon:'users',
              tour:{en:'Full customer history — total orders, lifetime value, and region. Use segments to personalize outreach.',ar:'تاريخ العميل الكامل — إجمالي الطلبات والقيمة العمرية والمنطقة. استخدم الشرائح لتخصيص التواصل.'},
              tableCols:{ en:['Company','Contact','Segment','Region','Since','Lifetime Value','Status'], ar:['الشركة','المسؤول','الشريحة','المنطقة','منذ','القيمة الإجمالية','الحالة'] } },
            { id:'reports', label:{en:'Sales Reports',ar:'تقارير المبيعات'}, icon:'bar-chart-3',
              tour:{en:'KPI scorecards with attainment vs target. Share with management as PDF or present live from this screen.',ar:'بطاقات أداء مع الإنجاز مقابل الهدف. شاركها مع الإدارة كـ PDF أو اعرضها مباشرة من هذه الشاشة.'},
              tableCols:{ en:['KPI Indicator','Current Value','Target','Attainment %','Trend'], ar:['المؤشر','القيمة','المستهدف','النسبة','الاتجاه'] } },
            { id:'settings', label:{en:'Sales Settings',ar:'الإعدادات'}, icon:'settings',
              tour:{en:'Configure sales regions, rep territories, commission rules, and approval flows for your sales operation.',ar:'اضبط مناطق المبيعات وأقاليم المندوبين وقواعد العمولة وتدفقات الموافقة لعمليتك البيعية.'},
              tableCols:{ en:['Configuration Key','Value','Category','Last Sync'], ar:['مفتاح الإعداد','القيمة','الفئة','آخر مزامنة'] } }
        ]
    },

    [MODULES.ACADEMY]: {
        title:{ en:"Academy System", ar:"نظام المراكز التعليمية" },
        description:{ en:"Complete management for educational centers — students, teachers, schedules, attendance, income, and expenses in one place.", ar:"إدارة شاملة للمراكز التعليمية — الطلاب والمعلمون والجداول والحضور والإيرادات والمصاريف في مكان واحد." },
        icon: 'graduation-cap',
        color: '#a78bfa',
        kpis: {
            en: [
                { label:'Total Students', value:'312', delta:'+18', icon:'users', color:'blue' },
                { label:'Teachers', value:'24', delta:'+2', icon:'user-cog', color:'green' },
                { label:'Monthly Revenue', value:'186K EGP', delta:'+14%', icon:'trending-up', color:'green' },
                { label:'Attendance Rate', value:'91%', delta:'+3%', icon:'clipboard-check', color:'amber' }
            ],
            ar: [
                { label:'إجمالي الطلاب', value:'312', delta:'+18', icon:'users', color:'blue' },
                { label:'المعلمون', value:'24', delta:'+2', icon:'user-cog', color:'green' },
                { label:'الإيرادات الشهرية', value:'186K ج.م', delta:'+14%', icon:'trending-up', color:'green' },
                { label:'معدل الحضور', value:'91%', delta:'+3%', icon:'clipboard-check', color:'amber' }
            ]
        },
        charts: {
            enrollment: { labels:['Oct','Nov','Dec','Jan','Feb','Mar'], data:[260,275,285,295,305,312] },
            revenue:    { labels:['Oct','Nov','Dec','Jan','Feb','Mar'], data:[142,155,148,168,175,186] },
            grades:     { labels:['Year 1','Year 2','Year 3','Year 4','Year 5','Year 6'], data:[58,62,55,48,50,39] },
            attendance: { labels:['Mon','Tue','Wed','Thu','Sun'], data:[93,91,95,89,88] }
        },
        nav:[
            { id:'dashboard',      label:{en:'Dashboard',ar:'لوحة القيادة'},            icon:'layout-dashboard' },
            { id:'analytics',      label:{en:'Analytics',ar:'التحليلات'},               icon:'bar-chart-3', isAnalytics:true },
            { id:'edu_students',   label:{en:'Students',ar:'الطلاب'},                   icon:'users',
              tour:{en:'Full student roster with grade, age, contact info, and status. Click any row to open the student\'s complete profile and attendance history.',ar:'قائمة الطلاب الكاملة بالمستوى والعمر وبيانات التواصل والحالة. انقر على أي صف لفتح الملف الكامل وسجل الحضور.'},
              tableCols:{ en:['Stu-ID','Student Name','Age','Phone','Grade','Status'], ar:['رقم الطالب','اسم الطالب','العمر','الهاتف','المستوى','الحالة'] } },
            { id:'edu_teachers',   label:{en:'Teachers',ar:'المعلمون'},                 icon:'user-cog',
              tour:{en:'Teacher profiles with their assigned subjects, weekly schedule, and attendance history. Click a card to view their full timeline.',ar:'ملفات المعلمين مع موادهم المسندة والجدول الأسبوعي وسجل الحضور. انقر على بطاقة لعرض جدولهم الكامل.'},
              tableCols:{ en:['Teacher ID','Full Name','Subject','Grade','Phone','Hire Date','Status'], ar:['المعرف','الاسم الكامل','المادة','المستوى','الهاتف','تاريخ التعيين','الحالة'] } },
            { id:'edu_schedule',   label:{en:'Schedule',ar:'الجدول الدراسي'},           icon:'calendar-clock',
              tour:{en:'Weekly class timetable per grade. Each row shows subject, teacher, day, room, and start time. Today\'s lectures appear on the dashboard.',ar:'الجدول الأسبوعي لكل مستوى. كل صف يظهر المادة والمعلم واليوم والقاعة ووقت البدء. محاضرات اليوم تظهر على لوحة القيادة.'},
              tableCols:{ en:['Grade','Subject','Teacher','Day','Room','Start Time','Duration'], ar:['المستوى','المادة','المعلم','اليوم','القاعة','وقت البدء','المدة'] } },
            { id:'edu_attendance', label:{en:'Attendance',ar:'الحضور والانصراف'},       icon:'clipboard-check',
              tour:{en:'Take daily attendance for students or teachers per lecture. Mark present/absent, add notes for absences, and save with one click.',ar:'سجّل الحضور اليومي للطلاب أو المعلمين لكل محاضرة. حدد حاضر/غائب وأضف ملاحظات للغياب واحفظ بنقرة واحدة.'} },
            { id:'edu_income',     label:{en:'Income',ar:'الإيرادات'},                  icon:'trending-up',
              tour:{en:'All tuition fees and other income entries per student. Category and subcategory let you track what each payment is for.',ar:'جميع رسوم التعليم وإيرادات أخرى لكل طالب. الفئة والفئة الفرعية تتيح تتبع ما يخص كل دفعة.'},
              tableCols:{ en:['Stu-ID','Student Name','Category','Subcategory','Amount','Date'], ar:['رقم الطالب','اسم الطالب','الفئة','الفئة الفرعية','المبلغ','التاريخ'] } },
            { id:'edu_expenses',   label:{en:'Expenses',ar:'المصاريف'},                 icon:'trending-down',
              tour:{en:'Every outgoing cost — salaries, rent, supplies, and more. Categorized so you can see exactly where your budget goes.',ar:'كل تكلفة صادرة — رواتب وإيجار ومستلزمات وغيرها. مصنّفة لترى بالضبط أين يذهب ميزانيتك.'},
              tableCols:{ en:['Exp-ID','Title','Category','Subcategory','Amount','Date'], ar:['المعرف','العنوان','الفئة','الفئة الفرعية','المبلغ','التاريخ'] } },
            { id:'edu_cashflow',   label:{en:'Cash Flow',ar:'التدفق المالي'},            icon:'arrow-left-right',
              tour:{en:'Combined view of all income and expenses sorted by date. Filter by type (inflow/outflow) or category to spot any financial trend.',ar:'عرض موحد لجميع الإيرادات والمصاريف مرتبة بالتاريخ. فلتر بالنوع أو الفئة لرصد أي اتجاه مالي.'},
              tableCols:{ en:['Type','Label','Category','Amount','Date'], ar:['النوع','البيان','الفئة','المبلغ','التاريخ'] } },
            { id:'edu_config',     label:{en:'Settings',ar:'الإعدادات'},                icon:'settings-2',
              tour:{en:'Define teachers, grade levels with their fees, and income/expense categories with subcategories. All forms use these settings dynamically.',ar:'عرّف المعلمين والمستويات الدراسية برسومها وفئات الإيرادات والمصاريف. جميع النماذج تستخدم هذه الإعدادات تلقائيًا.'},
              tableCols:{ en:['Entity','Detail','Value'], ar:['الكيان','التفاصيل','القيمة'] } }
        ]
    }
};

// ─── LEAD PIPELINE STAGES ─────────────────────────────────────────────────────
const LEAD_STAGES = [
    { id:'new',       label:{en:'New',ar:'جديد'},             color:'#38bdf8', bg:'rgba(56,189,248,0.1)',  darkBg:'rgba(56,189,248,0.08)',  icon:'inbox',       next:'contacted', prev:null },
    { id:'contacted', label:{en:'Contacted',ar:'تم التواصل'}, color:'#818cf8', bg:'rgba(129,140,248,0.1)', darkBg:'rgba(129,140,248,0.08)', icon:'phone-call',  next:'qualified', prev:'new' },
    { id:'qualified', label:{en:'Qualified',ar:'مؤهل'},       color:'#fb923c', bg:'rgba(251,146,60,0.1)',  darkBg:'rgba(251,146,60,0.08)',  icon:'check-circle',next:'proposal',  prev:'contacted' },
    { id:'proposal',  label:{en:'Proposal',ar:'عرض سعر'},     color:'#f472b6', bg:'rgba(244,114,182,0.1)', darkBg:'rgba(244,114,182,0.08)', icon:'file-text',   next:'won',       prev:'qualified' },
    { id:'won',       label:{en:'Won ✓',ar:'تم الفوز ✓'},     color:'#34d399', bg:'rgba(52,211,153,0.1)',  darkBg:'rgba(52,211,153,0.08)',  icon:'trophy',      next:null,        prev:'proposal' },
    { id:'lost',      label:{en:'Lost',ar:'خسارة'},            color:'#f87171', bg:'rgba(248,113,113,0.1)', darkBg:'rgba(248,113,113,0.08)', icon:'x-circle',    next:null,        prev:'proposal' }
];
