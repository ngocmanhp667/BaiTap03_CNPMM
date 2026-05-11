import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});

// Request interceptor — attach access_token to every request
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor — handle common errors
instance.interceptors.response.use(
  (response) => {
    return response.data; // unwrap: return response.data directly
  },
  (error) => {
    if (error?.response?.status === 401) {
      // Optionally handle token expiration globally
      console.warn("Unauthorized — token may be expired.");
    }
    return Promise.reject(error?.response?.data ?? error);
  }
);

export default instance;
