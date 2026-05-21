//
//
// "use client";
//
// import { useStocks } from "@/hooks/useStocks";
// import { useRealtimePrices } from "@/hooks/useRealtimePrice";
// import { useState, useEffect, useCallback } from "react";
// import { StockTable } from "@/components/stocks/StockTable";
//
// export default function StocksPage() {
//     const { stocks, loading } = useStocks();
//     const [liveStocks, setLiveStocks] = useState<any[]>([]);
//
//     useEffect(() => {
//         setLiveStocks(stocks);
//     }, [stocks]);
//
//     const handlePrice = useCallback((price: any) => {
//         setLiveStocks((prev) =>
//             prev.map((s) =>
//                 s.symbol === price.symbol
//                     ? {
//                         ...s,
//                         price: price.close,
//                         change: s.price ? price.close - s.price : 0,
//                         changePercent: s.price
//                             ? ((price.close - s.price) / s.price) * 100
//                             : 0,
//                         volume: price.volume ?? s.volume,
//                     }
//                     : s
//             )
//         );
//     }, []);
//
//     useRealtimePrices(handlePrice);
//
//     return (
//         <div className="space-y-4">
//             <StockTable stocks={liveStocks} loading={loading} />
//         </div>
//     );
// }

// "use client";
//
// import { useStocks } from "@/hooks/useStocks";
// import { useRealtimePrices } from "@/hooks/useRealtimePrice";
// import { useState, useEffect, useRef, useCallback } from "react";
// import { StockTable } from "@/components/stocks/StockTable";
//
// interface LiveStock {
//     id: string;
//     symbol: string;
//     companyName: string;
//     exchange: string;
//     basePrice: number;
//     price: number;
//     change: number;
//     changePercent: number;
//     volume: number;
//     priceHistory: number[];
//     ceilingPrice?: number;
//     floorPrice?: number;
//     bestBidPrice?: number;
//     bestAskPrice?: number;
// }
//
// export default function StocksPage() {
//     const { stocks, loading } = useStocks();
//     const [liveStocks, setLiveStocks] = useState<LiveStock[]>([]);
//     const stockMapRef = useRef<Map<string, LiveStock>>(new Map());
//
//     useEffect(() => {
//         if (!stocks.length) return;
//         const initial: LiveStock[] = stocks.map((s: any) => ({
//             ...s,
//             basePrice: Number(s.price) || 0,
//             price: Number(s.price) || 0,
//             change: 0,
//             changePercent: 0,
//             volume: s.volume || 0,
//             priceHistory: [],
//         }));
//         stockMapRef.current = new Map(initial.map((s) => [s.symbol, s]));
//         setLiveStocks(initial);
//     }, [stocks]);
//
//     //  useCallback → function ổn định, không trigger resubscribe
//     const handlePrice = useCallback((price: any) => {
//         const map = stockMapRef.current;
//         console.log(
//             "Incoming:",
//             price.symbol
//         );
//
//         console.log(
//             "Map size:",
//             stockMapRef.current.size
//         );
//
//         const existing = map.get(price.symbol);
//         console.log(
//             "Existing:",
//             existing
//         );
//
//         if (!existing) return;
//
//         const newPrice = Number(price.close);
//         const base = existing.basePrice;
//
//         const updated: LiveStock = {
//             ...existing,
//             price: newPrice,
//             change: newPrice - base,
//             changePercent: base > 0 ? ((newPrice - base) / base) * 100 : 0,
//             volume: price.volume ?? existing.volume,
//             ceilingPrice: Number(price.ceilingPrice),
//             floorPrice: Number(price.floorPrice),
//             bestBidPrice: Number(price.bestBidPrice),
//             bestAskPrice: Number(price.bestAskPrice),
//             priceHistory: [...existing.priceHistory.slice(-19), newPrice],
//         };
//
//         map.set(price.symbol, updated);
//         setLiveStocks(Array.from(map.values()));
//     }, []); // deps rỗng vì chỉ dùng ref, không dùng state
//
//     useRealtimePrices(handlePrice);
//
//     return (
//         <div className="space-y-4">
//             <StockTable stocks={liveStocks} loading={loading} />
//         </div>
//     );
// }


