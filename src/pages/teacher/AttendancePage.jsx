import { useState } from "react";
import TeacherLayout from "./TeacherLayout";
import { useApp, translations } from "../../context/AppContext";

const classes = [
  { id: "10a-math", label: "10-A • Yuqori matematika", room: "302-xona" },
  { id: "10b-info", label: "10-B • Informatika", room: "Lab 03" },
];

const initialStudents = [
  { id: 1, name: "Alix Chen", studentId: "#29401", status: "present", grade: "" },
  { id: 2, name: "Bella Miller", studentId: "#29402", status: "present", grade: "" },
  { id: 3, name: "David Tursunov", studentId: "#29403", status: "present", grade: "" },
  { id: 4, name: "Ergash Yusupov", studentId: "#29404", status: "absent", grade: "" },
  { id: 5, name: "Feruza Nazarova", studentId: "#29405", status: "present", grade: "" },
  { id: 6, name: "Gulnoza Karimova", studentId: "#29406", status: "present", grade: "" },
  { id: 7, name: "Hasan Rashidov", studentId: "#29407", status: "absent", grade: "" },
  { id: 8, name: "Iroda Sodiqova", studentId: "#29408", status: "present", grade: "" },
];

export default function AttendancePage() {
  const { lang } = useApp();
  const t = translations[lang];

  const [selectedClass, setSelectedClass] = useState(classes[0].id);
  const [students, setStudents] = useState(initialStudents);
  const [saved, setSaved] = useState(false);

  const total = students.length;
  const present = students.filter((s) => s.status === "present").length;
  const absent = total - present;
  const avgGrade = 4.2;

  const toggleStatus = (id) => {
    setSaved(false);
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "present" ? "absent" : "present" }
          : s
      )
    );
  };

  const updateGrade = (id, value) => {
    setSaved(false);
    if (value !== "" && !/^\d?(\.\d{0,1})?$/.test(value)) return;
    if (value !== "" && Number(value) > 5) return;
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, grade: value } : s))
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <TeacherLayout>
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {t.attendance}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            16-oktyabr 2025, Payshanba
          </p>
        </div>
      </div>

      {/* Class selector */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 -mx-1 px-1">
        {classes.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedClass(c.id)}
            className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              selectedClass === c.id
                ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-lg shadow-blue-600/20"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2">
            <i className="fa-solid fa-users text-sm"></i>
          </div>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white">
            {total}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.totalStudents}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2">
            <i className="fa-solid fa-check text-sm"></i>
          </div>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white">
            {present}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.present}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5">
          <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950 text-red-500 flex items-center justify-center mb-2">
            <i className="fa-solid fa-xmark text-sm"></i>
          </div>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white">
            {absent}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.absent}
          </p>
        </div>
      </div>

      {/* Avg grade banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 mb-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
          <i className="fa-solid fa-chart-line"></i>
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {t.avgGradeClass}: {avgGrade}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.myClasses}
          </p>
        </div>
      </div>

      {/* Student list */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t.studentList}
        </h2>
        <span className="text-xs font-semibold text-slate-400">
          {present}/{total}
        </span>
      </div>

      <div className="flex flex-col gap-2.5 mb-6">
        {students.map((s) => (
          <div
            key={s.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex flex-col gap-2.5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                {s.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {s.name}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {s.studentId}
                </p>
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  s.status === "present"
                    ? "text-emerald-500"
                    : "text-red-500"
                }`}
              >
                {s.status === "present" ? t.present : t.absent}
              </span>
              <button
                onClick={() => toggleStatus(s.id)}
                className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                  s.status === "present"
                    ? "bg-emerald-500"
                    : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    s.status === "present" ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Grade input */}
            <div className="flex items-center gap-2 pl-[52px]">
              <label className="text-xs text-slate-400 dark:text-slate-500 shrink-0">
                {t.grade}:
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={s.grade}
                onChange={(e) => updateGrade(s.id, e.target.value)}
                placeholder="—"
                className="w-16 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-sm font-semibold text-slate-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-xs text-slate-400 dark:text-slate-500">/ 5</span>
            </div>
          </div>
        ))}
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        className={`w-full rounded-xl py-3.5 mb-6 flex items-center justify-center gap-2 font-bold text-sm shadow-lg transition-opacity ${
          saved
            ? "bg-emerald-500 text-white shadow-emerald-500/20"
            : "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-blue-600/20 hover:opacity-90"
        }`}
      >
        <i className={`fa-solid ${saved ? "fa-check" : "fa-floppy-disk"}`}></i>
        {saved ? t.saved : t.saveChanges}
      </button>
    </TeacherLayout>
  );
}
