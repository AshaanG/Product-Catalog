import axios from "axios";

export const authAxiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_AUTH_API_KEY
});

export const productAxiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_PRODUCT_API_URL
});

productAxiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});