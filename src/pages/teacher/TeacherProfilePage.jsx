import { useNavigate } from "react-router-dom";
import TeacherLayout from "./TeacherLayout";
import { useApp, translations } from "../../context/AppContext";

const education = [
  { degree: "PhD, Amaliy matematika", school: "Stanford University", years: "2008 - 2012", icon: "fa-graduation-cap" },
  { degree: "MSc, Matematika", school: "MIT", years: "2006 - 2008", icon: "fa-graduation-cap" },
  { degree: "BSc, Fizika", school: "Princeton University", years: "2002 - 2006", icon: "fa-graduation-cap" },
];

const certifications = [
  { title: "Milliy ta'lim sertifikati", subtitle: "Matematika - O'rta maktab (2023)", icon: "fa-certificate", color: "bg-red-50 dark:bg-red-950 text-red-500" },
  { title: "Google Sertifikatlangan O'qituvchi L2", subtitle: "Raqamli sinf mutaxassisi (2022)", icon: "fa-google", color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
  { title: "Ilg'or ma'lumotlar fani sertifikati", subtitle: "IBM ma'lumotlar fani mutaxassisi (2021)", icon: "fa-award", color: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
];

export default function TeacherProfilePage() {
  const navigate = useNavigate();
  const { lang } = useApp();
  const t = translations[lang];

  const stats = [
    { value: "142", label: t.totalFaculty, icon: "fa-users", color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
    { value: "06", label: t.activeClasses, icon: "fa-chalkboard-user", color: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  ];

  return (
    <TeacherLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t.profile}
        </h1>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
          <i className="fa-solid fa-gear"></i>
        </button>
      </div>

      {/* Avatar + name */}
      <div className="flex flex-col items-center text-center mb-5">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-2xl mb-3">
          AY
        </div>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Dr. Aziza Yusupova
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Katta matematika o'qituvchisi • 12 yillik tajriba
        </p>
      </div>

      {/* Bio */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-4">
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Amaliy matematika va statistika bo'yicha ixtisoslashgan, o'qitishda
          interaktiv raqamli vositalar va murakkab tushunchalarni qiziqarli
          qiladigan o'qituvchi.
        </p>
      </div>

      {/* Contact */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-4 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
          <i className="fa-solid fa-envelope w-4 text-slate-400"></i>
          a.yusupova@smartschool.uz
        </div>
        <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
          <i className="fa-solid fa-phone w-4 text-slate-400"></i>
          +998 (90) 123-45-67
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center mb-2`}>
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {s.value}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Attendance management banner */}
      <div className="bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-2xl p-4 mb-6">
        <p className="text-xs font-bold tracking-wide opacity-80 mb-1">
          {t.attendanceMgmt.toUpperCase()}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-2xl font-extrabold">98.4%</p>
          <i className="fa-solid fa-arrow-trend-up text-lg opacity-80"></i>
        </div>
        <p className="text-xs opacity-80 mt-1">Shu semestr sinf o'rtachasi</p>
      </div>

      {/* Education History */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t.educationHistory}
        </h2>
      </div>
      <div className="flex flex-col gap-2.5 mb-6">
        {education.map((e, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <i className={`fa-solid ${e.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {e.degree}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {e.school} • {e.years}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t.certifications}
        </h2>
      </div>
      <div className="flex flex-col gap-2.5 mb-6">
        {certifications.map((c, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${c.color} flex items-center justify-center shrink-0`}>
              <i className={`fa-solid ${c.icon}`}></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {c.title}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {c.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <button
        onClick={() => navigate("/")}
        className="w-full bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900 text-red-500 rounded-xl py-3.5 mb-6 flex items-center justify-center gap-2 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
      >
        <i className="fa-solid fa-right-from-bracket"></i>
        {t.logoutProfile}
      </button>
    </TeacherLayout>
  );
}
