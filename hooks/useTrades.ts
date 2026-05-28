"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";

export interface Trade {
    id: string;
    orderId: string;
    stockId: string;
    side: "BUY" | "SELL";
    price: number;
    quantity: number;
    totalAmount: number;
    executedAt: string;
    buyerId: string;
    sellerId: string;
}

export const useTrades = (filters?: { side?: string; stockId?: string; from?: string; to?: string }) => {
    const [trades, setTrades] = useState<Trade[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchTrades = async (params?: Record<string, string>) => {
        setLoading(true);
        try {
            const res = await api.get("/api/trades", { params: params || filters as any });
            setTrades(res.data.data || []);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchTrades(); }, []);

    return { trades, loading, refetch: fetchTrades };
};
