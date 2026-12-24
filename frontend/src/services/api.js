import axios from "axios";

// One shared Axios instance used for every API call in the app
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;