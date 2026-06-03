"use client";
import Link from "next/link";
import React from "react";
import {
    LayoutOutlined,
    LineChartOutlined,
    TransactionOutlined,
    PieChartOutlined,
    WalletOutlined,
    UserOutlined,
    ClockCircleOutlined
} from "@ant-design/icons";
import { usePathname } from "next/navigation";

export const Sidebar = () => {
    const pathname = usePathname();

    const menu = [
        { label: "Tổng quan", href: "/dashboard", icon: <LayoutOutlined /> },
        { label: "Thị trường", href: "/stocks", icon: <LineChartOutlined /> },
        { label: "Lệnh giao dịch", href: "/order", icon: <TransactionOutlined /> },
        // 🌟 Đổi từ WalletOutlined sang PieChartOutlined để phân biệt trực quan giữa Portfolio và Ví tiền
        { label: "Danh mục đầu tư", href: "/portfolio", icon: <PieChartOutlined /> },
        { label: "Ví tiền", href: "/wallet", icon: <WalletOutlined /> },
        { label: "Tài khoản", href: "/profile", icon: <UserOutlined /> },
    ];

    return (
        <div className="w-64 bg-[#0f172a] p-4 flex flex-col border-r border-gray-800 text-white select-none">
            {/* Logo Brand */}
            <div className="flex items-center gap-2.5 px-2 mb-10">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-base shadow-md shadow-blue-600/30">
                    T
                </div>
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    TradeX
                </span>
            </div>

            {/* Navigation links */}
            <nav className="flex-1 space-y-1">
                {menu.map((m) => {
                    const active =
                        pathname === m.href ||
                        pathname.startsWith(`${m.href}/`);
                    return (
                        <Link
                            key={m.href}
                            href={m.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                                active
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 font-medium"
                                    : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-200"
                            }`}
                        >
                            {/* Nhân bản và truyền thẳng class size vào icon, loại bỏ thẻ span bọc dư thừa */}
                            {React.cloneElement(m.icon, {
                                className: `text-lg transition-transform duration-200 ${!active && 'group-hover:scale-105'}`
                            })}
                            <span className="text-sm">{m.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Market Status */}
            <div className="mt-auto p-4 bg-[#1e293b]/40 rounded-2xl border border-gray-800/80 backdrop-blur-sm">
                <div className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-2">
                    Trạng thái thị trường
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium mb-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    Đang mở cửa
                </div>
                <div className="text-[10px] text-gray-500 mb-1 flex items-center gap-1 font-medium">
                    <ClockCircleOutlined className="text-gray-600" /> Thời gian hệ thống
                </div>
                <div className="text-xs font-mono text-gray-300">10:15:24 | 05/05/2026</div>
            </div>
        </div>
    );
};