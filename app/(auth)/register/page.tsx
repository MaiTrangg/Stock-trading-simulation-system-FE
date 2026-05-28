
"use client";
import { useState } from "react";
import { Button, Form, Input, App, Typography } from "antd";
import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

const { Title, Text } = Typography;

export default function RegisterPage() {
    const { message } = App.useApp();
    const router = useRouter();
    const { register } = useAuth();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            await register({
                username: values.username?.trim(), // Bổ sung username truyền lên API
                email: values.email,
                password: values.password,
            });
            message.success("Đăng ký thành công! Vui lòng kiểm tra email để xác thực.");
            router.push("/login");
        } catch (error: any) {
            message.error(error.response?.data?.message || "Đăng ký thất bại");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="text-center mb-8">
                <Title level={3} className="!text-white !font-bold !mb-1">Create Account</Title>
                <Text className="!text-white/60 text-[11px] lowercase tracking-wide">Start your trading journey</Text>
            </div>

            <Form layout="vertical" onFinish={onFinish} className="custom-login-form" requiredMark={false} autoComplete="off">
                {/* BỔ SUNG: Trường Username */}
                <Form.Item name="username" className="mb-4"
                           rules={[
                               { required: true, message: "Vui lòng nhập tên tài khoản!" },
                               { min: 3, message: "Username tối thiểu 3 ký tự" },
                               { pattern: /^[a-zA-Z0-9_]+$/, message: "Username chỉ gồm chữ, số và dấu gạch dưới" }
                           ]}>
                    <Input prefix={<UserOutlined className="text-lg mr-2" />}
                           placeholder="Username" className="!h-12 !rounded-2xl !text-sm px-4" />
                </Form.Item>

                <Form.Item name="email" className="mb-4"
                           rules={[
                               { required: true, message: "Vui lòng nhập email!" },
                               { type: "email", message: "Email không hợp lệ!" },
                           ]}>
                    <Input prefix={<MailOutlined className="text-lg mr-2" />}
                           placeholder="Email" className="!h-12 !rounded-2xl !text-sm px-4" />
                </Form.Item>

                <Form.Item name="password" className="mb-4"
                           rules={[
                               { required: true, message: "Vui lòng nhập mật khẩu!" },
                               { min: 6, message: "Tối thiểu 6 ký tự" },
                           ]}>
                    <Input.Password prefix={<LockOutlined className="text-lg mr-2" />}
                                    placeholder="Password" className="!h-12 !rounded-2xl !text-sm px-4"
                                    autoComplete="new-password" />
                </Form.Item>

                <Form.Item name="confirmPassword" dependencies={["password"]} className="mb-6"
                           rules={[
                               { required: true, message: "Xác nhận mật khẩu!" },
                               ({ getFieldValue }) => ({
                                   validator(_, value) {
                                       if (!value || getFieldValue("password") === value) return Promise.resolve();
                                       return Promise.reject(new Error("Mật khẩu không khớp!"));
                                   },
                               }),
                           ]}>
                    <Input.Password prefix={<LockOutlined className="text-lg mr-2" />}
                                    placeholder="Confirm Password" className="!h-12 !rounded-2xl !text-sm px-4" />
                </Form.Item>

                <Form.Item className="mb-4">
                    <Button type="primary" htmlType="submit" block loading={loading} className="!h-12 !text-base !font-bold !rounded-2xl">
                        Sign up
                    </Button>
                </Form.Item>

                <div className="text-center">
                    <Text className="!text-white/50 text-[11px]">
                        Already have an account?{" "}
                        <span className="text-white cursor-pointer hover:underline" onClick={() => router.push("/login")}>
                            Login
                        </span>
                    </Text>
                </div>
            </Form>
        </>
    );
}
