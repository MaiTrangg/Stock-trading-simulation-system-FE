import NextAuth, { DefaultSession } from "next-auth"; // Thêm DefaultSession vào đây
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
    /**
     * Mở rộng interface Session để có accessToken
     */
    interface Session {
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            userName: string;
            roles: string[];
        } & DefaultSession["user"]; // Kết hợp với các trường mặc định của NextAuth
    }

    /**
     * Khai báo cấu trúc User trả về từ API của bạn
     */
    interface User {
        id: string;
        userName: string;
        email: string;
        roles: string[];
        accessToken: string;
        refreshToken: string;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        accessToken?: string;
        refreshToken?: string;
        id?: string;
        userName?: string;
        roles: string[];
    }
}