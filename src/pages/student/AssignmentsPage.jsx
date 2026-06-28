import { useState } from "react";
import StudentLayout from "../../components/StudentLayout";
import { useApp, translations } from "../../context/AppContext";

const WEEK = [
  { day: 13, label: "Du" },
  { day: 14, label: "Se" },
  { day: 15, label: "Cho" },
  { day: 16, label: "Pa" },
  { day: 17, label: "Ju" },
  { day: 18, label: "Sha" },
];

const TODAY = 16;

const schedule = {
  13: [
    { time: "08:00", subject: "MATEMATIKA", icon: "fa-square-root-variable", border: "border-blue-500", badge: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400", room: "402-xona", topic: "Funksiyalar va ularning grafiklari", teacher: "A. Yusupova", homework: null },
    { time: "10:30", subject: "TARIX", icon: "fa-landmark", border: "border-rose-500", badge: "bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400", room: "B-zal", topic: "O'rta asrlar Yevropasi", teacher: "D. Rashidov", homework: { title: "Xronologik jadval tuzish", due: "Muddat: 15-okt, 23:59", urgent: false } },
  ],
  14: [
    { time: "09:00", subject: "KIMYO", icon: "fa-flask", border: "border-cyan-500", badge: "bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400", room: "Lab 1", topic: "Kimyoviy bog'lanish turlari", teacher: "N. Sodiqova", homework: { title: "Laboratoriya hisobotini yozish", due: "Muddat: 16-okt, 18:00", urgent: false } },
    { time: "11:15", subject: "ADABIYOT", icon: "fa-book-open", border: "border-emerald-500", badge: "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400", room: "205-xona", topic: "XX asr o'zbek nasri", teacher: "G. Nazarova", homework: null },
  ],
  15: [
    { time: "08:00", subject: "GEOGRAFIYA", icon: "fa-earth-americas", border: "border-amber-500", badge: "bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400", room: "301-xona", topic: "Iqlim mintaqalari", teacher: "D. Rashidov", homework: { title: "Iqlim mintaqalari xaritasi", due: "Muddati o'tgan: 2 kun", urgent: true } },
    { time: "10:30", subject: "FIZIKA", icon: "fa-atom", border: "border-violet-500", badge: "bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400", room: "Lab B", topic: "Statik elektr", teacher: "B. Tursunov", homework: null },
  ],
  16: [
    { time: "08:00", subject: "MATEMATIKA", icon: "fa-square-root-variable", border: "border-blue-500", badge: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400", room: "402-xona", topic: "Vektor fazolar va chiziqli kombinatsiyalar", teacher: "A. Yusupova", homework: { title: "Chiziqli algebra: Vektor fazolar", due: "Muddat: bugun, 23:59", urgent: false } },
    { time: "10:30", subject: "FIZIKA", icon: "fa-atom", border: "border-violet-500", badge: "bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400", room: "Lab B", topic: "Kvant mexanikasi asoslari", teacher: "B. Tursunov", homework: { title: "Kvant mexanikasi: Kirish laboratoriyasi", due: "4 soat qoldi", urgent: true } },
    { lunch: true, time: "12:00" },
    { time: "13:30", subject: "ADABIYOT", icon: "fa-book-open", border: "border-emerald-500", badge: "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400", room: "205-xona", topic: "Modernizm davri she'riyati", teacher: "G. Nazarova", homework: { title: "Modernizm she'riyati tahlili", due: "Muddat: ertaga, 09:00", urgent: false } },
    { time: "15:00", subject: "TARIX", icon: "fa-landmark", border: "border-rose-500", badge: "bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400", room: "B-zal", topic: "Ikkinchi jahon urushi sabablari", teacher: "D. Rashidov", homework: null },
  ],
  17: [
    { time: "08:00", subject: "MATEMATIKA", icon: "fa-square-root-variable", border: "border-blue-500", badge: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400", room: "402-xona", topic: "Matritsalar va determinantlar", teacher: "A. Yusupova", homework: { title: "Matritsa amallari - mashqlar", due: "Muddat: 20-okt, 23:59", urgent: false } },
    { time: "10:30", subject: "KIMYO", icon: "fa-flask", border: "border-cyan-500", badge: "bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400", room: "Lab 1", topic: "Organik birikmalar", teacher: "N. Sodiqova", homework: null },
  ],
  18: [
    { time: "09:00", subject: "JISMONIY TARBIYA", icon: "fa-person-running", border: "border-orange-500", badge: "bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400", room: "Sportzal", topic: "Yengil atletika me'yorlari", teacher: "S. Qodirov", homework: null },
  ],
};

export default function AssignmentsPage() {
  const { lang } = useApp();
  const t = translations[lang];
  const [selectedDay, setSelectedDay] = useState(TODAY);
  const items = schedule[selectedDay] || [];

  return (
    <StudentLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
          AK
        </div>
        <span className="flex-1 text-sm font-bold text-blue-600 dark:text-blue-400">SMART SCHOOL</span>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
      </div>

      {/* Month header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">Oktyabr 2025</h2>
        <div className="flex gap-1.5">
          <button className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors">
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </button>
          <button className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors">
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>
      </div>

      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-5 -mx-1 px-1 scrollbar-hide">
        {WEEK.map((d) => (
          <button
            key={d.day}
            onClick={() => setSelectedDay(d.day)}
            className={`flex flex-col items-center justify-center min-w-[52px] h-16 rounded-xl border transition-all shrink-0 ${
              selectedDay === d.day
                ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400"
            }`}
          >
            <span className="text-[10px] font-semibold opacity-80">{d.label}</span>
            <span className="text-lg font-extrabold">{d.day}</span>
            {d.day === TODAY && (
              <span className={`w-1.5 h-1.5 rounded-full mt-0.5 ${selectedDay === d.day ? "bg-white" : "bg-blue-600"}`}></span>
            )}
          </button>
        ))}
      </div>

      {/* Class list */}
      <div className="flex flex-col gap-3">
        {items.map((item, i) => {
          if (item.lunch) {
            return (
              <div key={i} className="flex items-center gap-3 py-1 text-slate-400 dark:text-slate-500">
                <span className="text-xs font-semibold w-12 shrink-0">{item.time}</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
                <i className="fa-solid fa-utensils text-xs"></i>
                <span className="text-xs">{lang === "UZB" ? "Tushlik tanaffusi" : lang === "РУС" ? "Обеденный перерыв" : "Lunch Break"}</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
              </div>
            );
          }

          return (
            <div key={i} className="flex gap-3">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 w-12 shrink-0 pt-3">
                {item.time}
              </span>
              <div className={`flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 border-l-4 ${item.border} rounded-xl p-3.5`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-bold tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1.5 ${item.badge}`}>
                    <i className={`fa-solid ${item.icon}`}></i>
                    {item.subject}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                    {item.room}
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-900 dark:text-white mb-1 leading-snug">
                  {item.topic}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-3">
                  <i className="fa-regular fa-user"></i>
                  {item.teacher}
                </p>

                {item.homework ? (
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
                    <p className="text-[11px] font-bold text-slate-400 tracking-wide mb-1.5">
                      {lang === "UZB" ? "UYGA VAZIFA" : lang === "РУС" ? "ДОМАШНЕЕ ЗАДАНИЕ" : "HOMEWORK"}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                      {item.homework.title}
                    </p>
                    <p className={`text-xs mb-3 flex items-center gap-1.5 ${item.homework.urgent ? "text-red-500 font-semibold" : "text-slate-500 dark:text-slate-400"}`}>
                      <i className={`fa-regular ${item.homework.urgent ? "fa-clock" : "fa-calendar"}`}></i>
                      {item.homework.due}
                    </p>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold rounded-xl py-2.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                        <i className="fa-solid fa-arrow-up-from-bracket"></i>
                        {lang === "UZB" ? "Topshirish" : lang === "РУС" ? "Сдать" : "Submit"}
                      </button>
                      <button className="w-11 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 hover:text-blue-600 transition-colors flex items-center justify-center">
                        <i className="fa-solid fa-ellipsis"></i>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                      <i className="fa-regular fa-circle-check"></i>
                      {lang === "UZB" ? "Uyga vazifa berilmagan" : lang === "РУС" ? "Домашнее задание не задано" : "No homework assigned"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {items.length === 0 && (
          <div className="text-center py-10 text-slate-400 text-sm">
            <i className="fa-regular fa-calendar text-3xl mb-2 block"></i>
            {lang === "UZB" ? "Bu kunga darslar kiritilmagan" : lang === "РУС" ? "На этот день уроков нет" : "No lessons for this day"}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
