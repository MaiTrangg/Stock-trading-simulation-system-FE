import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: {},
                password: {},
            },
            async authorize(credentials) {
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
        // Lưu token vào JWT của NextAuth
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

        // Trả token ra frontend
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

