import { useState } from "react";
import ParentLayout from "./ParentLayout";
import { useApp, translations } from "../../context/AppContext";

const days = ["Du", "Se", "Cho", "Pa", "Ju"];
const dayNamesUZB = { Du: "Dushanba", Se: "Seshanba", Cho: "Chorshanba", Pa: "Payshanba", Ju: "Juma" };
const dayNamesENG = { Du: "Monday", Se: "Tuesday", Cho: "Wednesday", Pa: "Thursday", Ju: "Friday" };
const dayNamesRUS = { Du: "Понедельник", Se: "Вторник", Cho: "Среда", Pa: "Четверг", Ju: "Пятница" };

const schedule = {
  Du: [
    { time: "08:00", end: "09:30", subject: "Tarix", info: "302-xona • D. Hashidov", active: false },
    { time: "09:35", end: "10:30", subject: "Matematika", info: "105-xona • Prof. Klein", active: false },
    { time: "10:30", end: "11:30", subject: "Tushlik tanaffusi", info: "Maktab oshxonasi", meeting: true },
    { time: "11:30", end: "13:00", subject: "Fizika", info: "Lab 3 • B. Tursunov", active: false },
  ],
  Se: [
    { time: "09:00", end: "10:30", subject: "Amaliy statistika", info: "201-xona • A. Yusupova", active: false },
    { time: "11:00", end: "12:30", subject: "Ona tili va adabiyot", info: "205-xona • G. Nazarova", active: false },
  ],
  Cho: [
    { time: "08:00", end: "09:30", subject: "Geografiya", info: "104-xona • D. Rashidov", active: false },
    { time: "09:35", end: "10:30", subject: "Matematika", info: "105-xona • Prof. Klein", active: true },
    { time: "11:00", end: "12:30", subject: "Jismoniy tarbiya", info: "Sport zal", active: false },
  ],
  Pa: [
    { time: "08:00", end: "09:30", subject: "Tarix", info: "302-xona • D. Hashidov", active: false },
    { time: "09:35", end: "10:30", subject: "Matematika", info: "105-xona • Prof. Klein", active: false },
    { time: "10:30", end: "11:30", subject: "Tushlik tanaffusi", info: "Maktab oshxonasi", meeting: true },
  ],
  Ju: [
    { time: "10:00", end: "11:30", subject: "Geometriya", info: "302-xona • A. Yusupova", active: false },
    { time: "13:00", end: "14:30", subject: "Ota-onalar yig'ilishi", info: "Markaziy zal", meeting: true },
  ],
};

export default function ParentSchedulePage() {
  const { lang } = useApp();
  const t = translations[lang];
  const dayNames = lang === "ENG" ? dayNamesENG : lang === "РУС" ? dayNamesRUS : dayNamesUZB;

  const [activeDay, setActiveDay] = useState("Pa");
  const items = schedule[activeDay] || [];

  return (
    <ParentLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t.schedule}
        </h1>
        <span className="text-xs font-semibold text-slate-400">Alex Johnson</span>
      </div>

      {/* Day tabs */}
      <div className="grid grid-cols-5 gap-1.5 mb-5">
        {days.map((d) => (
          <button
            key={d}
            onClick={() => setActiveDay(d)}
            className={`flex flex-col items-center justify-center py-2.5 rounded-xl text-xs font-bold border transition-colors ${
              activeDay === d
                ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-lg shadow-blue-600/20"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Selected day label */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {dayNames[activeDay]}
        </h2>
        <span className="text-xs font-semibold text-slate-400">
          {items.length}
        </span>
      </div>

      {/* Sessions */}
      <div className="flex flex-col gap-2.5 mb-6">
        {items.map((c, i) =>
          c.meeting ? (
            <div key={i} className="border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
              <div className="text-center shrink-0 w-14">
                <p className="text-xs font-extrabold text-slate-400">{c.time}</p>
                <p className="text-[10px] text-slate-400">{c.end}</p>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{c.subject}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{c.info}</p>
              </div>
            </div>
          ) : (
            <div key={i} className={`bg-white dark:bg-slate-900 border rounded-xl p-3 flex items-center gap-3 ${c.active ? "border-blue-500" : "border-slate-200 dark:border-slate-700"}`}>
              <div className="text-center shrink-0 w-14">
                <p className={`text-xs font-extrabold ${c.active ? "text-blue-600 dark:text-blue-400" : "text-slate-400"}`}>
                  {c.time}
                </p>
                <p className="text-[10px] text-slate-400">{c.end}</p>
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
    </ParentLayout>
  );
}
