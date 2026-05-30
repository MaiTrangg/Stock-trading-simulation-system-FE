
"use client";
import Link from "next/link";
import {
    LayoutOutlined,
    LineChartOutlined,
    TransactionOutlined,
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
        { label: "Danh mục đầu tư", href: "/portfolio", icon: <WalletOutlined /> },
        { label: "Ví tiền", href: "/wallet", icon: <WalletOutlined /> },
        { label: "Tài khoản", href: "/profile", icon: <UserOutlined /> },
    ];

    return (
        <div className="w-64 bg-[#0f172a] p-4 flex flex-col border-r border-gray-800">
            <div className="flex items-center gap-2 px-2 mb-10">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">T</div>
                <span className="text-xl font-bold tracking-tight">TradeX</span>
            </div>

            <nav className="flex-1 space-y-1">
                {menu.map((m) => {
                    const active =
                        pathname === m.href ||
                        pathname.startsWith(`${m.href}/`);
                    return (
                        <Link
                            key={m.href}
                            href={m.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                                active
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                    : "text-gray-400 hover:bg-gray-800/50"
                            }`}
                        >
                            <span className="text-lg">{m.icon}</span>
                            <span className="text-sm">{m.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto p-4 bg-[#1e293b]/50 rounded-2xl border border-gray-800">
                <div className="text-[10px] text-gray-500 uppercase mb-2">Trạng thái thị trường</div>
                <div className="flex items-center gap-2 text-xs text-green-500 mb-4">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    Đang mở cửa
                </div>
                <div className="text-[10px] text-gray-500 mb-1 flex items-center gap-1">
                    <ClockCircleOutlined /> Thời gian
                </div>
                <div className="text-xs font-mono">10:15:24 | 05/05/2026</div>
            </div>
        </div>
    );
};