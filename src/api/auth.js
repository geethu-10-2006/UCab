import axios from "axios";

// backend base URL
const API = "http://localhost:5000/api/users";


// REGISTER API
export const registerUser = async (data) => {
  return await axios.post(`${API}/register`, data);
};



// LOGIN API
export const loginUser = async (data) => {
  return await axios.post(`${API}/login`, data);
};