//18-5-2026
// "use client";
//
// import { useStocks } from "@/hooks/useStocks";
// import { useRealtimePrices } from "@/hooks/useRealtimePrice";
// import { useState, useEffect, useRef, useCallback } from "react";
// import { StockTable } from "@/components/stocks/StockTable";
//
// interface LiveStock {
//     id: string;
//     symbol: string;
//     companyName: string;
//     exchange: string;
//     basePrice: number;
//     price: number;
//     change: number;
//     changePercent: number;
//     volume: number;
//     priceHistory: number[];
//     ceilingPrice?: number;
//     floorPrice?: number;
//     bestBidPrice?: number;
//     bestAskPrice?: number;
// }
//
// export default function StocksPage() {
//     const { stocks, loading } = useStocks();
//
//     const [liveStocks, setLiveStocks] =
//         useState<LiveStock[]>([]);
//
//     const stockMapRef =
//         useRef<Map<string, LiveStock>>(new Map());
//
//
//     // ==============================
//     // ✅ ADDED: kiểm tra stocks reset
//     // ==============================
//     useEffect(() => {
//
//         console.log(
//             "🔄 RESET MAP:",
//             stocks.length,
//             stocks.map(s => s.symbol)
//         );
//
//     }, [stocks]);
//     // ==============================
//
//
//
//     // ==============================
//     // 🔧 MODIFIED: khởi tạo map
//     // ==============================
//     useEffect(() => {
//
//         if (!stocks.length) return;
//
//         const initial: LiveStock[] =
//             stocks.map((s: any) => ({
//                 ...s,
//                 basePrice: Number(s.price) || 0,
//                 price: Number(s.price) || 0,
//                 change: 0,
//                 changePercent: 0,
//                 volume: s.volume || 0,
//                 priceHistory: [],
//             }));
//
//         stockMapRef.current =
//             new Map(
//                 initial.map(
//                     (s) => [s.symbol, s]
//                 )
//             );
//
//         console.log(
//             "✅ INIT MAP SIZE:",
//             stockMapRef.current.size
//         );
//
//         setLiveStocks(initial);
//
//     }, [stocks]);
//     // ==============================
//
//
//
//     const handlePrice =
//         useCallback((price: any) => {
//
//             const map =
//                 stockMapRef.current;
//
//             console.log(
//                 "📩 Incoming:",
//                 price.symbol
//             );
//
//             console.log(
//                 "📦 Map size:",
//                 map.size
//             );
//
//             const existing =
//                 map.get(price.symbol);
//
//             console.log(
//                 "🔍 Existing:",
//                 existing
//             );
//
//             if (!existing) {
//                 console.log(
//                     "❌ Symbol not found:",
//                     price.symbol
//                 );
//
//                 return;
//             }
//
//             const newPrice =
//                 Number(price.close);
//
//             const base =
//                 existing.basePrice;
//
//             const updated: LiveStock = {
//
//                 ...existing,
//
//                 price:
//                 newPrice,
//
//                 change:
//                     newPrice - base,
//
//                 changePercent:
//                     base > 0
//                         ? (
//                         (
//                             newPrice -
//                             base
//                         )
//                         / base
//                     ) * 100
//                         : 0,
//
//                 volume:
//                     price.volume
//                     ?? existing.volume,
//
//                 ceilingPrice:
//                     Number(
//                         price.ceilingPrice
//                     ),
//
//                 floorPrice:
//                     Number(
//                         price.floorPrice
//                     ),
//
//                 bestBidPrice:
//                     Number(
//                         price.bestBidPrice
//                     ),
//
//                 bestAskPrice:
//                     Number(
//                         price.bestAskPrice
//                     ),
//
//                 priceHistory:
//                     [
//                         ...existing
//                             .priceHistory
//                             .slice(-19),
//
//                         newPrice
//                     ]
//             };
//
//
//             map.set(
//                 price.symbol,
//                 updated
//             );
//
//             console.log(
//                 "✅ UPDATED:",
//                 updated.symbol,
//                 updated.price
//             );
//
//             setLiveStocks(
//                 Array.from(
//                     map.values()
//                 )
//             );
//
//         }, []);
//
//
//     useRealtimePrices(
//         handlePrice
//     );
//
//
//     return (
//
//         <div className="space-y-4">
//
//             <StockTable
//                 stocks={liveStocks}
//                 loading={loading}
//             />
//
//         </div>
//
//     );
// }

