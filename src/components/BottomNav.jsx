import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/student", icon: "fa-house", label: "Bosh sahifa" },
  { to: "/student/assignments", icon: "fa-calendar-days", label: "Vazifalar" },
  { to: "/student/grades", icon: "fa-chart-simple", label: "Baholar" },
  { to: "/student/attendance", icon: "fa-calendar-check", label: "Davomat" },
  { to: "/student/profile", icon: "fa-user", label: "Profil" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 z-50 transition-colors duration-300">
      <div className="max-w-md mx-auto grid grid-cols-5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition-colors ${
                isActive
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-slate-400 dark:text-slate-500 hover:text-blue-500"
              }`
            }
          >
            <i className={`fa-solid ${item.icon} text-lg`}></i>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
