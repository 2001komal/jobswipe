import axios from 'axios';
const API_URL = 'http://localhost:5000/api/landing';

export const getLandingData = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error('getLandingData error', err);
    throw err;
  }
};
