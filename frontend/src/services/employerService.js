import axios from 'axios';

const BASE = 'http://localhost:5000/api/employer';

export const getEmployerDashboard = async () => {
  const res = await axios.get(`${BASE}`);
  return res.data;
};

// --- Job Postings CRUD ---
export const getJobPostings = async () => {
  const res = await axios.get(`${BASE}/jobs`);
  return res.data;
};

export const createJobPosting = async (job) => {
  const res = await axios.post(`${BASE}/jobs`, job);
  return res.data;
};

export const updateJobPosting = async (id, job) => {
  const res = await axios.put(`${BASE}/jobs/${id}`, job);
  return res.data;
};

export const deleteJobPosting = async (id) => {
  const res = axios.delete(`${BASE}/jobs/${id}`);
  return res.data;
};

export default {
  getEmployerDashboard,
  getJobPostings,
  createJobPosting,
  updateJobPosting,
  deleteJobPosting
};
