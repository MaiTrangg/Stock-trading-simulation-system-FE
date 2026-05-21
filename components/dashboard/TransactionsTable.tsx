//
// "use client";
//
// import { Card, Table, ConfigProvider, theme } from "antd";
// import { StatusTag } from "components/common/StatusTag";
// import { LoadingSpin } from "components/common/LoadingSpin";
//
// const tableThemeConfig = {
//     components: {
//         Table: {
//             headerBg: "#1e293b",
//             headerColor: "#94a3b8",
//             headerBorderRadius: 8,
//             colorBgContainer: "#1e293b",
//             colorText: "#f1f5f9",
//             colorTextHeading: "#94a3b8",
//             colorBorderSecondary: "#334155",
//             borderColor: "#334155",
//         },
//     },
//     algorithm: theme.darkAlgorithm,
// };
//
// const formatCurrency = (v: number) => v?.toLocaleString("vi-VN");
//
// export default function TransactionsTable({ transactions, loading }: any) {
//     if (loading) return <LoadingSpin />;
//
//     const dataSource = transactions || [];
//
//     const columns = [
//         {
//             title: "Thời gian",
//             dataIndex: "createdAt",
//             key: "createdAt",
//             width: 160,
//             render: (date: string) => {
//                 const d = new Date(date);
//                 return (
//                     <div className="flex flex-col">
//                         <span className="text-gray-200">
//                             {d.toLocaleTimeString("vi-VN", { hour: '2-digit', minute: '2-digit' })}
//                         </span>
//                         <span className="text-[11px] text-gray-500">
//                             {d.toLocaleDateString("vi-VN")}
//                         </span>
//                     </div>
//                 );
//             },
//         },
//         {
//             title: "Loại giao dịch",
//             dataIndex: "type",
//             key: "type",
//             render: (type: string) => <StatusTag status={type} />,
//         },
//         {
//             title: "Số tiền",
//             dataIndex: "amount",
//             key: "amount",
//             align: "right" as const,
//             render: (amount: number, record: any) => {
//                 // Phân loại cộng/trừ tiền dựa trên danh sách trạng thái của bạn
//                 const isPositive = [
//                     "DEPOSIT",
//                     "REFUND",
//                     "CANCEL_REFUND",
//                     "TRADE_SELL",
//                     "RELEASE"
//                 ].includes(record.type);
//
//                 return (
//                     <span className={`font-mono font-bold ${isPositive ? "text-green-500" : "text-red-400"}`}>
//                         {isPositive ? "+" : "-"} {formatCurrency(amount)}
//                         <span className="text-[10px] ml-1 opacity-70">VND</span>
//                     </span>
//                 );
//             },
//         },
//     ];
//
//     return (
//         <ConfigProvider theme={tableThemeConfig}>
//             <Card
//                 title={<span className="text-white font-semibold">Lịch sử giao dịch</span>}
//                 className="bg-[#1e293b] border-none rounded-xl shadow-lg"
//                 styles={{ header: { borderBottom: "1px solid #334155" }, body: { padding: 0 } }}
//             >
//                 <Table
//                     columns={columns}
//                     dataSource={dataSource.slice(0, 10)}
//                     rowKey="id"
//                     pagination={false}
//                     size="middle"
//                     onRow={() => ({ className: "cursor-pointer hover:bg-[#2d3a4f] transition-colors" })}
//                 />
//             </Card>
//         </ConfigProvider>
//     );
// }

"use client";

import { Card, Table, ConfigProvider, theme } from "antd";
import { StatusTag } from "components/common/StatusTag";
// import { LoadingSpin } from "components/common/LoadingSpin";

const tableThemeConfig = {
    components: {
        Table: {
            headerBg: "#1e293b",
            headerColor: "#94a3b8",
            headerBorderRadius: 8,
            colorBgContainer: "#1e293b",
            colorText: "#f1f5f9",
            colorTextHeading: "#94a3b8",
            colorBorderSecondary: "#334155",
            borderColor: "#334155",
        },
    },
    algorithm: theme.darkAlgorithm,
};

const formatCurrency = (v: number) => v?.toLocaleString("vi-VN");

