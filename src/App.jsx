import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from './context/AppContext';
import TopBar from './components/TopBar';
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import HomePage from "./pages/student/HomePage";
import GradesPage from "./pages/student/GradesPage";
import ProfilePage from "./pages/student/ProfilePage";
import AttendancePage from "./pages/student/AttendancePage";
import AssignmentsPage from "./pages/student/AssignmentsPage";
import AboutPage from "./pages/student/AboutPage";
import TeacherHomePage from './pages/teacher/HomePage';
import TeacherAttendance from './pages/teacher/AttendancePage';
import TeacherProfilePage from './pages/teacher/TeacherProfilePage';
import TeacherSchedulePage from './pages/teacher/TeacherSchedulePage';
import TeacherClassesPage from './pages/teacher/TeacherClassesPage';
import ParentHomePage from './pages/parent/ParentHomePage';
import ParentGradesPage from './pages/parent/ParentGradesPage';
import ParentSchedulePage from './pages/parent/ParentSchedulePage';
import ParentMenuPage from './pages/parent/ParentMenuPage';
import AdminClassesPage from './pages/admin/ClassesPage'
import AdminHomePage from './pages/admin/AdminHomePage'
import AdminParentsPage from './pages/admin/ParentsPage'
import AdminProfilePage from './pages/admin/ProfilePage'
import AdminStudentsPage from './pages/admin/StudentsPage'
import AdminTeachersPage from './pages/admin/TeachersPage'

export default function App() {
  return (
    <AppProvider>
      <TopBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Student dashboard pages */}
        <Route path="/student" element={<HomePage />} />
        <Route path="/student/grades" element={<GradesPage />} />
        <Route path="/student/profile" element={<ProfilePage />} />
        <Route path="/student/attendance" element={<AttendancePage />} />
        <Route path="/student/assignments" element={<AssignmentsPage />} />
        <Route path="/student/about" element={<AboutPage />} />

        {/* Teacher dashboard pages */}
        <Route path="/teacher" element={<TeacherHomePage />} />
        <Route path="/teacher/attendance" element={<TeacherAttendance />} />
        <Route path="/teacher/profile" element={<TeacherProfilePage />} />
        <Route path="/teacher/schedule" element={<TeacherSchedulePage />} />
        <Route path="/teacher/classes" element={<TeacherClassesPage />} />

        {/* Parent dashboard pages */}
        <Route path="/parent" element={<ParentHomePage />} />
        <Route path="/parent/grades" element={<ParentGradesPage />} />
        <Route path="/parent/schedule" element={<ParentSchedulePage />} />
        <Route path="/parent/menu" element={<ParentMenuPage />} />

        <Route path="/admin" element={<AdminHomePage />} />
          <Route path="/admin/students" element={<AdminStudentsPage />} />
          <Route path="/admin/parents" element={<AdminParentsPage />} />
          <Route path="/admin/teachers" element={<AdminTeachersPage />} />
          <Route path="/admin/classes" element={<AdminClassesPage />} />
          <Route path="/admin/profile" element={<AdminProfilePage />} />
      </Routes>
    </AppProvider>
  );
}
