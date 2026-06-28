import StudentLayout from "../../components/StudentLayout";
import { Link } from 'react-router-dom';
import { useApp, translations } from "../../context/AppContext";

const schedule = [
  { time: "09:00", period: "1-dars", subject: "Algebra", room: "204-xona • A. Yusupova", icon: "fa-square-root-variable", color: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
  { time: "10:45", period: "2-dars", subject: "Kvant fizikasi", room: "Lab 3 • B. Tursunov", icon: "fa-atom", color: "bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
];

const recentGrades = [
  { subject: "Adabiyot insho", time: "2 kun oldin", grade: "A+", score: "95/100", icon: "fa-book-open", color: "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400" },
  { subject: "Organik kimyo", time: "Kecha", grade: "B+", score: "88/100", icon: "fa-flask", color: "bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400" },
];

const achievements = [
  { icon: "fa-medal", label: "TOP 5%", color: "bg-amber-100 dark:bg-amber-950 text-amber-500" },
  { icon: "fa-fire", label: "30 kun faol", color: "bg-blue-100 dark:bg-blue-950 text-blue-500" },
  { icon: "fa-bullseye", label: "Maqsadga erishdi", color: "bg-emerald-100 dark:bg-emerald-950 text-emerald-500" },
];

export default function ProfilePage() {
  const { lang } = useApp();
  const t = translations[lang];

  return (
    <StudentLayout>
      {/* Profile header */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-extrabold text-xl shrink-0">
          AK
        </div>
        <div>
          <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">Aziza Karimova</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">10-B sinf • ID: STU-2025-0142</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">GPA</span>
            <i className="fa-solid fa-chart-line text-blue-600 dark:text-blue-400 text-xs"></i>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">4.6</p>
          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: "92%" }}></div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.attendance}</span>
            <i className="fa-solid fa-calendar-check text-emerald-500 text-xs"></i>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">96%</p>
          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "96%" }}></div>
          </div>
        </div>
      </div>

      {/* Performance Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 p-4 mb-5 text-white flex items-center gap-4 shadow-lg shadow-violet-600/20">
        <div className="text-3xl font-extrabold">92%</div>
        <div className="flex-1">
          <p className="text-sm font-bold">{t.semesterResult}</p>
          <p className="text-xs opacity-80">{t.semesterGrowth}</p>
        </div>
        <i className="fa-solid fa-arrow-trend-up text-xl opacity-70"></i>
      </div>

      {/* Today's Schedule */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">{t.todaySchedule}</h2>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">{t.viewAll}</button>
      </div>
      <div className="flex flex-col gap-2.5 mb-5">
        {schedule.map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className="text-center shrink-0 w-12">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">{s.time}</p>
              <p className="text-[10px] text-slate-400">{s.period}</p>
            </div>
            <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center shrink-0`}>
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{s.subject}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{s.room}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Grades */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">{t.recentGrades}</h2>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">{t.viewAll}</button>
      </div>
      <div className="flex flex-col gap-2.5 mb-5">
        {recentGrades.map((g, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${g.color} flex items-center justify-center shrink-0`}>
              <i className={`fa-solid ${g.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{g.subject}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{g.time}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-extrabold text-emerald-500">{g.grade}</p>
              <p className="text-[10px] text-slate-400">{g.score}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-3">{t.achievements}</h2>
      <div className="grid grid-cols-3 gap-3">
        {achievements.map((a, i) => (
          <div key={i} className="flex flex-col items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl py-4">
            <div className={`w-11 h-11 rounded-full ${a.color} flex items-center justify-center text-lg`}>
              <i className={`fa-solid ${a.icon}`}></i>
            </div>
            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 text-center px-1">{a.label}</p>
          </div>
        ))}
      </div>

      <Link
        to="/"
        className="mt-5 w-full border border-red-200 dark:border-red-900 text-red-500 rounded-xl py-3 flex items-center justify-center gap-2 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
      >
        <i className="fa-solid fa-arrow-right-from-bracket"></i>
        {t.logout}
      </Link>
    </StudentLayout>
  );
}
