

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