import axios from "axios";

// One shared Axios instance used for every API call in the app
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Attach the saved token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;