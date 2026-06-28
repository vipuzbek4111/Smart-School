import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function TopBar() {
  const { lang, setLang, theme, setTheme } = useApp();

  return (
    <div className="fixed top-0 left-0 right-0 h-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 z-50 shadow-sm">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 no-underline">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center text-white text-sm">
          <i className="fa-solid fa-graduation-cap"></i>
        </div>
        <span className="font-extrabold text-[17px] text-blue-600 dark:text-blue-400 font-jakarta">
          SMART SCHOOL
        </span>
      </Link>

      {/* Controls */}
      <div className="flex items-center gap-2">
        {/* Language Selector */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1">
          {["UZB", "ENG", "РУС"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                lang === l
                  ? "bg-blue-600 text-white"
                  : "text-slate-500 dark:text-slate-400 hover:text-blue-600"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="w-9 h-9 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 hover:border-blue-500 transition-all text-sm"
        >
          <i className={`fa-solid ${theme === "light" ? "fa-moon" : "fa-sun"}`}></i>
        </button>
      </div>
    </div>
  );
}
