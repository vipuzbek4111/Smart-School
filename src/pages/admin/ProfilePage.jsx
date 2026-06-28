import { Link } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import { useNavigate } from "react-router-dom";

const menuItems = [
  { icon: "fa-building-columns", label: "Maktab ma'lumotlari", desc: "Nomi, manzil, aloqa ma'lumotlari" },
  { icon: "fa-user-shield", label: "Foydalanuvchi ruxsatlari", desc: "Rollar va kirish darajalari" },
  { icon: "fa-bell", label: "Bildirishnoma sozlamalari", desc: "Email va push xabarlar" },
  { icon: "fa-database", label: "Zaxira nusxa va eksport", desc: "Ma'lumotlar bazasi sozlamalari" },
  { icon: "fa-shield-halved", label: "Xavfsizlik", desc: "Parol va kirish jurnali" },
];

export default function AdminProfilePage() {

  const navigate = useNavigate();

  return (
    <AdminLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
          AD
        </div>
        <span className="flex-1 text-sm font-bold text-blue-600 dark:text-blue-400">SMART SCHOOL</span>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
      </div>

      {/* Profile header */}
      <div className="flex flex-col items-center text-center mb-5">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-extrabold text-2xl mb-3">
          AD
        </div>
        <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">Aziz Davronov</h1>
        <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">Bosh administrator</p>
        <p className="text-xs text-slate-400 mt-1">Maktab ID: ADM-0001 • SMART SCHOOL</p>
      </div>

      {/* Contact */}
      <div className="flex gap-2 mb-5">
        <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-center">
          <i className="fa-solid fa-envelope text-blue-600 dark:text-blue-400 mb-1.5 block"></i>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">admin@smartschool.uz</p>
        </div>
        <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-center">
          <i className="fa-solid fa-phone text-blue-600 dark:text-blue-400 mb-1.5 block"></i>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">+998 90 123 4567</p>
        </div>
      </div>

      {/* Summary banner */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-4 mb-5 text-white flex items-center gap-4 shadow-lg shadow-blue-600/20">
        <div className="text-3xl font-extrabold">1,240</div>
        <div className="flex-1">
          <p className="text-sm font-bold">Boshqarilayotgan o'quvchilar</p>
          <p className="text-xs opacity-80">86 o'qituvchi • 42 faol sinf</p>
        </div>
        <i className="fa-solid fa-shield-halved text-xl opacity-70"></i>
      </div>

      {/* Menu */}
      <div className="flex flex-col gap-2.5 mb-5">
        {menuItems.map((m, i) => (
          <button
            key={i}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex items-center gap-3 hover:border-blue-300 dark:hover:border-blue-700 transition-colors text-left"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <i className={`fa-solid ${m.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{m.label}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{m.desc}</p>
            </div>
            <i className="fa-solid fa-chevron-right text-xs text-slate-300 dark:text-slate-600"></i>
          </button>
        ))}
      </div>

      {/* Logout */}
      <Link
        to="/"
        className="w-full border border-red-200 dark:border-red-900 text-red-500 rounded-xl py-3 flex items-center justify-center gap-2 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
      >
        <i className="fa-solid fa-arrow-right-from-bracket"></i>
        Chiqish
      </Link>
    </AdminLayout>
  );
}