//21/5/2026
// "use client";
//
// import { useStocks } from "@/hooks/useStocks";
// import { useRealtimePrices } from "@/hooks/useRealtimePrice";
// import { useState, useEffect, useRef, useCallback } from "react";
// import { StockTable } from "@/components/stocks/StockTable";
//
// interface LiveStock {
//     id: string;
//     symbol: string;
//     companyName: string;
//     exchange: string;
//
//     basePrice: number;
//     price: number;
//
//     change: number;
//     changePercent: number;
//
//     volume: number;
//
//     priceHistory: number[];
//
//     ceilingPrice?: number;
//     floorPrice?: number;
//
//     bestBidPrice?: number;
//     bestAskPrice?: number;
// }
//
// export default function StocksPage() {
//
//     const { stocks, loading } =
//         useStocks();
//
//     const [liveStocks, setLiveStocks] =
//         useState<LiveStock[]>([]);
//
//     const stockMapRef =
//         useRef<Map<string, LiveStock>>(
//             new Map()
//         );
//
//
//     /*
//     ==================================
//     DEBUG:
//     kiểm tra API stock reload
//     ==================================
//     */
//     useEffect(() => {
//
//         console.log(
//             "🔄 RESET MAP:",
//             stocks.length,
//             stocks.map(
//                 s => s.symbol
//             )
//         );
//
//     }, [stocks]);
//
//
//
//     /*
//     ==================================
//     INIT STOCK MAP
//     ==================================
//     */
//     useEffect(() => {
//
//         if (!stocks.length)
//             return;
//
//
//         const initial:
//
//             LiveStock[] =
//
//             stocks.map(
//                 (s: any) => ({
//
//                     ...s,
//
//                     symbol:
//                         s.symbol.trim(),
//
//                     basePrice:
//                         Number(
//                             s.latestPrice
//                         ) || 0,
//
//                     price:
//                         Number(
//                             s.latestPrice
//                         ) || 0,
//
//                     change:
//                         0,
//
//                     changePercent:
//                         0,
//
//                     volume:
//                         s.volume || 0,
//
//
//                     // FIX:
//                     // giữ giá đầu tiên
//                     priceHistory:
//                         [
//                             Number(
//                                 s.latestPrice
//                             )
//                         ],
//
//                 })
//             );
//
//
//         stockMapRef.current =
//             new Map(
//
//                 initial.map(
//                     s => [
//
//                         s.symbol,
//
//                         s
//
//                     ]
//                 )
//
//             );
//
//
//         console.log(
//             "✅ INIT MAP:",
//             stockMapRef.current.size
//         );
//
//
//         setLiveStocks(
//             initial
//         );
//
//
//     }, [stocks]);
//
//
//
//
//     /*
//     ==================================
//     REALTIME PRICE UPDATE
//     ==================================
//     */
//     const handlePrice =
//
//         useCallback(
//
//             (price: any) => {
//
//                 const map =
//                     stockMapRef.current;
//
//
//                 const symbol =
//                     price.symbol
//                         ?.trim();
//
//
//                 console.log(
//                     "📩 Incoming:",
//                     symbol
//                 );
//
//
//                 console.log(
//                     "📦 Map size:",
//                     map.size
//                 );
//
//
//                 const existing =
//                     map.get(
//                         symbol
//                     );
//
//
//                 console.log(
//                     "🔍 Existing:",
//                     existing
//                 );
//
//
//                 if (!existing) {
//
//                     console.log(
//                         "❌ Symbol not found:",
//                         symbol
//                     );
//
//                     return;
//
//                 }
//
//
//
//                 const newPrice =
//
//                     Number(
//                         price.close
//                     );
//
//
//                 const base =
//
//                     existing.basePrice;
//
//
//
//                 const updated:
//
//                     LiveStock = {
//
//                     ...existing,
//
//
//                     price:
//                     newPrice,
//
//
//                     // tăng giảm
//                     change:
//
//                         newPrice
//                         -
//                         base,
//
//
//                     // %
//                     changePercent:
//
//                         base > 0
//
//                             ?
//
//                             (
//
//                                 (
//
//                                     newPrice
//                                     -
//                                     base
//
//                                 )
//
//                                 /
//
//                                 base
//
//                             )
//
//                             *
//
//                             100
//
//                             :
//
//                             0,
//
//
//                     volume:
//
//                         price.volume
//                         ??
//
//                         existing.volume,
//
//
//                     ceilingPrice:
//
//                         Number(
//                             price.ceilingPrice
//                         ),
//
//
//                     floorPrice:
//
//                         Number(
//                             price.floorPrice
//                         ),
//
//
//                     bestBidPrice:
//
//                         Number(
//                             price.bestBidPrice
//                         ),
//
//
//                     bestAskPrice:
//
//                         Number(
//                             price.bestAskPrice
//                         ),
//
//
//
//                     // realtime chart
//                     priceHistory:
//
//                         [
//
//                             ...existing
//                                 .priceHistory
//                                 .slice(
//                                     -19
//                                 ),
//
//                             newPrice
//
//                         ]
//
//                 };
//
//
//
//                 map.set(
//
//                     symbol,
//
//                     updated
//
//                 );
//
//
//                 console.log(
//
//                     "✅ UPDATED:",
//
//                     updated.symbol,
//
//                     updated.price,
//
//                     updated.change,
//
//                     updated.changePercent
//
//                 );
//
//
//
//                 setLiveStocks(
//
//                     Array.from(
//
//                         map.values()
//
//                     )
//
//                 );
//
//             },
//
//             []
//
//         );
//
//
//
//     /*
//     ==================================
//     START WEBSOCKET
//     ==================================
//     */
//     useRealtimePrices(
//         handlePrice
//     );
//
//
//
//     return (
//
//         <div
//             className="
//                 space-y-4
//             "
//         >
//
//             <StockTable
//
//                 stocks={
//                     liveStocks
//                 }
//
//                 loading={
//                     loading
//                 }
//
//             />
//
//         </div>
//
//     );
//
// }

