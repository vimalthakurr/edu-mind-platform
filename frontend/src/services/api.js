import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 8000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("edu_mind_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const unwrap = (response) => response.data?.data ?? response.data;

export const shouldUseDemoFallback = (error) => {
  return !error.response || error.response.status >= 500 || error.response.status === 401;
};

export default api;
