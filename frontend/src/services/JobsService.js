import axios from "axios";

const API_URL = "http://localhost:5000/api/jobs";

export const getAllJobs = async () => {
  try {
    const res = await axios.get(API_URL);
    console.log("getAllJobs response", res);
    return res.data;
  } catch (err) {
    console.error("getAllJobs error", err);
    throw err;
  }
};


// Add default export so components that import the default will work
export default {
  getAllJobs
};
