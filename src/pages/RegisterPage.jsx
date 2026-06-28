import { Link } from "react-router-dom";
import { useApp, translations } from "../context/AppContext";

const features = [
  { icon: "fa-shield-alt", key: "secureAccess", descKey: "secureDesc" },
  { icon: "fa-sync-alt", key: "cloudSync", descKey: "cloudDesc" },
  { icon: "fa-brain", key: "aiInsights", descKey: "aiDesc" },
];

export default function RegisterPage() {
  const { lang } = useApp();
  const t = translations[lang];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-6 bg-slate-50 dark:bg-slate-950">
      <div className="fixed top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        {/* Header */}
        <div className="px-7 pt-7 pb-0 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-full px-3.5 py-1.5 mb-5">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-violet-600 rounded-md flex items-center justify-center text-white text-xs">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <span className="font-extrabold text-sm text-blue-600 dark:text-blue-400 font-jakarta">
              SMART SCHOOL
            </span>
          </div>

          <h1 className="font-extrabold text-[22px] text-blue-600 dark:text-blue-400 mb-1.5 font-jakarta">
            SMART SCHOOL
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            {t.joinNetwork}
          </p>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-1">
            <div className="flex-1 h-[3px] rounded-full bg-blue-600"></div>
            <div className="flex-1 h-[3px] rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex-1 h-[3px] rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap tracking-wide ml-1">
              {t.stepOf} 1 OF 3
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="px-7 py-5">
          {/* Full Name */}
          <div className="mb-3.5">
            <label className="block text-[13px] font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              {t.fullName}
            </label>
            <div className="relative">
              <i className="fa-solid fa-user absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none"></i>
              <input
                type="text"
                placeholder={t.enterFullName}
                className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-[13px] font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              {t.emailAddress}
            </label>
            <div className="relative">
              <i className="fa-solid fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none"></i>
              <input
                type="email"
                placeholder={t.emailPlaceholder}
                className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all"
              />
            </div>
          </div>

          {/* Continue Button */}
          <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg text-[15px] font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all">
            {t.continue}
            <i className="fa-solid fa-arrow-right"></i>
          </button>

          {/* Already have account */}
          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">
            {t.alreadyHave}{" "}
            <Link to="/" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
              {t.logIn}
            </Link>
          </p>

          {/* Features */}
          <div className="flex flex-col gap-3 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
            {features.map((f) => (
              <div key={f.key} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 text-sm shrink-0">
                  <i className={`fa-solid ${f.icon}`}></i>
                </div>
                <div>
                  <strong className="block text-[13px] font-semibold text-slate-800 dark:text-slate-200">
                    {t[f.key]}
                  </strong>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {t[f.descKey]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
