"use client";
import { Typography, Tabs } from "antd";
import { useOrders } from "@/hooks/useOrders";
import { OrderTable } from "@/components/orders/OrderTable";

const { Title } = Typography;

export default function OrdersPage() {
    const all       = useOrders();
    const pending   = useOrders("PENDING");
    const filled    = useOrders("FILLED");
    const cancelled = useOrders("CANCELLED");

    const tabs = [
        { key: "all",       label: "Tất cả",    children: <OrderTable orders={all.orders}       loading={all.loading}       onCancel={all.cancelOrder}       /> },
        { key: "pending",   label: "Đang chờ",  children: <OrderTable orders={pending.orders}   loading={pending.loading}   onCancel={pending.cancelOrder}   /> },
        { key: "filled",    label: "Đã khớp",   children: <OrderTable orders={filled.orders}    loading={filled.loading}    onCancel={filled.cancelOrder}    /> },
        { key: "cancelled", label: "Đã huỷ",    children: <OrderTable orders={cancelled.orders} loading={cancelled.loading} onCancel={cancelled.cancelOrder} /> },
    ];

    return (
        <div>
            <Title level={3} className="!mb-6">Lệnh giao dịch</Title>
            <Tabs items={tabs} />
        </div>
    );
}
