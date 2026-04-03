import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Feedback from "./pages/Feedback";
import About from "./pages/About";
import StudentLogin from "./pages/StudentLogin";
import StudentRegister from "./pages/StudentRegister";
import StudentDashboard from "./pages/StudentDashboard";
import RecruiterLogin from "./pages/RecruiterLogin";
import RecruiterRegister from "./pages/RecruiterRegister";
import RecruiterDashboard from "./pages/RecruiterDashboard";


import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminCompanies from "./pages/admin/AdminCompanies";
import AdminJobs from "./pages/admin/AdminJobs";
import AdminApplications from "./pages/admin/AdminApplications";
import AdminResults from "./pages/admin/AdminResults";
import AdminAnnouncements from "./pages/admin/AdminAnnouncements";
import AdminRecruiters from "./pages/admin/AdminRecruiters";
import AdminMessages   from "./pages/admin/AdminMessages";

function StudentRoute({ children }) {
  const student = localStorage.getItem("current_student");
  return student ? children : <Navigate to="/login" replace />;
}

function RecruiterRoute({ children }) {
  const recruiter = localStorage.getItem("current_recruiter");
  return recruiter ? children : <Navigate to="/recruiter-login" replace />;
}

function AdminRoute({ children }) {
  const token = localStorage.getItem("admin_token");
  return token ? children : <Navigate to="/admin-login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />

        <Route path="/login" element={<StudentLogin />} />
        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/student/dashboard" element={
          <StudentRoute><StudentDashboard /></StudentRoute>
        } />

        <Route path="/recruiter-login" element={<RecruiterLogin />} />
        <Route path="/recruiter-register" element={<RecruiterRegister />} />
        <Route path="/recruiter/dashboard" element={
          <RecruiterRoute><RecruiterDashboard /></RecruiterRoute>
        } />

        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/students" element={<AdminRoute><AdminStudents /></AdminRoute>} />
        <Route path="/admin/companies" element={<AdminRoute><AdminCompanies /></AdminRoute>} />
        <Route path="/admin/jobs" element={<AdminRoute><AdminJobs /></AdminRoute>} />
        <Route path="/admin/applications" element={<AdminRoute><AdminApplications /></AdminRoute>} />
        <Route path="/admin/results" element={<AdminRoute><AdminResults /></AdminRoute>} />
        <Route path="/admin/announcements" element={<AdminRoute><AdminAnnouncements /></AdminRoute>} />

        <Route path="/jobs" element={<Jobs />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin/recruiters" element={<AdminRoute><AdminRecruiters /></AdminRoute>} />
        <Route path="/admin/messages"   element={<AdminRoute><AdminMessages /></AdminRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
        

      </Routes>
    </BrowserRouter>
  );
}