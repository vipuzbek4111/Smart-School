import ParentLayout from "./ParentLayout";
import { useApp, translations } from "../../context/AppContext";

const subjects = [
  { name: "Matematika", teacher: "A. Yusupova", grade: 4.6, nazorat: 4.5, mustaqil: 4.7, amaliy: 4.8, loyiha: 4.4, icon: "fa-square-root-variable", color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
  { name: "Fizika", teacher: "B. Tursunov", grade: 4.2, icon: "fa-atom", color: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  { name: "Ona tili va adabiyot", teacher: "G. Nazarova", grade: 3.8, icon: "fa-book", color: "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400" },
  { name: "Geografiya", teacher: "D. Rashidov", grade: 4.5, icon: "fa-earth-asia", color: "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400" },
];

const recentGrades = [
  { subject: "Matematika", title: "Hosilalar - Test", grade: "5.0/5", date: "2 soat oldin", positive: true },
  { subject: "Fizika", title: "Lab ish: Aylanma harakat", grade: "4.0/5", date: "Kecha", positive: true },
  { subject: "Ona tili", title: "Insho: Modernizm", grade: "3.5/5", date: "24-okt", positive: false },
  { subject: "Geografiya", title: "Mustaqil ish", grade: "4.5/5", date: "22-okt", positive: true },
];

export default function ParentGradesPage() {
  const { lang } = useApp();
  const t = translations[lang];

  const avg = (subjects.reduce((sum, s) => sum + s.grade, 0) / subjects.length).toFixed(1);

  return (
    <ParentLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t.grades}
        </h1>
        <span className="text-xs font-semibold text-slate-400">Alex Johnson</span>
      </div>

      {/* Overall card */}
      <div className="bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-2xl p-4 mb-5">
        <p className="text-xs font-bold tracking-wide opacity-80 mb-1">
          {t.avgGrade.toUpperCase()}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-3xl font-extrabold">{avg}</p>
          <span className="text-xs font-semibold bg-white/20 rounded-full px-2.5 py-1">
            +0.2
          </span>
        </div>
      </div>

      {/* Subjects */}
      <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-3">
        {lang === "UZB" ? "Fanlar" : lang === "РУС" ? "Предметы" : "Subjects"}
      </h2>
      <div className="flex flex-col gap-2.5 mb-6">
        {subjects.map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5">
            <div className="flex items-center gap-3 mb-1">
              <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center shrink-0`}>
                <i className={`fa-solid ${s.icon}`}></i>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{s.name}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{s.teacher}</p>
              </div>
              <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400">{s.grade}</p>
            </div>

            {s.nazorat && (
              <>
                <div className="grid grid-cols-4 gap-2 mt-2 mb-2 text-center">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{s.nazorat}</p>
                    <p className="text-[10px] text-slate-400">Nazorat</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{s.mustaqil}</p>
                    <p className="text-[10px] text-slate-400">Mustaqil</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{s.amaliy}</p>
                    <p className="text-[10px] text-slate-400">Amaliy</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{s.loyiha}</p>
                    <p className="text-[10px] text-slate-400">Loyiha</p>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-600 to-violet-600 rounded-full" style={{ width: `${(s.grade / 5) * 100}%` }} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Recent grades */}
      <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-3">
        {t.latestGrades}
      </h2>
      <div className="flex flex-col gap-2.5 mb-6">
        {recentGrades.map((g, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${g.positive ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-500" : "bg-amber-50 dark:bg-amber-950 text-amber-500"}`}>
              <i className={`fa-solid ${g.positive ? "fa-arrow-up" : "fa-minus"}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{g.title}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {g.subject} • {g.date}
              </p>
            </div>
            <p className={`text-sm font-extrabold ${g.positive ? "text-emerald-500" : "text-amber-500"}`}>
              {g.grade}
            </p>
          </div>
        ))}
      </div>
    </ParentLayout>
  );
}
