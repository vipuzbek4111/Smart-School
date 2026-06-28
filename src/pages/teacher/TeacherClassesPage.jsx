import { useState } from "react";
import { Link } from "react-router-dom";
import TeacherLayout from "./TeacherLayout";
import { useApp, translations } from "../../context/AppContext";

const classes = [
  { id: "10a", name: "10-A sinf", subject: "Yuqori matematika", students: 24, room: "302-xona", avg: 4.6, color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
  { id: "10b", name: "10-B sinf", subject: "Informatika", students: 22, room: "Lab 03", avg: 4.3, color: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  { id: "10c", name: "10-C sinf", subject: "Chiziqli algebra", students: 26, room: "Lab 8", avg: 4.1, color: "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400" },
  { id: "11a", name: "11-A sinf", subject: "Amaliy statistika", students: 21, room: "201-xona", avg: 4.4, color: "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400" },
  { id: "11b", name: "11-B sinf", subject: "Trigonometriya", students: 23, room: "304-xona", avg: 3.9, color: "bg-pink-50 dark:bg-pink-950 text-pink-500 dark:text-pink-400" },
  { id: "11c", name: "11-C sinf", subject: "Geometriya", students: 25, room: "302-xona", avg: 4.2, color: "bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400" },
];

export default function TeacherClassesPage() {
  const { lang } = useApp();
  const t = translations[lang];
  const [query, setQuery] = useState("");

  const filtered = classes.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.subject.toLowerCase().includes(query.toLowerCase())
  );

  const totalStudents = classes.reduce((sum, c) => sum + c.students, 0);

  return (
    <TeacherLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t.myClasses}
        </h1>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
          <i className="fa-solid fa-filter"></i>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2">
            <i className="fa-solid fa-chalkboard-user"></i>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {classes.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.activeClasses}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-2">
            <i className="fa-solid fa-users"></i>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalStudents}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.totalFaculty}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchClass}
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Class list */}
      <div className="flex flex-col gap-2.5 mb-6">
        {filtered.map((c) => (
          <Link
            key={c.id}
            to={`/teacher/attendance?class=${c.id}`}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex items-center gap-3 hover:shadow-md transition-shadow"
          >
            <div className={`w-11 h-11 rounded-lg ${c.color} flex items-center justify-center font-bold text-sm shrink-0`}>
              {c.name.split(" ")[0]}
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {c.name} • {c.subject}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {c.students} • {c.room}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                {c.avg}
              </p>
              <p className="text-[10px] text-slate-400">{t.avgGrade}</p>
            </div>
            <i className="fa-solid fa-chevron-right text-xs text-slate-300 dark:text-slate-600"></i>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.noData}
            </p>
          </div>
        )}
      </div>
    </TeacherLayout>
  );
}
