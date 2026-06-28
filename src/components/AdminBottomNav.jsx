import { NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { to: "/admin", icon: "fa-house", label: "Asosiy" },
  { to: "/admin/students", icon: "fa-user-graduate", label: "O'quvchilar" },
  { to: "/admin/teachers", icon: "fa-chalkboard-user", label: "O'qituvchi" },
  { to: "/admin/parents", icon: "fa-users", label: "Ota-ona" },
  { to: "/admin/classes", icon: "fa-door-open", label: "Sinflar" },
];

export default function AdminBottomNav() {
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 z-50 transition-colors duration-300">
      <div className="max-w-md mx-auto grid grid-cols-6">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/admin"}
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
        <button
          onClick={() => navigate("/")}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition-colors text-slate-400 dark:text-slate-500 hover:text-red-500"
        >
          <i className="fa-solid fa-right-from-bracket text-lg"></i>
          Chiqish
        </button>
      </div>
    </nav>
  );
}
