
"use client";

import React, { useState, useMemo } from "react";
import { Table, Card, DatePicker, Select, Input, Button, App } from "antd";
import { CopyOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatusTag } from "@/components/common/StatusTag";
import dayjs from "dayjs";
import { PortfolioTransaction } from "@/contexts/PortfolioContext";

const { RangePicker } = DatePicker;

interface Props {
    transactions: PortfolioTransaction[];
    loading: boolean;
    onFilterChange: (dates: any, type: string) => void;
}

export default function PortfolioTransactionsTable({ transactions, loading, onFilterChange }: Props) {
    const { message } = App.useApp();
    const [dates, setDates] = useState<any>([dayjs("2026-04-29"), dayjs("2026-06-08")]);
    const [type, setType] = useState<string>("ALL");
    const [symbol, setSymbol] = useState<string>("");

    const handleSearch = () => {
        const formattedDates = dates && dates[0] && dates[1] ? [dates[0], dates[1]] : null;
        onFilterChange(formattedDates, type);
    };

    const handleReset = () => {
        const defaultDates = [dayjs("2026-04-29"), dayjs("2026-06-08")];
        setDates(defaultDates);
        setType("ALL");
        setSymbol("");
        onFilterChange(defaultDates, "ALL");
    };

    const copyToClipboard = (text: string) => {
        if (!text) return;
        navigator.clipboard.writeText(text);
        message.success("Đã sao chép mã lệnh thành công!");
    };

    const filteredTransactions = useMemo(() => {
        if (!symbol) return transactions;
        const cleanSymbol = symbol.toLowerCase().trim();
        return transactions.filter(t => t.symbol?.toLowerCase().includes(cleanSymbol));
    }, [transactions, symbol]);

    const columns = [
        {
            title: "Thời gian",
            dataIndex: "createdAt",
            key: "createdAt",
            width: 150,
            render: (date: string) => {
                const d = new Date(date);
                return (
                    <div className="flex flex-col leading-tight font-mono">
                        <span className="text-gray-200 font-medium">
                            {d.toLocaleTimeString("vi-VN", { hour: '2-digit', minute: '2-digit', hour12: false })}
                        </span>
                        <span className="text-[10px] text-gray-500 mt-0.5">{d.toLocaleDateString("vi-VN")}</span>
                    </div>
                );
            },
        },
        {
            title: "Mã CK",
            dataIndex: "symbol",
            key: "symbol",
            render: (v: string) => <span className="text-blue-400 font-bold tracking-wide">{v || "UNKNOWN"}</span>,
        },
        {
            title: "Hành động",
            dataIndex: "type",
            key: "type",
            render: (actionType: string) => <StatusTag status={actionType} />,
        },
        {
            title: "Số lượng",
            dataIndex: "quantity",
            key: "quantity",
            align: "right" as const,
            render: (v: number) => <span className="font-mono font-bold text-gray-200">{v.toLocaleString("vi-VN")} CP</span>,
        },
        {
            title: "Mã lệnh",
            dataIndex: "referenceId",
            key: "referenceId",
            width: 180,
            render: (id: string) => (
                <div className="flex items-center gap-2 group justify-between">
                    <span className="font-mono text-gray-500 text-xs truncate max-w-[120px]" title={id}>
                        {id}
                    </span>
                    <Button
                        type="text"
                        size="small"
                        icon={<CopyOutlined className="text-gray-500 hover:text-blue-400 text-[11px]" />}
                        onClick={() => copyToClipboard(id)}
                        className="p-0 min-w-[20px] h-[20px]"
                    />
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 bg-[#151f32] p-4 rounded-xl border border-[#27354a] mt-6">
                <RangePicker
                    value={dates}
                    onChange={(val) => setDates(val)}
                    className="bg-[#1e293b] border-[#27354a] text-white"
                />
                <Select
                    value={type}
                    onChange={(val) => setType(val)}
                    className="w-40 bg-[#1e293b]"
                    styles={{ popup: { root: { backgroundColor: '#1e293b' } } }}
                    options={[
                        { value: "ALL", label: "Tất cả giao dịch" },
                        { value: "TRADE_BUY", label: "Khớp mua" },
                        { value: "TRADE_SELL", label: "Khớp bán" },
                    ]}
                />
                <Input
                    placeholder="Tìm kiếm mã CK..."
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value)}
                    className="!w-45 bg-[#1e293b] border-[#27354a] text-white"
                    onPressEnter={handleSearch}
                />
                <Button type="primary" onClick={handleSearch} className="bg-blue-600 hover:bg-blue-500 border-none px-5">
                    Tìm kiếm
                </Button>
                <Button type="text" icon={<ReloadOutlined />} onClick={handleReset} className="text-gray-400 hover:text-white">
                    Làm mới
                </Button>
            </div>

            <Card
                title={<span className="text-white font-semibold text-base">Lịch sử giao dịch </span>}
                className="bg-[#1e293b] border-none rounded-xl shadow-lg overflow-hidden"
                styles={{ header: { borderBottom: "1px solid #27354a", padding: "0 24px" }, body: { padding: 0 } }}
            >
                <Table
                    columns={columns}
                    dataSource={filteredTransactions}
                    rowKey="id"
                    pagination={{ pageSize: 5, size: "small", className: "px-6 py-4" }}
                    loading={loading}
                    size="middle"
                />
            </Card>
        </div>
    );
}
