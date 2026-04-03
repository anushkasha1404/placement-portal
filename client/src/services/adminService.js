import axios from 'axios';

// Separate axios instance for admin — uses admin_token, not student/recruiter token
const ADMIN_API = axios.create({ baseURL: 'http://localhost:5000/api/admin' });

ADMIN_API.interceptors.request.use((req) => {
  const token = localStorage.getItem('admin_token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const adminLogin       = (data)        => ADMIN_API.post('/login', data);
export const getAdminStats    = ()            => ADMIN_API.get('/stats');

export const getStudents      = ()            => ADMIN_API.get('/students');
export const deleteStudent    = (id)          => ADMIN_API.delete(`/students/${id}`);
export const updateStudentStatus = (id, status) => ADMIN_API.patch(`/students/${id}/status`, { status });


export const getRecruiters   = ()   => ADMIN_API.get('/recruiters');
export const deleteRecruiter = (id) => ADMIN_API.delete(`/recruiters/${id}`);


export const getCompanies     = ()            => ADMIN_API.get('/companies');
export const createCompany    = (data)        => ADMIN_API.post('/companies', data);
export const updateCompany    = (id, data)    => ADMIN_API.put(`/companies/${id}`, data);
export const deleteCompany    = (id)          => ADMIN_API.delete(`/companies/${id}`);

export const getAdminJobs     = ()            => ADMIN_API.get('/jobs');
export const deleteAdminJob   = (id)          => ADMIN_API.delete(`/jobs/${id}`);

export const getApplications  = ()            => ADMIN_API.get('/applications');
export const updateAppStatus  = (id, status)  => ADMIN_API.put(`/applications/${id}`, { status });


export const sendMessage     = (data) => ADMIN_API.post('/messages', data);
export const getAdminMessages= ()     => ADMIN_API.get('/messages/admin');
export const deleteMessage   = (id)   => ADMIN_API.delete(`/messages/${id}`);

export const getResults       = ()            => ADMIN_API.get('/results');