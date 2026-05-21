//12-5-2026
// "use client";
//
// import { useEffect, useState, useCallback } from "react";
// import api from "@/lib/axios";
//
// export interface Order {
//     id: string;
//     orderNo: string;
//     stockId: string;
//     symbol?: string;
//     companyName?: string;
//     side: "BUY" | "SELL";
//     type: "LIMIT" | "MARKET";
//     price: number;
//     quantity: number;
//     executedQuantity: number;
//     remainingQuantity: number;
//     status: "PENDING" | "FILLED" | "PARTIALLY_FILLED" | "CANCELLED";
//     createdAt: string;
// }
//
// export interface PlaceOrderDto {
//     stockId: string;
//     side: "BUY" | "SELL";
//     type: "LIMIT";
//     price: number;
//     quantity: number;
// }
//
// export const useOrders = (status?: string) => {
//     const [orders, setOrders] = useState<Order[]>([]);
//     const [loading, setLoading] = useState(false);
//
//     const fetchOrders = useCallback(async () => {
//         setLoading(true);
//         try {
//             const params: Record<string, string> = {};
//             if (status) params.status = status;
//             const res = await api.get("/api/orders", { params });
//             setOrders(res.data.data || []);
//         } finally {
//             setLoading(false);
//         }
//     }, [status]);
//
//     const placeOrder = async (dto: PlaceOrderDto) => {
//         const res = await api.post("/api/orders", dto);
//         return res.data;
//     };
//
//     const cancelOrder = async (orderId: string) => {
//         const res = await api.post(`/api/orders/${orderId}/cancel`);
//         await fetchOrders();
//         return res.data;
//     };
//
//     useEffect(() => { fetchOrders(); }, [fetchOrders]);
//
//     return { orders, loading, placeOrder, cancelOrder, refetch: fetchOrders };
// };
//
// export const useOpenOrders = (stockId?: string) => {
//     const [openOrders, setOpenOrders] = useState<Order[]>([]);
//     const [loading, setLoading] = useState(false);
//
//     const fetchOpenOrders = useCallback(async () => {
//         setLoading(true);
//         try {
//             const params: Record<string, string> = {};
//
//             if (stockId) {
//                 params.stockId = stockId;
//             }
//
//             const res = await api.get("/api/orders/open", { params });
//
//             setOpenOrders(res.data.data || []);
//         } finally {
//             setLoading(false);
//         }
//     }, [stockId]);
//
//     useEffect(() => {
//         fetchOpenOrders();
//     }, [fetchOpenOrders]);
//
//     return { openOrders, loading, refetch: fetchOpenOrders };
//
// };
"use client";

import { useEffect, useState, useCallback } from "react";
import api from "@/lib/axios";

export interface Order {
    id: string;
    orderNo: string;
    stockId: string;
    symbol?: string;
    companyName?: string;
    side: "BUY" | "SELL";
    type: "LIMIT" | "MARKET";
    price: number;
    quantity: number;
    executedQuantity: number;
    remainingQuantity: number;
    status: "PENDING" | "FILLED" | "PARTIALLY_FILLED" | "CANCELLED";
    createdAt: string;
}

export interface PlaceOrderDto {
    stockId: string;
    side: "BUY" | "SELL";
    type: "LIMIT";
    price: number;
    quantity: number;
}

// ─────────────────────────────────────────────
// useOrders — dùng cho trang Orders (xem tất cả)
// ─────────────────────────────────────────────
export const useOrders = (status?: string) => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        setError(null); // reset lỗi cũ mỗi lần fetch
        try {
            const params: Record<string, string> = {};
            if (status) params.status = status;
            const res = await api.get("/api/orders", { params });
            setOrders(res.data.data || []);
        } catch (err: any) {
            // Lưu message lỗi để UI có thể hiển thị
            setError(err?.response?.data?.message || "Không thể tải danh sách lệnh");
        } finally {
            setLoading(false);
        }
    }, [status]);

    const placeOrder = async (dto: PlaceOrderDto) => {
        // Không cần loading state riêng — caller tự quản lý
        const res = await api.post("/api/orders", dto);
        return res.data;
    };

    const cancelOrder = useCallback(async (
        orderId: string,
        onSuccess?: () => void // callback để caller refresh thêm (wallet, portfolio...)
    ) => {
        // Throw để caller (modal.onOk) có thể catch và giữ modal mở khi lỗi
        const res = await api.post(`/api/orders/${orderId}/cancel`);
        await fetchOrders(); // refresh list sau khi hủy thành công
        onSuccess?.();       // gọi thêm các refresh bên ngoài nếu có
        return res.data;
    }, [fetchOrders]);

    useEffect(() => { fetchOrders(); }, [fetchOrders]);

    return { orders, loading, error, placeOrder, cancelOrder, refetch: fetchOrders };
};

// ─────────────────────────────────────────────
// useOpenOrders — dùng cho Dashboard (chỉ lệnh đang mở)
// ─────────────────────────────────────────────
export const useOpenOrders = (stockId?: string) => {
    const [openOrders, setOpenOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    const [cancelling, setCancelling] = useState<string | null>(null); // id lệnh đang hủy
    const [error, setError] = useState<string | null>(null);

    const fetchOpenOrders = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const params: Record<string, string> = {};
            if (stockId) params.stockId = stockId;
            const res = await api.get("/api/orders/open", { params });
            setOpenOrders(res.data.data || []);
        } catch (err: any) {
            setError(err?.response?.data?.message || "Không thể tải lệnh đang mở");
        } finally {
            setLoading(false);
        }
    }, [stockId]);

    // cancelOrder trả về Promise để modal.onOk có thể await
    // → Antd tự show loading spinner trên nút OK và chỉ đóng modal khi resolve
    // → Nếu throw, modal KHÔNG đóng → user thấy lỗi mà không mất context
    const cancelOrder = useCallback(async (
        orderId: string,
        onSuccess?: () => void
    ) => {
        setCancelling(orderId); // đánh dấu row đang xử lý
        try {
            await api.post(`/api/orders/${orderId}/cancel`);
            await fetchOpenOrders();
            onSuccess?.();
        } finally {
            // Dù thành công hay lỗi đều phải reset — tránh button bị kẹt loading
            setCancelling(null);
        }
        // Không try/catch lỗi ở đây — để lỗi bubble lên modal.onOk
        // Antd sẽ giữ modal mở khi onOk throw/reject
    }, [fetchOpenOrders]);

    useEffect(() => {
        fetchOpenOrders();
    }, [fetchOpenOrders]);

    return {
        openOrders,
        loading,
        cancelling, // string | null — id đang hủy, null nếu không có
        error,
        refetch: fetchOpenOrders,
        cancelOrder,
    };
};