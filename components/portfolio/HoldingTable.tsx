
"use client";

import React, { useMemo } from "react";
import { Table, Card } from "antd";
import { Holding } from "@/hooks/usePortfolio";
import { usePortfolioContext } from "@/contexts/PortfolioContext";

export default function HoldingsTable() {
    const { holdings, loading } = usePortfolioContext();

    const filteredHoldings = useMemo(() => {
        if (!holdings) return [];
        return holdings.filter(h => {
            const total = parseFloat(String(h.totalQuantity || 0));
            const locked = parseFloat(String(h.lockedQuantity || 0));
            return total > 0 || locked > 0;
        });
    }, [holdings]);

    const totalMetrics = useMemo(() => {
        let totalValue = 0;
        let totalPnL = 0;
        let totalCost = 0;

        filteredHoldings.forEach((h) => {
            const pnl = (h.currentPrice - h.avgPrice) * h.totalQuantity;
            totalValue += h.value;
            totalPnL += pnl;
            totalCost += h.avgPrice * h.totalQuantity;
        });

        const totalPnLPercent = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0;
        return { totalValue, totalPnL, totalPnLPercent };
    }, [filteredHoldings]);

    const columns = [
        {
            title: "Mã CK",
            dataIndex: "symbol",
            key: "symbol",
            render: (symbol: string, record: Holding) => (
                <div className="flex flex-col leading-tight">
                    <span className="text-blue-400 font-bold text-sm tracking-wide">{symbol}</span>
                    <span className="text-[10px] text-gray-500 mt-0.5 truncate max-w-[130px]">
                        {record.name}
                    </span>
                </div>
            ),
        },
        {
            title: "Số lượng tổng",
            dataIndex: "totalQuantity",
            key: "totalQuantity",
            align: "right" as const,
            render: (v: number) => <span className="font-mono text-gray-200">{v.toLocaleString("vi-VN")}</span>,
        },
        {
            title: "Khả dụng",
            dataIndex: "availableQuantity",
            key: "availableQuantity",
            align: "right" as const,
            render: (v: number) => <span className="font-mono text-gray-200">{v.toLocaleString("vi-VN")}</span>,
        },
        {
            title: "Tạm khóa",
            dataIndex: "lockedQuantity",
            key: "lockedQuantity",
            align: "right" as const,
            render: (v: number) => (
                <span className={`font-mono ${v > 0 ? "text-orange-400 font-bold" : "text-gray-500"}`}>
                    {v.toLocaleString("vi-VN")}
                </span>
            ),
        },
        {
            title: "Giá vốn TB",
            dataIndex: "avgPrice",
            key: "avgPrice",
            align: "right" as const,
            render: (v: number) => <span className="font-mono text-gray-400">{v.toLocaleString("vi-VN")}</span>,
        },
        {
            title: "Giá thị trường",
            dataIndex: "currentPrice",
            key: "currentPrice",
            align: "right" as const,
            render: (v: number, record: Holding) => {
                const isUp = record.currentPrice >= record.avgPrice;
                return (
                    <span className={`font-mono font-medium ${isUp ? "text-green-400" : "text-red-400"}`}>
                        {v.toLocaleString("vi-VN")}
                    </span>
                );
            },
        },
        {
            title: "Giá trị thị trường",
            dataIndex: "value",
            key: "value",
            align: "right" as const,
            render: (v: number) => <span className="font-mono font-bold text-gray-200">{v.toLocaleString("vi-VN")}</span>,
        },
        {
            title: "Lãi / Lỗ",
            key: "pnl",
            align: "right" as const,
            render: (_: any, record: Holding) => {
                if (record.totalQuantity === 0) {
                    return <span className="font-mono text-gray-500">0 (0.00%)</span>;
                }
                const pnl = (record.currentPrice - record.avgPrice) * record.totalQuantity;
                const pnlPercent = (pnl / (record.avgPrice * record.totalQuantity)) * 100;
                const isPositive = pnl >= 0;

                return (
                    <div className="flex flex-col items-end leading-tight font-mono">
                        <span className={`font-bold ${isPositive ? "text-green-400" : "text-red-400"}`}>
                            {isPositive ? "+" : ""}{pnl.toLocaleString("vi-VN")}
                        </span>
                        <span className={`text-[11px] ${isPositive ? "text-green-500/80" : "text-red-500/80"}`}>
                            ({isPositive ? "+" : ""}{pnlPercent.toFixed(2)}%)
                        </span>
                    </div>
                );
            },
        },
    ];

    return (
        <Card
            title={<span className="text-white font-semibold text-base">Danh mục cổ phiếu nắm giữ</span>}
            className="bg-[#1e293b] border-none rounded-xl shadow-lg overflow-hidden"
            styles={{ header: { borderBottom: "1px solid #27354a", padding: "0 24px" }, body: { padding: 0 } }}
        >
            <Table
                columns={columns}
                dataSource={filteredHoldings}
                rowKey="stockId"
                pagination={false}
                loading={loading}
                size="middle"
                scroll={{ x: "max-content" }}
            />

            {filteredHoldings.length > 0 && (
                <div className="bg-[#151f32] px-6 py-4 flex justify-between items-center border-t border-[#27354a]">
                    <span className="text-gray-400 text-sm font-medium">Tổng giá trị thị trường danh mục</span>
                    <div className="flex items-center gap-6 font-mono">
                        <span className="text-white font-bold text-base">
                            {totalMetrics.totalValue.toLocaleString("vi-VN")} <span className="text-xs text-gray-500 font-sans">VND</span>
                        </span>
                        <div className="flex flex-col items-end leading-none">
                            <span className={`text-sm font-bold ${totalMetrics.totalPnL >= 0 ? "text-green-400" : "text-red-400"}`}>
                                {totalMetrics.totalPnL >= 0 ? "+" : ""}{totalMetrics.totalPnL.toLocaleString("vi-VN")}
                            </span>
                            <span className={`text-[11px] mt-1 ${totalMetrics.totalPnL >= 0 ? "text-green-500" : "text-red-500"}`}>
                                ({totalMetrics.totalPnL >= 0 ? "+" : ""}{totalMetrics.totalPnLPercent.toFixed(2)}%)
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    );
}