export default function TransactionsTable({ transactions, loading }: any) {
    // if (loading) return <LoadingSpin />;

    const dataSource = transactions || [];

    const columns = [
        {
            title: "Thời gian",
            dataIndex: "createdAt",
            key: "createdAt",
            width: 140, // Cố định chiều rộng cột để cuộn ngang ổn định
            fixed: 'left' as const, // Giữ cột thời gian đứng yên khi cuộn ngang (tùy chọn)
            render: (date: string) => {
                const d = new Date(date);
                return (
                    <div className="flex flex-col leading-tight">
                        <span className="text-gray-200 font-medium">
                            {d.toLocaleTimeString("vi-VN", { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className="text-[10px] text-gray-500">
                            {d.toLocaleDateString("vi-VN")}
                        </span>
                    </div>
                );
            },
        },
        {
            title: "Loại giao dịch",
            dataIndex: "type",
            key: "type",
            width: 150,
            render: (type: string) => <StatusTag status={type} />,
        },
        {
            title: "Số tiền",
            dataIndex: "amount",
            key: "amount",
            width: 160,
            align: "right" as const,
            render: (amount: number, record: any) => {
                const isPositive = [
                    "DEPOSIT",
                    "REFUND",
                    "CANCEL_REFUND",
                    "TRADE_SELL",
                    "RELEASE"
                ].includes(record.type);

                return (
                    <span className={`font-mono font-bold text-[14px] ${isPositive ? "text-green-500" : "text-red-400"}`}>
                        {isPositive ? "+" : "-"} {formatCurrency(amount)}
                        <span className="text-[10px] ml-1 opacity-70">VND</span>
                    </span>
                );
            },
        },
    ];

    return (
        <ConfigProvider theme={tableThemeConfig}>
            <div className="transactions-scroll-container">
                <Card
                    title={<span className="text-white font-semibold">Lịch sử giao dịch</span>}
                    className="bg-[#1e293b] border-none rounded-xl shadow-lg overflow-hidden"
                    styles={{ header: { borderBottom: "1px solid #334155", padding: "0 24px" }, body: { padding: 0 } }}
                >
                    <Table
                        columns={columns}
                        dataSource={dataSource}
                        rowKey="id"
                        pagination={false}
                        size="middle"
                        // Kích hoạt cả x (ngang) và y (dọc)
                        // x: 'max-content' sẽ tự động kích hoạt cuộn ngang khi màn hình nhỏ hơn tổng width các cột
                        loading={loading}
                        scroll={{ y: 380, x: 'max-content' }}
                        onRow={() => ({ className: "cursor-pointer hover:bg-[#2d3a4f] transition-colors" })}
                    />
                </Card>

                <style jsx global>{`
                    /* Ép hiển thị thanh cuộn dọc */
                    .transactions-scroll-container .ant-table-body {
                        overflow-y: auto !important;
                    }
                    
                    /* Tùy chỉnh thanh cuộn (Scrollbar) cho cả dọc và ngang */
                    .transactions-scroll-container .ant-table-body::-webkit-scrollbar,
                    .transactions-scroll-container .ant-table-content::-webkit-scrollbar {
                        width: 6px !important;
                        height: 6px !important; /* Chiều cao cho thanh cuộn ngang */
                        display: block !important;
                    }

                    .transactions-scroll-container .ant-table-body::-webkit-scrollbar-thumb,
                    .transactions-scroll-container .ant-table-content::-webkit-scrollbar-thumb {
                        background: rgba(148, 163, 184, 0.3) !important;
                        border-radius: 10px;
                    }

                    .transactions-scroll-container:hover .ant-table-body::-webkit-scrollbar-thumb,
                    .transactions-scroll-container:hover .ant-table-content::-webkit-scrollbar-thumb {
                        background: rgba(148, 163, 184, 0.5) !important;
                    }

                    .transactions-scroll-container .ant-table-body::-webkit-scrollbar-track,
                    .transactions-scroll-container .ant-table-content::-webkit-scrollbar-track {
                        background: transparent;
                    }

                    .ant-table-header {
                        background: #1e293b !important;
                    }
                    .ant-table-wrapper {
                        min-height: 445px;
                    }
                `}</style>
            </div>
        </ConfigProvider>
    );
}