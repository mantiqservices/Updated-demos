// ─── ACTIONS ──────────────────────────────────────────────────────────────────
function setLanguage(l) { state.language=l; document.body.dir=l==='ar'?'rtl':'ltr'; render(); }
function setModule(m) {
    state.module=m; state.page='dashboard'; state.isMobileMenuOpen=false;
    state.addLeadMode=false; state.openLeadId=null;
    state.showTourInvite = (m !== MODULES.LANDING);
    tourState = { active:false, stepIndex:0, mod:m };
    // Reset Academy sub-state
    if (state.edu) { state.edu.viewingStudentId=null; state.edu.viewingTeacherId=null; state.edu.searchQuery=''; state.edu.gradeFilter='All'; state.edu.cfTypeFilter='All'; state.edu.cfCatFilter='All'; state.edu.tempAttendance={}; }
    render(); window.scrollTo({top:0,behavior:'smooth'});
}
function setPage(p) { state.page=p; state.isMobileMenuOpen=false; state.addLeadMode=false; state.openLeadId=null; if(state.edu){state.edu.viewingStudentId=null;state.edu.viewingTeacherId=null;state.edu.searchQuery='';state.edu.gradeFilter='All';state.edu.cfTypeFilter='All';state.edu.cfCatFilter='All';state.edu.tempAttendance={};} render(); }
function toggleDarkMode() { state.darkMode=!state.darkMode; document.documentElement.classList.toggle('dark',state.darkMode); render(); }
function toggleMobileMenu() { state.isMobileMenuOpen=!state.isMobileMenuOpen; render(); }
function setAnalyticsTab(t) { state.analyticsTab=t; renderCharts(); }

function handleAddData(e) {
    if(e) e.preventDefault();
    const form = document.getElementById('add-record-form');
    const formData = new FormData(form);
    const newRecord = {};
    formData.forEach((value,key)=>{ newRecord[key]=value||"-"; });
    state.data[state.module][state.page].unshift(newRecord);
    pushNotify(_t("Data synchronized with MANTIQ successfully.","تم حفظ البيانات في مانتيك بنجاح"));
    state.isModalOpen=false;
    render();
}

function handleDelete(idx) {
    state.data[state.module][state.page].splice(idx,1);
    pushNotify(_t("Record purged from database.","تم حذف السجل من القاعدة"));
    render();
}
