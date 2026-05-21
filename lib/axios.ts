

import axios from "axios";
import { getSession } from "next-auth/react";
import * as process from "process";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
    headers: {
        "Content-Type": "application/json",
    },
});

// Gắn token vào request
api.interceptors.request.use(async (config) => {
    const session = await getSession();
    // console.log("vao axios")
    // console.log("session: "+session);

    if (session?.accessToken) {
        config.headers.Authorization = `Bearer ${session.accessToken}`;
    }
    console.log("🚀 API REQUEST:");
    console.log("URL:", `${config.baseURL}${config.url}`);
    console.log("METHOD:", config.method?.toUpperCase());
    console.log("PARAMS:", config.params);
    console.log("BODY:", config.data);
    console.log("HEADERS:", config.headers);

    return config;
});

// Handle 401 → logout
api.interceptors.response.use(
    (res) => res,
    (error) => {
        if (error.response?.status === 401) {
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;

