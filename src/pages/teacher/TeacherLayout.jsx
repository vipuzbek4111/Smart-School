import TeacherBottomNav from "./TeacherBottomNav";

export default function TeacherLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-md mx-auto pt-[72px] pb-24 px-4">
        {children}
      </div>
      <TeacherBottomNav />
    </div>
  );
}
