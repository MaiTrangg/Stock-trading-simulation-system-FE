
"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import api from "@/lib/axios";

//bảng lỗi khi login google thất bại
export const OAUTH2_ERROR_MESSAGES: Record<string, string> = {
    email_already_exists: "Email này đã được đăng ký bằng mật khẩu. Vui lòng đăng nhập bằng hình thức thông thường!",
    account_locked: "Tài khoản của bạn tạm thời đang bị khóa. Vui lòng liên hệ hỗ trợ.",
    oauth2_failed: "Đăng nhập bằng Google thất bại. Vui lòng thử lại sau."
};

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

