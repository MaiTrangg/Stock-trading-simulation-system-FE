
"use client";

import { useStocks } from "@/hooks/useStocks";
import { useRealtimePrices } from "@/hooks/useRealtimePrice";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { StockTable } from "@/components/stocks/StockTable";
import type { MarketIndex } from "@/components/stocks/StockTable";
import { Drawer, App } from "antd";
import { OrderForm } from "@/components/stocks/OrderForm";
import type { LiveStock } from "@/types/stock";

// ============================================================
// HELPER: tính ceiling/floor đúng theo từng sàn
// ============================================================

const CEILING_RATE: Record<string, number> = {
    HOSE:  0.07,
    HNX:   0.10,
    UPCOM: 0.15,
};

function calcLimitPrice(base: number, exchange: string, direction: "ceil" | "floor"): number {
    const rate = CEILING_RATE[exchange.trim().toUpperCase()] ?? 0.07;
    return direction === "ceil" ? base * (1 + rate) : base * (1 - rate);
}

// ============================================================
// COMPONENT
// ============================================================

function StocksPageContent() {
    const { stocks, loading } = useStocks();
    const [liveStocks, setLiveStocks]     = useState<LiveStock[]>([]);
    const stockMapRef                      = useRef<Map<string, LiveStock>>(new Map());
    const [activeTab, setActiveTab]        = useState<string>("Tất cả");
    const [isDrawerOpen, setIsDrawerOpen]  = useState(false);
    const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
    const [sortKey, setSortKey]            = useState<string>("default");

    // Dữ liệu chỉ số thị trường – bạn thay bằng hook/API thực tế
    // Hiện để mảng rỗng để không hiển thị số giả
    const marketIndices: MarketIndex[] = useMemo(() => [], []);

    /* ── REALTIME SOCKET ──────────────────────────────────────── */
    const handlePrice = useCallback((price: any) => {
        // ⚡ IN RA LOG DỮ LIỆU THÔ NHẬN ĐƯỢC TỪ SOCKET REALTIME TẠI ĐÂY
        console.log("📥 [SOCKET REALTIME RAW DATA]:", price);
        const map    = stockMapRef.current;
        const symbol = price.symbol?.trim();

        const existing = map.get(symbol);
        if (!existing) return;

        const newPrice = Number(price.close) || 0;

        //  Lấy giá tham chiếu realtime từ socket nếu có, nếu không thì giữ basePrice cũ
        const socketBase = Number(price.referencePrice) || Number(price.basePrice) || 0;
        const base       = socketBase > 0 ? socketBase : (Number(existing.basePrice) || 0);

        // Chỉ push vào history khi giá thực sự thay đổi
        const currentHistory   = existing.priceHistory ?? [];
        const lastHistoryPrice = currentHistory[currentHistory.length - 1];
        const updatedHistory   =
            newPrice > 0 && newPrice !== lastHistoryPrice
                ? [...currentHistory.slice(-29), newPrice]
                : currentHistory;

        const updated: LiveStock = {
            ...existing,
            basePrice: base,
            price: newPrice,
            priceChange:
                price.priceChange !== undefined
                    ? Number(price.priceChange)
                    : newPrice - base,
            percentChange:
                price.percentChange !== undefined
                    ? Number(price.percentChange)
                    : base > 0
                        ? ((newPrice - base) / base) * 100
                        : 0,
            volume:
                price.volume !== undefined
                    ? Number(price.volume)
                    : existing.volume,
            totalVolume:
                price.totalVolume !== undefined
                    ? Number(price.totalVolume)
                    : existing.totalVolume,
            priceHistory: updatedHistory,
            ceilingPrice:
                price.ceilingPrice !== undefined
                    ? Number(price.ceilingPrice)
                    : existing.ceilingPrice,
            floorPrice:
                price.floorPrice !== undefined
                    ? Number(price.floorPrice)
                    : existing.floorPrice,
            bestBidPrice:
                price.bestBidPrice !== undefined
                    ? Number(price.bestBidPrice)
                    : existing.bestBidPrice,
            bestBidQuantity:
                price.bestBidQuantity !== undefined
                    ? Number(price.bestBidQuantity)
                    : existing.bestBidQuantity,
            bestAskPrice:
                price.bestAskPrice !== undefined
                    ? Number(price.bestAskPrice)
                    : existing.bestAskPrice,
            bestAskQuantity:
                price.bestAskQuantity !== undefined
                    ? Number(price.bestAskQuantity)
                    : existing.bestAskQuantity,
        };

        map.set(symbol, updated);
        setLiveStocks(Array.from(map.values()));
    }, []);

    useRealtimePrices(handlePrice);

    /* ── INIT DATA ────────────────────────────────────────────── */
    useEffect(() => {
        if (!stocks?.length) return;

        const initial: LiveStock[] = stocks.map((s: any) => {
            const latestPrice = Number(s.latestPrice) || 0;
            const exchange    = (s.exchange || "HOSE").trim();
            const base        =
                Number(s.referencePrice) ||
                Number(s.basePrice)      ||
                latestPrice              ||
                0;

            // Lọc bỏ mọi giá trị <= 0 / NaN trong history từ API
            // để tránh điểm 0 lẫn vào mảng làm chart vẽ sai (đường chéo)
            const rawHistory: number[] =
                s.priceHistory?.length > 0
                    ? s.priceHistory.map(Number).filter((v: number) => Number.isFinite(v) && v > 0)
                    : [];

            // Nếu API không có history, khởi tạo từ giá hiện tại (không dùng base=0)
            // Chỉ thêm base vào nếu base hợp lệ VÀ khác với latestPrice
            const initialHistory: number[] =
                rawHistory.length > 0
                    ? rawHistory
                    : latestPrice > 0
                        ? (base > 0 && base !== latestPrice ? [base, latestPrice] : [latestPrice])
                        : [];

            return {
                ...s,
                symbol:       (s.symbol || "").trim(),
                exchange,
                basePrice:    base,
                price:        latestPrice,
                priceChange:  Number(s.priceChange)  || 0,
                percentChange: Number(s.percentChange) || 0,
                volume:       Number(s.volume)       || 0,
                totalVolume:  Number(s.totalVolume)  || 0,
                priceHistory: initialHistory,
                // FIX: tính ceiling/floor đúng theo từng sàn thay vì cứng 7%
                ceilingPrice:
                    Number(s.ceilingPrice) ||
                    calcLimitPrice(base, exchange, "ceil"),
                floorPrice:
                    Number(s.floorPrice) ||
                    calcLimitPrice(base, exchange, "floor"),
                bestBidPrice:    Number(s.bestBidPrice)    || 0,
                bestBidQuantity: Number(s.bestBidQuantity) || 0,
                bestAskPrice:    Number(s.bestAskPrice)    || 0,
                bestAskQuantity: Number(s.bestAskQuantity) || 0,
                // isFavorite:      !!s.isFavorite,
            };

        });

        stockMapRef.current = new Map(initial.map((s) => [s.symbol, s]));
        setLiveStocks(initial);
    }, [stocks]);

    /* ── HANDLERS ─────────────────────────────────────────────── */
    const handleOpenOrderDrawer = useCallback((stock: LiveStock) => {
        setSelectedSymbol(stock.symbol);
        setIsDrawerOpen(true);
    }, []);

    // FIX: isFavorite thực sự toggle và cập nhật Map + state
    // const handleFavoriteToggle = useCallback((stock: LiveStock) => {
    //     const map      = stockMapRef.current;
    //     const existing = map.get(stock.symbol);
    //     if (!existing) return;
    //
    //     const updated = { ...existing, isFavorite: !existing.isFavorite };
    //     map.set(stock.symbol, updated);
    //     setLiveStocks(Array.from(map.values()));
    // }, []);

    // FIX: sort thực sự áp dụng lên danh sách
    const handleSortChange = useCallback((value: string) => {
        setSortKey(value);
    }, []);

    /* ── DERIVED DATA ─────────────────────────────────────────── */
    const currentOrderingStock = useMemo(() => {
        if (!selectedSymbol) return null;
        return stockMapRef.current.get(selectedSymbol) ?? null;
    }, [selectedSymbol, liveStocks]);

    const filteredAndSortedStocks = useMemo(() => {
        // 1. Filter theo tab
        let result = liveStocks;
        if (activeTab === "Yêu thích") {
            // result = liveStocks.filter((s) => s.isFavorite);
        } else if (activeTab !== "Tất cả") {
            result = liveStocks.filter(
                (s) =>
                    s.exchange?.trim().toUpperCase() ===
                    activeTab.trim().toUpperCase()
            );
        }

        // 2. Sort
        const sorted = [...result];
        switch (sortKey) {
            case "price_asc":
                sorted.sort((a, b) => a.price - b.price);
                break;
            case "price_desc":
                sorted.sort((a, b) => b.price - a.price);
                break;
            case "volume_desc":
                sorted.sort((a, b) => b.totalVolume - a.totalVolume);
                break;
            case "change_desc":
                sorted.sort((a, b) => b.percentChange - a.percentChange);
                break;
            default:
                break;
        }

        return sorted;
    }, [liveStocks, activeTab, sortKey]);

    /* ── RENDER ───────────────────────────────────────────────── */
    return (
        <div className="space-y-4">
            <StockTable
                stocks={filteredAndSortedStocks}
                loading={loading}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onOrderClick={handleOpenOrderDrawer}
                // onFavoriteToggle={handleFavoriteToggle}
                onSortChange={handleSortChange}
                marketIndices={marketIndices}
            />

            <Drawer
                title={
                    <div className="text-white">
                        <span className="font-bold text-lg mr-2">Đặt lệnh nhanh:</span>
                        <span className="text-blue-400 font-bold text-xl">
                            {currentOrderingStock?.symbol}
                        </span>
                    </div>
                }
                placement="right"
                onClose={() => setIsDrawerOpen(false)}
                open={isDrawerOpen}
                destroyOnClose
                styles={{
                    wrapper: { width: 380 },
                    section: { backgroundColor: "#0f172a", color: "#fff" },
                    header:  { backgroundColor: "#1e293b", borderBottom: "1px solid #1e293b" },
                    body:    { backgroundColor: "#0f172a", padding: "16px" },
                }}
            >
                {currentOrderingStock && (
                    <OrderForm
                        stock={{
                            id:       currentOrderingStock.id,
                            symbol:   currentOrderingStock.symbol,
                            price:    currentOrderingStock.price,
                            exchange: currentOrderingStock.exchange,
                        }}
                        onSuccess={() => setIsDrawerOpen(false)}
                    />
                )}
            </Drawer>
        </div>
    );
}

export default function StocksPage() {
    return (
        <App>
            <StocksPageContent />
        </App>
    );
}

