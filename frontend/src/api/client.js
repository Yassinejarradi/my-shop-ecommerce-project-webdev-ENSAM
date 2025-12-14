// frontend/src/api/client.js
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const client = axios.create({ baseURL: API_URL });
client.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});
export default client;
