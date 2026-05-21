"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { App, Spin, Typography, Button, Result } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import axios from "@/lib/axios";

const { Text } = Typography;

export default function VerifyEmailPage() {
    const params = useSearchParams();
    const router = useRouter();
    const { message } = App.useApp();
    const token = params.get("token");

    const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

    useEffect(() => {
        if (!token) {
            setStatus("error");
            return;
        }
        axios.get(`/api/auth/verify-email?token=${token}`)
            .then(() => {
                setStatus("success");
                message.success("Xác thực email thành công!");
            })
            .catch(() => {
                setStatus("error");
                message.error("Token không hợp lệ hoặc đã hết hạn");
            });
    }, [token]);

    if (status === "loading") {
        return (
            <div className="flex flex-col items-center gap-4">
                <Spin size="large" />
                <Text className="!text-white/60">Đang xác thực email...</Text>
            </div>
        );
    }

    if (status === "success") {
        return (
            <Result
                icon={<CheckCircleOutlined style={{ color: "#52c41a" }} />}
                title={<span className="text-white">Xác thực thành công!</span>}
                subTitle={<span className="text-white/60">Email của bạn đã được xác thực.</span>}
                extra={
                    <Button type="primary" onClick={() => router.push("/login")}>
                        Đăng nhập ngay
                    </Button>
                }
            />
        );
    }

    return (
        <Result
            icon={<CloseCircleOutlined style={{ color: "#ff4d4f" }} />}
            title={<span className="text-white">Xác thực thất bại</span>}
            subTitle={<span className="text-white/60">Token không hợp lệ hoặc đã hết hạn.</span>}
            extra={
                <Button type="primary" onClick={() => router.push("/login")}>
                    Về trang đăng nhập
                </Button>
            }
        />
    );
}
