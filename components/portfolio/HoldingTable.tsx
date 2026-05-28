"use client";
import { Table, Typography } from "antd";
import { Holding } from "@/hooks/usePortfolio";

const { Text } = Typography;

export const HoldingTable = ({ holdings, loading }: { holdings: Holding[]; loading: boolean }) => {
    const columns = [
        {
            title: "Mã CK", dataIndex: "symbol", key: "symbol",
            render: (v: string) => <span className="font-bold text-blue-600">{v}</span>,
        },
        { title: "Tên công ty", dataIndex: "name", key: "name" },
        { title: "Tổng KL", dataIndex: "totalQuantity", key: "totalQuantity" },
        { title: "KL khả dụng", dataIndex: "availableQuantity", key: "availableQuantity" },
        {
            title: "Giá vốn", dataIndex: "avgPrice", key: "avgPrice",
            render: (v: number) => v?.toLocaleString("vi-VN"),
        },
        {
            title: "Giá hiện tại", dataIndex: "currentPrice", key: "currentPrice",
            render: (v: number) => v?.toLocaleString("vi-VN"),
        },
        {
            title: "Giá trị", dataIndex: "value", key: "value",
            render: (v: number) => <Text strong>{v?.toLocaleString("vi-VN")} VNĐ</Text>,
        },
        {
            title: "Lãi/Lỗ", key: "pnl",
            render: (_: any, r: Holding) => {
                const pnl = (r.currentPrice - r.avgPrice) * r.totalQuantity;
                const pct = r.avgPrice > 0 ? ((r.currentPrice - r.avgPrice) / r.avgPrice) * 100 : 0;
                const isPos = pnl >= 0;
                return (
                    <div className={isPos ? "text-green-600" : "text-red-500"}>
                        <div>{isPos ? "+" : ""}{pnl.toLocaleString("vi-VN")} VNĐ</div>
                        <div className="text-xs">{isPos ? "+" : ""}{pct.toFixed(2)}%</div>
                    </div>
                );
            },
        },
    ];

    return (
        <Table columns={columns} dataSource={holdings} loading={loading}
               rowKey="stockId" pagination={false} scroll={{ x: 900 }} />
    );
};
