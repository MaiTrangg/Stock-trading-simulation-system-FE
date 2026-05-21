
"use client";
import { Tag } from "antd";

const CONFIG: Record<string, { color: string; label: string }> = {
    // Trạng thái lệnh
    PENDING:          { color: "orange",  label: "Chờ khớp"      },
    FILLED:           { color: "green",   label: "Đã khớp"       },
    PARTIALLY_FILLED: { color: "blue",    label: "Khớp 1 phần"   },
    CANCELLED:        { color: "red",     label: "Đã huỷ"        },

    // Giao dịch tiền (Wallet)
    DEPOSIT:          { color: "green",   label: "Nạp tiền"      },
    WITHDRAW:         { color: "red",     label: "Rút tiền"      },
    REFUND:           { color: "blue",    label: "Hoàn tiền"     },
    CANCEL_REFUND:    { color: "cyan",    label: "Hoàn tiền hủy" },
    RESERVE:          { color: "purple",  label: "Phong tỏa"     },
    RELEASE:          { color: "geekblue",label: "Giải tỏa"      },

    // Giao dịch chứng khoán (Stock)
    LOCK_STOCK:       { color: "volcano", label: "Chốt CK"       },
    RELEASE_STOCK:    { color: "lime",    label: "Giải phóng CK" },

    // Khớp lệnh thực tế
    TRADE_BUY:        { color: "magenta", label: "Khớp mua"      },
    TRADE_SELL:       { color: "gold",    label: "Khớp bán"      },
};

export const StatusTag = ({ status }: { status: string }) => {
    const cfg = CONFIG[status] || { color: "default", label: status };
    return <Tag color={cfg.color}>{cfg.label}</Tag>;
};

