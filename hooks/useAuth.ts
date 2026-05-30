
"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import api from "@/lib/axios";

export const useAuth = () => {
    const { data: session, status } = useSession();

    const login = async (email: string, password: string) => {
        const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });
        if (!res?.ok) throw new Error("Login failed");
        return res;
    };

    const register = async (data: {
        username: string;
        email: string;
        password: string;
    }) => {
        const res = await api.post("/api/auth/register", data);
        return res.data;
    };

    const logout = async () => {
        try {
            if (session?.refreshToken) {
                await api.post("/api/auth/logout", {
                    refreshToken: session.refreshToken,
                });
            }
        } catch (_) {}

        await signOut({ callbackUrl: "/login" });
    };

    return {
        session,
        status,
        accessToken: session?.accessToken,
        isLoggedIn: status === "authenticated",
        login,
        register,
        logout,
    };
};

