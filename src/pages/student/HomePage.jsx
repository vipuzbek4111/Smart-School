import { Link } from "react-router-dom";
import StudentLayout from "../../components/StudentLayout";
import { useApp, translations } from "../../context/AppContext";

const news = [
  {
    title: "Yangi STEAM laboratoriyasi ochiladi",
    desc: "Texnologiya bo'limi haftaga tayyor bo'ladi",
    icon: "fa-flask",
    color: "from-cyan-600 to-teal-700",
  },
  {
    title: "Bahorgi sport musobaqalari",
    desc: "Ro'yxatdan o'tish ochiq",
    icon: "fa-trophy",
    color: "from-amber-500 to-orange-600",
  },
];

const events = [
  { day: "18", month: "OKT", title: "Yakuniy nazorat - Matematika", desc: "1-dars, 09:00", color: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
  { day: "21", month: "OKT", title: "Ota-onalar yig'ilishi", desc: "Aktiv zal, 16:00", color: "bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  { day: "25", month: "OKT", title: "Madaniyat festivali", desc: "Markaziy hovli, 10:00", color: "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400" },
];

export default function HomePage() {
  const { lang } = useApp();
  const t = translations[lang];

  const quickStats = [
    { label: t.todayClasses, value: "5", icon: "fa-chalkboard-user", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-950" },
    { label: t.newTasks, value: "3", icon: "fa-clipboard-list", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-950" },
  ];

  return (
    <StudentLayout>
      {/* Welcome banner */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-5 text-white mb-5 shadow-lg shadow-blue-600/20">
        <p className="text-sm opacity-80 mb-1">{t.greetingStudent} 👋</p>
        <h1 className="text-xl font-extrabold mb-1">Aziza Karimova</h1>
        <p className="text-sm opacity-90 mb-4">10-B sinf • {t.todayLessons.replace("{n}", "5")}</p>
        <div className="flex gap-2">
          <Link
            to="/student/attendance"
            className="flex-1 text-center bg-white/15 hover:bg-white/25 backdrop-blur rounded-lg py-2 text-sm font-semibold transition-colors"
          >
            <i className="fa-solid fa-calendar-days mr-1.5"></i>
            {t.schedule}
          </Link>
          <Link
            to="/student/grades"
            className="flex-1 text-center bg-white text-blue-600 hover:bg-blue-50 rounded-lg py-2 text-sm font-semibold transition-colors"
          >
            <i className="fa-solid fa-chart-simple mr-1.5"></i>
            {t.grades}
          </Link>
        </div>
      </div>

      {/* Campus News */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">{t.announcements}</h2>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">{t.viewAll}</button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1 mb-5 -mx-1 px-1 scrollbar-hide">
        {news.map((n, i) => (
          <div key={i} className="min-w-[220px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className={`h-24 bg-gradient-to-br ${n.color} flex items-center justify-center`}>
              <i className={`fa-solid ${n.icon} text-3xl text-white/80`}></i>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900">
              <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{n.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {quickStats.map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center ${s.color} mb-2`}>
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Smart Analytics */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-5 flex items-center gap-3">
        <div className="flex-1">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{t.smartAnalysis}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {t.smartAnalysisDesc}
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 text-lg shrink-0">
          <i className="fa-solid fa-chart-line"></i>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">{t.upcomingEvents}</h2>
      </div>
      <div className="flex flex-col gap-2.5 mb-5">
        {events.map((e, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-11 h-11 rounded-lg ${e.color} flex flex-col items-center justify-center shrink-0`}>
              <span className="text-sm font-extrabold leading-none">{e.day}</span>
              <span className="text-[9px] font-semibold leading-none mt-0.5">{e.month}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{e.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{e.desc}</p>
            </div>
            <i className="fa-solid fa-chevron-right text-xs text-slate-300 dark:text-slate-600"></i>
          </div>
        ))}
      </div>

      {/* Quick Access Cards */}
      <div className="flex flex-col gap-3">
        <Link
          to="/student/grades"
          className="bg-white dark:bg-slate-900 border-l-4 border-blue-600 border-y border-r border-slate-200 dark:border-slate-700 rounded-xl p-4 flex items-center gap-3 hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <i className="fa-solid fa-chart-pie"></i>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{t.gradesAnalysis}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.gradesAnalysisDesc}</p>
          </div>
        </Link>
        <Link
          to="/student/attendance"
          className="bg-white dark:bg-slate-900 border-l-4 border-violet-600 border-y border-r border-slate-200 dark:border-slate-700 rounded-xl p-4 flex items-center gap-3 hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-violet-50 dark:bg-violet-950 flex items-center justify-center text-violet-600 dark:text-violet-400">
            <i className="fa-solid fa-calendar-check"></i>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{t.attendance}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.monthlyAttendance}</p>
          </div>
        </Link>
      </div>
    </StudentLayout>
  );
}
