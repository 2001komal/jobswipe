import axios from "axios";

const API_URL = "http://localhost:5000";  
// LOGIN
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      password
    });

    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Login failed" };
  }
};

// CREATE ACCOUNT
export const createAccount = async (email, password, role = "user") => {
  try {
    const response = await axios.post(`${API_URL}/createacc`, {
      email,
      password,
      role
    });

    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Signup failed" };
  }
};
