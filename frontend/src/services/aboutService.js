import axios from 'axios';

const API_URL = 'http://localhost:5000/api/about';

export const getAboutData = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error('getAboutData error', err);
    throw err;
  }
};
