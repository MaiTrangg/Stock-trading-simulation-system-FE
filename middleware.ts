import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const { pathname } = req.nextUrl;

        const isLoggedIn = !!token;
        console.log("token: ",token);
        console.log("pathname: ",pathname);
        console.log("isLoggedIn: ",isLoggedIn);

        // Đã login → không cho vào login/register
        if (
            isLoggedIn &&
            (pathname.startsWith("/login") ||
                pathname.startsWith("/register"))
        ) {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }

        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token, req }) => {
                const { pathname } = req.nextUrl;

                const isPublic =
                    pathname.startsWith("/login") ||
                    pathname.startsWith("/register");

                if (isPublic) return true;

                return !!token;
            },
        },
        pages: {
            signIn: "/login",
        },
    }
);

export const config = {
    matcher: [
        "/login",
        "/register",
        "/dashboard/:path*",
        "/stocks/:path*",
        "/orders/:path*",
        "/portfolio/:path*",
        "/wallet/:path*",
    ],
};