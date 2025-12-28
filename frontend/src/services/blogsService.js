import axios from 'axios';
const API_URL = 'http://localhost:5000/api/blogs';

export const getBlogsPosts = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error('getBlogsPosts error', err);
    throw err;
  }
};

export const getBlogById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error('getBlogById error', err);
    throw err;
  }
};
