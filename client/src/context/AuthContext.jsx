import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken]       = useState(localStorage.getItem('token') || null);
  const [student, setStudent]   = useState(() => {
    const s = localStorage.getItem('current_student');
    return s ? JSON.parse(s) : null;
  });
  const [recruiter, setRecruiter] = useState(() => {
    const r = localStorage.getItem('current_recruiter');
    return r ? JSON.parse(r) : null;
  });

  // ── Student login ──
  const loginStudent = (tok, data) => {
    localStorage.setItem('token', tok);
    localStorage.setItem('current_student', JSON.stringify(data));
    localStorage.removeItem('current_recruiter');
    setToken(tok);
    setStudent(data);
    setRecruiter(null);
  };

  // ── Recruiter login ──
  const loginRecruiter = (tok, data) => {
    localStorage.setItem('token', tok);
    localStorage.setItem('current_recruiter', JSON.stringify(data));
    localStorage.removeItem('current_student');
    setToken(tok);
    setRecruiter(data);
    setStudent(null);
  };

  // ── Update student in context (after profile edit) ──
  const updateStudent = (data) => {
    localStorage.setItem('current_student', JSON.stringify(data));
    setStudent(data);
  };

  // ── Update recruiter in context (after profile edit) ──
  const updateRecruiter = (data) => {
    localStorage.setItem('current_recruiter', JSON.stringify(data));
    setRecruiter(data);
  };

  // ── Logout ──
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('current_student');
    localStorage.removeItem('current_recruiter');
    setToken(null);
    setStudent(null);
    setRecruiter(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, student, recruiter, loginStudent, loginRecruiter, updateStudent, updateRecruiter, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);