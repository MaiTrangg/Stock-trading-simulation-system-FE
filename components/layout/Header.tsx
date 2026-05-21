// "use client";
// import { Layout, Button, Avatar, Dropdown, Typography } from "antd";
// import {
//     MenuFoldOutlined,
//     MenuUnfoldOutlined,
//     UserOutlined,
//     LogoutOutlined,
//     SettingOutlined,
// } from "@ant-design/icons";
// import { useRouter } from "next/navigation";
// import { useAuth } from "@/hooks/useAuth";
//
// const { Header: AntHeader } = Layout;
// const { Text } = Typography;
//
// interface HeaderProps {
//     collapsed: boolean;
//     onToggle: () => void;
// }
//
// export const Header = ({ collapsed, onToggle }: HeaderProps) => {
//     const router = useRouter();
//     const { session, logout } = useAuth();
//
//     const userName = session?.user?.userName || session?.user?.email || "Nhà đầu tư";
//
//     const menuItems = [
//         {
//             key: "profile",
//             icon: <UserOutlined />,
//             label: "Tài khoản",
//             onClick: () => router.push("/profile"),
//         },
//         {
//             key: "settings",
//             icon: <SettingOutlined />,
//             label: "Cài đặt",
//         },
//         { type: "divider" as const },
//         {
//             key: "logout",
//             icon: <LogoutOutlined />,
//             label: "Đăng xuất",
//             danger: true,
//             onClick: logout,
//         },
//     ];
//
//     return (
//         <AntHeader
//             style={{
//                 background: "#fff",
//                 padding: "0 16px",
//                 borderBottom: "1px solid #f0f0f0",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//             }}
//         >
//             <Button
//                 type="text"
//                 icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
//                 onClick={onToggle}
//                 style={{ fontSize: 16, width: 48, height: 48 }}
//             />
//
//             <Dropdown menu={{ items: menuItems }} placement="bottomRight" trigger={["click"]}>
//                 <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
//                     <Avatar icon={<UserOutlined />} style={{ backgroundColor: "#1677ff" }} />
//                     <Text strong className="text-sm">{userName}</Text>
//                 </div>
//             </Dropdown>
//         </AntHeader>
//     );
// };


//v3
// "use client";
//
// export const Header = () => {
//     return (
//         <div className="h-14 border-b border-gray-800 flex items-center justify-between px-4">
//             <div className="text-gray-300">Thị trường: Đang mở cửa</div>
//
//             <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 rounded-full bg-blue-500" />
//             </div>
//         </div>
//     );
// };


// "use client";
// import { SearchOutlined, BellOutlined, UserOutlined } from "@ant-design/icons";
// import { Input, Badge, Avatar } from "antd";
// import { HEADER_CONFIG } from './HeaderConfig';
// import { usePathname } from 'next/navigation';
//
// export const Header = () => {
//     const pathname = usePathname();
//
//     // Xử lý trường hợp dynamic route
//     const getHeaderInfo = () => {
//         if (pathname.startsWith('/stocks/')) {
//             return { title: 'Chi tiết cổ phiếu', desc: 'Thông tin kỹ thuật và biểu đồ thời gian thực' };
//         }
//         return HEADER_CONFIG[pathname] || { title: 'Hệ thống', desc: 'Hệ thống giao dịch chứng khoán' };
//     };
//
//     const { title, desc } = getHeaderInfo();
//     return (
//         <div className="h-16 flex items-center justify-between px-6 bg-[#0f172a]">
//             <div>
//                 <h1 className="text-xl font-semibold text-white">{title}</h1>
//                 <p className="text-xs text-gray-400">{desc}</p>
//             </div>
//
//             <div className="flex items-center gap-6">
//                 <Input
//                     prefix={<SearchOutlined className="text-gray-500"/>}
//                     placeholder="Tìm kiếm mã CK, tên công ty..."
//                     className="w-80 bg-[#1e293b] border-none text-white rounded-full"
//                 />
//
//                 <div className="flex items-center gap-4">
//                     <Badge count={3} size="small">
//                         <BellOutlined className="text-xl text-gray-400 cursor-pointer"/>
//                     </Badge>
//
//                     <div className="flex items-center gap-3 border-l border-gray-700 pl-4">
//                         <div className="text-right">
//                             <div className="text-sm font-medium">Nguyễn Văn A</div>
//                             <div className="text-[10px] text-gray-400">NDT cá nhân</div>
//                         </div>
//                         <Avatar icon={<UserOutlined/>} className="bg-blue-600"/>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