"use client";
import { useStocks } from "@/hooks/useStocks";
import { useRealtimePrices } from "@/hooks/useRealtimePrice";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { StockTable } from "@/components/stocks/StockTable";

interface LiveStock {
    id: string;
    symbol: string;
    companyName: string;
    exchange: string;
    basePrice: number;
    price: number;
    change: number;
    changePercent: number;
    volume: number;
    priceHistory: number[];
    ceilingPrice?: number;
    floorPrice?: number;
    bestBidPrice?: number;
    bestAskPrice?: number;
}

export default function StocksPage() {
    const { stocks, loading } = useStocks(); // Đưa lên đầu để sửa lỗi Initialization
    const [liveStocks, setLiveStocks] = useState<LiveStock[]>([]);
    const stockMapRef = useRef<Map<string, LiveStock>>(new Map());
    const [activeTab, setActiveTab] = useState<string>("Tất cả");

    /* ================================== DEBUG: kiểm tra API stock reload ================================== */
    useEffect(() => {
        console.log("🔄 RESET MAP:", stocks.length, stocks.map(s => s.symbol));
    }, [stocks]);

    /* ================================== INIT STOCK MAP ================================== */
    useEffect(() => {
        if (!stocks.length) return;
        const initial: LiveStock[] = stocks.map((s: any) => ({
            ...s,
            symbol: s.symbol.trim(),
            basePrice: Number(s.latestPrice) || 0,
            price: Number(s.latestPrice) || 0,
            change: 0,
            changePercent: 0,
            volume: s.volume || 0,
            priceHistory: [Number(s.latestPrice), Number(s.latestPrice)], // FIX: 2 phần tử để vẽ được chart ngay
        }));

        stockMapRef.current = new Map(initial.map(s => [s.symbol, s]));
        console.log("✅ INIT MAP:", stockMapRef.current.size);
        setLiveStocks(initial);
    }, [stocks]);

    /* ================================== REALTIME PRICE UPDATE ================================== */
    const handlePrice = useCallback((price: any) => {
        const map = stockMapRef.current;
        const symbol = price.symbol?.trim();
        console.log("📩 Incoming:", symbol);
        console.log("📦 Map size:", map.size);

        const existing = map.get(symbol);
        console.log("🔍 Existing:", existing);
        if (!existing) {
            console.log("❌ Symbol not found:", symbol);
            return;
        }

        const newPrice = Number(price.close);
        const base = existing.basePrice;
        const updated: LiveStock = {
            ...existing,
            price: newPrice,
            change: newPrice - base,
            changePercent: base > 0 ? ((newPrice - base) / base) * 100 : 0,
            volume: price.volume ?? existing.volume,
            ceilingPrice: Number(price.ceilingPrice),
            floorPrice: Number(price.floorPrice),
            bestBidPrice: Number(price.bestBidPrice),
            bestAskPrice: Number(price.bestAskPrice),
            priceHistory: [...existing.priceHistory.slice(-19), newPrice]
        };

        map.set(symbol, updated);
        console.log("✅ UPDATED:", updated.symbol, updated.price, updated.change, updated.changePercent);
        setLiveStocks(Array.from(map.values()));
    }, []);

    /* ================================== START WEBSOCKET ================================== */
    useRealtimePrices(handlePrice);

    // FIX: Thêm bộ lọc đồng bộ loại bỏ khoảng trắng và không phân biệt chữ hoa thường
    const filteredStocks = useMemo(() => {
        if (activeTab === "Tất cả") return liveStocks;
        if (activeTab === "Yêu thích") return liveStocks.filter((stock: any) => stock.isFavorite);
        return liveStocks.filter(stock => stock.exchange?.trim().toUpperCase() === activeTab.trim().toUpperCase());
    }, [liveStocks, activeTab]);

    return (
        <div className="space-y-4">
            <StockTable stocks={filteredStocks} loading={loading} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
    );
}