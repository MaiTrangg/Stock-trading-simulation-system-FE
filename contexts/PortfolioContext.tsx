
"use client";

import React, { createContext, useState, useContext, useCallback, useEffect } from "react";
import api from "@/lib/axios";
import { useWebSocket } from "@/contexts/WebSocketContext";
import { Holding } from "@/hooks/usePortfolio";

export interface PortfolioSummary {
    totalMarketValue: number;
    totalCost: number;
    totalPnL: number;
    totalPnLPercent: number;
    totalQuantity: number;
}

export interface PortfolioTransaction {
    id: string;
    stockId: string;
    symbol: string;
    name: string;
    quantity: number;
    type: "TRADE_BUY" | "TRADE_SELL";
    referenceId: string;
    createdAt: string;
}

interface PortfolioContextType {
    holdings: Holding[];
    summary: PortfolioSummary | null;
    transactions: PortfolioTransaction[];
    loading: boolean;
    txLoading: boolean;
    isPnLPositive: boolean;
    refetch: () => Promise<void>;
    fetchTransactions: (from?: string, to?: string, type?: string) => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType | null>(null);

export const usePortfolioContext = () => {
    const ctx = useContext(PortfolioContext);
    if (!ctx) throw new Error("usePortfolioContext must be used inside PortfolioProvider");
    return ctx;
};

export function PortfolioProvider({ userId, children }: { userId: string; children: React.ReactNode }) {
    const { clientRef, isConnected } = useWebSocket();
    const [holdings, setHoldings] = useState<Holding[]>([]);
    const [summary, setSummary] = useState<PortfolioSummary | null>(null);
    const [transactions, setTransactions] = useState<PortfolioTransaction[]>([]);
    const [loading, setLoading] = useState(false);
    const [txLoading, setTxLoading] = useState(false);

    const [currentFilters, setCurrentFilters] = useState<{from?: string; to?: string; type?: string}>({
        from:undefined ,
        to: undefined,
        type: "ALL"
    });

    const fetchPortfolio = useCallback(async (silent = false) => {
        if (!userId) return;
        if (!silent) setLoading(true);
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

    const fetchTransactions = useCallback(async (from?: string, to?: string, type?: string, silent = false) => {
        if (!userId) return;
        if (!silent) setTxLoading(true);
        try {
            setCurrentFilters({ from, to, type });
            const params = new URLSearchParams();
            if (from) params.append("from", from);
            if (to) params.append("to", to);
            if (type && type !== "ALL") params.append("type", type);

            const res = await api.get(`/api/portfolio/transactions?${params.toString()}`);
            setTransactions(res.data.data || []);
        } catch (err) {
            console.error("Failed to fetch portfolio transactions", err);
        } finally {
            setTxLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        fetchPortfolio();
        fetchTransactions("2026-04-29T00:00:00");
    }, [fetchPortfolio, fetchTransactions]);

    useEffect(() => {
        const client = clientRef.current;
        if (!client || !isConnected || !userId) return;

        const sub = client.subscribe(`/topic/portfolio/${userId}`, (msg) => {
            if (!msg.body) return;
            try {
                setSummary(JSON.parse(msg.body));
                fetchPortfolio(true);

                fetchTransactions(currentFilters.from, currentFilters.to, currentFilters.type, true);
            } catch (err) {
                console.error("Error processing websocket message", err); // Fix SonarQube Code Smell
                fetchPortfolio(true);
                fetchTransactions(currentFilters.from, currentFilters.to, currentFilters.type, true);
            }
        });
        return () => sub.unsubscribe();
// Thêm currentFilters vào mảng dependency để useEffect luôn nhận được bộ lọc mới nhất
    }, [isConnected, userId, fetchPortfolio, fetchTransactions, currentFilters]);

    return (
        <PortfolioContext.Provider
            value={{
                holdings,
                summary,
                transactions,
                loading,
                txLoading,
                isPnLPositive: (summary?.totalPnL ?? 0) >= 0,
                refetch: () => fetchPortfolio(false),
                fetchTransactions,
            }}
        >
            {children}
        </PortfolioContext.Provider>
    );
}