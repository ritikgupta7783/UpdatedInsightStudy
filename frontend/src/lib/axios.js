import axios from 'axios';

const axiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_ENVIRONMENT === "development"
      ? "http://localhost:5003/api/v1"
      : `${(import.meta.env.VITE_API_URL || "").replace(/\/+$/, "")}/api/v1`,
  withCredentials: true,
});

export default axiosInstance;