"use client";

import {
    SearchOutlined,
    BellOutlined,
    UserOutlined,
    LogoutOutlined,
} from "@ant-design/icons";

import {
    Input,
    Badge,
    Avatar,
    Dropdown,
    Button,
} from "antd";

import { HEADER_CONFIG } from "./HeaderConfig";

import { usePathname } from "next/navigation";

import { useSession, signOut } from "next-auth/react";

export const Header = () => {

    const pathname = usePathname();

    const { data: session } = useSession();

    /* =========================
       HEADER INFO
    ========================= */

    const getHeaderInfo = () => {

        if (pathname.startsWith("/stocks/")) {

            return {
                title: "Chi tiết cổ phiếu",
                desc: "Thông tin kỹ thuật và biểu đồ thời gian thực",
            };
        }

        return (
            HEADER_CONFIG[pathname] || {
                title: "Hệ thống",
                desc: "Hệ thống giao dịch chứng khoán",
            }
        );
    };

    const { title, desc } = getHeaderInfo();

    /* =========================
       USER INFO
    ========================= */

    const userName =
        session?.user?.userName || "Unknown";

    const roles =
        session?.user?.roles || [];

    const roleLabel =
        roles.includes("ADMIN")
            ? "Quản trị viên"
            : "Nhà đầu tư";

    /* =========================
       DROPDOWN
    ========================= */

    const items = [
        {
            key: "logout",
            icon: <LogoutOutlined />,
            label: "Đăng xuất",
            danger: true,

            onClick: async () => {

                await signOut({
                    callbackUrl: "/login",
                });
            },
        },
    ];

    return (

        <div
            className="
                h-16
                flex
                items-center
                justify-between
                px-6
                bg-[#0f172a]
            "
        >

            {/* LEFT */}

            <div>

                <h1
                    className="
                        text-xl
                        font-semibold
                        text-white
                    "
                >
                    {title}
                </h1>

                <p
                    className="
                        text-xs
                        text-gray-400
                    "
                >
                    {desc}
                </p>

            </div>

            {/* RIGHT */}

            <div
                className="
                    flex
                    items-center
                    gap-6
                "
            >

                {/* SEARCH */}

                <Input
                    prefix={
                        <SearchOutlined
                            className="text-gray-500"
                        />
                    }

                    placeholder="Tìm kiếm mã CK, tên công ty..."

                    className="
                        w-80
                        bg-[#1e293b]
                        border-none
                        text-white
                        rounded-full
                    "
                />

                {/* ACTION */}

                <div
                    className="
                        flex
                        items-center
                        gap-4
                    "
                >

                    {/* NOTIFICATION */}

                    <Badge
                        count={3}
                        size="small"
                    >
                        <BellOutlined
                            className="
                                text-xl
                                text-gray-400
                                cursor-pointer
                            "
                        />
                    </Badge>

                    {/* USER */}

                    <Dropdown
                        menu={{ items }}
                        trigger={["click"]}
                    >

                        <Button
                            type="text"
                            className="
                                !h-auto
                                !p-0
                            "
                        >

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-3
                                    border-l
                                    border-gray-700
                                    pl-4
                                    cursor-pointer
                                "
                            >

                                <div className="text-right">

                                    <div
                                        className="
                                            text-sm
                                            font-medium
                                            text-white
                                        "
                                    >
                                        {userName}
                                    </div>

                                    <div
                                        className="
                                            text-[10px]
                                            text-gray-400
                                        "
                                    >
                                        {roleLabel}
                                    </div>

                                </div>

                                <Avatar
                                    icon={<UserOutlined />}
                                    className="bg-blue-600"
                                />

                            </div>

                        </Button>

                    </Dropdown>

                </div>

            </div>

        </div>
    );
};