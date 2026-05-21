"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";

export interface WalletBalance {
    balance: number;
    available: number | null;
    reserved: number | null;
}

export interface WalletTransaction {
    id: string;
    userId: string;
    type: string;
    amount: number;
    referenceId: string;
    createdAt: string;
}

export const useWallet = () => {
    const [balance, setBalance] = useState<WalletBalance | null>(null);
    const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
    const [loading, setLoading] = useState(false);
    const [txLoading, setTxLoading] = useState(false);

    const fetchBalance = async () => {
        setLoading(true);
        try {
            const res = await api.get("/api/wallet");
            setBalance(res.data.data);
        } finally {
            setLoading(false);
        }
    };

    const fetchTransactions = async (type?: string) => {
        setTxLoading(true);
        try {
            const params: Record<string, string> = {};
            if (type) params.type = type;
            const res = await api.get("/api/wallet/transactions", { params });
            setTransactions(res.data.data || []);
        } finally {
            setTxLoading(false);
        }
    };

    const deposit = async (amount: number) => {
        const res = await api.post("/api/wallet/deposit", { amount });
        await fetchBalance();
        return res.data;
    };

    const withdraw = async (amount: number) => {
        const res = await api.post("/api/wallet/withdraw", { amount });
        await fetchBalance();
        return res.data;
    };
    // Tạo một hàm refetch tổng hợp
    const refetchAll = async () => {
        // Gọi song song cả 2 API để đảm bảo đồng bộ
        await Promise.all([
            fetchBalance(),
            fetchTransactions()
        ]);
    };

    useEffect(() => {
        fetchBalance();
        fetchTransactions();
    }, []);

    return { balance, transactions, loading, txLoading, deposit, withdraw, fetchTransactions, refetch: refetchAll };
};
