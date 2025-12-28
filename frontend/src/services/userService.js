import axios from 'axios';

const API_URL = 'http://localhost:5000/api/user';

export const getUserDashboard = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error('getUserDashboard error', err);
    throw err;
  }
};

export default {
  getUserDashboard,
};
