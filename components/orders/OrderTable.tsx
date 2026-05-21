"use client";
import { Table, Tag, Button, Popconfirm, App } from "antd";
import { Order } from "@/hooks/useOrders";
import { StatusTag } from "@/components/common/StatusTag";

interface Props {
    orders: Order[];
    loading: boolean;
    onCancel: (id: string) => Promise<any>;
}

export const OrderTable = ({ orders, loading, onCancel }: Props) => {
    const { message } = App.useApp();

    const handleCancel = async (id: string) => {
        try {
            await onCancel(id);
            message.success("Huỷ lệnh thành công!");
        } catch (err: any) {
            message.error(err?.response?.data?.message || "Huỷ lệnh thất bại!");
        }
    };

    const columns = [
        {
            title: "Số lệnh", dataIndex: "orderNo", key: "orderNo",
            render: (v: string) => <span className="font-mono text-xs">{v}</span>,
        },
        {
            title: "Mã CK", dataIndex: "symbol", key: "symbol",
            render: (v: string) => <span className="font-bold text-blue-600">{v || "—"}</span>,
        },
        {
            title: "Loại", dataIndex: "side", key: "side",
            render: (v: string) => <Tag color={v === "BUY" ? "green" : "red"}>{v === "BUY" ? "MUA" : "BÁN"}</Tag>,
        },
        {
            title: "Giá", dataIndex: "price", key: "price",
            render: (v: number) => v?.toLocaleString("vi-VN"),
        },
        { title: "KL đặt", dataIndex: "quantity", key: "quantity" },
        { title: "KL khớp", dataIndex: "executedQuantity", key: "executedQuantity" },
        {
            title: "Trạng thái", dataIndex: "status", key: "status",
            render: (v: string) => <StatusTag status={v} />,
        },
        {
            title: "Ngày đặt", dataIndex: "createdAt", key: "createdAt",
            render: (v: string) => v ? new Date(v).toLocaleDateString("vi-VN") : "—",
        },
        {
            title: "Hành động", key: "action",
            render: (_: any, record: Order) =>
                (record.status === "PENDING" || record.status === "PARTIALLY_FILLED") ? (
                    <Popconfirm
                        title="Huỷ lệnh này?"
                        onConfirm={() => handleCancel(record.id)}
                        okText="Huỷ lệnh" cancelText="Không"
                        okButtonProps={{ danger: true }}>
                        <Button size="small" danger>Huỷ</Button>
                    </Popconfirm>
                ) : null,
        },
    ];

    return (
        <Table columns={columns} dataSource={orders} loading={loading}
               rowKey="id" pagination={{ pageSize: 10 }} scroll={{ x: 900 }} />
    );
};
