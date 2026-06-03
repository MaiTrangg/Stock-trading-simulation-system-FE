
"use client";
import { Tag } from "antd";

// Cập nhật dải màu xanh sang oklch(72.3% 0.219 149.579) tương đương Hex #4ade80
const CONFIG: Record<string, { className: string; label: string }> = {
    //  TRẠNG THÁI VÍ
    PENDING_DEPOSIT: {
        // Màu cam đất - Đang chờ xử lý
        className: "!bg-[#ff9800]/10 !text-[#ffb74d] !border border-[#ff9800]/20 text-[11px] font-medium px-3 py-1 rounded-full tracking-wide inline-block min-w-[96px] text-center",
        label: "Đang chờ xử lý"
    },
    PENDING_WITHDRAW: {
        // Màu vàng sáng - Đang xử lý
        className: "!bg-[#eab308]/10 !text-[#facc15] !border border-[#eab308]/20 text-[11px] font-medium px-3 py-1 rounded-full tracking-wide inline-block min-w-[96px] text-center",
        label: "Đang xử lý"
    },
    SUCCESS: {
        // Màu xanh oklch (#4ade80) - Thành công
        className: "!bg-[#4ade80]/12 !text-[#4ade80] !border border-[#4ade80]/20 text-[11px] font-bold px-3 py-1 rounded-full tracking-wide inline-block min-w-[96px] text-center",
        label: "Thành công"
    },
    // --- TRẠNG THÁI LỆNH ---
    PENDING: {
        className: "!bg-[#ff9800]/10 !text-[#f2a52b] !border-none text-[11px] font-bold px-2 py-0.5 rounded tracking-wide",
        label: "Chờ khớp"
    },
    PARTIALLY_FILLED: {
        className: "!bg-[#df8f26]/15 !text-[#ee9d31] !border-none text-[11px] font-bold px-2 py-0.5 rounded tracking-wide",
        label: "Khớp một phần"
    },
    FILLED: {
        // Áp dụng màu OKLCH mới: Chữ #4ade80, Nền #4ade80 với 12% opacity
        className: "!bg-[#4ade80]/12 !text-[#4ade80] !border-none text-[11px] font-bold px-2 py-0.5 rounded tracking-wide",
        label: "Đã khớp"
    },
    CANCELLED: {
        className: "!bg-[#f23645]/10 !text-[#f6515e] !border-none text-[11px] font-bold px-2 py-0.5 rounded tracking-wide",
        label: "Đã huỷ"
    },
    REJECTED: {
        className: "!bg-[#2a2e39] !text-[#84878e] !border-none text-[11px] font-medium px-2 py-0.5 rounded",
        label: "Bị từ chối"
    },

    // --- GIAO DỊCH TIỀN (WALLET) ---
    DEPOSIT: {
        // Đồng bộ dải màu OKLCH mới
        className: "!bg-[#4ade80]/12 !text-[#4ade80] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Nạp tiền"
    },
    WITHDRAW: {
        className: "!bg-[#f23645]/10 !text-[#f6515e] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Rút tiền"
    },
    REFUND: {
        className: "!bg-[#007aff]/10 !text-[#0a84ff] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Hoàn tiền"
    },
    CANCEL_REFUND: {
        className: "!bg-[#5ac8fa]/10 !text-[#64d2ff] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Hoàn tiền hủy"
    },
    RESERVE: {
        className: "!bg-[#bf5af2]/10 !text-[#da8fff] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Phong tỏa"
    },
    RELEASE: {
        className: "!bg-[#5e5ce6]/10 !text-[#7d7aff] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Giải tỏa"
    },

    // --- GIAO DỊCH CHỨNG KHOÁN (STOCK) ---
    LOCK_STOCK: {
        className: "!bg-[#ff9500]/10 !text-[#ff9f0a] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Chốt CK"
    },
    RELEASE_STOCK: {
        // Đồng bộ dải màu OKLCH mới
        className: "!bg-[#4ade80]/12 !text-[#4ade80] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Giải phóng CK"
    },

    // --- KHỚP LỆNH THỰC TẾ ---
    TRADE_BUY: {
        className: "!bg-[#ff2d55]/10 !text-[#ff375f] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Khớp mua"
    },
    TRADE_SELL: {
        className: "!bg-[#ffd60a]/10 !text-[#ffd60a] !border-none text-[11px] font-bold px-2 py-0.5 rounded",
        label: "Khớp bán"
    },
};

export const StatusTag = ({ status }: { status: string }) => {
    const cfg = CONFIG[status] || {
        className: "!bg-[#2a2e39] !text-[#d1d4dc] !border-none text-[11px] px-2 py-0.5 rounded",
        label: status
    };

    return (
        <Tag className={cfg.className}>
            {cfg.label}
        </Tag>
    );
};
