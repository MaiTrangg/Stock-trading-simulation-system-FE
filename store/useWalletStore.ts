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
    totalElements: number; //  Lưu tổng số bản ghi từ Backend để phân trang
    loading: boolean;
    txLoading: boolean;

    // Actions
    fetchBalance: () => Promise<void>;
    // Nhận đầy đủ tham số phân trang và ngày tháng từ UI
    fetchTransactions: (
        type?: string,
        page?: number,
        size?: number,
        startDate?: string,
        endDate?: string
    ) => Promise<void>;
    deposit: (amount: number) => Promise<any>;
    refetchAll: () => Promise<void>;
}

export const useWalletStore = create<WalletState>((set, get) => ({
    balance: null,
    transactions: [],
    totalElements: 0, // Khởi tạo mặc định là 0
    loading: false,
    txLoading: false,

    fetchBalance: async () => {
        set({ loading: true });
        try {
            const res = await api.get("/api/wallet");
            // Mapping đúng cấu trúc data bọc từ backend trả về
            set({ balance: res.data.data });
        } catch (error) {
            console.error("Lỗi lấy số dư ví:", error);
        } finally {
            set({ loading: false });
        }
    },

    fetchTransactions: async (type, page = 0, size = 10, from, to) => {
        set({ txLoading: true });
        try {
            const params: Record<string, string> = {};

            if (type && type !== 'ALL') {
                params.type = type;
            }

            //  Bù thêm Giờ/Phút/Giây chuẩn định dạng LocalDateTime mà BE yêu cầu
            if (from) params.from = `${from}T00:00:00`;
            if (to) params.to = `${to}T23:59:59`;

            const res = await api.get("/api/wallet/transactions", { params });

            // BE trả về một List[] nằm trong res.data.data
            const allTransactions = res.data?.data || [];

            // Lưu lại toàn bộ danh sách gốc để lát nữa ở UI ta sẽ phân trang thủ công,
            // đồng thời lưu lại tổng số phần tử để thuật toán tính nút phân trang hoạt động đúng.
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