import { useNavigate } from "react-router-dom";
import ParentLayout from "./ParentLayout";
import { useApp, translations } from "../../context/AppContext";

const children = [
  { name: "Alex Johnson", info: "10-B sinf • #STU-99281", active: true },
  { name: "Mia Johnson", info: "6-A sinf • #STU-99340", active: false },
];

export default function ParentMenuPage() {
  const navigate = useNavigate();
  const { lang } = useApp();
  const t = translations[lang];

  const menuGroups = [
    {
      title: t.account,
      items: [
        { icon: "fa-user", label: t.profileInfo },
        { icon: "fa-lock", label: t.changePassword },
        { icon: "fa-bell", label: t.notifications },
      ],
    },
    {
      title: t.school,
      items: [
        { icon: "fa-circle-info", label: t.aboutSchool },
        { icon: "fa-calendar", label: t.academicCalendar },
        { icon: "fa-file-invoice", label: t.payments },
      ],
    },
    {
      title: t.help,
      items: [
        { icon: "fa-circle-question", label: t.helpCenter },
        { icon: "fa-headset", label: t.contact },
      ],
    },
  ];

  return (
    <ParentLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t.settings}
        </h1>
        <button className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors">
          <i className="fa-solid fa-gear"></i>
        </button>
      </div>

      {/* Profile */}
      <div className="flex flex-col items-center text-center mb-5">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-2xl mb-3">
          PP
        </div>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Robert Johnson
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          r.johnson@email.com
        </p>
      </div>

      {/* Children */}
      <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-3">
        {t.myChildren}
      </h2>
      <div className="flex flex-col gap-2.5 mb-6">
        {children.map((c, i) => (
          <div key={i} className={`bg-white dark:bg-slate-900 border rounded-xl p-3 flex items-center gap-3 ${c.active ? "border-blue-500" : "border-slate-200 dark:border-slate-700"}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
              {c.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{c.name}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{c.info}</p>
            </div>
            {c.active ? (
              <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full">
                {t.selected}
              </span>
            ) : (
              <button className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {t.select}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Menu groups */}
      {menuGroups.map((group, gi) => (
        <div key={gi} className="mb-6">
          <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-3">
            {group.title}
          </h2>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            {group.items.map((item, i) => (
              <button key={i} className={`w-full flex items-center gap-3 p-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${i !== group.items.length - 1 ? "border-b border-slate-100 dark:border-slate-800" : ""}`}>
                <div className="w-9 h-9 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0">
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <p className="flex-1 text-sm font-bold text-slate-900 dark:text-white">
                  {item.label}
                </p>
                <i className="fa-solid fa-chevron-right text-xs text-slate-300 dark:text-slate-600"></i>
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Logout */}
      <button
        onClick={() => navigate("/")}
        className="w-full bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900 text-red-500 rounded-xl py-3.5 mb-6 flex items-center justify-center gap-2 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
      >
        <i className="fa-solid fa-right-from-bracket"></i>
        {t.logout}
      </button>
    </ParentLayout>
  );
}
