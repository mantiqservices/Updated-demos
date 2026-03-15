// ─── STATE ────────────────────────────────────────────────────────────────────
let state = {
    module: MODULES.LANDING,
    page: 'dashboard',
    darkMode: false,
    language: 'en',
    isModalOpen: false,
    isMobileMenuOpen: false,
    analyticsTab: 'overview',
    leadsView: 'pipeline',
    showTourInvite: false,
    data: {},
    leads: { crm: [], sales: [] },
    // ── Academy state ──
    edu: {
        viewingStudentId: null,
        viewingTeacherId: null,
        attDate: new Date().toISOString().split('T')[0],
        attType: 'Students',
        attLecture: 'General',
        tempAttendance: {},
        cfTypeFilter: 'All',
        cfCatFilter: 'All',
        searchQuery: '',
        gradeFilter: 'All',
        config: {
            teachers: ['Ahmed Hassan','Sara Mostafa','Kareem Nour','Mona Adel','Youssef Fathy'],
            gradeFees: { 'Year 1':1800, 'Year 2':2000, 'Year 3':2200, 'Year 4':2400, 'Year 5':2600, 'Year 6':2800 },
            incomeCategories: [
                { name:'Tuition Fees', subs:['Monthly','Quarterly','Annual'] },
                { name:'Registration', subs:['New Student','Re-enrollment'] },
                { name:'Activities', subs:['Trip','Event','Workshop'] }
            ],
            expenseCategories: [
                { name:'Salaries', subs:['Teacher','Admin','Security'] },
                { name:'Facilities', subs:['Rent','Utilities','Maintenance'] },
                { name:'Supplies', subs:['Stationery','Books','Equipment'] }
            ]
        }
    }
};

const _t = (en, ar) => state.language === 'en' ? en : ar;
const ut = (key) => UI[state.language][key];
