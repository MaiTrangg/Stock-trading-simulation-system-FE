// "use client";
// import { Card, Form, Input, Button, Descriptions, Typography, Divider, App } from "antd";
// import { useAuth } from "@/hooks/useAuth";
// import api from "@/lib/axios";
// import { useState } from "react";
//
// const { Title } = Typography;
//
// export default function ProfilePage() {
//     const { session } = useAuth();
//     const { message } = App.useApp();
//     const [pwLoading, setPwLoading] = useState(false);
//     const [form] = Form.useForm();
//
//     const handleChangePassword = async (values: any) => {
//         setPwLoading(true);
//         try {
//             await api.patch("/api/user/change-password", {
//                 oldPassword: values.oldPassword,
//                 newPassword: values.newPassword,
//             });
//             message.success("Đổi mật khẩu thành công!");
//             form.resetFields();
//         } catch (err: any) {
//             message.error(err?.response?.data?.message || "Đổi mật khẩu thất bại!");
//         } finally {
//             setPwLoading(false);
//         }
//     };
//
//     return (
//         <div className="max-w-2xl">
//             <Title level={3} className="!mb-6">Tài khoản</Title>
//
//             <Card title="Thông tin cá nhân" className="mb-6">
//                 <Descriptions column={1}>
//                     <Descriptions.Item label="Email">{session?.user?.email || "—"}</Descriptions.Item>
//                     <Descriptions.Item label="Tên">{session?.user?.userName || session?.user?.name || "—"}</Descriptions.Item>
//                 </Descriptions>
//             </Card>
//
//             <Card title="Đổi mật khẩu">
//                 <Form form={form} layout="vertical" onFinish={handleChangePassword} requiredMark={false}>
//                     <Form.Item label="Mật khẩu hiện tại" name="oldPassword"
//                                rules={[{ required: true, message: "Vui lòng nhập mật khẩu hiện tại!" }]}>
//                         <Input.Password />
//                     </Form.Item>
//                     <Form.Item label="Mật khẩu mới" name="newPassword"
//                                rules={[
//                                    { required: true, message: "Vui lòng nhập mật khẩu mới!" },
//                                    { min: 6, message: "Tối thiểu 6 ký tự!" },
//                                ]}>
//                         <Input.Password />
//                     </Form.Item>
//                     <Form.Item label="Xác nhận mật khẩu mới" name="confirmNewPassword"
//                                dependencies={["newPassword"]}
//                                rules={[
//                                    { required: true, message: "Vui lòng xác nhận mật khẩu mới!" },
//                                    ({ getFieldValue }) => ({
//                                        validator(_, value) {
//                                            if (!value || getFieldValue("newPassword") === value) return Promise.resolve();
//                                            return Promise.reject(new Error("Mật khẩu không khớp!"));
//                                        },
//                                    }),
//                                ]}>
//                         <Input.Password />
//                     </Form.Item>
//                     <Button type="primary" htmlType="submit" loading={pwLoading}>
//                         Đổi mật khẩu
//                     </Button>
//                 </Form>
//             </Card>
//         </div>
//     );
// }
