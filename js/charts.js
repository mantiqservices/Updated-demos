// ─── CHART RENDERING ─────────────────────────────────────────────────────────
function renderCharts() {
    const config = SYSTEM_MAP[state.module];
    if (!config || !config.charts) return;
    const charts = config.charts;
    const isDark = state.darkMode;
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    const textColor = isDark ? '#94a3b8' : '#64748b';
    const mod = state.module;

    Chart.defaults.color = textColor;
    Chart.defaults.borderColor = gridColor;

    // Destroy existing charts
    Chart.helpers && Object.values(Chart.instances || {}).forEach(c => c.destroy && c.destroy());
    document.querySelectorAll('canvas[data-chart]').forEach(canvas => {
        const existing = Chart.getChart(canvas);
        if (existing) existing.destroy();
    });

    setTimeout(() => {
        if (mod === MODULES.CRM) {
            // Bar: Monthly Leads
            const c1 = document.getElementById('chart-monthly');
            if (c1) new Chart(c1, { type:'bar', data: {
                labels: charts.monthly.labels,
                datasets:[{ label:_t('Leads','العملاء'), data:charts.monthly.data, backgroundColor:'rgba(56,189,248,0.7)', borderRadius:8, borderSkipped:false }]
            }, options: { responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            // Doughnut: Lead Sources
            const c2 = document.getElementById('chart-sources');
            if (c2) new Chart(c2, { type:'doughnut', data: {
                labels: charts.sources.labels,
                datasets:[{ data:charts.sources.data, backgroundColor:['#38bdf8','#818cf8','#34d399','#fb923c','#f472b6'], borderWidth:0, hoverOffset:8 }]
            }, options:{ responsive:true, cutout:'65%', plugins:{legend:{position:'bottom',labels:{boxWidth:10,padding:16}}} }});

            // Bar: Pipeline Stages
            const c3 = document.getElementById('chart-pipeline');
            if (c3) new Chart(c3, { type:'bar', data: {
                labels: charts.pipeline.labels,
                datasets:[{ label:_t('Deals','صفقات'), data:charts.pipeline.data, backgroundColor:['#38bdf8','#818cf8','#fb923c','#34d399','#f87171'], borderRadius:8, borderSkipped:false }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});
        }

        if (mod === MODULES.HR) {
            const c1 = document.getElementById('chart-headcount');
            if (c1) new Chart(c1, { type:'line', data:{
                labels:charts.headcount.labels,
                datasets:[{ label:_t('Headcount','عدد الموظفين'), data:charts.headcount.data, borderColor:'#a78bfa', backgroundColor:'rgba(167,139,250,0.1)', tension:0.4, fill:true, pointRadius:5, pointBackgroundColor:'#a78bfa' }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            const c2 = document.getElementById('chart-departments');
            if (c2) new Chart(c2, { type:'bar', data:{
                labels:charts.departments.labels,
                datasets:[{ label:_t('Employees','موظفين'), data:charts.departments.data, backgroundColor:'rgba(167,139,250,0.7)', borderRadius:8, borderSkipped:false }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, indexAxis:'y', scales:{ x:{grid:{color:gridColor}}, y:{grid:{display:false}} } }});

            const c3 = document.getElementById('chart-attendance');
            if (c3) new Chart(c3, { type:'line', data:{
                labels:charts.attendance.labels,
                datasets:[{ label:_t('Attendance %','نسبة الحضور'), data:charts.attendance.data, borderColor:'#34d399', backgroundColor:'rgba(52,211,153,0.1)', tension:0.4, fill:true, pointRadius:5, pointBackgroundColor:'#34d399' }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{min:80, max:100, grid:{color:gridColor}} } }});
        }

        if (mod === MODULES.FINANCE) {
            const c1 = document.getElementById('chart-cashflow');
            if (c1) new Chart(c1, { type:'bar', data:{
                labels:charts.cashflow.labels,
                datasets:[
                    { label:_t('Inflow','وارد'), data:charts.cashflow.inflow, backgroundColor:'rgba(52,211,153,0.7)', borderRadius:8, borderSkipped:false },
                    { label:_t('Outflow','صادر'), data:charts.cashflow.outflow, backgroundColor:'rgba(251,146,60,0.7)', borderRadius:8, borderSkipped:false }
                ]
            }, options:{ responsive:true, plugins:{legend:{position:'bottom',labels:{boxWidth:10,padding:16}}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            const c2 = document.getElementById('chart-expenses-breakdown');
            if (c2) new Chart(c2, { type:'pie', data:{
                labels:charts.expenses.labels,
                datasets:[{ data:charts.expenses.data, backgroundColor:['#38bdf8','#818cf8','#34d399','#fb923c','#f472b6','#94a3b8'], borderWidth:0, hoverOffset:8 }]
            }, options:{ responsive:true, plugins:{legend:{position:'bottom',labels:{boxWidth:10,padding:12}}} }});

            const c3 = document.getElementById('chart-revenue');
            if (c3) new Chart(c3, { type:'line', data:{
                labels:charts.revenue.labels,
                datasets:[{ label:_t('Revenue K EGP','الإيراد ألف ج.م'), data:charts.revenue.data, borderColor:'#34d399', backgroundColor:'rgba(52,211,153,0.1)', tension:0.4, fill:true, pointRadius:5, pointBackgroundColor:'#34d399' }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});
        }

        if (mod === MODULES.SALES) {
            const c1 = document.getElementById('chart-revenue');
            if (c1) new Chart(c1, { type:'line', data:{
                labels:charts.revenue.labels,
                datasets:[{ label:_t('Revenue K EGP','الإيراد ألف ج.م'), data:charts.revenue.data, borderColor:'#fb923c', backgroundColor:'rgba(251,146,60,0.1)', tension:0.4, fill:true, pointRadius:5, pointBackgroundColor:'#fb923c' }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            const c2 = document.getElementById('chart-reps');
            if (c2) new Chart(c2, { type:'bar', data:{
                labels:charts.reps.labels,
                datasets:[{ label:_t('Revenue K EGP','الإيراد'), data:charts.reps.data, backgroundColor:'rgba(251,146,60,0.7)', borderRadius:8, borderSkipped:false }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            const c3 = document.getElementById('chart-products');
            if (c3) new Chart(c3, { type:'doughnut', data:{
                labels:charts.products.labels,
                datasets:[{ data:charts.products.data, backgroundColor:['#fb923c','#38bdf8','#34d399','#818cf8','#f472b6'], borderWidth:0, hoverOffset:8 }]
            }, options:{ responsive:true, cutout:'60%', plugins:{legend:{position:'bottom',labels:{boxWidth:10,padding:14}}} }});
        }

        if (mod === MODULES.ACADEMY) {
            const c1 = document.getElementById('chart-enrollment');
            if (c1) new Chart(c1, { type:'line', data:{
                labels: charts.enrollment.labels,
                datasets:[{ label:_t('Students','الطلاب'), data:charts.enrollment.data, borderColor:'#a78bfa', backgroundColor:'rgba(167,139,250,0.12)', tension:0.4, fill:true, pointRadius:5, pointBackgroundColor:'#a78bfa' }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            const c2 = document.getElementById('chart-edu-revenue');
            if (c2) new Chart(c2, { type:'bar', data:{
                labels: charts.revenue.labels,
                datasets:[{ label:_t('Revenue K EGP','الإيرادات ألف ج.م'), data:charts.revenue.data, backgroundColor:'rgba(167,139,250,0.7)', borderRadius:8, borderSkipped:false }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            const c3 = document.getElementById('chart-grades');
            if (c3) new Chart(c3, { type:'bar', data:{
                labels: charts.grades.labels,
                datasets:[{ label:_t('Students','الطلاب'), data:charts.grades.data, backgroundColor:['#a78bfa','#818cf8','#38bdf8','#34d399','#fb923c','#f472b6'], borderRadius:8, borderSkipped:false }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:gridColor}} } }});

            const c4 = document.getElementById('chart-edu-attendance');
            if (c4) new Chart(c4, { type:'line', data:{
                labels: charts.attendance.labels,
                datasets:[{ label:_t('Attendance %','نسبة الحضور'), data:charts.attendance.data, borderColor:'#34d399', backgroundColor:'rgba(52,211,153,0.1)', tension:0.4, fill:true, pointRadius:5, pointBackgroundColor:'#34d399' }]
            }, options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{min:80, max:100, grid:{color:gridColor}} } }});
        }
    }, 80);
}
