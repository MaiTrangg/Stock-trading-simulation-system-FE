// "use client";
// import { Table, Select } from "antd";
// import { WalletTransaction } from "@/hooks/useWallet";
// import { StatusTag } from "@/components/common/StatusTag";
//
// const POSITIVE_TYPES = ["DEPOSIT", "REFUND", "RELEASE"];
//
// interface Props {
//     transactions: WalletTransaction[];
//     loading: boolean;
//     onFilter: (type?: string) => void;
// }
//
// export const TransactionTable = ({ transactions, loading, onFilter }: Props) => {
//     const columns = [
//         {
//             title: "Loại GD", dataIndex: "type", key: "type",
//             render: (v: string) => <StatusTag status={v} />,
//         },
//         {
//             title: "Số tiền", dataIndex: "amount", key: "amount",
//             render: (amount: number, record: WalletTransaction) => {
//                 const isPos = POSITIVE_TYPES.includes(record.type);
//                 return (
//                     <span className={`font-semibold ${isPos ? "text-green-600" : "text-red-500"}`}>
//                         {isPos ? "+" : "-"}{amount?.toLocaleString("vi-VN")} VNĐ
//                     </span>
//                 );
//             },
//         },
//         {
//             title: "Thời gian", dataIndex: "createdAt", key: "createdAt",
//             render: (v: string) => v ? new Date(v).toLocaleString("vi-VN") : "—",
//         },
//     ];
//
//     return (
//         <div>
//             <Select placeholder="Lọc theo loại" allowClear className="w-44 mb-4"
//                     onChange={(v) => onFilter(v)}
//                     options={[
//                         { value: "DEPOSIT",  label: "Nạp tiền"   },
//                         { value: "WITHDRAW", label: "Rút tiền"   },
//                         { value: "REFUND",   label: "Hoàn tiền"  },
//                         { value: "RELEASE",  label: "Giải phóng" },
//                         { value: "LOCK",     label: "Đặt cọc"    },
//                     ]}
//             />
//             <Table columns={columns} dataSource={transactions} loading={loading}
//                    rowKey="id" pagination={{ pageSize: 10 }} />
//         </div>
//     );
// };
"use client";
import { Table, Select } from "antd";
import { WalletTransaction } from "@/hooks/useWallet";
import { StatusTag } from "@/components/common/StatusTag";

// Danh sách các loại giao dịch tính là cộng tiền
const POSITIVE_TYPES = ["DEPOSIT", "REFUND", "CANCEL_REFUND", "TRADE_SELL", "RELEASE"];

interface Props {
    transactions: WalletTransaction[];
    loading: boolean;
    onFilter: (type?: string) => void;
}

export const TransactionTable = ({ transactions, loading, onFilter }: Props) => {
    const columns = [
        {
            title: "Thời gian",
            dataIndex: "createdAt",
            key: "createdAt",
            width: 110,
            render: (v: string) => {
                const d = new Date(v);
                return (
                    <div className="flex flex-col leading-tight">
                        <span className="text-gray-200 font-medium text-[13px]">
                            {d.toLocaleTimeString("vi-VN", { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className="text-[10px] text-gray-500">
                            {d.toLocaleDateString("vi-VN")}
                        </span>
                    </div>
                );
            }
        },
        {
            title: "Loại giao dịch",
            dataIndex: "type",
            key: "type",
            width: 130,
            render: (v: string) => <StatusTag status={v} />,
        },
        {
            title: "Số tiền",
            dataIndex: "amount",
            key: "amount",
            align: 'right' as const,
            render: (amount: number, record: WalletTransaction) => {
                const isPos = POSITIVE_TYPES.includes(record.type);
                return (
                    <span className={`font-mono font-bold text-[14px] ${isPos ? "text-[#52c41a]" : "text-[#ff4d4f]"}`}>
                        {isPos ? "+" : "-"} {amount?.toLocaleString("vi-VN")}
                        <span className="text-[10px] ml-1 opacity-60">VND</span>
                    </span>
                );
            },
        },
    ];

    return (
        <div className="flex flex-col h-full">
            {/* Header & Filter */}
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-semibold text-base m-0">Lịch sử giao dịch</h3>
                <Select
                    placeholder="Lọc loại GD"
                    allowClear
                    className="w-40"
                    onChange={(v) => onFilter(v)}
                    options={[
                        { value: "DEPOSIT",       label: "Nạp tiền"      },
                        { value: "WITHDRAW",      label: "Rút tiền"      },
                        { value: "RESERVE",       label: "Phong tỏa"     },
                        { value: "RELEASE",       label: "Giải tỏa"      },
                        { value: "TRADE_SELL",    label: "Khớp bán"      },
                        { value: "CANCEL_REFUND", label: "Hoàn tiền hủy" },
                    ]}
                />
            </div>

            {/* Bảng dữ liệu với Scroll */}
            <div className="bg-[#1e293b] rounded-lg overflow-hidden border border-[#334155]">
                <Table
                    columns={columns}
                    dataSource={transactions}
                    loading={loading}
                    rowKey="id"
                    pagination={false} // Tắt phân trang để dùng scroll dọc
                    scroll={{ y: 380 }} // Chiều cao cố định cho khoảng 6 dòng
                    size="middle"
                    className="custom-dark-table"
                />
            </div>
        </div>
    );
};