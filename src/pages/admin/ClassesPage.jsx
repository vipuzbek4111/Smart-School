import { useApp, translations } from '../../context/AppContext';
import { useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { INITIAL_CLASSES, generateId } from "../../data/initialData";

const CLASS_COLORS = ["bg-blue-500","bg-violet-500","bg-emerald-500","bg-rose-500","bg-amber-500","bg-cyan-500"];
const SUBJECTS_LIST = ["Fizika-matematika","Iqtisodiyot","Umumiy","Til va adabiyot","Tabiiy fanlar","Gumanitar"];
const EMPTY_FORM = { name:"", subject:"Umumiy", teacherName:"", teacherSubject:"", capacity:30 };

export default function ClassesPage() {
  const [classes, setClasses] = useLocalStorage("ss_classes", INITIAL_CLASSES);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { lang } = useApp();
  const t = translations[lang];

  const filtered = classes.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.teacherName.toLowerCase().includes(search.toLowerCase())
  );

  const totalStudents = classes.reduce((sum, c) => sum + c.students, 0);
  const totalCapacity = classes.reduce((sum, c) => sum + c.capacity, 0);
  const fillPercent = Math.round((totalStudents / totalCapacity) * 100);

  function openAdd() { setForm(EMPTY_FORM); setModal("add"); }
  function openEdit(c) {
    setForm({ name:c.name, subject:c.subject, teacherName:c.teacherName, teacherSubject:c.teacherSubject, capacity:c.capacity });
    setEditId(c.id); setModal("edit");
  }
  function closeModal() { setModal(null); setEditId(null); }

  function handleSave() {
    if (!form.name.trim()) return;
    if (modal === "add") {
      setClasses([...classes, {
        id: generateId("CLS"),
        name: form.name.trim(),
        subject: form.subject,
        teacherName: form.teacherName.trim(),
        teacherSubject: form.teacherSubject.trim(),
        students: 0,
        capacity: Number(form.capacity),
        color: CLASS_COLORS[Math.floor(Math.random() * CLASS_COLORS.length)],
      }]);
    } else {
      setClasses(classes.map(c =>
        c.id === editId
          ? { ...c, name:form.name.trim(), subject:form.subject, teacherName:form.teacherName.trim(), teacherSubject:form.teacherSubject.trim(), capacity:Number(form.capacity) }
          : c
      ));
    }
    closeModal();
  }

  function handleDelete(id) { setClasses(classes.filter(c=>c.id!==id)); setDeleteConfirm(null); }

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

      <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">{t.classes}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{t.totalJami} <span className="font-bold text-slate-900 dark:text-white">{classes.length}</span> {t.classes.toLowerCase()}</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <p className="text-[11px] font-bold text-slate-400 tracking-wide mb-1">{t.activeClassesCount}</p>
          <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">{classes.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <p className="text-[11px] font-bold text-slate-400 tracking-wide mb-1">{t.totalStudents}</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalStudents}</p>
          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mt-2">
            <div className="h-full bg-emerald-500 rounded-full" style={{width:`${fillPercent}%`}}></div>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">{t.capacity} {fillPercent}%</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-3">
        <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
        <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchClass}
          className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition-all" />
      </div>

      {/* New Class */}
      <button onClick={openAdd} className="w-full border-2 border-dashed border-blue-300 dark:border-blue-800 rounded-2xl py-4 mb-5 flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors">
        <i className="fa-solid fa-circle-plus"></i>
        <span className="text-sm font-bold">{t.addNewClass}</span>
      </button>

      {/* Classes list */}
      <div className="flex flex-col gap-2.5">
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <i className="fa-solid fa-school text-3xl mb-2 block"></i>
            <p className="text-sm">{t.notFoundClass}</p>
          </div>
        ) : filtered.map(c => (
          <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-11 h-11 rounded-lg ${c.color} flex items-center justify-center text-white font-extrabold text-xs shrink-0`}>
              {c.name}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{c.subject}</p>
              <p className="text-xs text-slate-400 truncate">{c.teacherName} • {c.teacherSubject}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">{c.students}/{c.capacity}</p>
              <div className="w-12 h-1 rounded-full bg-slate-100 dark:bg-slate-800 mt-1 overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{width:`${Math.round(c.students/c.capacity*100)}%`}}></div>
              </div>
            </div>
            <button onClick={()=>openEdit(c)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-blue-600 hover:border-blue-500 transition-colors flex items-center justify-center shrink-0">
              <i className="fa-solid fa-pen text-xs"></i>
            </button>
            <button onClick={()=>setDeleteConfirm(c.id)} className="w-8 h-8 rounded-lg border border-red-200 dark:border-red-900 text-red-400 hover:text-red-600 transition-colors flex items-center justify-center shrink-0">
              <i className="fa-solid fa-trash text-xs"></i>
            </button>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center" onClick={closeModal}>
          <div className="bg-white dark:bg-slate-900 rounded-t-3xl w-full max-w-md p-6 pb-8" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                {modal==="add" ? t.addNewClass : t.edit}
              </h2>
              <button onClick={closeModal} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="flex flex-col gap-3 mb-5">
              {[
                {label:t.className2, field:"name", type:"text", placeholder:"masalan: 10-A"},
                {label:t.classTeacher, field:"teacherName", type:"text", placeholder:"Ism Familiya"},
                {label:t.teacherSubject, field:"teacherSubject", type:"text", placeholder:"masalan: Matematika"},
                {label:t.classCapacity, field:"capacity", type:"number", placeholder:"30"},
              ].map(f=>(
                <div key={f.field}>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{f.label}</label>
                  <input type={f.type} value={form[f.field]} onChange={e=>setForm({...form,[f.field]:e.target.value})} placeholder={f.placeholder}
                    className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.direction}</label>
                <select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600">
                  {SUBJECTS_LIST.map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl py-3 text-sm font-semibold">{t.cancel}</button>
              <button onClick={handleSave} disabled={!form.name.trim()} className="flex-1 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl py-3 text-sm font-bold disabled:opacity-50 hover:opacity-90">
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
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-5">{t.confirmDeleteClass}</p>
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
