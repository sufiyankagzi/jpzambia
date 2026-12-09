import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

// REQUEST INTERCEPTOR
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log("API REQUEST:", config.method?.toUpperCase(), config.baseURL, config.url);
        console.log("TOKEN AVAILABLE:", !!token);

        return config;
    },
    (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
    (response) => response,

    (error) => {

        console.error("API ERROR STATUS:", error.response?.status);
        console.error("API ERROR URL:", error.config?.url);
        console.error("API ERROR RESPONSE:", error.response?.data);

        // Temporary debugging: token delete nahi karna
        return Promise.reject(error);
    }
);

export default api;