import { useState } from "react";
import StudentLayout from "../../components/StudentLayout";
import { useApp, translations } from "../../context/AppContext";

const WEEKDAYS = ["Du", "Se", "Cho", "Pa", "Ju", "Sh", "Ya"];
const MONTH_NAMES = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr",
];

const attendanceData = {
  3: "present", 6: "present", 7: "present", 8: "present", 9: "present",
  10: "absent", 13: "present", 14: "late", 15: "present", 16: "present", 17: "present",
};

const TODAY_DAY = 16;
const TODAY_MONTH = 9;
const TODAY_YEAR = 2025;

const recentStatusBase = [
  { titleKey: "lateArrival", date: "14-okt, 2025", descKey: "transportDelay", icon: "fa-clock", color: "bg-amber-100 dark:bg-amber-950 text-amber-500" },
  { titleKey: "absentTitle", date: "10-okt, 2025", descKey: "medicalReason", icon: "fa-user-xmark", color: "bg-red-100 dark:bg-red-950 text-red-500" },
];

const recentStatusText = {
  UZB: { lateArrival: "Kechikib keldi", transportDelay: "Transport kechikishi", absentTitle: "Kelmadi", medicalReason: "Tibbiy sabab" },
  ENG: { lateArrival: "Arrived late", transportDelay: "Transport delay", absentTitle: "Absent", medicalReason: "Medical reason" },
  РУС: { lateArrival: "Опоздал(а)", transportDelay: "Задержка транспорта", absentTitle: "Отсутствовал(а)", medicalReason: "По состоянию здоровья" },
};

function getCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const totalDays = lastDay.getDate();

  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function AttendancePage() {
  const { lang } = useApp();
  const t = translations[lang];
  const rs = recentStatusText[lang] || recentStatusText.UZB;

  const [viewDate, setViewDate] = useState(new Date(2025, 9, 1));
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const cells = getCalendarGrid(year, month);

  const changeMonth = (delta) => {
    setViewDate(new Date(year, month + delta, 1));
  };

  const cellClasses = (status, isToday) => {
    if (isToday) return "bg-blue-600 text-white font-bold";
    if (status === "present") return "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-semibold";
    if (status === "late") return "bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 font-semibold";
    if (status === "absent") return "bg-red-100 dark:bg-red-950 text-red-500 font-semibold";
    return "text-slate-600 dark:text-slate-400";
  };

  return (
    <StudentLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
          AK
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">Aziza Karimova</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">10-B sinf</p>
        </div>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
          <i className="fa-solid fa-rotate"></i>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{t.attendance}</p>
          <p className="text-2xl font-extrabold text-emerald-500">94.2%</p>
          <p className="text-xs text-emerald-500 font-medium mt-1">
            <i className="fa-solid fa-arrow-up text-[10px] mr-1"></i>
            +1.5%
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{t.streak}</p>
          <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
            18 <span className="text-sm text-slate-400 font-semibold">{lang === "UZB" ? "kun" : lang === "РУС" ? "дней" : "days"}</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            <i className="fa-solid fa-fire text-amber-500 text-[10px] mr-1"></i>
            {t.streak}
          </p>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
            {MONTH_NAMES[month]} {year}
          </h3>
          <div className="flex gap-1.5">
            <button onClick={() => changeMonth(-1)} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
              <i className="fa-solid fa-chevron-left text-xs"></i>
            </button>
            <button onClick={() => changeMonth(1)} className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
              <i className="fa-solid fa-chevron-right text-xs"></i>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-1.5 text-center">
          {WEEKDAYS.map((d) => (
            <span key={d} className="text-[10px] font-semibold text-slate-400 mb-1">{d}</span>
          ))}
          {cells.map((day, i) => {
            const isToday = day === TODAY_DAY && month === TODAY_MONTH && year === TODAY_YEAR;
            const status = day ? attendanceData[day] : null;
            return (
              <div key={i} className="flex items-center justify-center">
                {day && (
                  <span className={`w-8 h-8 flex items-center justify-center rounded-full text-xs ${cellClasses(status, isToday)}`}>
                    {day}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <span className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> {t.present}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> {lang === "UZB" ? "Kechikdi" : lang === "РУС" ? "Опоздание" : "Late"}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span> {t.absent}
          </span>
        </div>
      </div>

      {/* Recent Status */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">{lang === "UZB" ? "So'nggi holatlar" : lang === "РУС" ? "Последние статусы" : "Recent Status"}</h2>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">{t.viewAll}</button>
      </div>
      <div className="flex flex-col gap-2.5 mb-5">
        {recentStatusBase.map((r, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${r.color} flex items-center justify-center shrink-0`}>
              <i className={`fa-solid ${r.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{rs[r.titleKey]}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{r.date} • {rs[r.descKey]}</p>
            </div>
            <i className="fa-solid fa-chevron-right text-xs text-slate-300 dark:text-slate-600"></i>
          </div>
        ))}
      </div>

      {/* Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-4 text-white flex items-center gap-3 shadow-lg shadow-blue-600/20">
        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-lg shrink-0">
          <i className="fa-solid fa-medal"></i>
        </div>
        <div>
          <p className="text-sm font-bold">{lang === "UZB" ? "Barqarorlik — g'alaba!" : lang === "РУС" ? "Стабильность — это победа!" : "Consistency wins!"}</p>
          <p className="text-xs opacity-80">{lang === "UZB" ? "Doimiy davomat o'quv natijalarini sezilarli yaxshilaydi" : lang === "РУС" ? "Регулярная посещаемость значительно улучшает результаты" : "Consistent attendance greatly improves results"}</p>
        </div>
      </div>
    </StudentLayout>
  );
}
