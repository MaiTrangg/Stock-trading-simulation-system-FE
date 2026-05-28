
    "use client";

    import { Table, Button, Select } from "antd";
    import React, { useMemo, useCallback } from "react";
    import { MiniChart } from "./MiniChart";
    import { Tag } from "antd";
    import {
        StarFilled,
        StarOutlined,
        FilterOutlined,
        AppstoreOutlined,
        MenuOutlined,
    } from "@ant-design/icons";
    import type { StockRecord } from "@/types/stock";

    export type { StockRecord };

    interface StockTableProps {
        stocks?: StockRecord[];
        loading?: boolean;
        activeTab?: string;
        onTabChange: (tab: string) => void;
        onOrderClick: (record: StockRecord) => void;
        onFavoriteToggle?: (record: StockRecord) => void;
        onSortChange?: (value: string) => void;
        marketIndices?: MarketIndex[];
    }

    export interface MarketIndex {
        label: string;
        val: string;
        chg: string;
        pct: string;
        up: boolean;
        data: number[];
        volume?: string;
        value?: string;
    }

    const TABS = ["Tất cả", "HOSE", "HNX", "UPCOM", "Yêu thích"] as const;

    const SORT_OPTIONS = [
        { value: "default",     label: "Sắp xếp: Mặc định" },
        { value: "price_asc",   label: "Giá tăng dần" },
        { value: "price_desc",  label: "Giá giảm dần" },
        { value: "volume_desc", label: "KL cao nhất" },
        { value: "change_desc", label: "Tăng mạnh nhất" },
    ] as const;

    // ============================================================
    // 2. UTILS HỆ THỐNG - QUY CHIẾU 100% THEO BASEPRICE
    // ============================================================

    const getStockColorClass = (record: StockRecord): string => {
        const price = Number(record?.price) || 0;
        const base = Number(record?.basePrice) || 0;
        const ceiling = Number(record?.ceilingPrice) || 0;
        const floor = Number(record?.floorPrice) || 0;

        if (price <= 0 || base <= 0) return "text-yellow-500 font-bold";
        if (ceiling > 0 && price >= ceiling) return "text-purple-500 font-bold";
        if (floor > 0 && price <= floor)    return "text-cyan-400 font-bold";

        // So sánh trực tiếp với basePrice
        if (price > base) return "text-green-500 font-bold";
        if (price < base) return "text-red-500 font-bold";
        return "text-yellow-500 font-bold";
    };

    const getTrendColorClass = (price: number, base: number): string => {
        if (price <= 0 || base <= 0 || price === base) return "text-yellow-500";
        return price > base ? "text-green-500" : "text-red-500";
    };

    // ============================================================
    // 3. SUB-COMPONENTS
    // ============================================================

    const StockSymbolCell = React.memo(({ record }: { record: StockRecord }) => (
        <div className="flex flex-col">
        <span className={`text-base tracking-wide ${getStockColorClass(record)}`}>
            {record.symbol}
        </span>
            <span className="text-[11px] text-gray-500 font-medium">
            {record.exchange || "HOSE"}
        </span>
        </div>
    ));
    StockSymbolCell.displayName = "StockSymbolCell";

    const PriceLimitCell = React.memo(({ record }: { record: StockRecord }) => {
        const boxes = [
            { label: "TRẦN", val: record.ceilingPrice, color: "text-purple-400 bg-purple-950/30 border-purple-900/30" },
            { label: "TC",   val: record.basePrice,    color: "text-yellow-500 bg-yellow-950/30 border-yellow-900/30" },
            { label: "SÀN",  val: record.floorPrice,   color: "text-cyan-400 bg-cyan-950/30 border-cyan-900/30" },
        ];
        return (
            <div className="flex gap-1 text-[11px] font-mono justify-start">
                {boxes.map((box) => (
                    <div key={box.label} className={`flex flex-col items-center px-1 rounded border ${box.color}`}>
                        <span className="text-[9px] opacity-80">{box.label}</span>
                        <span className="font-semibold">{Number(box.val) || 0}</span>
                    </div>
                ))}
            </div>
        );
    });
    PriceLimitCell.displayName = "PriceLimitCell";

    const OrderBookCell = React.memo(({ price, quantity, type }: { price: number; quantity: number; type: "bid" | "ask" }) => {
        const isBid = type === "bid";
        const hasData = price > 0;
        const priceColor = hasData ? (isBid ? "text-green-400" : "text-red-400") : "text-gray-600";
        const borderClass = isBid ? "pr-2 border-r border-gray-800/50" : "pl-2 border-l border-gray-800/50";

        return (
            <div className={`flex flex-col font-mono ${borderClass}`}>
            <span className={`${priceColor} font-semibold text-sm`}>
                {hasData ? price : "-"}
            </span>
                <span className="text-[11px] text-gray-400">
                {quantity > 0 ? quantity.toLocaleString("vi-VN") : "-"}
            </span>
            </div>
        );
    });
    OrderBookCell.displayName = "OrderBookCell";

    const MatchResultCell = React.memo(({ record }: { record: StockRecord }) => {
        const price = Number(record.price) || 0;
        const base = Number(record.basePrice) || 0;

        // ÉP LOGIC: Tự tính toán dựa trên basePrice đầu ngày, loại bỏ số 0 lỗi từ API
        const priceChange = price > 0 && base > 0 ? Number((price - base).toFixed(2)) : 0;
        const percentChange = price > 0 && base > 0 ? Number(((priceChange / base) * 100).toFixed(2)) : 0;
        const trendColor = getTrendColorClass(price, base);

        return (
            <div className="flex flex-col items-center bg-[#131e35] py-1 rounded border border-blue-950/50 w-full">
            <span className={`text-base font-bold ${getStockColorClass(record)}`}>
                {price}
            </span>
                <div className="flex gap-1.5 text-xs font-medium mt-0.5 font-mono">
                <span className={trendColor}>
                    {priceChange > 0 ? "+" : ""}{priceChange}
                </span>
                    <span className={trendColor}>
                    ({percentChange > 0 ? "+" : ""}{percentChange}%)
                </span>
                </div>
            </div>
        );
    });
    MatchResultCell.displayName = "MatchResultCell";

    const SparklineCell = React.memo(({ record }: { record: StockRecord }) => {
        const currentPrice = Number(record.price) || 0;
        const base = Number(record.basePrice) || 0;
        const ceiling = Number(record?.ceilingPrice) || 0;
        const floor = Number(record?.floorPrice) || 0;

        const chartData = useMemo(
            () =>
                record.priceHistory && record.priceHistory.length >= 2
                    ? [...record.priceHistory]
                    : [currentPrice, currentPrice],
            [record.priceHistory, currentPrice]
        );

        // MÀU BIỂU ĐỒ: Đồng bộ tuyệt đối theo trục basePrice
        let chartColor = "#eab308"; // Vàng

        if (ceiling > 0 && currentPrice >= ceiling) {
            chartColor = "#a855f7"; // Tím
        } else if (floor > 0 && currentPrice <= floor) {
            chartColor = "#22d3ee"; // Xanh lơ
        } else if (currentPrice > base) {
            chartColor = "#22c55e"; // Xanh lá
        } else if (currentPrice < base) {
            chartColor = "#ef4444"; // Đỏ
        }

        return (
            <div className="flex items-center justify-center">
                <MiniChart color={chartColor} data={chartData} basePrice={base} />
            </div>
        );
    });
    SparklineCell.displayName = "SparklineCell";

    const DEFAULT_INDICES: MarketIndex[] = [
        { label: "VN-INDEX",    val: "--",  chg: "--", pct: "--%", up: true,  data: [], volume: "--", value: "--" },
        { label: "HNX-INDEX",   val: "--",  chg: "--", pct: "--%", up: true,  data: [], volume: "--", value: "--" },
        { label: "UPCOM-INDEX", val: "--",  chg: "--", pct: "--%", up: false, data: [], volume: "--", value: "--" },
        { label: "VN30-INDEX",  val: "--",  chg: "--", pct: "--%", up: true,  data: [], volume: "--", value: "--" },
    ];

    const MarketIndexCard = React.memo(({ item }: { item: MarketIndex }) => (
        <div className="p-4 bg-[#1e293b] rounded-xl border border-gray-800 flex justify-between">
            <div>
                <span className="text-blue-400 font-medium text-xs tracking-wider">{item.label}</span>
                <div className="text-2xl font-bold mt-1 font-mono">{item.val}</div>
                <div className={`${item.up ? "text-green-500" : "text-red-500"} text-xs font-medium mt-1 font-mono`}>
                    {item.chg} ({item.pct})
                </div>
                <div className="text-[10px] text-gray-500 mt-2">
                    KL: {item.volume ?? "--"} | GT: {item.value ?? "--"}
                </div>
            </div>
            <div className="flex items-center pt-2">
                {item.data.length >= 2 && (
                    <MiniChart color={item.up ? "#22c55e" : "#ef4444"} data={item.data} />
                )}
            </div>
        </div>
    ));
    MarketIndexCard.displayName = "MarketIndexCard";

    // ============================================================
    // 4. MAIN STOCKTABLE COMPONENT
    // ============================================================
    export const StockTable: React.FC<StockTableProps> = ({
                                                              stocks = [],
                                                              loading = false,
                                                              activeTab = "Tất cả",
                                                              onTabChange,
                                                              onOrderClick,
                                                              onFavoriteToggle,
                                                              onSortChange,
                                                              marketIndices = DEFAULT_INDICES,
                                                          }) => {
        const columns = useMemo(
            () => [
                {
                    title: "#",
                    dataIndex: "isFavorite",
                    width: 40,
                    align: "center" as const,
                    render: (_: boolean, record: StockRecord) =>
                        record.isFavorite ? (
                            <StarFilled
                                className="text-yellow-400 cursor-pointer hover:text-yellow-300 transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onFavoriteToggle?.(record);
                                }}
                            />
                        ) : (
                            <StarOutlined
                                className="text-gray-500 cursor-pointer hover:text-yellow-500 transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onFavoriteToggle?.(record);
                                }}
                            />
                        ),
                },
                {
                    title: "Mã CK / Sàn",
                    dataIndex: "symbol",
                    width: 120,
                    render: (_: string, record: StockRecord) => <StockSymbolCell record={record} />,
                },
                {
                    title: "Khung Giá",
                    width: 150,
                    render: (_: unknown, record: StockRecord) => <PriceLimitCell record={record} />,
                },
                {
                    title: "Bên Mua (Best Bid)",
                    width: 130,
                    align: "right" as const,
                    render: (_: unknown, record: StockRecord) => (
                        <OrderBookCell
                            price={Number(record.bestBidPrice) || 0}
                            quantity={Number(record.bestBidQuantity) || 0}
                            type="bid"
                        />
                    ),
                },
                {
                    title: "Khớp Lệnh",
                    dataIndex: "price",
                    width: 150,
                    align: "center" as const,
                    render: (_: number, record: StockRecord) => <MatchResultCell record={record} />,
                },
                {
                    title: "Bên Bán (Best Ask)",
                    width: 130,
                    align: "left" as const,
                    render: (_: unknown, record: StockRecord) => (
                        <OrderBookCell
                            price={Number(record.bestAskPrice) || 0}
                            quantity={Number(record.bestAskQuantity) || 0}
                            type="ask"
                        />
                    ),
                },
                {
                    title: "Tổng KL",
                    dataIndex: "totalVolume",
                    width: 110,
                    align: "right" as const,
                    render: (v: number) => (
                        <span className="text-gray-300 font-mono font-medium">
                        {(Number(v) || 0).toLocaleString("vi-VN")}
                    </span>
                    ),
                },
                {
                    title: "Xu Hướng",
                    width: 110,
                    align: "center" as const,
                    render: (_: unknown, record: StockRecord) => <SparklineCell record={record} />,
                },
                // Trong mảng columns:
                {
                    title: "Thao Tác",
                    align: "center" as const,
                    width: 95,
                    render: (_: unknown, record: StockRecord) => {
                        const isFrozen = Number(record.basePrice) <= 0;

                        // Nếu bị đóng băng: Hiện thẻ Tag trạng thái tĩnh, không có hành vi click
                        if (isFrozen) {
                            return (
                                <Tag className="bg-slate-950 text-slate-500 border-slate-800 rounded-md px-2 py-0.5 m-0 text-[11px] font-medium">
                                    TẠM DỪNG
                                </Tag>
                            );
                        }

                        // Nếu bình thường: Hiện nút Đặt Lệnh xanh mướt
                        return (
                            <Button
                                type="primary"
                                size="small"
                                className="bg-green-600 hover:bg-green-500 border-none text-xs font-semibold px-2.5 h-7 rounded-md"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onOrderClick(record);
                                }}
                            >
                                Đặt Lệnh
                            </Button>
                        );
                    }
                }
            ],
            [onOrderClick, onFavoriteToggle]
        );

        const handleSortChange = useCallback(
            (value: string) => {
                onSortChange?.(value);
            },
            [onSortChange]
        );

        return (
            <div className="bg-[#0f172a] text-white">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    {marketIndices.map((item) => (
                        <MarketIndexCard key={item.label} item={item} />
                    ))}
                </div>

                <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-2 bg-[#1e293b] p-1 rounded-lg">
                        {TABS.map((tab) => (
                            <button
                                key={tab}
                                className={`px-4 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
                                    activeTab === tab ? "bg-blue-600 text-white font-medium" : "text-gray-400 hover:bg-gray-800"
                                }`}
                                onClick={() => onTabChange(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <Button icon={<FilterOutlined />} ghost className="border-gray-700 text-gray-400">
                            Bộ lọc
                        </Button>
                        <Select
                            defaultValue="default"
                            style={{ width: 200 }}
                            onChange={handleSortChange}
                            className="custom-dark-select"
                            options={SORT_OPTIONS}
                        />
                        <div className="flex items-center bg-[#1e293b] rounded-lg p-1">
                            <Button type="text" icon={<MenuOutlined />} className="text-gray-400" />
                            <Button type="text" icon={<AppstoreOutlined />} className="text-blue-500" />
                        </div>
                    </div>
                </div>

                <Table
                    columns={columns}
                    dataSource={stocks}
                    loading={loading}
                    rowKey={(r) => r.id ?? r.symbol}
                    pagination={{ pageSize: 10, className: "custom-pagination" }}
                    className="ant-table-dark"
                    scroll={{ x: "max-content" }}
                />
            </div>
        );
    };
