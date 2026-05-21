// "use client";
//
// import { signIn } from "next-auth/react";
// import { Button, Form, Input, App, Typography, Divider } from "antd";
// import { UserOutlined, LockOutlined } from "@ant-design/icons";
// import { useRouter } from "next/navigation";
//
// const { Title, Text } = Typography;
//
// export default function LoginPage() {
//     const { message } = App.useApp();
//     const router = useRouter();
//
//     const onFinish = async (values: any) => {
//         const res = await signIn("credentials", {
//             ...values,
//             redirect: false,
//         });
//
//         if (res?.ok) {
//             message.success("Login success");
//             router.push("/dashboard");
//         } else {
//             message.error("Sai email hoặc mật khẩu");
//         }
//     };
//
//
//     return (
//         <div className="max-w-md mx-auto">
//             {/* Header */}
//             <div className="text-center mb-8">
//                 <Title level={3} className="!text-white !font-bold !mb-1">
//                     Welcome Back!
//                 </Title>
//                 <Text className="!text-white/60 text-[11px] tracking-wide">
//                     Please enter your details
//                 </Text>
//             </div>
//
//             <Form
//                 layout="vertical"
//                 onFinish={onFinish}
//                 className="custom-login-form"
//                 requiredMark={false}
//             >
//                 {/* Email */}
//                 <Form.Item
//                     name="email"
//                     className="mb-4"
//                     rules={[{ required: true, message: 'Vui lòng nhập email!' }]}
//                 >
//                     <Input
//                         prefix={<UserOutlined className="text-lg mr-2" />}
//                         placeholder="Email"
//                         autoComplete="off"
//                         className="!h-11 !rounded-2xl !text-sm px-4"
//                     />
//                 </Form.Item>
//
//                 {/* Password */}
//                 <Form.Item
//                     name="password"
//                     className="mb-5"
//                     rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
//                 >
//                     <Input.Password
//                         prefix={<LockOutlined className="text-lg mr-2" />}
//                         placeholder="Password"
//                         autoComplete="new-password"
//                         className="!h-11 !rounded-2xl !text-sm px-4"
//                     />
//                 </Form.Item>
//
//                 {/* Forgot */}
//                 <div className="text-right mb-4">
//                     <Text onClick={() => router.push("/")} className="!text-blue-400 text-[11px] hover:underline cursor-pointer">
//                         forgot password?
//                     </Text>
//                 </div>
//
//                 {/* Login button */}
//                 <Form.Item className="mb-3">
//                     <Button
//                         type="primary"
//                         htmlType="submit"
//                         block
//                         className="!h-11 !text-sm !font-bold !rounded-2xl"
//                     >
//                         Log in
//                     </Button>
//                 </Form.Item>
//
//                 {/* Divider */}
//                 <Divider className="!text-white/40 !text-xs !my-4">
//                     or
//                 </Divider>
//
//                 {/* Google login */}
//                 <Button
//                     block
//                     className="!h-11 !rounded-2xl flex items-center justify-center gap-2"
//                     onClick={() => signIn("google")}
//                 >
//                     <img
//                         src="https://www.svgrepo.com/show/475656/google-color.svg"
//                         className="w-5 h-5"
//                         alt="google"
//                     />
//                     Continue with Google
//                 </Button>
//
//                 {/* Register link */}
//                 <div className="text-center mt-5">
//                     <Text className="!text-white/60 text-[11px]">
//                         Don’t have an account?{" "}
//                         <span
//                             className="text-blue-400 cursor-pointer hover:underline"
//                             onClick={() => router.push("/register")}
//                         >
//                             Create account
//                         </span>
//                     </Text>
//                 </div>
//             </Form>
//         </div>
//     );
// }
"use client";

import { signIn } from "next-auth/react";
import { Button, Form, Input, App, Typography, Divider } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;

export default function LoginPage() {
    const { message } = App.useApp();
    const router = useRouter();

    const onFinish = async (values: any) => {
        const res = await signIn("credentials", {
            ...values,
            redirect: false,
        });

        if (res?.ok) {
            message.success("Login success");
            router.push("/dashboard");
        } else {
            message.error("Sai email hoặc mật khẩu");
        }
    };


    return (
        <div className="max-w-md mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <Title level={3} className="!text-white !font-bold !mb-1">
                    Welcome Back!
                </Title>
                <Text className="!text-white/60 text-[11px] tracking-wide">
                    Please enter your details
                </Text>
            </div>

            <Form
                layout="vertical"
                onFinish={onFinish}
                className="custom-login-form"
                requiredMark={false}
            >
                {/* Email */}
                <Form.Item
                    name="email"
                    className="mb-4"
                    rules={[{ required: true, message: 'Vui lòng nhập email!' }]}
                >
                    <Input
                        prefix={<UserOutlined className="text-lg mr-2" />}
                        placeholder="Email"
                        autoComplete="off"
                        className="!h-11 !rounded-2xl !text-sm px-4"
                    />
                </Form.Item>

                {/* Password */}
                <Form.Item
                    name="password"
                    className="mb-5"
                    rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                >
                    <Input.Password
                        prefix={<LockOutlined className="text-lg mr-2" />}
                        placeholder="Password"
                        autoComplete="new-password"
                        className="!h-11 !rounded-2xl !text-sm px-4"
                    />
                </Form.Item>

                {/* Forgot */}
                <div className="text-right mb-4">
                    <Text onClick={() => router.push("/")} className="!text-blue-400 text-[11px] hover:underline cursor-pointer">
                        forgot password?
                    </Text>
                </div>

                {/* Login button */}
                <Form.Item className="mb-3">
                    <Button
                        type="primary"
                        htmlType="submit"
                        block
                        className="!h-11 !text-sm !font-bold !rounded-2xl"
                    >
                        Log in
                    </Button>
                </Form.Item>

                {/* Divider */}
                <Divider className="!text-white/40 !text-xs !my-4">
                    or
                </Divider>

                {/* Google login */}
                <Button
                    block
                    className="!h-11 !rounded-2xl flex items-center justify-center gap-2"
                    onClick={() => signIn("google")}
                >
                    <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        className="w-5 h-5"
                        alt="google"
                    />
                    Continue with Google
                </Button>

                {/* Register link */}
                <div className="text-center mt-5">
                    <Text className="!text-white/60 text-[11px]">
                        Don’t have an account?{" "}
                        <span
                            className="text-blue-400 cursor-pointer hover:underline"
                            onClick={() => router.push("/register")}
                        >
                            Create account
                        </span>
                    </Text>
                </div>
            </Form>
        </div>
    );
}
