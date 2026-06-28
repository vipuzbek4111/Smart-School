import StudentLayout from "../../components/StudentLayout";
import { useApp, translations } from "../../context/AppContext";

const subjectsBase = [
  {
    icon: "fa-square-root-variable",
    name: "Matematika",
    teacher: "A. Yusupova",
    grade: "4.6",
    letter: "A",
    color: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
    scores: [
      { labelKey: "Nazorat", value: "4.5" },
      { labelKey: "Mustaqil", value: "4.7" },
      { labelKey: "Amaliyot", value: "4.8" },
      { labelKey: "Loyiha", value: "4.4" },
    ],
    progress: 92,
  },
  { icon: "fa-atom", name: "Fizika", teacher: "B. Tursunov", grade: "4.2", letter: "B+", color: "bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  { icon: "fa-book-open", name: "Adabiyot", teacher: "G. Nazarova", grade: "3.8", letter: "B", color: "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400" },
  { icon: "fa-earth-americas", name: "Geografiya", teacher: "D. Rashidov", grade: "4.5", letter: "A-", color: "bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400" },
];

const chartPoints = [
  { x: 10, y: 70 },
  { x: 60, y: 60 },
  { x: 110, y: 55 },
  { x: 160, y: 40 },
  { x: 210, y: 42 },
  { x: 260, y: 20 },
];

const linePath = chartPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
const areaPath = `${linePath} L 260 90 L 10 90 Z`;

export default function GradesPage() {
  const { lang } = useApp();
  const t = translations[lang];
  const subjects = subjectsBase;

  return (
    <StudentLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
          AK
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">Aziza Karimova</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">10-B sinf • 2025/2026</p>
        </div>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
          <i className="fa-solid fa-rotate"></i>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{t.avgGrade}</p>
          <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">4.6</p>
          <p className="text-xs text-emerald-500 font-medium mt-1">
            <i className="fa-solid fa-arrow-up text-[10px] mr-1"></i>
            +0.2 {t.semesterGrowth.includes("oxirgi") ? "oxirgi oyda" : t.semesterGrowth}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{t.classRank}</p>
          <p className="text-2xl font-extrabold text-violet-600 dark:text-violet-400">
            3<span className="text-sm text-slate-400 font-semibold">/28</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            <i className="fa-solid fa-trophy text-amber-500 text-[10px] mr-1"></i>
            {lang === "UZB" ? "Eng yaxshi 11%" : lang === "RU" ? "Лучшие 11%" : "Top 11%"}
          </p>
        </div>
      </div>

      {/* GPA Progress */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{lang === "UZB" ? "Baholar dinamikasi" : lang === "РУС" ? "Динамика оценок" : "Grade Trend"}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{lang === "UZB" ? "Oxirgi 6 oy" : lang === "РУС" ? "Последние 6 месяцев" : "Last 6 months"}</p>
          </div>
          <span className="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-950 px-2 py-1 rounded-md">
            +8%
          </span>
        </div>
        <svg viewBox="0 0 270 100" className="w-full h-24">
          <defs>
            <linearGradient id="gpaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#gpaFill)" />
          <path d={linePath} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {chartPoints.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3" fill="#2563EB" />
          ))}
        </svg>
        <div className="flex justify-between text-[10px] text-slate-400 font-medium px-1 mt-1">
          <span>Yan</span><span>Fev</span><span>Mar</span><span>Apr</span><span>May</span><span>Iyun</span>
        </div>
      </div>

      {/* Subjects */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">{lang === "UZB" ? "Fanlar" : lang === "РУС" ? "Предметы" : "Subjects"}</h2>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">{t.viewAll}</button>
      </div>

      {/* Featured subject */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-3">
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-10 h-10 rounded-lg ${subjects[0].color} flex items-center justify-center text-sm shrink-0`}>
            <i className={`fa-solid ${subjects[0].icon}`}></i>
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-900 dark:text-white">{subjects[0].name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{subjects[0].teacher}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400">{subjects[0].grade}</p>
            <p className="text-xs font-semibold text-slate-400">{subjects[0].letter}</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 mb-3">
          {subjects[0].scores.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-[10px] text-slate-400 mb-0.5">{s.labelKey}</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div className="h-full bg-blue-600 rounded-full" style={{ width: `${subjects[0].progress}%` }}></div>
        </div>
      </div>

      {/* Other subjects */}
      <div className="flex flex-col gap-2.5">
        {subjects.slice(1).map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center text-sm shrink-0`}>
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{s.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{s.teacher}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">{s.grade}</p>
              <p className="text-[10px] text-slate-400">{s.letter}</p>
            </div>
            <i className="fa-solid fa-chevron-right text-xs text-slate-300 dark:text-slate-600"></i>
          </div>
        ))}
      </div>
    </StudentLayout>
  );
}
