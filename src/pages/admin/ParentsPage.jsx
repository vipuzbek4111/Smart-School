import { useState } from "react";
import { useApp, translations } from '../../context/AppContext';
import AdminLayout from "../../components/AdminLayout";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { INITIAL_PARENTS, randomColor, getInitials, generateId } from "../../data/initialData";

const PAGE_SIZE = 5;
const ROLES = ["Ona", "Ota", "Vasiy"];
const EMPTY_FORM = { name: "", role: "Ona", phone: "", email: "" };

export default function ParentsPage() {
  const [parents, setParents] = useLocalStorage("ss_parents", INITIAL_PARENTS);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { lang } = useApp();
  const t = translations[lang];

  const filtered = parents.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function openAdd() { setForm(EMPTY_FORM); setModal("add"); }
  function openEdit(p) {
    setForm({ name: p.name, role: p.role, phone: p.phone, email: p.email });
    setEditId(p.id); setModal("edit");
  }
  function closeModal() { setModal(null); setForm(EMPTY_FORM); setEditId(null); }

  function handleSave() {
    if (!form.name.trim() || !form.email.trim()) return;
    if (modal === "add") {
      setParents([{
        id: generateId("PAR"),
        name: form.name.trim(),
        role: form.role,
        phone: form.phone.trim(),
        email: form.email.trim(),
        lastLogin: t.lang === "ENG" ? "Never logged in" : "Hali kirmagan",
        initials: getInitials(form.name),
        color: randomColor(),
        linkedStudents: [],
      }, ...parents]);
    } else {
      setParents(parents.map((p) =>
        p.id === editId
          ? { ...p, name: form.name.trim(), role: form.role, phone: form.phone.trim(), email: form.email.trim(), initials: getInitials(form.name) }
          : p
      ));
    }
    setPage(1); closeModal();
  }

  function handleDelete(id) { setParents(parents.filter((p) => p.id !== id)); setDeleteConfirm(null); setPage(1); }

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

      <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">{t.parents}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        {t.totalJami}: <span className="font-bold text-slate-900 dark:text-white">{parents.length}</span> {t.parents.toLowerCase()}
      </p>

      {/* Search + Add */}
      <div className="relative mb-3">
        <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
        <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder={t.searchParent}
          className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition-all" />
      </div>
      <button onClick={openAdd} className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl py-3 mb-5 flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-blue-600/20 hover:opacity-90 transition-opacity">
        <i className="fa-solid fa-user-plus"></i>
        {t.addNewParent}
      </button>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {[
          { label: t.total, value: parents.length, icon: "fa-people-roof", color: "text-blue-500" },
          { label: t.activeAccounts, value: parents.filter(p => !p.lastLogin.includes("Hali") && !p.lastLogin.includes("Never")).length, icon: "fa-right-to-bracket", color: "text-emerald-500" },
        ].map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-bold text-slate-400 tracking-wide">{s.label}</p>
              <i className={`fa-solid ${s.icon} ${s.color} text-sm`}></i>
            </div>
            <p className="text-xl font-extrabold text-slate-900 dark:text-white">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table header */}
      <div className="flex items-center justify-between px-1 mb-2">
        <span className="text-[11px] font-bold text-slate-400 tracking-wide">{t.parentProfile}</span>
        <span className="text-[11px] font-bold text-slate-400 tracking-wide">{t.lastLogin.toUpperCase()}</span>
      </div>

      <div className="flex flex-col gap-2.5 mb-4">
        {paginated.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <i className="fa-regular fa-face-sad-tear text-3xl mb-2 block"></i>
            <p className="text-sm">{t.notFoundParent}</p>
          </div>
        ) : paginated.map((p) => (
          <div key={p.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${p.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
              {p.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{p.name}</p>
              <p className="text-xs text-slate-400">{p.role}</p>
              <p className="text-[11px] text-slate-400 truncate"><i className="fa-solid fa-envelope text-[9px] mr-1"></i>{p.email}</p>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 text-right whitespace-nowrap">{p.lastLogin}</span>
              <div className="flex gap-1.5">
                <button onClick={() => openEdit(p)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-blue-600 hover:border-blue-500 transition-colors flex items-center justify-center">
                  <i className="fa-solid fa-pen text-xs"></i>
                </button>
                <button onClick={() => setDeleteConfirm(p.id)} className="w-8 h-8 rounded-lg border border-red-200 dark:border-red-900 text-red-400 hover:text-red-600 transition-colors flex items-center justify-center">
                  <i className="fa-solid fa-trash text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-slate-400">{(page-1)*PAGE_SIZE+1}-{Math.min(page*PAGE_SIZE, filtered.length)} / {filtered.length}</p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 text-slate-400 disabled:opacity-40 flex items-center justify-center">
              <i className="fa-solid fa-chevron-left text-[10px]"></i>
            </button>
            {Array.from({length:totalPages},(_,i)=>i+1).map(n=>(
              <button key={n} onClick={()=>setPage(n)} className={`w-7 h-7 rounded-md text-xs font-bold flex items-center justify-center ${n===page?"bg-blue-600 text-white":"text-slate-500 dark:text-slate-400"}`}>{n}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 text-slate-400 disabled:opacity-40 flex items-center justify-center">
              <i className="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
          </div>
        </div>
      )}

      {/* MODAL */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={closeModal}>
          <div className="bg-white dark:bg-slate-900 rounded-t-3xl w-full max-w-md p-6 pb-8" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                {modal==="add" ? t.addNewParent : t.edit}
              </h2>
              <button onClick={closeModal} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="flex flex-col gap-3 mb-5">
              {[
                {label:t.fullName2, field:"name", type:"text", placeholder:"Ism Familiya"},
                {label:t.emailReq, field:"email", type:"email", placeholder:"email@example.com"},
                {label:t.phone, field:"phone", type:"tel", placeholder:"+998 90 000 0000"},
              ].map(f=>(
                <div key={f.field}>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{f.label}</label>
                  <input type={f.type} value={form[f.field]} onChange={e=>setForm({...form,[f.field]:e.target.value})}
                    placeholder={f.placeholder}
                    className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.role}</label>
                <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600">
                  {ROLES.map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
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

      {/* DELETE CONFIRM */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4" onClick={()=>setDeleteConfirm(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 w-full max-w-sm" onClick={e=>e.stopPropagation()}>
            <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950 flex items-center justify-center text-red-500 text-xl mx-auto mb-3">
              <i className="fa-solid fa-trash"></i>
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white text-center mb-1">{t.confirmDelete}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-5">{t.confirmDeleteParent}</p>
            <div className="flex gap-3">
              <button onClick={()=>setDeleteConfirm(null)} className="flex-1 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300">{t.cancel}</button>
              <button onClick={()=>handleDelete(deleteConfirm)} className="flex-1 bg-red-500 text-white rounded-xl py-2.5 text-sm font-bold hover:opacity-90">{t.delete}</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
