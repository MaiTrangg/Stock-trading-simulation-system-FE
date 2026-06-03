import { create } from "zustand";
import api from "@/lib/axios";

export interface WalletBalance {
    balance: number;
    availableBalance: number;
    reservedBalance: number;
}

export interface WalletTransaction {
    id: string;
    userId: string;
    type: string;
    amount: number;
    postBalance?: number;
    referenceId: string;
    createdAt: string;
    description?: string;
}

interface WalletState {
    balance: WalletBalance | null;
    transactions: WalletTransaction[];
    totalElements: number;
    loading: boolean;
    txLoading: boolean;

    // Actions
    fetchBalance: () => Promise<void>;
    fetchTransactions: (
        type?: string,
        from?: string,
        to?: string,
        page?: number,
        size?: number
    ) => Promise<void>;
    deposit: (amount: number) => Promise<any>;
    refetchAll: () => Promise<void>;
}

export const useWalletStore = create<WalletState>((set, get) => ({
    balance: null,
    transactions: [],
    totalElements: 0,
    loading: false,
    txLoading: false,

    fetchBalance: async () => {
        set({ loading: true });
        try {
            const res = await api.get("/api/wallet");
            set({ balance: res.data.data });
        } catch (error) {
            console.error("Lỗi lấy số dư ví:", error);
        } finally {
            set({ loading: false });
        }
    },

    fetchTransactions: async (type, from, to, page = 0, size = 10) => {
        set({ txLoading: true });
        try {
            const params: Record<string, string> = {};

            if (type && type !== 'ALL') {
                params.type = type;
            }

            // Bù thêm Giờ/Phút/Giây chuẩn định dạng LocalDateTime mà BE yêu cầu
            if (from) params.from = `${from}T00:00:00`;
            if (to) params.to = `${to}T23:59:59`;

            // Lưu ý: Nếu Backend hỗ trợ phân trang thật, bạn có thể truyền thêm:
            // params.page = page.toString();
            // params.size = size.toString();

            const res = await api.get("/api/wallet/transactions", { params });

            const allTransactions = res.data?.data || [];

            set({
                transactions: allTransactions,
                totalElements: allTransactions.length
            });
        } catch (error) {
            console.error("Lỗi lấy lịch sử ví:", error);
            set({ transactions: [], totalElements: 0 });
        } finally {
            set({ txLoading: false });
        }
    },

    deposit: async (amount) => {
        const res = await api.post("/api/wallet/deposit", { amount });
        await get().fetchBalance();
        return res.data;
    },

    refetchAll: async () => {
        await Promise.all([
            get().fetchBalance(),
            get().fetchTransactions()
        ]);
    }
}));