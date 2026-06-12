// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: process.env.REACT_APP_API_URL
//     ? `${process.env.REACT_APP_API_URL}/api`
//     : "/api",
// });

// // ✅ Intercept request to add token
// axiosInstance.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// // ✅ Intercept response to handle errors gracefully
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Return error without logging to console for expected HTTP errors (4xx/5xx)
//     // This prevents console noise for expected errors like 401, 404, etc.
//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;
import axios from "axios";

// 🔥 Base URL setup (safe fallback)
const BASE_URL = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api`
  : "http://localhost:5000/api"; // 👈 important fallback fix

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // 👈 helpful if using cookies/auth
});

// ✅ REQUEST INTERCEPTOR (token attach)
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ RESPONSE INTERCEPTOR (clean error handling)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // 👇 Better debugging (important for 404 issues)
    if (error.response) {
      console.log("API ERROR:", {
        status: error.response.status,
        data: error.response.data,
        url: error.config?.url,
      });
    } else {
      console.log("NETWORK ERROR:", error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;