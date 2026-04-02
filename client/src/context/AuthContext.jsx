import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const [student, setStudent] = useState(() => {
    const s = localStorage.getItem('current_student');
    return s ? JSON.parse(s) : null;
  });

  const [recruiter, setRecruiter] = useState(() => {
    const r = localStorage.getItem('current_recruiter');
    return r ? JSON.parse(r) : null;
  });

  // admin uses a SEPARATE token key so it never collides with student/recruiter
  const [admin, setAdmin] = useState(() => {
    const a = localStorage.getItem('current_admin');
    return a ? JSON.parse(a) : null;
  });

  const loginStudent = (tok, data) => {
    localStorage.setItem('token', tok);
    localStorage.setItem('current_student', JSON.stringify(data));
    localStorage.removeItem('current_recruiter');
    setToken(tok); setStudent(data); setRecruiter(null);
  };

  const loginRecruiter = (tok, data) => {
    localStorage.setItem('token', tok);
    localStorage.setItem('current_recruiter', JSON.stringify(data));
    localStorage.removeItem('current_student');
    setToken(tok); setRecruiter(data); setStudent(null);
  };

  // ── NEW: Admin login (uses its own key, doesn't touch student/recruiter token)
  const loginAdmin = (tok, data) => {
    localStorage.setItem('admin_token', tok);
    localStorage.setItem('current_admin', JSON.stringify(data));
    setAdmin(data);
  };

  const updateStudent = (data) => {
    localStorage.setItem('current_student', JSON.stringify(data));
    setStudent(data);
  };

  const updateRecruiter = (data) => {
    localStorage.setItem('current_recruiter', JSON.stringify(data));
    setRecruiter(data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('current_student');
    localStorage.removeItem('current_recruiter');
    setToken(null); setStudent(null); setRecruiter(null);
  };

  // ── NEW: Admin logout (only clears admin keys)
  const logoutAdmin = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('current_admin');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{
      token, student, recruiter, admin,
      loginStudent, loginRecruiter, loginAdmin,
      updateStudent, updateRecruiter,
      logout, logoutAdmin
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);