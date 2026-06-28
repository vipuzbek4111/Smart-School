import { useState } from "react";
import { useApp, translations } from '../../context/AppContext';
import AdminLayout from "../../components/AdminLayout";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { INITIAL_TEACHERS, randomColor, getInitials, generateId } from "../../data/initialData";

const PAGE_SIZE = 4;
const SUBJECTS = ["Matematika","Fizika","Kimyo","Biologiya","Tarix","Geografiya","Adabiyot","Ingliz tili","Informatika","Jismoniy tarbiya","Musiqa","Tasviriy san'at"];
const TYPES = ["Sinflar rahbari","Fan o'qituvchisi","Laboratoriya o'qituvchisi","Metodist"];
const EMPTY_FORM = { name:"", subject:"Matematika", type:"Fan o'qituvchisi", email:"", phone:"", teaching:false, classInfo:"", officeInfo:"" };

export default function TeachersPage() {
  const [teachers, setTeachers] = useLocalStorage("ss_teachers", INITIAL_TEACHERS);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { lang } = useApp();
  const t = translations[lang];

  const filtered = teachers.filter(tc =>
    tc.name.toLowerCase().includes(search.toLowerCase()) ||
    tc.subject.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  function openAdd() { setForm(EMPTY_FORM); setModal("add"); }
  function openEdit(tc) {
    setForm({ name:tc.name, subject:tc.subject, type:tc.type||"Fan o'qituvchisi", email:tc.email, phone:tc.phone, teaching:tc.teaching, classInfo:tc.classInfo||"", officeInfo:tc.officeInfo||"" });
    setEditId(tc.id); setModal("edit");
  }
  function closeModal() { setModal(null); setEditId(null); }

  function handleSave() {
    if (!form.name.trim() || !form.email.trim()) return;
    if (modal === "add") {
      setTeachers([{
        id: generateId("TCH"),
        name: form.name.trim(),
        subject: form.subject,
        type: `${form.subject.toUpperCase()} — ${form.type.toUpperCase()}`,
        email: form.email.trim(),
        phone: form.phone.trim(),
        teaching: form.teaching,
        classInfo: form.classInfo.trim(),
        officeInfo: form.officeInfo.trim(),
        lastLogin: t.lang === "ENG" ? "Never logged in" : "Hali kirmagan",
        initials: getInitials(form.name),
        color: randomColor(),
      }, ...teachers]);
    } else {
      setTeachers(teachers.map(tc =>
        tc.id === editId
          ? { ...tc, name:form.name.trim(), subject:form.subject, type:`${form.subject.toUpperCase()} — ${form.type.toUpperCase()}`, email:form.email.trim(), phone:form.phone.trim(), teaching:form.teaching, classInfo:form.classInfo.trim(), officeInfo:form.officeInfo.trim(), initials:getInitials(form.name) }
          : tc
      ));
    }
    setPage(1); closeModal();
  }

  function handleDelete(id) { setTeachers(teachers.filter(tc=>tc.id!==id)); setDeleteConfirm(null); setPage(1); }

  return (
    <AdminLayout>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">AD</div>
        <span className="flex-1 text-sm font-bold text-blue-600 dark:text-blue-400">SMART SCHOOL</span>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
      </div>

      <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">{t.teachers}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        {t.totalJami}: <span className="font-bold text-slate-900 dark:text-white">{teachers.length}</span> {t.teachers.toLowerCase()} •
        <span className="text-emerald-500 font-bold"> {teachers.filter(tc=>tc.teaching).length} {t.teachingNowCount.toLowerCase()}</span>
      </p>

      {/* Search */}
      <div className="relative mb-3">
        <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
        <input type="text" value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}
          placeholder={t.searchTeacher}
          className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition-all" />
      </div>

      <button onClick={openAdd} className="w-full border-2 border-dashed border-blue-300 dark:border-blue-800 rounded-xl py-3 mb-5 flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors">
        <i className="fa-solid fa-circle-plus"></i>
        <span className="text-sm font-bold">{t.addNewStudent.replace(t.students || "", t.teachers)}</span>
      </button>

      {/* Teacher cards */}
      <div className="flex flex-col gap-3 mb-4">
        {paginated.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <i className="fa-regular fa-face-sad-tear text-3xl mb-2 block"></i>
            <p className="text-sm">{t.notFoundTeacher}</p>
          </div>
        ) : paginated.map(tc => (
          <div key={tc.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="relative shrink-0">
                <div className={`w-12 h-12 rounded-full ${tc.color} flex items-center justify-center text-white font-bold text-sm`}>{tc.initials}</div>
                <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-slate-900 ${tc.teaching ? "bg-emerald-500" : "bg-violet-500"}`}></span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{tc.name}</p>
                <p className="text-[11px] font-bold text-blue-600 dark:text-blue-400 tracking-wide">{tc.type}</p>
              </div>
              <div className="flex gap-1.5">
                <button onClick={()=>openEdit(tc)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-blue-600 hover:border-blue-500 transition-colors flex items-center justify-center">
                  <i className="fa-solid fa-pen text-xs"></i>
                </button>
                <button onClick={()=>setDeleteConfirm(tc.id)} className="w-8 h-8 rounded-lg border border-red-200 dark:border-red-900 text-red-400 hover:text-red-600 transition-colors flex items-center justify-center">
                  <i className="fa-solid fa-trash text-xs"></i>
                </button>
              </div>
            </div>

            <div className="text-xs space-y-1.5 mb-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5"><i className="fa-regular fa-circle-dot"></i>{t.teachingStatus}</span>
                <div className="text-right">
                  {tc.teaching
                    ? <><span className="font-bold text-emerald-500">{t.teachingNowStatus}</span><p className="text-[11px] text-slate-400">{tc.classInfo}</p></>
                    : <><span className="font-bold text-violet-500">{t.free}</span><p className="text-[11px] text-slate-400">{tc.officeInfo}</p></>
                  }
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5"><i className="fa-regular fa-clock"></i>{t.lastLogin}</span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">{tc.lastLogin}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-slate-400">{(page-1)*PAGE_SIZE+1}-{Math.min(page*PAGE_SIZE,filtered.length)} / {filtered.length}</p>
          <div className="flex items-center gap-1">
            <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 text-slate-400 disabled:opacity-40 flex items-center justify-center">
              <i className="fa-solid fa-chevron-left text-[10px]"></i>
            </button>
            {Array.from({length:totalPages},(_,i)=>i+1).map(n=>(
              <button key={n} onClick={()=>setPage(n)} className={`w-7 h-7 rounded-md text-xs font-bold flex items-center justify-center ${n===page?"bg-blue-600 text-white":"text-slate-500 dark:text-slate-400"}`}>{n}</button>
            ))}
            <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 text-slate-400 disabled:opacity-40 flex items-center justify-center">
              <i className="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
          </div>
        </div>
      )}

      {/* MODAL */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={closeModal}>
          <div className="bg-white dark:bg-slate-900 rounded-t-3xl w-full max-w-md p-6 pb-8 max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                {modal==="add" ? t.addNewParent.replace(t.parents || "", t.teachers) : t.edit}
              </h2>
              <button onClick={closeModal} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="flex flex-col gap-3 mb-5">
              {[
                {label:t.fullName2, field:"name", type:"text", placeholder:"Ism Familiya"},
                {label:t.emailReq, field:"email", type:"email", placeholder:"email@smartschool.uz"},
                {label:t.phone, field:"phone", type:"tel", placeholder:"+998 90 000 0000"},
              ].map(f=>(
                <div key={f.field}>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{f.label}</label>
                  <input type={f.type} value={form[f.field]} onChange={e=>setForm({...form,[f.field]:e.target.value})} placeholder={f.placeholder}
                    className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.subject}</label>
                <select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600">
                  {SUBJECTS.map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.position}</label>
                <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600">
                  {TYPES.map(tp=><option key={tp}>{tp}</option>)}
                </select>
              </div>
              <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800 rounded-lg px-3 py-2.5">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.teaching}</label>
                <button onClick={()=>setForm({...form,teaching:!form.teaching})}
                  className={`w-11 h-6 rounded-full transition-colors ${form.teaching ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"} flex items-center ${form.teaching ? "justify-end" : "justify-start"} px-0.5`}>
                  <span className="w-5 h-5 bg-white rounded-full shadow-sm"></span>
                </button>
              </div>
              {form.teaching ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.classAndRoom}</label>
                  <input type="text" value={form.classInfo} onChange={e=>setForm({...form,classInfo:e.target.value})} placeholder="masalan: 9-A sinf • 305-xona"
                    className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.notTeaching}</label>
                  <input type="text" value={form.officeInfo} onChange={e=>setForm({...form,officeInfo:e.target.value})} placeholder="masalan: Ish vaqti: 14:00"
                    className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl py-3 text-sm font-semibold">{t.cancel}</button>
              <button onClick={handleSave} disabled={!form.name.trim()||!form.email.trim()} className="flex-1 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl py-3 text-sm font-bold disabled:opacity-50 hover:opacity-90">
                {modal==="add" ? t.add : t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4" onClick={()=>setDeleteConfirm(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 w-full max-w-sm" onClick={e=>e.stopPropagation()}>
            <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950 flex items-center justify-center text-red-500 text-xl mx-auto mb-3">
              <i className="fa-solid fa-trash"></i>
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white text-center mb-1">{t.confirmDelete}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-5">{t.confirmDeleteTeacher}</p>
            <div className="flex gap-3">
              <button onClick={()=>setDeleteConfirm(null)} className="flex-1 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300">{t.cancel}</button>
              <button onClick={()=>handleDelete(deleteConfirm)} className="flex-1 bg-red-500 text-white rounded-xl py-2.5 text-sm font-bold">{t.delete}</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
