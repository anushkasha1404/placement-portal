import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home               from "./pages/Home";
import StudentLogin       from "./pages/StudentLogin";
import StudentRegister    from "./pages/StudentRegister";
import StudentDashboard   from "./pages/StudentDashboard";
import RecruiterLogin     from "./pages/RecruiterLogin";
import RecruiterRegister  from "./pages/RecruiterRegister";
import RecruiterDashboard from "./pages/RecruiterDashboard";

function StudentRoute({ children }) {
  const student = localStorage.getItem("current_student");
  return student ? children : <Navigate to="/login" replace />;
}

function RecruiterRoute({ children }) {
  const recruiter = localStorage.getItem("current_recruiter");
  return recruiter ? children : <Navigate to="/recruiter-login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Home (default) ── */}
        <Route path="/"    element={<Home />} />
        <Route path="/home" element={<Home />} />

        {/* ── Student ──
            Home.jsx uses: /login  →  StudentLogin
                           /student-register  →  StudentRegister  */}
        <Route path="/login"            element={<StudentLogin />} />
        <Route path="/student-register" element={<StudentRegister />} />
        <Route
          path="/student/dashboard"
          element={
            <StudentRoute>
              <StudentDashboard />
            </StudentRoute>
          }
        />

        {/* ── Recruiter ──
            Home.jsx uses: /recruiter-login  →  RecruiterLogin
                           /recruiter-register  →  RecruiterRegister  */}
        <Route path="/recruiter-login"    element={<RecruiterLogin />} />
        <Route path="/recruiter-register" element={<RecruiterRegister />} />
        <Route
          path="/recruiter/dashboard"
          element={
            <RecruiterRoute>
              <RecruiterDashboard />
            </RecruiterRoute>
          }
        />

        {/* ── Admin (placeholder) ── */}
        <Route path="/admin-login" element={<Navigate to="/" replace />} />

        {/* ── Other nav links from Home.jsx ── */}
        <Route path="/jobs"     element={<Navigate to="/" replace />} />
        <Route path="/feedback" element={<Navigate to="/" replace />} />
        <Route path="/about"    element={<Navigate to="/" replace />} />

        {/* ── Fallback ── */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}