import axios from "axios";

// Create reusable axios instance
const api = axios.create({
  baseURL: "http://localhost:6000/api", // your backend API URL
});

// ✅ Automatically attach JWT token for protected routes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
