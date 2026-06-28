import { Link } from "react-router-dom";
import { useApp, translations } from "../context/AppContext";

export default function ForgotPasswordPage() {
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

          {/* Lock Illustration */}
          <div className="relative w-[72px] h-[72px] mx-auto mb-5 bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-950 dark:to-violet-950 rounded-[20px] flex items-center justify-center text-blue-600 dark:text-blue-400 text-3xl">
            <i className="fa-solid fa-lock"></i>
            <span className="absolute top-1.5 right-1.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900"></span>
          </div>

          <h1 className="font-extrabold text-[22px] text-slate-900 dark:text-white mb-1.5 font-jakarta">
            {t.forgotTitle}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            {t.forgotDesc}
          </p>
        </div>

        {/* Body */}
        <div className="px-7 pb-7">
          {/* Email or ID */}
          <div className="mb-5">
            <label className="block text-[13px] font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              {t.emailOrId}
            </label>
            <div className="relative">
              <i className="fa-solid fa-at absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none"></i>
              <input
                type="text"
                placeholder={t.emailIdPlaceholder}
                className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all"
              />
            </div>
          </div>

          {/* Send Link Button */}
          <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg text-[15px] font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all mb-4">
            {t.sendLink}
            <i className="fa-solid fa-paper-plane"></i>
          </button>

          {/* Divider */}
          <div className="h-px bg-slate-100 dark:bg-slate-800 mb-4"></div>

          {/* Back to Login */}
          <Link
            to="/"
            className="w-full py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:border-blue-500 hover:text-blue-600 transition-all no-underline"
          >
            <i className="fa-solid fa-arrow-left"></i>
            {t.backToLogin}
          </Link>

          {/* IT Support */}
          <p className="text-center text-[12.5px] text-slate-400 mt-4">
            {t.needImmediate}{" "}
            <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
              {t.itSupport}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
