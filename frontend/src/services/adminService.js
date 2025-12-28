import axios from 'axios';

const BASE = 'http://localhost:5000/api/admin';

export const getAdminDashboard = async () => {
  const res = await axios.get(`${BASE}`);
  return res.data;
};

export const getCandidates = async () => {
  const res = await axios.get(`${BASE}/candidates`);
  return res.data;
};

export const createCandidate = async (candidate) => {
  const res = await axios.post(`${BASE}/candidates`, candidate);
  return res.data;
};

export const updateCandidate = async (id, candidate) => {
  const res = await axios.put(`${BASE}/candidates/${id}`, candidate);
  return res.data;
};

export const deleteCandidate = async (id) => {
  const res = await axios.delete(`${BASE}/candidates/${id}`);
  return res.data;
};

// --- Employers API ---
export const getEmployers = async () => {
  const res = await axios.get(`${BASE}/employers`);
  return res.data;
};

export const createEmployer = async (employer) => {
  const res = await axios.post(`${BASE}/employers`, employer);
  return res.data;
};

export const updateEmployer = async (id, employer) => {
  const res = await axios.put(`${BASE}/employers/${id}`, employer);
  return res.data;
};

export const deleteEmployer = async (id) => {
  const res = await axios.delete(`${BASE}/employers/${id}`);
  return res.data;
};

// --- Jobs API ---
export const getJobsList = async () => {
  const res = await axios.get(`${BASE}/jobs`);
  return res.data;
};

export const createJob = async (job) => {
  const res = await axios.post(`${BASE}/jobs`, job);
  return res.data;
};

export const updateJob = async (id, job) => {
  const res = await axios.put(`${BASE}/jobs/${id}`, job);
  return res.data;
};

export const deleteJob = async (id) => {
  const res = await axios.delete(`${BASE}/jobs/${id}`);
  return res.data;
};

export default {
  getAdminDashboard,
  getCandidates,
  createCandidate,
  updateCandidate,
  deleteCandidate,
  getEmployers,
  createEmployer,
  updateEmployer,
  deleteEmployer,
  getJobsList,
  createJob,
  updateJob,
  deleteJob
};
