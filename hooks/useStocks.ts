"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";

export interface Stock {
    id: string;
    symbol: string;
    companyName: string;
    exchange: string;
}

export interface PriceHistory {
    date: string;
    open: number;
    close: number;
    high: number;
    low: number;
    volume: number;
}

export const useStocks = () => {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchStocks = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.get("/api/stock/");
            setStocks(res.data.data || []);
        } catch {
            setError("Không thể tải danh sách cổ phiếu");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchStocks(); }, []);

    return { stocks, loading, error, refetch: fetchStocks };
};

export const useStockDetail = (id: string) => {
    const [stock, setStock] = useState<Stock | null>(null);
    const [priceHistory, setPriceHistory] = useState<PriceHistory[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!id) return;
        setLoading(true);
        Promise.all([
            api.get(`/api/stock/${id}`),
            api.get(`/api/stock/${id}/price-history`),
        ])
            .then(([stockRes, histRes]) => {
                setStock(stockRes.data.data);
                setPriceHistory(histRes.data.data || []);
            })
            .finally(() => setLoading(false));
    }, [id]);

    return { stock, priceHistory, loading };
};
