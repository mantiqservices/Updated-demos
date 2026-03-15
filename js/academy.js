// ─── ACADEMY SYSTEM ───────────────────────────────────────────────────────────

function renderEduDashboard() {
    const color = '#a78bfa';
    const students = state.data[MODULES.ACADEMY].edu_students || [];
    const teachers = state.data[MODULES.ACADEMY].edu_teachers || [];
    const income   = state.data[MODULES.ACADEMY].edu_income   || [];
    const expenses = state.data[MODULES.ACADEMY].edu_expenses || [];
    const schedule = state.data[MODULES.ACADEMY].edu_schedule || [];
    const attendance = state.data[MODULES.ACADEMY].edu_attendance || [];

    const totalIncome  = income.reduce((s,i) => s + (parseFloat(i.Amount)||0), 0);
    const totalExpense = expenses.reduce((s,e) => s + (parseFloat(e.Amount)||0), 0);
    const netCash = totalIncome - totalExpense;

    const today = new Date().toLocaleDateString('en-US', { weekday:'long' });
    const todayLectures = schedule.filter(s => s.Day === today);

    const attToday = attendance.filter(a => a.Date === new Date().toISOString().split('T')[0]);
    const presentToday = attToday.filter(a => a.Status === 'Present').length;
    const absentToday  = attToday.filter(a => a.Status === 'Absent').length;

    const kpis = [
        { label:_t('Total Students','إجمالي الطلاب'),      value: students.length,              icon:'users',           color },
        { label:_t('Teachers','المعلمون'),                  value: teachers.length,              icon:'user-cog',        color:'#34d399' },
        { label:_t('Total Income','إجمالي الإيرادات'),     value: totalIncome.toLocaleString() + ' EGP', icon:'trending-up', color:'#38bdf8' },
        { label:_t('Net Cash','صافي الربح'),               value: netCash.toLocaleString() + (netCash>=0?' EGP':' EGP'), icon:'wallet', color: netCash>=0?'#34d399':'#f87171' }
    ];

    const kpiCards = kpis.map(k=>`
        <div class="stat-card bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div class="flex items-center justify-between mb-4">
                <div class="p-3 rounded-2xl" style="background:${k.color}22; color:${k.color}"><i data-lucide="${k.icon}" size="20"></i></div>
            </div>
            <p class="text-3xl font-black text-mantiq-navy dark:text-white mb-1">${k.value}</p>
            <p class="text-slate-500 text-xs font-bold uppercase tracking-widest">${k.label}</p>
        </div>
    `).join('');

    const lectureCards = todayLectures.length
        ? todayLectures.map(l=>`
            <div class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                <div class="flex justify-between items-center mb-3">
                    <span class="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full" style="background:${color}22; color:${color}">${l.Grade}</span>
                    <span class="text-[9px] font-black text-slate-400 uppercase">${l.Room}</span>
                </div>
                <h4 class="text-base font-black text-mantiq-navy dark:text-white mb-1">${l['Subject']||l['Subject Name']||'—'}</h4>
                <p class="text-xs text-slate-500 mb-3">${l.Teacher}</p>
                <div class="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-black" style="color:${color}">
                    <i data-lucide="clock" size="13"></i>${l['Start Time']}
                </div>
            </div>
        `).join('')
        : `<div class="col-span-full py-16 text-center text-slate-300 dark:text-slate-700 font-black uppercase border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[2rem]">${_t('No lectures scheduled for today.','لا توجد محاضرات مجدولة لليوم.')}</div>`;

    const quickBtns = [
        { id:'edu_students',   icon:'users',            label:_t('Students','الطلاب') },
        { id:'edu_attendance', icon:'clipboard-check',  label:_t('Attendance','الحضور') },
        { id:'edu_income',     icon:'trending-up',      label:_t('Income','الإيرادات') },
        { id:'edu_cashflow',   icon:'arrow-left-right', label:_t('Cash Flow','التدفق المالي') }
    ].map(b=>`
        <button onclick="setPage('${b.id}')" class="flex items-center gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-mantiq-cyan hover:bg-sky-50 dark:hover:bg-slate-800 transition-all w-full text-${state.language==='ar'?'right':'left'}">
            <div class="p-2 rounded-xl" style="background:${color}22; color:${color}"><i data-lucide="${b.icon}" size="16"></i></div>
            <span class="font-black text-sm text-mantiq-navy dark:text-white">${b.label}</span>
        </button>
    `).join('');

    return `
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">${kpiCards}</div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div class="lg:col-span-2">
                <h3 class="font-black text-xs uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2">
                    <i data-lucide="calendar" size="14"></i> ${_t('Today\'s Schedule','جدول اليوم')} — ${today}
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${lectureCards}</div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 class="font-black text-xs uppercase tracking-[0.2em] text-slate-400 mb-6">${_t('Quick Access','وصول سريع')}</h3>
                <div class="space-y-3">${quickBtns}</div>
                <div class="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3">
                    <div class="text-center p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30">
                        <p class="text-2xl font-black text-emerald-600">${presentToday}</p>
                        <p class="text-[9px] font-black uppercase text-emerald-500">${_t('Present Today','حضروا اليوم')}</p>
                    </div>
                    <div class="text-center p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30">
                        <p class="text-2xl font-black text-rose-500">${absentToday}</p>
                        <p class="text-[9px] font-black uppercase text-rose-400">${_t('Absent Today','غابوا اليوم')}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderEduStudentProfile() {
    const stuId = state.edu.viewingStudentId;
    const students = state.data[MODULES.ACADEMY].edu_students || [];
    const s = students.find(x => x['Stu-ID'] === stuId);
    if (!s) return renderEduStudentsList();
    const color = '#a78bfa';
    const income = (state.data[MODULES.ACADEMY].edu_income || []).filter(i => i['Stu-ID'] === stuId);
    const att    = (state.data[MODULES.ACADEMY].edu_attendance || []).filter(a => a.TargetID === stuId);
    const present = att.filter(a => a.Status === 'Present').length;
    const absent  = att.filter(a => a.Status === 'Absent').length;
    const rate = att.length ? Math.round((present / att.length) * 100) : 0;

    const attRows = att.slice(0,8).map(a=>`
        <div class="flex justify-between items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <div>
                <p class="text-xs font-black text-mantiq-navy dark:text-white">${a.Date}</p>
                <p class="text-[9px] text-slate-400 uppercase font-bold">${a.Lecture || 'General'}</p>
            </div>
            <span class="text-[9px] font-black uppercase px-3 py-1 rounded-full ${a.Status==='Present'?'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40':'bg-rose-50 text-rose-500 dark:bg-rose-950/40'}">${a.Status}</span>
        </div>
    `).join('') || `<p class="text-xs text-slate-400 italic">${_t('No attendance records','لا توجد سجلات حضور')}</p>`;

    const incRows = income.map(i=>`
        <div class="flex justify-between items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <div>
                <p class="text-xs font-black text-mantiq-navy dark:text-white">${i.Category} — ${i.Subcategory}</p>
                <p class="text-[9px] text-slate-400">${i.Date}</p>
            </div>
            <span class="text-sm font-black text-emerald-600">${parseInt(i.Amount).toLocaleString()} EGP</span>
        </div>
    `).join('') || `<p class="text-xs text-slate-400 italic">${_t('No income entries','لا توجد إيرادات')}</p>`;

    return `
        <div class="fade-in">
            <button onclick="state.edu.viewingStudentId=null; render();" class="text-[10px] font-black uppercase text-slate-400 hover:text-mantiq-cyan flex items-center gap-2 mb-8 transition-colors">
                <i data-lucide="arrow-left" size="14"></i>${_t('Back to Students','العودة للطلاب')}
            </button>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
                    <div class="w-24 h-24 rounded-[2rem] flex items-center justify-center font-black text-3xl text-white mb-6 shadow-xl" style="background:${color}">
                        ${s['Student Name'].charAt(0).toUpperCase()}
                    </div>
                    <h2 class="text-xl font-black text-mantiq-navy dark:text-white mb-1">${s['Student Name']}</h2>
                    <p class="text-xs text-slate-500 mb-6">${s['Stu-ID']} · ${s.Grade}</p>
                    <div class="w-full space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800 text-${state.language==='ar'?'right':'left'}">
                        ${Object.entries(s).map(([k,v]) => `
                            <div class="flex justify-between">
                                <span class="text-[9px] font-black text-slate-400 uppercase">${k}</span>
                                <span class="text-xs font-bold text-mantiq-navy dark:text-white">${v}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="w-full mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-3">
                        <div class="text-center"><p class="text-xl font-black text-emerald-600">${present}</p><p class="text-[8px] uppercase font-black text-slate-400">${_t('Present','حاضر')}</p></div>
                        <div class="text-center"><p class="text-xl font-black text-rose-500">${absent}</p><p class="text-[8px] uppercase font-black text-slate-400">${_t('Absent','غائب')}</p></div>
                        <div class="text-center"><p class="text-xl font-black" style="color:${color}">${rate}%</p><p class="text-[8px] uppercase font-black text-slate-400">${_t('Rate','النسبة')}</p></div>
                    </div>
                </div>
                <div class="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 class="font-black text-xs uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><i data-lucide="history" size="14"></i>${_t('Attendance History','سجل الحضور')}</h3>
                    <div class="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar">${attRows}</div>
                </div>
                <div class="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 class="font-black text-xs uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><i data-lucide="receipt" size="14"></i>${_t('Payment History','سجل الدفعات')}</h3>
                    <div class="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar">${incRows}</div>
                </div>
            </div>
        </div>
    `;
}

function renderEduStudentsList() {
    const color = '#a78bfa';
    let students = state.data[MODULES.ACADEMY].edu_students || [];
    const query = state.edu.searchQuery.toLowerCase();
    const gradeF = state.edu.gradeFilter;
    if (query) students = students.filter(s => Object.values(s).some(v => String(v).toLowerCase().includes(query)));
    if (gradeF !== 'All') students = students.filter(s => s.Grade === gradeF);
    const grades = Object.keys(state.edu.config.gradeFees);

    const rows = students.map((s,idx)=>`
        <tr class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all border-b border-slate-50 dark:border-slate-800 last:border-0">
            <td class="px-8 py-5 text-sm font-black text-mantiq-navy dark:text-white whitespace-nowrap">${s['Stu-ID']}</td>
            <td class="px-8 py-5">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white" style="background:${color}">${s['Student Name'].charAt(0)}</div>
                    <span class="text-sm font-bold text-slate-700 dark:text-slate-200">${s['Student Name']}</span>
                </div>
            </td>
            <td class="px-8 py-5 text-sm font-bold text-slate-500 whitespace-nowrap">${s.Age}</td>
            <td class="px-8 py-5 text-sm font-bold text-slate-500 whitespace-nowrap">${s.Phone}</td>
            <td class="px-8 py-5 whitespace-nowrap"><span class="px-3 py-1.5 rounded-xl text-[10px] font-black uppercase" style="background:${color}22; color:${color}">${s.Grade}</span></td>
            <td class="px-8 py-5 whitespace-nowrap">${badgeHtml(s.Status||'Active')}</td>
            <td class="px-8 py-5 whitespace-nowrap">
                <div class="flex ${state.language==='en'?'justify-end':'justify-start'} gap-2">
                    <button onclick="state.edu.viewingStudentId='${s['Stu-ID']}'; render();" class="p-2 rounded-xl hover:bg-purple-50 dark:hover:bg-slate-700 transition-colors" style="color:${color}"><i data-lucide="user" size="16"></i></button>
                    <button onclick="handleDelete(${idx})" class="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-slate-700 text-slate-400 hover:text-rose-500 transition-colors"><i data-lucide="trash-2" size="16"></i></button>
                </div>
            </td>
        </tr>
    `).join('');

    return `
        <div class="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
            <div>
                <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Students','الطلاب')}</h2>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">${students.length} ${_t('Records','سجل')}</p>
            </div>
            <div class="flex gap-3">
                <select onchange="state.edu.gradeFilter=this.value; render();" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 rounded-2xl text-xs font-bold outline-none">
                    <option value="All">${_t('All Grades','كل المستويات')}</option>
                    ${grades.map(g=>`<option value="${g}" ${gradeF===g?'selected':''}>${g}</option>`).join('')}
                </select>
                <button onclick="state.isModalOpen=true; render();" class="bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy px-8 py-3 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2">
                    <i data-lucide="plus" size="14"></i>${_t('Add Student','إضافة طالب')}
                </button>
            </div>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 mb-6 p-4 flex gap-3">
            <div class="flex-1 relative">
                <i data-lucide="search" class="absolute ${state.language==='en'?'left-4':'right-4'} top-1/2 -translate-y-1/2 text-slate-400" size="16"></i>
                <input type="text" placeholder="${_t('Search students...','ابحث عن طالب...')}" oninput="state.edu.searchQuery=this.value; render();" value="${state.edu.searchQuery}"
                    class="w-full bg-slate-50 dark:bg-slate-800 ${state.language==='en'?'pl-12':'pr-12'} px-4 py-3 rounded-xl text-sm outline-none" />
            </div>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden overflow-x-auto custom-scrollbar">
            <table class="w-full text-left border-collapse">
                <thead class="bg-slate-50/70 dark:bg-slate-800/50 text-[10px] uppercase tracking-[0.2em] font-black text-slate-500">
                    <tr>
                        ${['Stu-ID','Student Name','Age','Phone','Grade','Status',''].map(c=>`<th class="px-8 py-5 whitespace-nowrap">${c}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>${rows || `<tr><td colspan="7" class="py-20 text-center text-slate-400 italic">${_t('No students found','لا توجد سجلات')}</td></tr>`}</tbody>
            </table>
        </div>
    `;
}

function renderEduTeachers() {
    const color = '#a78bfa';
    const teachers = state.data[MODULES.ACADEMY].edu_teachers || [];
    const schedule = state.data[MODULES.ACADEMY].edu_schedule || [];
    const attendance = state.data[MODULES.ACADEMY].edu_attendance || [];

    if (state.edu.viewingTeacherId) {
        const t = teachers.find(x => x['Teacher ID'] === state.edu.viewingTeacherId);
        if (!t) { state.edu.viewingTeacherId = null; }
        else {
            const tSubs = schedule.filter(s => s.Teacher === t['Full Name']);
            const tAtt  = attendance.filter(a => a.TargetID === t['Full Name'] && a.Type === 'Teachers').slice(0,10);
            const subCards = tSubs.length ? tSubs.map(s=>`
                <div class="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-l-4" style="border-color:${color}">
                    <p class="font-black text-sm text-mantiq-navy dark:text-white">${s.Subject||s['Subject Name']||'—'}</p>
                    <p class="text-[10px] font-bold text-slate-400 mt-1">${s.Day} · ${s['Start Time']} · ${s.Room}</p>
                    <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full mt-2 inline-block" style="background:${color}22; color:${color}">${s.Grade}</span>
                </div>
            `).join('') : `<p class="text-xs text-slate-400 italic">${_t('No schedule assigned','لا يوجد جدول مُسند')}</p>`;
            const attRows = tAtt.length ? tAtt.map(a=>`
                <div class="flex justify-between items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <div><p class="text-xs font-black">${a.Date}</p><p class="text-[9px] text-slate-400">${a.Lecture||'—'}</p></div>
                    <span class="text-[9px] font-black uppercase ${a.Status==='Present'?'text-emerald-600':'text-rose-500'}">${a.Status}</span>
                </div>
            `).join('') : `<p class="text-xs text-slate-400 italic">${_t('No attendance records','لا توجد سجلات')}</p>`;
            return `
                <div class="fade-in">
                    <button onclick="state.edu.viewingTeacherId=null; render();" class="text-[10px] font-black uppercase text-slate-400 hover:text-mantiq-cyan flex items-center gap-2 mb-8 transition-colors">
                        <i data-lucide="arrow-left" size="14"></i>${_t('Back to Teachers','العودة للمعلمين')}
                    </button>
                    <div class="flex items-center gap-6 mb-10">
                        <div class="w-20 h-20 rounded-[1.5rem] flex items-center justify-center font-black text-3xl text-white shadow-xl" style="background:${color}">${t['Full Name'].charAt(0)}</div>
                        <div>
                            <h2 class="text-3xl font-black text-mantiq-navy dark:text-white">${t['Full Name']}</h2>
                            <p class="text-sm text-slate-500">${t['Teacher ID']} · ${t.Subject} · ${t.Grade}</p>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h3 class="font-black text-xs uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><i data-lucide="calendar" size="14"></i>${_t('Weekly Schedule','الجدول الأسبوعي')}</h3>
                            <div class="space-y-3">${subCards}</div>
                        </div>
                        <div class="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h3 class="font-black text-xs uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><i data-lucide="history" size="14"></i>${_t('Attendance History','سجل الحضور')}</h3>
                            <div class="space-y-2">${attRows}</div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    const cards = teachers.map(t=>`
        <button onclick="state.edu.viewingTeacherId='${t['Teacher ID']}'; render();" class="group bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-${state.language==='ar'?'right':'left'}">
            <div class="flex items-center gap-5 mb-6">
                <div class="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl text-white group-hover:scale-110 transition-transform shadow-lg" style="background:${color}">${t['Full Name'].charAt(0)}</div>
                <div>
                    <h4 class="font-black text-base text-mantiq-navy dark:text-white">${t['Full Name']}</h4>
                    <p class="text-[10px] text-slate-400 font-bold">${t['Teacher ID']}</p>
                </div>
            </div>
            <div class="flex justify-between items-center text-xs pt-4 border-t border-slate-100 dark:border-slate-800">
                <span class="font-bold text-slate-500">${t.Subject}</span>
                <span class="font-black px-2 py-1 rounded-lg text-[9px] uppercase" style="background:${color}22; color:${color}">${t.Grade}</span>
            </div>
            <div class="flex items-center gap-2 mt-3 text-[9px] font-black uppercase tracking-widest" style="color:${color}">
                ${_t('View Profile','عرض الملف')} <i data-lucide="${state.language==='ar'?'arrow-left':'arrow-right'}" size="12" class="group-hover:translate-x-1 transition-transform"></i>
            </div>
        </button>
    `).join('');

    return `
        <div class="flex justify-between items-center mb-8">
            <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Teachers','المعلمون')}</h2>
            <button onclick="state.isModalOpen=true; render();" class="bg-mantiq-navy dark:bg-white text-white dark:text-mantiq-navy px-8 py-3 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2">
                <i data-lucide="plus" size="14"></i>${_t('Add Teacher','إضافة معلم')}
            </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${cards}</div>
    `;
}

function renderEduAttendance() {
    const color = '#a78bfa';
    const attDate    = state.edu.attDate;
    const attType    = state.edu.attType;
    const attLecture = state.edu.attLecture;
    const schedule   = state.data[MODULES.ACADEMY].edu_schedule || [];
    const students   = state.data[MODULES.ACADEMY].edu_students || [];
    const teachers   = state.data[MODULES.ACADEMY].edu_teachers || [];
    const attendance = state.data[MODULES.ACADEMY].edu_attendance || [];
    const config     = state.edu.config;

    const dayName = new Date(attDate).toLocaleDateString('en-US', { weekday:'long' });
    const todaySubjects = schedule.filter(s => s.Day === dayName);

    let list = [];
    if (attType === 'Students') {
        const gradesToday = [...new Set(todaySubjects.map(s => s.Grade))];
        list = gradesToday.length ? students.filter(s => gradesToday.includes(s.Grade)) : students;
    } else {
        const teachersToday = [...new Set(todaySubjects.map(s => s.Teacher))];
        list = teachersToday.length ? teachers.filter(t => teachersToday.includes(t['Full Name'])) : teachers;
    }

    const existingRecords = attendance.filter(a => a.Date === attDate && a.Type === attType && a.Lecture === attLecture);

    const rows = list.map(item => {
        const id   = attType === 'Students' ? item['Stu-ID']    : item['Teacher ID'];
        const name = attType === 'Students' ? item['Student Name'] : item['Full Name'];
        const grade = attType === 'Students' ? item.Grade : item.Subject;
        const saved   = existingRecords.find(r => r.TargetID === id);
        const current = state.edu.tempAttendance[id];
        const status = current?.status || saved?.Status || null;
        const note   = current?.note   || saved?.Note   || '';

        return `
            <tr class="border-b border-slate-50 dark:border-slate-800 last:border-0">
                <td class="px-8 py-5">
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white" style="background:${color}">${name.charAt(0)}</div>
                        <div>
                            <p class="text-sm font-black text-mantiq-navy dark:text-white">${name}</p>
                            <p class="text-[9px] text-slate-400 font-bold">${id} · ${grade}</p>
                        </div>
                    </div>
                </td>
                <td class="px-8 py-5">
                    ${status ? `<span class="px-3 py-1 rounded-full text-[9px] font-black uppercase ${status==='Present'?'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40':'bg-rose-50 text-rose-500 dark:bg-rose-950/40'}">${status}</span>` : '<span class="text-slate-300 text-xs">—</span>'}
                </td>
                <td class="px-8 py-5">
                    ${status === 'Absent' ? `<input type="text" placeholder="${_t('Reason...','السبب...')}" oninput="if(!state.edu.tempAttendance['${id}'])state.edu.tempAttendance['${id}']={status:'Absent',note:''};state.edu.tempAttendance['${id}'].note=this.value;" value="${note}" class="bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-xl text-xs outline-none w-40" />` : '—'}
                </td>
                <td class="px-8 py-5">
                    <div class="flex gap-2 justify-end">
                        <button onclick="if(!state.edu.tempAttendance['${id}'])state.edu.tempAttendance['${id}']={};state.edu.tempAttendance['${id}'].status='Present';render();" class="px-4 py-2 rounded-xl text-[9px] font-black uppercase transition-all ${status==='Present'?'bg-emerald-500 text-white':'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-emerald-100'}">
                            ${_t('Present','حاضر')}
                        </button>
                        <button onclick="if(!state.edu.tempAttendance['${id}'])state.edu.tempAttendance['${id}']={};state.edu.tempAttendance['${id}'].status='Absent';render();" class="px-4 py-2 rounded-xl text-[9px] font-black uppercase transition-all ${status==='Absent'?'bg-rose-500 text-white':'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-rose-100'}">
                            ${_t('Absent','غائب')}
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    const saveAtt = () => {
        const entries = Object.entries(state.edu.tempAttendance);
        entries.forEach(([id, data]) => {
            if (!data.status) return;
            const label = attType === 'Students'
                ? (students.find(s => s['Stu-ID'] === id)||{})['Student Name']
                : (teachers.find(t => t['Teacher ID'] === id)||{})['Full Name'];
            state.data[MODULES.ACADEMY].edu_attendance.push({
                Date: attDate, Type: attType, Lecture: attLecture,
                TargetID: id, Label: label||id, Status: data.status,
                Note: data.status==='Absent' ? data.note : '',
                Grade: attType==='Students' ? (students.find(s=>s['Stu-ID']===id)||{}).Grade : ''
            });
        });
        state.edu.tempAttendance = {};
        pushNotify(_t('Attendance saved successfully.','تم حفظ كشف الحضور بنجاح.'));
        render();
    };
    window.saveEduAttendance = saveAtt;

    return `
        <div class="fade-in space-y-6">
            <div class="flex flex-col lg:flex-row justify-between gap-6">
                <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Attendance','الحضور والانصراف')}</h2>
                <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-6 flex flex-wrap gap-4 items-end shadow-sm">
                    <div>
                        <label class="text-[9px] font-black uppercase text-slate-400 mb-1 block">${_t('Date','التاريخ')}</label>
                        <input type="date" value="${attDate}" onchange="state.edu.attDate=this.value; state.edu.tempAttendance={}; render();" class="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold outline-none" />
                    </div>
                    <div>
                        <label class="text-[9px] font-black uppercase text-slate-400 mb-1 block">${_t('Category','الفئة')}</label>
                        <select onchange="state.edu.attType=this.value; state.edu.tempAttendance={}; render();" class="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold outline-none">
                            <option value="Students" ${attType==='Students'?'selected':''}>${_t('Students','الطلاب')}</option>
                            <option value="Teachers" ${attType==='Teachers'?'selected':''}>${_t('Teachers','المعلمون')}</option>
                        </select>
                    </div>
                    <div>
                        <label class="text-[9px] font-black uppercase text-slate-400 mb-1 block">${_t('Lecture','المحاضرة')}</label>
                        <select onchange="state.edu.attLecture=this.value; state.edu.tempAttendance={}; render();" class="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold outline-none">
                            <option value="General" ${attLecture==='General'?'selected':''}>General</option>
                            ${todaySubjects.map(s=>`<option value="${s.Subject||s['Subject Name']}" ${attLecture===(s.Subject||s['Subject Name'])?'selected':''}>${s.Subject||s['Subject Name']} (${s.Grade})</option>`).join('')}
                        </select>
                    </div>
                    <button onclick="saveEduAttendance();" class="px-8 py-3 rounded-2xl font-black text-xs uppercase text-white shadow-xl hover:scale-105 transition-transform" style="background:#a78bfa">
                        ${_t('Save Records','حفظ السجلات')}
                    </button>
                </div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead class="bg-slate-50/70 dark:bg-slate-800/50 text-[10px] uppercase tracking-widest font-black text-slate-500">
                        <tr>
                            <th class="px-8 py-5">${_t('Name','الاسم')}</th>
                            <th class="px-8 py-5">${_t('Status','الحالة')}</th>
                            <th class="px-8 py-5">${_t('Note','ملاحظة')}</th>
                            <th class="px-8 py-5 text-right">${_t('Action','الإجراء')}</th>
                        </tr>
                    </thead>
                    <tbody>${rows || `<tr><td colspan="4" class="py-16 text-center text-slate-300 font-black uppercase">${dayName}: ${_t('No lectures today','لا توجد محاضرات اليوم')}</td></tr>`}</tbody>
                </table>
            </div>
        </div>
    `;
}

function renderEduCashflow() {
    const color = '#a78bfa';
    const income   = state.data[MODULES.ACADEMY].edu_income   || [];
    const expenses = state.data[MODULES.ACADEMY].edu_expenses || [];
    const config   = state.edu.config;

    let all = [
        ...income.map(i   => ({ Type:'Inflow',  Label: i['Student Name'], Category: i.Category, Amount: parseFloat(i.Amount)||0, Date: i.Date })),
        ...expenses.map(e => ({ Type:'Outflow', Label: e['Title'],         Category: e.Category, Amount: parseFloat(e.Amount)||0, Date: e.Date }))
    ].sort((a,b) => new Date(b.Date) - new Date(a.Date));

    const totalInflow  = income.reduce((s,i)  => s + (parseFloat(i.Amount)||0), 0);
    const totalOutflow = expenses.reduce((s,e) => s + (parseFloat(e.Amount)||0), 0);
    const netCash = totalInflow - totalOutflow;

    const typeFilter = state.edu.cfTypeFilter;
    const catFilter  = state.edu.cfCatFilter;
    const query      = state.edu.searchQuery;

    if (typeFilter !== 'All') all = all.filter(x => x.Type === typeFilter);
    if (catFilter  !== 'All') all = all.filter(x => x.Category === catFilter);
    if (query) { const q = query.toLowerCase(); all = all.filter(x => x.Label.toLowerCase().includes(q) || (x.Category||'').toLowerCase().includes(q)); }

    const allCats = [...new Set([...config.incomeCategories.map(c=>c.name), ...config.expenseCategories.map(c=>c.name)])];

    const rows = all.map(t=>`
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all border-b border-slate-50 dark:border-slate-800 last:border-0">
            <td class="px-8 py-5"><span class="px-3 py-1.5 rounded-full text-[9px] font-black uppercase ${t.Type==='Inflow'?'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40':'bg-rose-50 text-rose-500 dark:bg-rose-950/40'}">${t.Type==='Inflow'?_t('Inflow','وارد'):_t('Outflow','صادر')}</span></td>
            <td class="px-8 py-5 text-sm font-bold text-slate-700 dark:text-slate-200">${t.Label}</td>
            <td class="px-8 py-5 text-xs text-slate-500">${t.Category||'—'}</td>
            <td class="px-8 py-5 font-black text-sm ${t.Type==='Inflow'?'text-emerald-600':'text-rose-500'}">${t.Amount.toLocaleString()} EGP</td>
            <td class="px-8 py-5 text-xs text-slate-400">${t.Date}</td>
        </tr>
    `).join('');

    return `
        <div class="fade-in space-y-6">
            <div class="flex justify-between items-center flex-wrap gap-4">
                <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Cash Flow','التدفق المالي')}</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                <div class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm text-center">
                    <p class="text-[10px] font-black uppercase text-emerald-500 mb-1">${_t('Total Inflow','إجمالي الوارد')}</p>
                    <p class="text-2xl font-black text-emerald-600">${totalInflow.toLocaleString()} EGP</p>
                </div>
                <div class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm text-center">
                    <p class="text-[10px] font-black uppercase text-rose-500 mb-1">${_t('Total Outflow','إجمالي الصادر')}</p>
                    <p class="text-2xl font-black text-rose-500">${totalOutflow.toLocaleString()} EGP</p>
                </div>
                <div class="p-6 rounded-[2rem] text-center" style="background:${color}22">
                    <p class="text-[10px] font-black uppercase mb-1" style="color:${color}">${_t('Net Cash','صافي الربح')}</p>
                    <p class="text-2xl font-black ${netCash>=0?'text-emerald-600':'text-rose-500'}">${netCash.toLocaleString()} EGP</p>
                </div>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row gap-3 items-center">
                <div class="flex-1 relative w-full">
                    <i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size="15"></i>
                    <input type="text" placeholder="${_t('Search...','بحث...')}" oninput="state.edu.searchQuery=this.value; render();" value="${query}"
                        class="w-full bg-slate-50 dark:bg-slate-800 pl-12 pr-4 py-3 rounded-xl text-sm outline-none" />
                </div>
                <select onchange="state.edu.cfTypeFilter=this.value; render();" class="bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl text-xs font-bold outline-none">
                    <option value="All" ${typeFilter==='All'?'selected':''}>${_t('All Types','كل الأنواع')}</option>
                    <option value="Inflow"  ${typeFilter==='Inflow' ?'selected':''}>${_t('Inflow','وارد')}</option>
                    <option value="Outflow" ${typeFilter==='Outflow'?'selected':''}>${_t('Outflow','صادر')}</option>
                </select>
                <select onchange="state.edu.cfCatFilter=this.value; render();" class="bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl text-xs font-bold outline-none">
                    <option value="All" ${catFilter==='All'?'selected':''}>${_t('All Categories','كل الفئات')}</option>
                    ${allCats.map(c=>`<option value="${c}" ${catFilter===c?'selected':''}>${c}</option>`).join('')}
                </select>
            </div>
            <div class="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead class="bg-slate-50/70 dark:bg-slate-800/50 text-[10px] uppercase tracking-widest font-black text-slate-500">
                        <tr>${['Type','Label','Category','Amount','Date'].map(c=>`<th class="px-8 py-5 whitespace-nowrap">${c}</th>`).join('')}</tr>
                    </thead>
                    <tbody>${rows || `<tr><td colspan="5" class="py-16 text-center text-slate-400 italic">${_t('No records','لا توجد سجلات')}</td></tr>`}</tbody>
                </table>
            </div>
        </div>
    `;
}

function renderEduConfig() {
    const color  = '#a78bfa';
    const config = state.edu.config;

    const teacherList = config.teachers.map((t,i)=>`
        <div class="flex justify-between items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs text-white" style="background:${color}">${t.charAt(0)}</div>
                <span class="text-sm font-bold text-slate-700 dark:text-slate-200">${t}</span>
            </div>
            <button onclick="config.teachers.splice(${i},1); render();" class="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors"><i data-lucide="trash-2" size="15"></i></button>
        </div>
    `).join('');

    const gradeList = Object.entries(config.gradeFees).map(([g,f])=>`
        <div class="flex justify-between items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <div>
                <p class="text-sm font-black text-mantiq-navy dark:text-white">${g}</p>
                <p class="text-[10px] font-bold mt-0.5" style="color:${color}">${parseInt(f).toLocaleString()} EGP / month</p>
            </div>
            <button onclick="delete config.gradeFees['${g}']; render();" class="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors"><i data-lucide="trash-2" size="15"></i></button>
        </div>
    `).join('');

    const catPanel = (type, list) => `
        <div class="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 class="font-black text-sm uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                <i data-lucide="layers" size="14"></i>${type === 'income' ? _t('Income Categories','فئات الإيرادات') : _t('Expense Categories','فئات المصاريف')}
            </h3>
            <div class="flex gap-2 mb-6">
                <input id="edu-cfg-${type}-cat" placeholder="${_t('Category name...','اسم الفئة...')}" class="flex-1 bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl text-xs font-bold outline-none" />
                <button onclick="const v=document.getElementById('edu-cfg-${type}-cat').value.trim(); if(v){state.edu.config.${type}Categories.push({name:v,subs:[]});document.getElementById('edu-cfg-${type}-cat').value='';render();}" class="p-3 rounded-xl text-white" style="background:${color}"><i data-lucide="plus" size="16"></i></button>
            </div>
            <div class="space-y-4">
                ${list.map((cat,ci)=>`
                    <div class="p-5 bg-slate-50 dark:bg-slate-800/30 rounded-2xl">
                        <div class="flex justify-between items-center mb-3">
                            <span class="text-xs font-black uppercase text-mantiq-navy dark:text-white">${cat.name}</span>
                            <button onclick="state.edu.config.${type}Categories.splice(${ci},1);render();" class="p-1 text-slate-400 hover:text-rose-500"><i data-lucide="trash-2" size="14"></i></button>
                        </div>
                        <div class="flex flex-wrap gap-2 mb-3">
                            ${cat.subs.map((s,si)=>`<span class="bg-white dark:bg-slate-700 px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-2 shadow-sm">${s}<button onclick="state.edu.config.${type}Categories[${ci}].subs.splice(${si},1);render();" class="text-slate-400 hover:text-rose-500"><i data-lucide="x" size="10"></i></button></span>`).join('')}
                        </div>
                        <div class="flex gap-2">
                            <input id="edu-cfg-${type}-sub-${ci}" placeholder="${_t('Sub-category...','فئة فرعية...')}" class="flex-1 bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-[10px] outline-none border border-slate-100 dark:border-slate-700 font-bold" />
                            <button onclick="const v=document.getElementById('edu-cfg-${type}-sub-${ci}').value.trim(); if(v){state.edu.config.${type}Categories[${ci}].subs.push(v);document.getElementById('edu-cfg-${type}-sub-${ci}').value='';render();}" class="hover:scale-110 transition-transform" style="color:${color}"><i data-lucide="plus-circle" size="18"></i></button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    return `
        <div class="fade-in space-y-8 pb-16">
            <h2 class="text-3xl font-black text-mantiq-navy dark:text-white uppercase tracking-tighter">${_t('Settings','الإعدادات')}</h2>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 class="font-black text-sm uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><i data-lucide="user-plus" size="14"></i>${_t('Teachers','المعلمون')}</h3>
                    <div class="flex gap-2 mb-6">
                        <input id="edu-cfg-teacher" placeholder="${_t('Teacher full name...','اسم المعلم الكامل...')}" class="flex-1 bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl text-xs font-bold outline-none" />
                        <button onclick="const v=document.getElementById('edu-cfg-teacher').value.trim(); if(v){state.edu.config.teachers.push(v);document.getElementById('edu-cfg-teacher').value='';render();}" class="p-3 rounded-xl text-white" style="background:${color}"><i data-lucide="plus" size="16"></i></button>
                    </div>
                    <div class="space-y-2">${teacherList || `<p class="text-xs text-slate-400 italic">${_t('No teachers added','لم تُضف معلمون بعد')}</p>`}</div>
                </div>
                <div class="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 class="font-black text-sm uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><i data-lucide="graduation-cap" size="14"></i>${_t('Grades & Fees','المستويات والرسوم')}</h3>
                    <div class="space-y-2 mb-6">
                        <input id="edu-cfg-gname" placeholder="${_t('Grade name (e.g. Year 1)','اسم المستوى (مثال: المستوى الأول)')}" class="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl text-xs font-bold outline-none" />
                        <div class="flex gap-2">
                            <input id="edu-cfg-gfee" type="number" placeholder="${_t('Base monthly fee (EGP)','الرسوم الشهرية (ج.م)')}" class="flex-1 bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl text-xs font-bold outline-none" />
                            <button onclick="const n=document.getElementById('edu-cfg-gname').value.trim(),f=parseFloat(document.getElementById('edu-cfg-gfee').value);if(n&&!isNaN(f)){state.edu.config.gradeFees[n]=f;document.getElementById('edu-cfg-gname').value='';document.getElementById('edu-cfg-gfee').value='';render();}" class="px-5 py-3 rounded-xl font-black text-xs uppercase text-white" style="background:${color}">${_t('Add','إضافة')}</button>
                        </div>
                    </div>
                    <div class="space-y-2">${gradeList || `<p class="text-xs text-slate-400 italic">${_t('No grades defined','لم تُعرَّف مستويات بعد')}</p>`}</div>
                </div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                ${catPanel('income', config.incomeCategories)}
                ${catPanel('expense', config.expenseCategories)}
            </div>
        </div>
    `;
}
