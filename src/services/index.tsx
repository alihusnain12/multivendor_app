import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000/api",
  timeout: 10000,
});

// Function to set up interceptors - call this after store is initialized
export const setupInterceptors = (store: any) => {
  // Request interceptor: attach token from Redux store on every request
  api.interceptors.request.use((config) => {
    const token = store.getState().auth.accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Response interceptor: handle 401s globally
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Token expired or invalid - clear auth state
        store.dispatch({ type: "auth/logout/fulfilled" });
      }
      return Promise.reject(error);
    },
  );
};
