// ─── DATA INIT ────────────────────────────────────────────────────────────────
function initData() {
    const NAMES   = ["Ahmed Sharaf","Mona Zaki","Kareem Abdelaziz","Sara El-Gohary","Youssef El-Shamy","Omar Khairat","Layla Eloui","Tarek El-Sheikh","Hana Mustafa","Ramy Saleh"];
    const FIRSTNAMES = ["Ahmed","Mona","Kareem","Sara","Youssef","Omar","Layla","Tarek","Hana","Ramy"];
    const COMPANIES= ["Cairo Tech Solutions","Giza Systems","Nile Logistics","Delta Foods","Alexandria Steel","Suez Canal Energy","Red Sea Tourism","PetroJet","EgyInvest","Smart Build Co."];
    const BANKS    = ["CIB Bank","National Bank of Egypt","Banque Misr","QNB Al Ahli","HSBC Egypt","Arab African Bank","Faisal Islamic Bank","Al Baraka Egypt"];
    const INDUSTRIES= ["Technology","Logistics","Food & Beverage","Manufacturing","Energy","Tourism","Finance","Construction","Retail","Healthcare"];
    const SEGMENTS = ["Enterprise","SMB","Startup","Government","Non-Profit"];
    const REGIONS  = ["Cairo","Giza","Alexandria","Suez","Mansoura","Aswan","Luxor","Port Said"];
    const DEPTS    = ["Engineering","Sales","Finance","HR","Operations","Marketing","Legal","Customer Success"];
    const JOBS     = ["Software Engineer","Sales Manager","Financial Analyst","HR Specialist","Operations Director","Marketing Lead","Legal Counsel","Customer Success Manager","CTO","CFO","CEO","Data Analyst"];
    const CONTRACT_TYPES = ["Full-Time","Part-Time","Contractor","Internship"];
    const LEAVE_TYPES    = ["Annual","Sick","Emergency","Unpaid","Maternity"];
    const ACTIVITY_TYPES = ["Call","Email","Meeting","Demo","Follow-up","Proposal Sent"];
    const DEAL_NAMES     = ["Digital Transformation","ERP Implementation","Cloud Migration","IT Infrastructure","Supply Chain Upgrade","CRM Rollout","Mobile App Dev","Data Analytics Platform","Security Audit","Network Overhaul"];
    const INCOME_CATS    = ["Service Revenue","Product Sales","Consulting","License Fee","Maintenance","Support Contract"];
    const EXPENSE_CATS   = ["Salaries","Rent","Marketing","Utilities","Travel","Software Subscriptions","Office Supplies","Legal Fees"];
    const PAY_METHODS    = ["Bank Transfer","Cash","Credit Card","Check","Digital Wallet"];
    const TAX_TYPES      = ["VAT 14%","Income Tax","Withholding Tax","Stamp Duty","Social Insurance"];
    const PNL_LABELS     = ["Gross Revenue","Cost of Goods Sold","Gross Profit","Operating Expenses","EBITDA","Depreciation","Net Profit Before Tax","Income Tax","Net Profit"];
    const METRICS        = ["Turnover Rate","Headcount","Avg Salary","Training Hours","Absenteeism Rate","Time-to-Hire","Offer Acceptance Rate","Retention Rate"];
    const KPI_NAMES      = ["Monthly Revenue","Win Rate","Lead Conversion","Avg Deal Size","Customer Acquisition Cost","Customer Lifetime Value","Quota Attainment","Pipeline Coverage"];
    const TRAINING_NAMES = ["Leadership Development","Excel Advanced","Project Management","ISO 9001 Awareness","Sales Excellence","Python for Data","Cybersecurity Basics","Customer Service"];
    const PROVIDERS      = ["Coursera","LinkedIn Learning","Dale Carnegie","PwC Academy","McKinsey Academy","Internal L&D","ESLSCA","AUC Executive Ed"];
    const REPORT_TYPES   = ["Win/Loss Analysis","Pipeline Summary","Activity Report","Revenue by Region","Customer Churn Report","Forecast Accuracy","Lead Source ROI","Deal Velocity"];
    const SKU_PREFIXES   = ["SKU-PRD","SKU-SRV","SKU-LIC","SKU-SUP","SKU-HW"];
    const PRODUCT_NAMES  = ["MANTIQ CRM Pro","Cloud Storage 1TB","Data Analytics Suite","Support Package Gold","Hardware Bundle","API Integration License","Training Credits","Security Module","Mobile App Access","Custom Report Builder"];
    const SEVERITY       = ["Low","Medium","High","Critical"];
    const CHANNELS       = ["Email","SMS","WhatsApp","In-App","Phone"];
    const PRIORITIES     = ["Low","Medium","High","Urgent"];
    const ROLES          = ["Super Admin","Admin","Manager","Analyst","Sales Rep","HR Officer","Finance Controller","Read Only"];
    const RULE_NAMES     = ["Working Hours","Annual Leave Days","Overtime Rate","Probation Period","Notice Period","Social Insurance %","Income Tax Band","Max Sick Days"];
    const RULE_CATS      = ["Attendance","Leave","Compensation","Tax","Compliance"];
    const CONF_KEYS      = ["base_currency","fiscal_year_start","vat_rate","payment_terms_days","invoice_prefix","auto_reminder_days","approval_threshold","reporting_timezone"];
    const CONF_VALS      = ["EGP","January","14%","30","INV-","7","50,000 EGP","Africa/Cairo"];
    const STAGES_LIST    = ["Discovery","Proposal","Negotiation","Closed Won","Closed Lost"];
    const STATUSES_ALL   = ["Active","Pending","Completed","Paid","Approved","In Review","Rejected","On Hold"];
    const ACCT_TYPES     = ["Current Account","Savings Account","Petty Cash","Digital Wallet","Investment Account"];
    const CURRENCIES     = ["EGP","USD","EUR","GBP","SAR"];

    const rnd  = (arr) => arr[Math.floor(Math.random()*arr.length)];
    const rndN = (min,max) => Math.floor(Math.random()*(max-min+1))+min;
    const money= (min=10,max=150) => (rndN(min,max)*1000).toLocaleString() + ' EGP';
    const pct  = (min=40,max=99) => rndN(min,max) + '%';
    const date = (monthOffset=0) => { const d=new Date(2025,monthOffset+Math.floor(Math.random()*3),rndN(1,28)); return d.toISOString().slice(0,10); };
    const hours= () => rndN(7,9) + ':' + String(rndN(0,3)*10||'00').padStart(2,'0') + ' AM';
    const hout = () => rndN(4,6) + ':' + String(rndN(0,5)*10||'00').padStart(2,'0') + ' PM';

    Object.keys(SYSTEM_MAP).forEach(mod => {
        state.data[mod] = {};
        SYSTEM_MAP[mod].nav.forEach(page => {
            if (page.id === 'dashboard' || page.isAnalytics || !page.tableCols) return;
            state.data[mod][page.id] = [];
            for (let i = 0; i < 6; i++) {
                const row = {};
                const ni = (i*3+7) % NAMES.length;
                const ci = (i*2+1) % COMPANIES.length;
                (page.tableCols.en).forEach(col => {
                    const c = col.toLowerCase();
                    let v = '';
                    // ── IDs ──
                    if      (c==='e-id')                       v = 'EMP-' + (1000+i);
                    else if (c==='paid')                       v = money(5,30);
                    else if (c==='nid')                        v = '29' + rndN(10000000,99999999) + String(1000+i).slice(-4);
                    else if (c==='req-id')                     v = 'REQ-' + String(2001+i).padStart(4,'0');
                    else if (c==='review id')                  v = 'REV-' + String(3001+i).padStart(4,'0');
                    else if (c==='course id')                  v = 'TRN-' + String(4001+i).padStart(4,'0');
                    else if (c==='exit id')                    v = 'EXIT-' + String(6001+i).padStart(4,'0');
                    else if (c==='report id')                  v = 'RPT-' + String(7001+i).padStart(4,'0');
                    else if (c==='policy id')                  v = 'POL-' + String(8001+i).padStart(4,'0');
                    else if (c==='ref #')                      v = 'VIO-' + String(5001+i).padStart(4,'0');
                    // ── Must come BEFORE generic includes('id') — 'incident' contains 'id' substring ──
                    else if (c==='incident type')              v = ['Attendance','Misconduct','Policy Breach','Performance','Harassment'][i%5];
                    else if (c==='incident date')              v = date(0);
                    else if (c==='severity'&&mod===MODULES.HR) v = ['Verbal Warning','Written Warning','Final Warning','Suspension','Termination'][i%5];
                    else if (c==='action taken')               v = ['Warning Issued','Demotion','Salary Deduction','Suspended 3 Days','Dismissed'][i%5];
                    else if (c==='issued by')                  v = NAMES[(ni+4)%NAMES.length];
                    else if (c==='resolved by')                v = date(1);
                    // offboarding — 'notice given' & 'exit interview' must beat generic catches
                    else if (c==='last day')                    v = date(1);
                    else if (c==='notice given')               v = ['Yes – 30 days','Yes – 60 days','No','Yes – 14 days','Yes – 90 days'][i%5];
                    else if (c==='exit interview')             v = [rndN(6,10)+'/10',rndN(5,10)+'/10','Not Conducted',rndN(7,10)+'/10','Declined'][i%5];
                    else if (c==='final settlement')           v = money(20,120);
                    else if (c==='certificate')                v = ['Issued','Pending','Not Requested','Issued','Pending'][i%5];
                    // HR Reports / Settings category — must beat generic category fallback
                    else if (c==='category'&&page.id==='hr_reports')  v = ['Workforce','Payroll','Recruitment','Attendance','Performance','Training'][i%6];
                    else if (c==='category'&&page.id==='hr_settings') v = ['Leave Policy','Payroll','Working Time','Compliance','Benefits'][i%5];
                    else if (c==='report name')                v = ['Turnover Rate','Headcount by Dept','Cost Per Hire','Absenteeism Rate','Payroll vs Revenue %','Training ROI'][i%6];
                    else if (c==='key metric')                 v = ['12.4%','248 EMP','4,800 EGP','3.2%','51.1%','8.7x'][i%6];
                    else if (c==='benchmark')                  v = ['<10%','250 EMP','<5,000 EGP','<5%','<55%','>5x'][i%6];
                    else if (c==='policy name')                v = ['Annual Leave','Sick Leave','Working Hours','OT Rate','Social Ins. Rate','Income Tax Band 1','Probation Period','Notice Period'][i%8];
                    else if (c==='unit')                       v = ['Days','%','Hours','Multiplier','EGP'][i%5];
                    else if (c==='effective date')             v = date(0);
                    // provider contains 'id' as substring (provid-er) — must be before generic catch
                    else if (c==='provider')                   v = PROVIDERS[i%PROVIDERS.length];
                    else if (c.includes('id') || c==='inv #' || c==='bill #' || c==='quote id' || c==='order id' || c==='invoice id' || c==='payment id' || c==='expense id' || c==='income id' || c==='leave id' || c==='contract id' || c==='record id' || c==='log id' || c==='activity id' || c==='reminder id' || c==='note id' || c==='customer id' || c==='contact id' || c==='lead id')
                                                                v = '#' + (1024+i);
                    // ── Names / People ──
                    else if (c==='full name' || c==='employee' || c==='payer/payee' || c==='from/to' || c==='user name' || c==='assigned to' || c==='reviewer' || c==='issued by' || c==='generated by' || c==='approved by' || c==='created by')
                                                                v = NAMES[ni];
                    else if (c==='rep name' || c==='sales rep' || c==='rep')
                                                                v = FIRSTNAMES[(i+2)%FIRSTNAMES.length];
                    else if (c==='name' && !c.includes('plan') && !c.includes('training') && !c.includes('rule'))
                                                                v = NAMES[ni];
                    else if (c==='contact')                     v = NAMES[(ni+4)%NAMES.length];
                    // ── Companies / Organisations ──
                    else if (c==='company'||c==='client'||c==='vendor'||c==='account'||c==='customer'||c==='payer/payee'||c==='source'&&mod===MODULES.FINANCE)
                                                                v = COMPANIES[ci];
                    // ── Contact info ──
                    else if (c==='phone'||c==='mobile')        v = '010' + rndN(10000000,99999999);
                    else if (c==='email')                       v = NAMES[ni].toLowerCase().replace(' ','.') + '@example.com';
                    // ── Money ──
                    else if (['amount','salary','base salary','base','revenue','total','budget','balance','ltv','lifetime value','gross comm','net comm','cost','achieved','target revenue'].includes(c))
                                                                v = money(10,180);
                    else if (c==='value'&&page.id==='hr_reports')  v = ['12.4%','248','4,800 EGP','3.2%','51.1%','8.7x'][i%6];
                    else if (c==='value'&&page.id==='hr_settings') v = ['21','11%','9','1.5x','11%','15–25%','3 months','30 days'][i%8];
                    else if (c==='value')                       v = money(10,180);
                    else if (c==='variance'&&page.id==='hr_reports') v = ['+2.4%','-2 EMP','-200 EGP','-1.8%','-3.9%','+3.7x'][i%6];
                    else if (c==='variance')                    v = money(10,180);
                    else if (c==='allowances')                  v = money(1,8);
                    else if (c==='deductions')                  v = money(1,5);
                    else if (c==='tax')                         v = money(1,4);
                    else if (c==='net' || c==='net comm')       v = money(8,160);
                    else if (c==='subtotal')                    v = money(20,200);
                    else if (c==='vat'||c==='vat 14%')          v = money(1,8);
                    else if (c==='discount')                    v = ['5%','10%','15%','0%','20%'][i%5];
                    else if (c==='grand total' || c==='paid')   v = money(5,30);
                    else if (c==='unit price'||c==='rate')      v = money(1,20);
                    else if (c==='opening balance'||c==='closing balance'||c==='inflow'||c==='outflow'||c==='net flow')
                                                                v = money(100,500);
                    else if (c==='annual budget'||c==='q1 budget')  v = money(200,1000);
                    else if (c==='actual spent')                v = money(100,800);
                    else if (c==='base amount'||c==='tax amount')   v = money(50,300);
                    else if (c==='this period'||c==='last period')  v = money(200,2000);
                    else if (c==='adjustments')                 v = money(0,5);
                    // ── Percentages ──
                    else if (['prob %','probability','% achieved','attainment %','completion %','margin %','usage %','variance %','rate %','discount %'].includes(c))
                                                                v = pct(30,95);
                    else if (c==='overall (1-5)'||c==='kpi score') v = (rndN(30,50)/10).toFixed(1);
                    else if (c==='behaviour')                   v = (rndN(35,50)/10).toFixed(1);
                    else if (c==='score')                       v = rndN(55,98);
                    else if (c==='rate')                        v = ['14%','20%','25%','10%'][i%4];
                    else if (c==='balance')                     v = money(50,500);
                    // ── Dates ──
                    else if (c==='hire date'||c==='start'||c==='issue date'||c==='valid from'||c==='created at')
                                                                v = date(0);
                    else if (c==='end'||c==='due date'||c==='close date'||c==='valid until'||c==='valid to'||c==='expiry'||c==='filed date')
                                                                v = date(2);
                    else if (c==='delivery date')               v = date(1);
                    else if (c==='date'||c==='last contact'||c==='last updated'||c==='last sync'||c==='last txn')
                                                                v = date(0);
                    else if (c==='month'||c==='period')         v = ['Mar 2025','Feb 2025','Jan 2025','Q1 2025','Q4 2024'][i%5];
                    // ── Time ──
                    else if (c==='in')                          v = hours();
                    else if (c==='out')                         v = hout();
                    else if (c==='time')                        v = ['09:00 AM','10:30 AM','02:00 PM','04:15 PM'][i%4];
                    else if (c==='duration')                    v = ['15 min','30 min','1 hr','45 min','2 hr'][i%5];
                    else if (c==='hours')                       v = rndN(7,10) + 'h';
                    else if (c==='overtime')                    v = ['0h','1h','2h','0h','1.5h'][i%5];
                    else if (c==='days')                        v = rndN(1,14);
                    else if (c==='notice period')               v = ['30 days','60 days','90 days','14 days'][i%4];
                    else if (c==='duration'&&mod===MODULES.HR) v = rndN(1,5) + ' days';
                    // ── Enumerations ──
                    else if (c==='status')                      v = STATUSES_ALL[i%STATUSES_ALL.length];
                    else if (c==='stage'&&page.id==='recruitment') v = ['Sourcing','Screening','Interview','Offer Sent','Hired','Rejected'][i%6];
                    else if (c==='stage'||c==='pipeline')       v = STAGES_LIST[i%STAGES_LIST.length];
                    else if (c==='source')                      v = ['Website','Referral','Cold Call','Social Media','Exhibition'][i%5];
                    else if (c==='type'&&page.id==='leaves')    v = rnd(LEAVE_TYPES);
                    else if (c==='type'&&(mod===MODULES.HR||c.includes('contract')))   v = rnd(CONTRACT_TYPES);
                    else if (c==='type'&&mod===MODULES.FINANCE) v = ['Inbound','Outbound','Internal Transfer'][i%3];
                    else if (c==='type')                        v = rnd(ACTIVITY_TYPES);
                    else if (c==='tax type')                    v = TAX_TYPES[i%TAX_TYPES.length];
                    else if (c==='method'||c==='payment')       v = PAY_METHODS[i%PAY_METHODS.length];
                    else if (c==='channel')                     v = CHANNELS[i%CHANNELS.length];
                    else if (c==='priority')                    v = PRIORITIES[i%PRIORITIES.length];
                    else if (c==='severity'&&mod===MODULES.HR)  v = ''; // handled at top
                    else if (c==='severity')                    v = SEVERITY[i%SEVERITY.length];
                    else if (c==='role')                        v = ROLES[i%ROLES.length];
                    else if (c==='segment')                     v = SEGMENTS[i%SEGMENTS.length];
                    else if (c==='region')                      v = REGIONS[i%REGIONS.length];
                    else if (c==='industry')                    v = INDUSTRIES[i%INDUSTRIES.length];
                    else if (c==='currency')                    v = CURRENCIES[i%CURRENCIES.length];
                    else if (c==='dept'||c==='department')      v = DEPTS[i%DEPTS.length];
                    else if (c==='job title'||c==='title')      v = JOBS[i%JOBS.length];
                    else if (c==='contract'||c==='contract type')  v = rnd(CONTRACT_TYPES);
                    else if (c==='bank')                        v = BANKS[i%BANKS.length];
                    else if (c==='account name')                v = COMPANIES[ci] + ' – Main';
                    else if (c==='acct type'||c==='type'&&page.id==='wallets') v = ACCT_TYPES[i%ACCT_TYPES.length];
                    // ── Specific page values ──
                    else if (c==='deal name'||c==='project')    v = DEAL_NAMES[i%DEAL_NAMES.length];
                    else if (c==='subject')                     v = DEAL_NAMES[(i+2)%DEAL_NAMES.length];
                    else if (c==='category'&&mod===MODULES.FINANCE&&page.id==='income')  v = INCOME_CATS[i%INCOME_CATS.length];
                    else if (c==='category'&&mod===MODULES.FINANCE)                       v = EXPENSE_CATS[i%EXPENSE_CATS.length];
                    else if (c==='category'&&(page.id==='hr_reports'||page.id==='hr_settings')) v = ''; // handled at top
                    else if (c==='category')                    v = ['Software','Hardware','Services','Training','Infrastructure'][i%5];
                    else if (c==='training name'||c==='name'&&page.id==='training')      v = TRAINING_NAMES[i%TRAINING_NAMES.length];
                    // provider handled at top (contains 'id' substring)
                    else if (c==='enrollees'||c==='applicants'||c==='shortlisted'||c==='interviews') v = rndN(4,40);
                    else if (c==='items')                       v = rndN(1,8) + ' items';
                    else if (c==='sku')                         v = SKU_PREFIXES[i%SKU_PREFIXES.length] + '-' + rndN(1000,9999);
                    else if (c==='name'&&page.id==='products')  v = PRODUCT_NAMES[i%PRODUCT_NAMES.length];
                    else if (c==='stock')                       v = rndN(10,500) + ' units';
                    else if (c==='balance'&&page.id==='leaves') v = rndN(5,30) + ' days';
                    else if (c==='report type'||c==='kpi indicator'||c==='metric') v = (page.id==='reports'&&mod===MODULES.HR) ? METRICS[i%METRICS.length] : (page.id==='reports'&&mod===MODULES.SALES) ? KPI_NAMES[i%KPI_NAMES.length] : REPORT_TYPES[i%REPORT_TYPES.length];
                    else if (c==='label')                       v = PNL_LABELS[i%PNL_LABELS.length];
                    else if (c==='target'||c==='current value') v = money(50,300);
                    else if (c==='trend')                       v = ['↑ Up','↑ Up','↓ Down','→ Flat','↑ Up'][i%5];
                    else if (c==='growth %')                    v = ['+14%','+8%','-3%','+22%','+5%','+11%'][i%6];
                    else if (c==='reason'&&mod===MODULES.HR)    v = ['Resignation','Termination','Retirement','End of Contract','Mutual Agreement'][i%5];
                    else if (c==='reason')                      v = ['Policy violation','Performance issue','Attendance','Project delay','Budget overrun'][i%5];
                    else if (c==='clearance'&&page.id==='offboarding') v = ['Complete','In Progress','Pending IT','Pending Finance','Complete'][i%5];
                    else if (c==='clearance')                   v = ['Cleared','Pending','In Progress'][i%3];
                    else if (c==='eosp')                        v = money(30,120);
                    else if (c==='module access')               v = ['All Modules','CRM + Sales','HR Only','Finance Only','Read All'][i%5];
                    else if (c==='linked to')                   v = COMPANIES[ci];
                    else if (c==='tags')                        v = ['#hot-lead','#follow-up','#vip','#renewal','#upsell'][i%5];
                    else if (c==='rule name')                   v = RULE_NAMES[i%RULE_NAMES.length];
                    else if (c==='applies to'&&page.id!=='hr_settings') v = RULE_CATS[i%RULE_CATS.length];
                    else if (c==='applies to')                  v = ['All Employees','Grade 1-3','Grade 4-6','Management','Full-Time Only'][i%5];
                    else if (c==='configuration key'||c==='option') v = CONF_KEYS[i%CONF_KEYS.length];
                    else if (c==='value'&&(page.id==='settings'))   v = CONF_VALS[i%CONF_VALS.length];

                    // ── NEW HR redesign columns ──
                    // Directory
                    else if (c==='nationality')      v = ['Egyptian','Saudi','Emirati','Jordanian','Lebanese','Sudanese'][i%6];
                    else if (c==='nid')              v = '2' + rndN(9000000,9999999) + '0' + (1000+i);
                    else if (c==='grade')            v = ['G1','G2','G3','G4','G5','G6'][i%6];
                    else if (c==='direct manager')   v = NAMES[(ni+3)%NAMES.length];
                    else if (c==='salary grade')     v = ['SG-3','SG-4','SG-5','SG-6','SG-7'][i%5];
                    // Attendance
                    else if (c==='shift')            v = ['Morning 8–4','Morning 9–5','Evening 2–10','Night 10–6','Flexible'][i%5];
                    else if (c==='overtime hrs')     v = ['0.0h','1.5h','2.0h','0.0h','3.0h','0.5h'][i%6];
                    else if (c==='late mins')        v = ['0','15','0','30','0','10'][i%6];
                    else if (c==='hours')            v = rndN(7,10) + '.0h';
                    // Leaves
                    else if (c==='balance left')     v = rndN(5,25) + ' days';
                    else if (c==='approved by')      v = NAMES[(ni+2)%NAMES.length];
                    // Payroll
                    else if (c==='housing allow.'||c==='transport allow.') v = money(1,5);
                    else if (c==='overtime pay'||c==='bonus')  v = money(0,8);
                    else if (c==='social ins.')      v = money(1,4);
                    else if (c==='income tax')       v = money(1,6);
                    else if (c==='net pay')          v = money(8,50);
                    else if (c==='bank')             v = BANKS[i%BANKS.length];
                    // Contracts
                    else if (c==='probation end')    v = date(1);
                    else if (c==='renewal date')     v = date(4);
                    else if (c==='documents')        v = ['Complete','Pending NID','Missing Medical','Complete','Pending Contract'][i%5];
                    // Recruitment
                    else if (c==='level')            v = ['Junior','Mid-Level','Senior','Lead','Manager','Director'][i%6];
                    else if (c==='# applied')        v = rndN(12,85);
                    else if (c==='# screened')       v = rndN(6,30);
                    else if (c==='# interviewed')    v = rndN(2,12);
                    else if (c==='hiring manager')   v = NAMES[(ni+1)%NAMES.length];
                    else if (c==='days open')        v = rndN(5,60);
                    // Performance
                    else if (c==='self score')       v = (rndN(30,50)/10).toFixed(1) + '/5';
                    else if (c==='mgr score')        v = (rndN(30,50)/10).toFixed(1) + '/5';
                    else if (c==='kpi %')            v = pct(55,99);
                    else if (c==='overall grade')    v = ['Excellent','Very Good','Good','Needs Improvement','Outstanding'][i%5];
                    else if (c==='next action')      v = ['No Change','Salary Increase','Promotion','PIP','Commendation'][i%5];
                    // Training
                    else if (c==='mandatory')        v = ['Yes','Yes','No','Yes','No','Yes'][i%6];
                    else if (c==='enrolled')         v = rndN(10,50);
                    else if (c==='completed')        v = rndN(5,45);
                    else if (c==='cost (egp)')       v = money(2,20);
                    else if (c==='cert expiry')      v = date(6);
                    // Violations — handled at top (incident contains 'id' substring)
                    // Offboarding — handled at top
                    else if (c==='reference')                   v = 'REF-' + rndN(10000,99999);
                    else if (c==='order' || c==='order ref')    v = 'ORD-' + (2000+i);
                    else if (c==='since')                       v = date(0);
                    else if (c==='format')                      v = ['PDF','Excel','CSV','PowerPoint'][i%4];
                    else if (c==='size')                        v = rndN(50,4000) + ' KB';
                    else if (c==='generated date')              v = date(0);
                    else                                        v = '—';
                    row[col] = v;
                });
                state.data[mod][page.id].push(row);
            }
        });
    });

    // ── Seed lead pipeline data for CRM & Sales ──
    const seedLeads = () => {
        const LNAMES = ["Ahmed Sharaf","Mona Zaki","Kareem Abdelaziz","Sara El-Gohary","Youssef El-Shamy","Omar Khairat","Layla Eloui","Tarek El-Sheikh","Hana Mustafa","Ramy Saleh"];
        const LCOMPANIES = ["Cairo Tech Solutions","Giza Systems","Nile Logistics","Delta Foods","Alexandria Steel","Suez Canal Energy","Red Sea Tourism","PetroJet","EgyInvest","Smart Build Co."];
        const LSOURCES = ["Website","Referral","Cold Call","Social Media","Exhibition"];
        const stageIds = LEAD_STAGES.map(s=>s.id);
        const leads = [];
        let id = 2001;
        stageIds.forEach((stageId, si) => {
            const count = [4, 3, 3, 2, 2, 1][si] || 2;
            for (let i = 0; i < count; i++) {
                const ni = (id + i) % LNAMES.length;
                const ci = (id + i + 2) % LCOMPANIES.length;
                leads.push({
                    id: '#L-' + id++,
                    name: LNAMES[ni],
                    company: LCOMPANIES[ci],
                    phone: '010' + Math.floor(10000000 + Math.random()*90000000),
                    source: LSOURCES[(si+i) % LSOURCES.length],
                    value: (Math.floor(Math.random()*90)+10) + ',000 EGP',
                    score: Math.floor(Math.random()*40)+60,
                    assignedTo: LNAMES[(ni+3) % LNAMES.length].split(' ')[0],
                    stage: stageId,
                    createdAt: '2025-0' + (Math.floor(i/3)+1) + '-' + (10+i)
                });
            }
        });
        return leads;
    };
    state.leads.crm = seedLeads();
    state.leads.sales = seedLeads();

    // ── Seed Academy data ──
    const STU_NAMES = [
        'Ahmed Mostafa','Sara Ahmed','Kareem Nabil','Layla Hassan','Omar Samir','Hana Youssef','Tarek Adel','Mona Essam',
        'Ramy Fawzy','Dina Kamal','Youssef Samy','Noha Adel','Amira Hossam','Islam Raafat','Rana Magdy','Bassem Atef',
        'Nour El-Din','Salma Khaled','Ziad Mostafa','Mariam Sherif','Hassan Abdalla','Fatma Ibrahim','Sherif Gaber','Asmaa Lotfy',
        'Mahmoud Tarek','Enas Saad','Walid Nour','Ghada Riad','Alaa Hassan','Rania Tawfik'
    ];
    const GRADES = Object.keys(state.edu.config.gradeFees);
    const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday'];
    const SUBJECTS = ['Mathematics','Arabic Language','English','Science','Social Studies','Religion','Computer','Art','Physical Education','French'];
    const ROOMS = ['Room A1','Room A2','Room B1','Room B2','Hall 1','Lab 1','Library'];
    const TIMES = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00'];
    const TEACHERS = state.edu.config.teachers;
    const INC_CATS = state.edu.config.incomeCategories;
    const EXP_CATS = state.edu.config.expenseCategories;
    const EXP_TITLES = ['Teacher Salary','Admin Salary','Monthly Rent','Electricity Bill','Stationery Purchase','Book Bundle','Security Salary','Maintenance Work','Equipment Repair','Internet Bill'];

    // Students (30)
    state.data[MODULES.ACADEMY] = {};
    state.data[MODULES.ACADEMY].edu_students = STU_NAMES.map((name,i) => ({
        'Stu-ID':    'STU-' + String(1001+i).padStart(4,'0'),
        'Student Name': name,
        'Age':       String(rndN(6,18)),
        'Phone':     '010' + rndN(10000000,99999999),
        'Grade':     GRADES[i % GRADES.length],
        'Status':    i % 7 === 0 ? 'Inactive' : 'Active'
    }));

    // Teachers (seeded via config already; table view)
    state.data[MODULES.ACADEMY].edu_teachers = TEACHERS.map((name,i) => ({
        'Teacher ID':  'TCH-' + String(101+i).padStart(3,'0'),
        'Full Name':   name,
        'Subject':     SUBJECTS[i % SUBJECTS.length],
        'Grade':       GRADES[i % GRADES.length],
        'Phone':       '011' + rndN(10000000,99999999),
        'Hire Date':   '2023-0' + String((i%9)+1).padStart(2,'0') + '-01',
        'Status':      'Active'
    }));

    // Schedule (one entry per teacher per day)
    state.data[MODULES.ACADEMY].edu_schedule = TEACHERS.flatMap((teacher, ti) =>
        DAYS.slice(0,3).map((day, di) => ({
            'Grade':      GRADES[(ti+di) % GRADES.length],
            'Subject':    SUBJECTS[(ti*2+di) % SUBJECTS.length],
            'Teacher':    teacher,
            'Day':        day,
            'Room':       ROOMS[(ti+di) % ROOMS.length],
            'Start Time': TIMES[(ti+di) % TIMES.length],
            'Duration':   ['45 min','60 min','90 min'][(ti+di)%3]
        }))
    );

    // Income (one per student, spread months)
    state.data[MODULES.ACADEMY].edu_income = state.data[MODULES.ACADEMY].edu_students.map((stu,i) => {
        const cat = INC_CATS[i % INC_CATS.length];
        const sub = cat.subs[i % cat.subs.length];
        const fee = state.edu.config.gradeFees[stu.Grade] || 2000;
        return {
            'Stu-ID':       stu['Stu-ID'],
            'Student Name': stu['Student Name'],
            'Category':     cat.name,
            'Subcategory':  sub,
            'Amount':       String(fee),
            'Date':         '2025-' + String((i%3)+1).padStart(2,'0') + '-' + String(rndN(1,28)).padStart(2,'0')
        };
    });

    // Expenses (10)
    state.data[MODULES.ACADEMY].edu_expenses = EXP_TITLES.map((title,i) => {
        const cat = EXP_CATS[i % EXP_CATS.length];
        const sub = cat.subs[i % cat.subs.length];
        return {
            'Exp-ID':      'EXP-' + String(1001+i).padStart(4,'0'),
            'Title':       title,
            'Category':    cat.name,
            'Subcategory': sub,
            'Amount':      String(rndN(2,30) * 1000),
            'Date':        '2025-0' + String(rndN(1,3)).padStart(2,'0') + '-' + String(rndN(1,28)).padStart(2,'0')
        };
    });

    // Attendance records (sample)
    state.data[MODULES.ACADEMY].edu_attendance = state.data[MODULES.ACADEMY].edu_students.slice(0,10).map((stu,i) => ({
        'Date':     '2025-03-10',
        'Type':     'Students',
        'Lecture':  SUBJECTS[i % SUBJECTS.length],
        'TargetID': stu['Stu-ID'],
        'Label':    stu['Student Name'],
        'Status':   i % 5 === 0 ? 'Absent' : 'Present',
        'Note':     i % 5 === 0 ? 'Sick leave' : 'N/A',
        'Grade':    stu.Grade
    }));

    // Cash flow (combined view — built dynamically)
    state.data[MODULES.ACADEMY].edu_cashflow = [];
    // Config placeholder for settings page
    state.data[MODULES.ACADEMY].edu_config = [];
}
