import { useState } from "react";
import TeacherLayout from "./TeacherLayout";
import { useApp, translations } from "../../context/AppContext";

const days = ["Du", "Se", "Cho", "Pa", "Ju", "Sh", "Ya"];
const dayNamesUZB = { Du: "Dushanba", Se: "Seshanba", Cho: "Chorshanba", Pa: "Payshanba", Ju: "Juma", Sh: "Shanba", Ya: "Yakshanba" };
const dayNamesENG = { Du: "Monday", Se: "Tuesday", Cho: "Wednesday", Pa: "Thursday", Ju: "Friday", Sh: "Saturday", Ya: "Sunday" };
const dayNamesRUS = { Du: "Понедельник", Se: "Вторник", Cho: "Среда", Pa: "Четверг", Ju: "Пятница", Sh: "Суббота", Ya: "Воскресенье" };

const schedule = {
  Du: [
    { time: "08:00", period: "AM", subject: "Yuqori matematika", info: "10-A sinf • 302-xona", type: "Asosiy", typeColor: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400", active: true },
    { time: "10:30", period: "AM", subject: "Chiziqli algebra", info: "10-C sinf • Lab 8", type: "Elektiv", typeColor: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400", active: false },
  ],
  Se: [
    { time: "09:00", period: "AM", subject: "Amaliy statistika", info: "10-C sinf • 201-xona", type: "Asosiy", typeColor: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400", active: false },
    { time: "11:00", period: "AM", meeting: true, subject: "Pedagoglar yig'ilishi", info: "11:00 - 12:00" },
    { time: "14:00", period: "PM", subject: "Trigonometriya", info: "10-B sinf • 304-xona", type: "Junior", typeColor: "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400", active: false },
  ],
  Cho: [
    { time: "09:00", period: "AM", subject: "Yuqori matematika", info: "10-A sinf • 302-xona", type: "Asosiy", typeColor: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400", active: false },
  ],
  Pa: [
    { time: "08:00", period: "AM", subject: "Yuqori matematika", info: "10-A sinf • 302-xona", type: "Asosiy", typeColor: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400", active: true },
    { time: "11:30", period: "AM", subject: "Informatika", info: "10-B sinf • Lab 03", type: "Elektiv", typeColor: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400", active: false },
  ],
  Ju: [
    { time: "10:00", period: "AM", subject: "Geometriya", info: "10-A sinf • 302-xona", type: "Asosiy", typeColor: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400", active: false },
    { time: "13:00", period: "PM", meeting: true, subject: "Ota-onalar yig'ilishi", info: "13:00 - 14:30 • Markaziy zal" },
  ],
  Sh: [],
  Ya: [],
};

export default function TeacherSchedulePage() {
  const { lang } = useApp();
  const t = translations[lang];
  const dayNames = lang === "ENG" ? dayNamesENG : lang === "РУС" ? dayNamesRUS : dayNamesUZB;

  const [activeDay, setActiveDay] = useState("Pa");
  const items = schedule[activeDay] || [];

  return (
    <TeacherLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t.schedule}
        </h1>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
          <i className="fa-regular fa-calendar"></i>
        </button>
      </div>

      {/* Day tabs */}
      <div className="grid grid-cols-7 gap-1.5 mb-5">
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
      {items.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-300 dark:text-slate-600 flex items-center justify-center mx-auto mb-3">
            <i className="fa-solid fa-mug-hot text-lg"></i>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            {t.noClasses}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.restDay}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5 mb-6">
          {items.map((c, i) =>
            c.meeting ? (
              <div key={i} className="border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-people-group"></i>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                    {c.subject}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    {c.info}
                  </p>
                </div>
              </div>
            ) : (
              <div key={i} className={`bg-white dark:bg-slate-900 border rounded-xl p-3 flex items-center gap-3 ${c.active ? "border-blue-500" : "border-slate-200 dark:border-slate-700"}`}>
                <div className="text-center shrink-0 w-12">
                  <p className={`text-sm font-extrabold ${c.active ? "text-blue-600 dark:text-blue-400" : "text-slate-400"}`}>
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
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.typeColor}`}>
                  {c.type}
                </span>
              </div>
            )
          )}
        </div>
      )}
    </TeacherLayout>
  );
}
