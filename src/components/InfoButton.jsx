import { Link, useLocation } from "react-router-dom";

export default function InfoButton() {
  const location = useLocation();

  // Don't show the button while already on the About page
  if (location.pathname === "/student/about") return null;

  return (
    <Link
      to="/student/about"
      className="fixed bottom-[88px] right-4 z-40 w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center text-lg hover:scale-105 active:scale-95 transition-transform"
      aria-label="Maktab haqida"
    >
      <i className="fa-solid fa-info"></i>
    </Link>
  );
}
