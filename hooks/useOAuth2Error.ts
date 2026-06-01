"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { App } from "antd";
import { OAUTH2_ERROR_MESSAGES } from "./useAuth";

export const useOAuth2Error = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { message } = App.useApp();

    useEffect(() => {
        const errorKey = searchParams.get("error");

        if (errorKey && OAUTH2_ERROR_MESSAGES[errorKey]) {
            message.warning(OAUTH2_ERROR_MESSAGES[errorKey]);

            // Xóa tham số lỗi trên thanh địa chỉ để tránh lặp lại thông báo khi F5
            router.replace("/login");
        }
    }, [searchParams, message, router]);
};