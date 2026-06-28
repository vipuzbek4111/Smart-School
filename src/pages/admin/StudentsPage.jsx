import { useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { useApp, translations } from "../../context/AppContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { INITIAL_STUDENTS, randomColor, getInitials, generateId } from "../../data/initialData";

const PAGE_SIZE = 6;
const GRADES = ["9-A", "9-B", "10-A", "10-B", "11-A", "11-B", "12-A", "12-C"];
const EMPTY_FORM = { name: "", email: "", grade: "9-A", phone: "" };

export default function StudentsPage() {
  const { lang } = useApp();
  const t = translations[lang];

  const [students, setStudents] = useLocalStorage("ss_students", INITIAL_STUDENTS);
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState(t.all);
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.id.toLowerCase().includes(search.toLowerCase());
    const matchGrade = gradeFilter === t.all || s.grade === gradeFilter;
    return matchSearch && matchGrade;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function openAdd() { setForm(EMPTY_FORM); setModal("add"); }
  function openEdit(s) { setForm({ name: s.name, email: s.email, grade: s.grade, phone: s.phone || "" }); setEditId(s.id); setModal("edit"); }
  function closeModal() { setModal(null); setForm(EMPTY_FORM); setEditId(null); }

  function handleSave() {
    if (!form.name.trim() || !form.email.trim()) return;
    if (modal === "add") {
      const newStudent = { id: generateId("STU"), name: form.name.trim(), email: form.email.trim(), grade: form.grade, phone: form.phone.trim(), initials: getInitials(form.name), color: randomColor() };
      setStudents([newStudent, ...students]);
    } else {
      setStudents(students.map((s) => s.id === editId ? { ...s, name: form.name.trim(), email: form.email.trim(), grade: form.grade, phone: form.phone.trim(), initials: getInitials(form.name) } : s));
    }
    setPage(1);
    closeModal();
  }

  function handleDelete(id) { setStudents(students.filter((s) => s.id !== id)); setDeleteConfirm(null); setPage(1); }

  return (
    <AdminLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">AD</div>
        <span className="flex-1 text-sm font-bold text-blue-600 dark:text-blue-400">SMART SCHOOL</span>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
      </div>

      <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">{t.manageStudents}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        {t.totalJami}: <span className="font-bold text-slate-900 dark:text-white">{students.length}</span> {t.students.toLowerCase()}
      </p>

      {/* Add button */}
      <button onClick={openAdd} className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl py-3 mb-4 flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-blue-600/20 hover:opacity-90 transition-opacity">
        <i className="fa-solid fa-user-plus"></i>
        {t.addNewStudent}
      </button>

      {/* Search */}
      <div className="relative mb-3">
        <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
        <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder={t.searchStudent}
          className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition-all" />
      </div>

      {/* Grade filter */}
      <div className="flex gap-2 mb-4">
        <select value={gradeFilter} onChange={(e) => { setGradeFilter(e.target.value); setPage(1); }}
          className="flex-1 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm px-3 py-2.5 focus:outline-none focus:border-blue-600">
          <option>{t.all}</option>
          {GRADES.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>

      {/* Students list */}
      <div className="flex flex-col gap-2.5 mb-4">
        {paginated.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <i className="fa-regular fa-face-sad-tear text-3xl mb-2 block"></i>
            <p className="text-sm">{t.noData}</p>
          </div>
        ) : paginated.map((s) => (
          <div key={s.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${s.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>{s.initials}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{s.name}</p>
              <p className="text-xs text-slate-400 truncate">{s.email}</p>
              <p className="text-[11px] text-slate-400">{s.id}</p>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg shrink-0">{s.grade}</span>
            <button onClick={() => openEdit(s)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-blue-600 hover:border-blue-500 transition-colors flex items-center justify-center shrink-0">
              <i className="fa-solid fa-pen text-xs"></i>
            </button>
            <button onClick={() => setDeleteConfirm(s.id)} className="w-8 h-8 rounded-lg border border-red-200 dark:border-red-900 text-red-400 hover:text-red-600 hover:border-red-500 transition-colors flex items-center justify-center shrink-0">
              <i className="fa-solid fa-trash text-xs"></i>
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-slate-400">{(page-1)*PAGE_SIZE+1}-{Math.min(page*PAGE_SIZE, filtered.length)} / {filtered.length}</p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 disabled:opacity-40">
              <i className="fa-solid fa-chevron-left text-[10px]"></i>
            </button>
            {Array.from({length: totalPages}, (_, i) => i+1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`w-7 h-7 rounded-md text-xs font-bold flex items-center justify-center ${p===page ? "bg-blue-600 text-white" : "text-slate-500 dark:text-slate-400"}`}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 disabled:opacity-40">
              <i className="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
          </div>
        </div>
      )}

      {/* ADD/EDIT MODAL */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={closeModal}>
          <div className="bg-white dark:bg-slate-900 rounded-t-3xl w-full max-w-md p-6 pb-8 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                {modal === "add" ? t.addNewStudent : t.edit}
              </h2>
              <button onClick={closeModal} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="flex flex-col gap-3 mb-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.fullNameLabel} *</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ism Familiya"
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.emailLabel} *</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@smartschool.uz"
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.classes}</label>
                <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600">
                  {GRADES.map((g) => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">{t.phoneLabel}</label>
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+998 90 000 0000"
                  className="w-full px-3 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 transition-all" />
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl py-3 text-sm font-semibold">{t.cancel}</button>
              <button onClick={handleSave} disabled={!form.name.trim() || !form.email.trim()} className="flex-1 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl py-3 text-sm font-bold disabled:opacity-50 hover:opacity-90 transition-opacity">
                {modal === "add" ? t.add : t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4" onClick={() => setDeleteConfirm(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950 flex items-center justify-center text-red-500 text-xl mx-auto mb-3">
              <i className="fa-solid fa-trash"></i>
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white text-center mb-1">
              {lang === "UZB" ? "O'chirishni tasdiqlang" : lang === "РУС" ? "Подтвердите удаление" : "Confirm Deletion"}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-5">
              {lang === "UZB" ? "Bu o'quvchi ma'lumotlari butunlay o'chib ketadi." : lang === "РУС" ? "Данные этого ученика будут полностью удалены." : "This student's data will be permanently deleted."}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300">{t.cancel}</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 bg-red-500 text-white rounded-xl py-2.5 text-sm font-bold hover:opacity-90">{t.delete}</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
