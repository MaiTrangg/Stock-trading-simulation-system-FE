//
//
// "use client";
//
// import React, {
//     createContext,
//     useCallback,
//     useContext,
//     useEffect,
//     useState,
// } from "react";
//
// import api from "@/lib/axios";
// import { useWebSocket } from "@/contexts/WebSocketContext";
//
// /* =========================
//    TYPES
// ========================= */
//
// export interface Holding {
//     stockId: string;
//     symbol: string;
//     name: string;
//     totalQuantity: number;
//     lockedQuantity: number;
//     availableQuantity: number;
//     avgPrice: number;
//     currentPrice: number;
//     value: number;
// }
//
// export interface PortfolioSummary {
//     totalMarketValue: number;
//     totalCost: number;
//     totalPnL: number;
//     totalPnLPercent: number;
//     totalQuantity: number;
// }
//
// interface PortfolioContextType {
//     holdings: Holding[];
//     summary: PortfolioSummary | null;
//     loading: boolean;
//     isPnLPositive: boolean;
//     refetch: () => Promise<void>;
// }
//
// /* =========================
//    CONTEXT
// ========================= */
//
// const PortfolioContext = createContext<PortfolioContextType | null>(null);
//
// /* =========================
//    HOOK — dùng ở bất kỳ page nào
// ========================= */
//
// export const usePortfolioContext = () => {
//     const ctx = useContext(PortfolioContext);
//     if (!ctx) throw new Error(
//         "usePortfolioContext must be used inside PortfolioProvider"
//     );
//     return ctx;
// };
//
// /* =========================
//    PROVIDER
// ========================= */
//
// export function PortfolioProvider({
//                                       userId,
//                                       children,
//                                   }: {
//     userId: string;
//     children: React.ReactNode;
// }) {
//     const client = useWebSocket(); // dùng connection chung
//     const [holdings, setHoldings] = useState<Holding[]>([]);
//     const [summary, setSummary] = useState<PortfolioSummary | null>(null);
//     const [loading, setLoading] = useState(false);
//
//     const fetchPortfolio = useCallback(async () => {
//         if (!userId) return;
//         setLoading(true);
//         try {
//             const [holdingsRes, summaryRes] = await Promise.all([
//                 api.get("/api/portfolio/holdings"),
//                 api.get("/api/portfolio/summary"),
//             ]);
//             setHoldings(holdingsRes.data.data || []);
//             setSummary(summaryRes.data.data || null);
//         } catch (err) {
//             console.error("Failed to fetch portfolio", err);
//         } finally {
//             setLoading(false);
//         }
//     }, [userId]);
//
//     // Initial fetch
//     useEffect(() => {
//         fetchPortfolio();
//     }, [fetchPortfolio]);
//
//     // Realtime — BE push summary mới khi giá thay đổi
//     useEffect(() => {
//         if (!client || !userId) return;
//         const sub = client.subscribe(
//             `/topic/portfolio/${userId}`,
//             (msg) => {
//                 if (!msg.body) return;
//                 try {
//                     setSummary(JSON.parse(msg.body));
//                 } catch {
//                     fetchPortfolio();
//                 }
//             }
//         );
//         return () => sub.unsubscribe();
//     }, [client, userId, fetchPortfolio]);
//
//     return (
//         <PortfolioContext.Provider
//             value={{
//                 holdings,
//                 summary,
//                 loading,
//                 isPnLPositive: (summary?.totalPnL ?? 0) >= 0,
//                 refetch: fetchPortfolio,
//             }}
//         >
//             {children}
//         </PortfolioContext.Provider>
//     );
// }



"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";

import api from "@/lib/axios";
import { useWebSocket } from "@/contexts/WebSocketContext";

/* =========================
   TYPES
========================= */

export interface Holding {
    stockId: string;
    symbol: string;
    name: string;
    totalQuantity: number;
    lockedQuantity: number;
    availableQuantity: number;
    avgPrice: number;
    currentPrice: number;
    value: number;
}

export interface PortfolioSummary {
    totalMarketValue: number;
    totalCost: number;
    totalPnL: number;
    totalPnLPercent: number;
    totalQuantity: number;
}

interface PortfolioContextType {
    holdings: Holding[];
    summary: PortfolioSummary | null;
    loading: boolean;
    isPnLPositive: boolean;
    refetch: () => Promise<void>;
}

/* =========================
   CONTEXT
========================= */

const PortfolioContext = createContext<PortfolioContextType | null>(null);

/* =========================
   HOOK
========================= */

export const usePortfolioContext = () => {
    const ctx = useContext(PortfolioContext);
    if (!ctx) throw new Error(
        "usePortfolioContext must be used inside PortfolioProvider"
    );
    return ctx;
};

/* =========================
   PROVIDER
========================= */

export function PortfolioProvider({
                                      userId,
                                      children,
                                  }: {
    userId: string;
    children: React.ReactNode;
}) {
    // 1. Lấy clientRef và isConnected từ WebSocketContext
    //    clientRef: cái hộp chứa STOMP client, luôn trỏ đến giá trị mới nhất
    //    isConnected: boolean, thay đổi → trigger re-render → useEffect chạy lại
    const { clientRef, isConnected } = useWebSocket();

    // 2. Khai báo state TRƯỚC khi dùng trong useEffect và useCallback
    const [holdings, setHoldings] = useState<Holding[]>([]);
    const [summary, setSummary] = useState<PortfolioSummary | null>(null);
    const [loading, setLoading] = useState(false);

    // 3. Khai báo fetchPortfolio TRƯỚC useEffect dùng nó
    const fetchPortfolio = useCallback(async () => {
        if (!userId) return;
        setLoading(true);
        try {
            const [holdingsRes, summaryRes] = await Promise.all([
                api.get("/api/portfolio/holdings"),
                api.get("/api/portfolio/summary"),
            ]);
            setHoldings(holdingsRes.data.data || []);
            setSummary(summaryRes.data.data || null);
        } catch (err) {
            console.error("Failed to fetch portfolio", err);
        } finally {
            setLoading(false);
        }
    }, [userId]);

    // 4. Fetch lần đầu khi mount
    useEffect(() => {
        fetchPortfolio();
    }, [fetchPortfolio]);

    // 5. Subscribe WebSocket realtime
    //    Chỉ chạy khi isConnected = true → đảm bảo client đã connected
    //    Đọc clientRef.current BÊN TRONG effect → luôn lấy giá trị mới nhất
    //    Không dùng clientRef trong deps vì ref không trigger re-render
    useEffect(() => {
        const client = clientRef.current;
        if (!client || !isConnected || !userId) return;

        const sub = client.subscribe(
            `/topic/portfolio/${userId}`,
            (msg) => {
                if (!msg.body) return;
                try {
                    // BE push summary mới → cập nhật trực tiếp, không cần refetch
                    setSummary(JSON.parse(msg.body));
                } catch {
                    // Parse lỗi → fallback refetch toàn bộ
                    fetchPortfolio();
                }
            }
        );

        // Cleanup: hủy subscription khi unmount hoặc deps thay đổi
        return () => sub.unsubscribe();
    }, [isConnected, userId, fetchPortfolio]);
    // isConnected đổi false→true khi reconnect → effect chạy lại → subscribe lại ✓

    return (
        <PortfolioContext.Provider
            value={{
                holdings,
                summary,
                loading,
                isPnLPositive: (summary?.totalPnL ?? 0) >= 0,
                refetch: fetchPortfolio,
            }}
        >
            {children}
        </PortfolioContext.Provider>
    );
}