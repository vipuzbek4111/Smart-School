import { Link } from "react-router-dom";
import TeacherLayout from "./TeacherLayout";
import { useApp, translations } from "../../context/AppContext";

export default function TeacherHomePage() {
  const { lang } = useApp();
  const t = translations[lang];

  const stats = [
    { value: "06", label: t.myClasses, badge: "+3", icon: "fa-chalkboard-user", color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
    { value: "124", label: t.totalFaculty, badge: null, icon: "fa-users", color: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  ];

  const todayClasses = [
    { time: "08:00", period: "AM", subject: "Yuqori matematika", info: "10-A sinf • 302-xona", students: 24, active: true },
    { time: "11:30", period: "AM", subject: "Informatika", info: "10-B sinf • Lab 03", students: 22, active: false },
  ];

  return (
    <TeacherLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
          AY
        </div>
        <span className="flex-1 text-sm font-bold text-blue-600 dark:text-blue-400">SMART SCHOOL</span>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
      </div>

      {/* Greeting */}
      <p className="text-[11px] font-bold text-slate-400 tracking-wide mb-1">DUSHANBA, 24-OKT</p>
      <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">{t.greetingTeacher}, Aziza!</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">{t.teachers} • Maktab ID: 4029</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center`}>
                <i className={`fa-solid ${s.icon}`}></i>
              </div>
              {s.badge && (
                <span className="text-[11px] font-semibold text-emerald-500">{s.badge}</span>
              )}
            </div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Pending Homework */}
      <Link
        to="/teacher/grading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 border-l-4 border-l-red-500 rounded-xl p-3.5 mb-4 flex items-center gap-3 hover:shadow-md transition-shadow"
      >
        <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-950 flex items-center justify-center text-red-500 shrink-0">
          <i className="fa-solid fa-inbox"></i>
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">18 {t.pendingHomework}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.pendingHomeworkDesc}</p>
        </div>
        <i className="fa-solid fa-chevron-right text-xs text-slate-300 dark:text-slate-600"></i>
      </Link>

      {/* Take Attendance */}
      <Link
        to="/teacher/attendance"
        className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl py-3.5 mb-6 flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-blue-600/20 hover:opacity-90 transition-opacity"
      >
        <i className="fa-solid fa-clipboard-user"></i>
        {t.takeAttendance}
      </Link>

      {/* Today's Classes */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">{t.todayClasses}</h2>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">{t.viewAll}</button>
      </div>
      <div className="flex flex-col gap-2.5 mb-6">
        {todayClasses.map((c, i) => (
          <div
            key={i}
            className={`bg-white dark:bg-slate-900 border rounded-xl p-3 flex items-center gap-3 ${
              c.active ? "border-blue-500" : "border-slate-200 dark:border-slate-700"
            }`}
          >
            <div className="text-center shrink-0 w-12">
              <p className={`text-sm font-extrabold ${c.active ? "text-blue-600 dark:text-blue-400" : "text-slate-400"}`}>
                {c.time}
              </p>
              <p className="text-[10px] text-slate-400">{c.period}</p>
            </div>
            <div className="flex-1">
              <p className={`text-sm font-bold ${c.active ? "text-slate-900 dark:text-white" : "text-slate-400 dark:text-slate-500"}`}>
                {c.subject}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{c.info}</p>
            </div>
            {c.active ? (
              <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                <i className="fa-solid fa-user-group text-[10px]"></i>
                {c.students}
              </span>
            ) : (
              <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full">
                {t.next}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Announcements */}
      <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-3">{t.announcements}</h2>
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500 rounded-xl p-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tracking-wide">MAKTAB KENGASHI</span>
          <span className="text-[11px] text-slate-400">2 soat oldin</span>
        </div>
        <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Ota-onalar yig'ilishi</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Yillik yig'ilish kelasi jumaga rejalashtirilgan. Iltimos, portalda o'z vaqt jadvalingizni yangilang.
        </p>
      </div>
    </TeacherLayout>
  );
}
