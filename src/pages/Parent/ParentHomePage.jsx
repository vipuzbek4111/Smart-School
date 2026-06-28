import { Link } from "react-router-dom";
import ParentLayout from "./ParentLayout";
import { useApp, translations } from "../../context/AppContext";

const weekAttendance = [
  { day: "Du", status: "present" },
  { day: "Se", status: "present" },
  { day: "Cho", status: "present" },
  { day: "Pa", status: "absent" },
  { day: "Ju", status: "present" },
];

const latestGrades = [
  { subject: "Matematika", note: "Hosilalarni a'lo bilgan", grade: "5.0", time: "2 soat oldin", icon: "fa-square-root-variable", color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
  { subject: "Fizika", note: "Yaxshi amaliy ish", grade: "4.0", time: "Kecha", icon: "fa-atom", color: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  { subject: "Ona tili", note: "Taqdimot ajoyib edi", grade: "5.0", time: "24-okt", icon: "fa-book", color: "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400" },
];

const homework = [
  { subject: "Algebra: Hisoblash to'plami", info: "4.2 - 4.5 boblar", due: "Ertaga", level: "critical" },
  { subject: "Kimyo: Kislota-asos", info: "Hisobot", due: "2 kunda", level: "standard" },
];

const todaySchedule = [
  { time: "08:00", period: "09:30", subject: "Tarix", info: "302-xona • D. Hashidov", active: false },
  { time: "09:35", period: "10:30", subject: "Matematika", info: "105-xona • Prof. Klein", active: true },
  { time: "10:30", period: "11:30", subject: "Tushlik tanaffusi", info: "Maktab oshxonasi", active: false, meeting: true },
];

export default function ParentHomePage() {
  const { lang } = useApp();
  const t = translations[lang];

  const stats = [
    { value: "98%", label: t.attendance, color: "text-emerald-500" },
    { value: "4.2", label: t.avgGrade, color: "text-blue-600 dark:text-blue-400" },
    { value: "3", label: lang === "UZB" ? "Bajarilmagan" : lang === "РУС" ? "Не выполнено" : "Pending", color: "text-red-500" },
  ];

  return (
    <ParentLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
          PP
        </div>
        <span className="flex-1 text-sm font-bold text-blue-600 dark:text-blue-400">{t.parentPortal}</span>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
      </div>

      {/* Child card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-5 flex items-center gap-3">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg shrink-0">
          AJ
        </div>
        <div className="flex-1">
          <p className="text-sm font-extrabold text-slate-900 dark:text-white">
            Alex Johnson
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            10-B sinf • #STU-99281
          </p>
        </div>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 shrink-0">
          <i className="fa-solid fa-right-left text-[10px]"></i>
          {t.switchStudent}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {stats.map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5 text-center">
            <p className={`text-xl font-extrabold ${s.color}`}>{s.value}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Attendance summary */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t.attendanceSummary}
        </h2>
        <Link to="/parent/schedule" className="text-xs font-semibold text-blue-600 dark:text-blue-400">
          {t.viewHistory}
        </Link>
      </div>
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-4">
        <div className="grid grid-cols-5 gap-2 mb-3">
          {weekAttendance.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span className="text-[11px] text-slate-400 dark:text-slate-500">{d.day}</span>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${d.status === "present" ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-500" : "bg-red-50 dark:bg-red-950 text-red-500"}`}>
                <i className={`fa-solid ${d.status === "present" ? "fa-check" : "fa-xmark"} text-xs`}></i>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-red-50 dark:bg-red-950 border border-red-100 dark:border-red-900 rounded-xl p-2.5 flex items-center gap-2">
          <i className="fa-solid fa-circle-exclamation text-red-500 text-sm shrink-0"></i>
          <p className="text-xs text-red-600 dark:text-red-400">
            Alex kecha <span className="font-bold">{t.absent.toLowerCase()}</span> deb belgilangan
          </p>
        </div>
      </div>

      {/* Latest Grades */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t.latestGrades}
        </h2>
        <Link to="/parent/grades" className="text-xs font-semibold text-blue-600 dark:text-blue-400">
          {t.viewAll}
        </Link>
      </div>
      <div className="flex flex-col gap-2.5 mb-6">
        {latestGrades.map((g, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${g.color} flex items-center justify-center shrink-0`}>
              <i className={`fa-solid ${g.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{g.subject}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{g.note}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-extrabold text-emerald-500">{g.grade}</p>
              <p className="text-[10px] text-slate-400">{g.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Homework Tracker */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t.homeworkTracker}
        </h2>
      </div>
      <div className="flex flex-col gap-2.5 mb-6">
        {homework.map((h, i) => (
          <div key={i} className={`bg-white dark:bg-slate-900 border rounded-xl p-3.5 border-l-4 ${h.level === "critical" ? "border-l-red-500 border-slate-200 dark:border-slate-700" : "border-l-blue-500 border-slate-200 dark:border-slate-700"}`}>
            <div className="flex items-center justify-between mb-1">
              <span className={`text-[10px] font-bold tracking-wide ${h.level === "critical" ? "text-red-500" : "text-blue-600 dark:text-blue-400"}`}>
                {h.level === "critical" ? t.critical : t.standard}
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                {t.dueDate}: {h.due}
              </span>
            </div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{h.subject}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{h.info}</p>
          </div>
        ))}
      </div>

      {/* Today's Schedule */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t.todayScheduleParent}
        </h2>
        <Link to="/parent/schedule" className="text-xs font-semibold text-blue-600 dark:text-blue-400">
          {t.viewAll}
        </Link>
      </div>
      <div className="flex flex-col gap-2.5 mb-6">
        {todaySchedule.map((c, i) =>
          c.meeting ? (
            <div key={i} className="border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
              <div className="text-center shrink-0 w-12">
                <p className="text-xs font-extrabold text-slate-400">{c.time}</p>
                <p className="text-[10px] text-slate-400">{c.period}</p>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{c.subject}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{c.info}</p>
              </div>
            </div>
          ) : (
            <div key={i} className={`bg-white dark:bg-slate-900 border rounded-xl p-3 flex items-center gap-3 ${c.active ? "border-blue-500" : "border-slate-200 dark:border-slate-700"}`}>
              <div className="text-center shrink-0 w-12">
                <p className={`text-xs font-extrabold ${c.active ? "text-blue-600 dark:text-blue-400" : "text-slate-400"}`}>
                  {c.time}
                </p>
                <p className="text-[10px] text-slate-400">{c.period}</p>
              </div>
              <div className="flex-1">
                <p className={`text-sm font-bold ${c.active ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>
                  {c.subject}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{c.info}</p>
              </div>
              {c.active && (
                <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full">
                  {lang === "UZB" ? "Hozir" : lang === "РУС" ? "Сейчас" : "Now"}
                </span>
              )}
            </div>
          )
        )}
      </div>

      {/* Latest from School */}
      <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-3">
        {t.latestFromSchool}
      </h2>
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 mb-4">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-[10px] shrink-0">
            SJ
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-900 dark:text-white">Dr. Sarah Jenkins</p>
          </div>
          <span className="text-[11px] text-slate-400">10 daq oldin</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          O'rta semestr baholash bo'yicha.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500 rounded-xl p-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tracking-wide">
            {t.school.toUpperCase()}
          </span>
        </div>
        <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">
          Yaqinlashayotgan Fan festivali
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-2">
          10-sinf o'quvchilari loyiha taqdimotini 5-noyabrgacha topshirishi shart.
        </p>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">
          {t.readMore}
        </button>
      </div>
    </ParentLayout>
  );
}
