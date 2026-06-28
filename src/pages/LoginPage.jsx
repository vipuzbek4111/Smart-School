import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp, translations } from "../context/AppContext";

const roles = [
  { key: "student", icon: "fa-user-graduate" },
  { key: "teacher", icon: "fa-chalkboard-teacher" },
  { key: "parent", icon: "fa-users" },
  { key: "admin", icon: "fa-user-shield" },
];

export default function LoginPage() {
  const { lang } = useApp();
  const t = translations[lang];
  const [role, setRole] = useState("student");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-6 bg-slate-50 dark:bg-slate-950">
      {/* Glow effects */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        {/* Header */}
        <div className="px-7 pt-7 pb-0 text-center">
          {/* Brand Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-full px-3.5 py-1.5 mb-5">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-violet-600 rounded-md flex items-center justify-center text-white text-xs">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <span className="font-extrabold text-sm text-blue-600 dark:text-blue-400 font-jakarta">
              SMART SCHOOL
            </span>
          </div>

          <h1 className="font-extrabold text-[22px] text-slate-900 dark:text-white mb-1.5 font-jakarta">
            {t.welcome}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            {t.accessWorkspace}
          </p>

          {/* Role Tabs */}
          <div className="grid grid-cols-4 gap-1.5 mb-1">
            {roles.map((r) => (
              <button
                key={r.key}
                onClick={() => setRole(r.key)}
                className={`flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-lg border-[1.5px] text-[11px] font-semibold transition-all ${
                  role === r.key
                    ? "border-blue-600 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400"
                    : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                }`}
              >
                <i className={`fa-solid ${r.icon} text-lg`}></i>
                {t.roles[r.key]}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="px-7 py-5">
          {/* ID Field */}
          <div className="mb-3.5">
            <label className="block text-[13px] font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              {t.studentId}
            </label>
            <div className="relative">
              <i className="fa-solid fa-id-card absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none"></i>
              <input
                type="text"
                placeholder={t.enterId}
                className="w-full pl-9 pr-4 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="mb-2">
            <label className="block text-[13px] font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              {t.password}
            </label>
            <div className="relative">
              <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none"></i>
              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all"
              />
              <button
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors text-sm"
              >
                <i className={`fa-solid ${showPass ? "fa-eye-slash" : "fa-eye"}`}></i>
              </button>
            </div>
          </div>

          {/* Remember / Forgot */}
          <div className="flex items-center justify-between mb-5 mt-2">
            <label className="flex items-center gap-2 text-[13px] text-slate-500 dark:text-slate-400 cursor-pointer">
              <input type="checkbox" className="accent-blue-600" />
              {t.rememberMe}
            </label>
            <Link
              to="/forgot-password"
              className="text-[13px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {t.forgotPassword}
            </Link>
          </div>

          {/* Sign In */}
          <button
            onClick={() => {
              if (role === "teacher") navigate("/teacher");
              else if (role === "admin") navigate("/admin");
              else if (role === "parent") navigate("/parent");
              else navigate("/student");
            }}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg text-[15px] font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all"
          >
            {t.signIn}
            <i className="fa-solid fa-sign-in-alt"></i>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
            <span className="text-xs text-slate-400">{t.or}</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
          </div>

          {/* Google */}
          <button className="w-full py-2.5 border-[1.5px] border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:border-blue-500 hover:text-blue-600 transition-all">
            <i className="fa-brands fa-google"></i>
            {t.continueGoogle}
          </button>
        </div>

        {/* Footer */}
        <div className="px-7 pb-5 pt-3.5 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-[11px] text-slate-400 mb-2">
            © 2025 SMART SCHOOL. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-1.5 flex-wrap text-[11.5px] text-slate-400">
            <button className="hover:text-blue-600 transition-colors">{t.privacy}</button>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <button className="hover:text-blue-600 transition-colors">{t.terms}</button>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <span className="flex items-center gap-1 text-emerald-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              {t.systemStatus}: {t.online}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
