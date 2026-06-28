import { useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { useApp, translations } from "../../context/AppContext";

const chartData = [62, 70, 58, 80, 75, 45];
const days = ["Du", "Se", "Cho", "Pa", "Ju", "Sha"];

export default function AdminHomePage() {
  const [period, setPeriod] = useState("Kunlik");
  const { lang } = useApp();
  const t = translations[lang];

  const stats = [
    { label: t.totalStudents.toUpperCase(), value: "1,240", change: "+4.2%", changeColor: "text-emerald-500", icon: "fa-user-graduate", iconColor: "text-blue-500", bar: "bg-blue-600", barWidth: "82%" },
    { label: t.totalTeachers.toUpperCase(), value: "86", change: lang === "UZB" ? "Barqaror" : lang === "РУС" ? "Стабильно" : "Stable", changeColor: "text-slate-400", icon: "fa-graduation-cap", iconColor: "text-violet-500", bar: "bg-violet-600", barWidth: "65%" },
    { label: t.totalParents.toUpperCase(), value: "910", change: "+1.8%", changeColor: "text-emerald-500", icon: "fa-people-roof", iconColor: "text-blue-500", bar: "bg-blue-600", barWidth: "74%" },
    { label: t.activeClassesCount.toUpperCase(), value: "42", change: "-2", changeColor: "text-red-500", icon: "fa-school", iconColor: "text-emerald-500", bar: "bg-emerald-500", barWidth: "58%" },
  ];

  const systemLogs = [
    { icon: "fa-user-plus", color: "bg-blue-50 dark:bg-blue-950 text-blue-500", title: "Yangi o'qituvchi ro'yxatdan o'tdi", desc: "Dr. Emiliya Vatson Fan bo'limiga qo'shildi", time: "3 soat oldin" },
    { icon: "fa-circle-check", color: "bg-violet-50 dark:bg-violet-950 text-violet-500", title: "Baholash davri yakunlandi", desc: "1-semestr baholari ota-onalarga ko'rinadi", time: "8 soat oldin" },
    { icon: "fa-gear", color: "bg-red-50 dark:bg-red-950 text-red-500", title: "Tizim profilaktikasi", desc: "Rejalashtirilgan texnik ishlar bajarildi", time: "Kecha" },
  ];

  return (
    <AdminLayout>
      {/* Profile row */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
          AD
        </div>
        <span className="flex-1 text-sm font-bold text-blue-600 dark:text-blue-400">SMART SCHOOL</span>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
      </div>

      {/* Heading */}
      <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">{t.academicOverview}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">{t.academicOverviewDesc}</p>

      {/* Stat cards */}
      <div className="flex flex-col gap-3 mb-5">
        {stats.map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] font-bold text-slate-400 tracking-wide">{s.label}</p>
              <i className={`fa-solid ${s.icon} ${s.iconColor} text-lg`}></i>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{s.value}</span>
              <span className={`text-xs font-semibold ${s.changeColor}`}>{s.change}</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div className={`h-full rounded-full ${s.bar}`} style={{ width: s.barWidth }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Attendance Statistics */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{t.attendanceStats}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === "UZB" ? "Haftalik faollik dinamikasi" : lang === "РУС" ? "Динамика активности за неделю" : "Weekly activity trend"}
            </p>
          </div>
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
            {[t.daily, t.weekly].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-md transition-all ${
                  period === p
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between gap-2 h-28 mb-2">
          {chartData.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
              <div className="w-full rounded-md bg-gradient-to-t from-blue-600 to-violet-500" style={{ height: `${v}%` }}></div>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-slate-400 font-medium">
          {days.map((d) => (
            <span key={d} className="flex-1 text-center">{d}</span>
          ))}
        </div>
      </div>

      {/* System Logs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-5">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-0.5">{t.systemLogs}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          {lang === "UZB" ? "So'nggi administrativ harakatlar" : lang === "РУС" ? "Последние административные действия" : "Recent administrative actions"}
        </p>

        <div className="flex flex-col gap-3 mb-3">
          {systemLogs.map((log, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg ${log.color} flex items-center justify-center shrink-0 text-sm`}>
                <i className={`fa-solid ${log.icon}`}></i>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{log.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{log.desc}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{log.time}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full text-center text-sm font-semibold text-blue-600 dark:text-blue-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          {t.viewAll}
        </button>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white text-lg mb-2">
            <i className="fa-solid fa-boxes-stacked"></i>
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{t.resourceMgmt}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {t.resourceMgmtDesc}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center text-white text-lg mb-2">
            <i className="fa-solid fa-wallet"></i>
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{t.financialPortal}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {t.financialPortalDesc}
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}
