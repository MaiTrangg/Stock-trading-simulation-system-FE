"use client";

import { useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Spin } from "antd";

//  Chứa toàn bộ UI và Logic gốc của bạn
function OAuth2SuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // ref tranh goi 2 lan do React StrictMode
    const called = useRef(false);

    useEffect(() => {
        if (called.current) return;
        called.current = true;

        const accessToken = searchParams.get("accessToken");
        const refreshToken = searchParams.get("refreshToken");

        // Khong co token -> ve login
        if (!accessToken || !refreshToken) {
            router.replace("/login");
            return;
        }

        // Dua token vao NextAuth session qua credentials provider
        signIn("credentials", {
            accessToken,
            refreshToken,
            redirect: false,
        }).then((res) => {
            if (res?.ok) {
                router.replace("/dashboard");
            } else {
                router.replace("/login");
            }
        });
    }, [router, searchParams]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <Spin size="large" description="Dang dang nhap..." />
        </div>
    );
}

//  Component Page chính Export Mặc Định
// Dung de boc Suspense bảo ve khoi loi Prerender luc Build
export default function OAuth2SuccessPage() {
    return (
        <Suspense
            fallback={
                <div className="flex items-center justify-center min-h-screen">
                    <Spin size="large" description="Dang tai..." />
                </div>
            }
        >
            <OAuth2SuccessContent />
        </Suspense>
    );
}