
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

import { jwtDecode } from "jwt-decode";

interface JwtPayload {
    sub: string;
    userName?: string;
    email?: string;
    roles?: string[];
    exp?: number;
    iat?: number;
}


const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: {},
                password: {},
                accessToken: {},
                refreshToken: {},
            },
            async authorize(credentials) {
                //  Nhánh OAuth2: backend đã xác thực, token có sẵn → không gọi API
                if (credentials?.accessToken && credentials?.refreshToken) {
                    const payload = jwtDecode<JwtPayload>(
                        credentials.accessToken
                    );
                    return {
                        id: payload.sub ?? "",
                        userName: payload.userName ?? payload.sub ?? "",
                        email: payload.email ?? "",
                        roles: payload.roles ?? [],
                        accessToken: credentials.accessToken,
                        refreshToken: credentials.refreshToken,
                    };
                }

                // Nhánh thường: giữ nguyên logic cũ
                try {
                    const res = await axios.post(
                        `${process.env.BACKEND_URL}/api/auth/login`,
                        {
                            email: credentials?.email,
                            password: credentials?.password,
                        }
                    );

                    const data = res.data.data;
                    if (!data?.accessToken) return null;
                    console.log("ACCESS TOKEN: ",data.accessToken)

                    return {
                        id: data.id,
                        userName: data.userName,
                        email: data.email,
                        roles: data.roles,
                        accessToken: data.accessToken,
                        refreshToken: data.refreshToken,
                    };
                } catch (err) {
                    return null;
                }
            },
        }),
    ],

    session: {
        strategy: "jwt",
    },

    callbacks: {
        // Giữ nguyên hoàn toàn
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = user.accessToken;
                token.refreshToken = user.refreshToken;
                token.id = user.id;
                token.userName = user.userName;
                token.roles = user.roles;
            }
            return token;
        },

        // Giữ nguyên hoàn toàn
        async session({ session, token }) {
            session.accessToken        = (token.accessToken  as string) ?? "";
            session.refreshToken       = (token.refreshToken as string) ?? "";
            session.user.id            = (token.id           as string) ?? "";
            session.user.userName      = (token.userName     as string) ?? "";
            session.user.roles         = (token.roles        as string[]) ?? [];
            return session;
        },
    },

    pages: {
        signIn: "/login",
    },
});

export { handler as GET, handler as POST };
