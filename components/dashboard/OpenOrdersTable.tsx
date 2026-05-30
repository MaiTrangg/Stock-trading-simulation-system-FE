
"use client";

import { Card, Table, Tag, ConfigProvider, theme, Button, App } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const tableThemeConfig = {
    components: {
        Table: {
            headerBg: "#1e293b",
            headerColor: "#94a3b8",
            headerBorderRadius: 8,
            colorBgContainer: "#1e293b",
            colorText: "#f1f5f9",
            colorTextHeading: "#94a3b8",
            colorBorderSecondary: "#334155",
            borderColor: "#334155",
            rowHoverBg: "#2d3a4f",
        },
        Modal: {
            contentBg: "#1e293b",
            headerBg: "#1e293b",
            titleColor: "#ffffff",
            colorTextDescription: "#94a3b8",
            colorIcon: "#94a3b8",
        },
        Button: {
            colorBgContainer: "#334155",
            colorBorder: "#475569",
            colorText: "#f1f5f9",
        }
    },
    algorithm: theme.darkAlgorithm,
};

// Thêm cancelling vào props
function OrderTableContent({ orders, onCancelOrder, cancelling }: {
    orders: any;
    onCancelOrder?: (id: string, onSuccess?: () => void) => Promise<void>;
    cancelling?: string | null;
}) {
    const { modal } = App.useApp();

    const handleCancel = (record: any) => {
        modal.confirm({
            title: <span className="text-white">Xác nhận hủy lệnh</span>,
            content: (
                <span className="text-gray-400">
                    Bạn có chắc chắn muốn hủy lệnh{" "}
                    <b className={record.side === "BUY" ? "text-green-400" : "text-red-400"}>
                        {record.side === "BUY" ? "MUA" : "BÁN"}
                    </b>{" "}
                    mã <b>{record.symbol}</b> không?
                </span>
            ),
            okText: "Hủy lệnh",
            okType: "danger",
            cancelText: "Quay lại",
            centered: true,
            // Trả về Promise → Antd tự show loading nút OK, chỉ đóng khi resolve
            // Nếu onCancelOrder throw → modal KHÔNG đóng, user thấy lỗi
            onOk: () => onCancelOrder?.(record.id),
        });
    };

    const columns = [
        {
            title: "Mã",
            dataIndex: "symbol",
            key: "symbol",
            width: 100,
            render: (v: string) => (
                <span className="font-bold text-blue-400">{v}</span>
            ),
        },
        {
            title: "Loại",
            dataIndex: "side",
            key: "side",
            width: 80,
            render: (v: string) => (
                <Tag color={v === "BUY" ? "green" : "red"} className="border-none font-bold">
                    {v === "BUY" ? "MUA" : "BÁN"}
                </Tag>
            ),
        },
        {
            title: "Giá",
            dataIndex: "price",
            key: "price",
            align: "right" as const,
            render: (v: number) => (v ? v.toLocaleString("vi-VN") : "-"),
        },
        {
            title: "KL",
            dataIndex: "quantity",
            key: "quantity",
            align: "right" as const,
            render: (v: number) => v?.toLocaleString("vi-VN"),
        },
        {
            title: "Trạng thái",
            dataIndex: "status",
            key: "status",
            width: 130,
            render: (v: string) => {
                let color = "default";
                if (v === "PENDING") color = "blue";
                if (v === "PARTIALLY_FILLED") color = "orange";
                if (v === "FILLED") color = "green";
                return (
                    <Tag color={color} className="border-none text-[10px]">
                        {v}
                    </Tag>
                );
            },
        },
        {
            title: "",
            key: "action",
            width: 50,
            align: "center" as const,
            render: (_: any, record: any) => {
                const isThisRowCancelling = cancelling === record.id;
                const isAnyCancelling = !!cancelling;

                return (
                    <Button
                        type="text"
                        danger
                        icon={<CloseCircleOutlined />}
                        // loading thay icon bằng spinner cho đúng row
                        loading={isThisRowCancelling}
                        // disable tất cả khi có 1 lệnh đang xử lý — tránh double cancel
                        disabled={isAnyCancelling}
                        onClick={() => handleCancel(record)}
                        className="flex items-center justify-center hover:bg-red-500/10"
                    />
                );
            },
        },
    ];

    const data = Array.isArray(orders)
        ? orders
        : Array.isArray(orders?.openOrders)
            ? orders.openOrders
            : orders?.data || [];

    return (
        <Card
            title={<span className="text-white font-semibold">Lệnh đang mở</span>}
            className="bg-[#1e293b] border-none rounded-xl overflow-hidden shadow-lg"
            styles={{
                header: { borderBottom: "1px solid #334155", padding: "0 24px" },
                body: { padding: 0 },
            }}
        >
            <Table
                columns={columns}
                dataSource={data}
                rowKey="id"
                pagination={false}
                size="middle"
                scroll={{ y: 400 }}
                // scrollToFirstRowOnChange={true}
                className="custom-scrollbar"
                onRow={() => ({
                    className: "cursor-pointer transition-colors hover:bg-[#2d3a4f]",
                })}
            />
        </Card>
    );
}

export default function OpenOrdersTable(props: any) {
    return (
        <ConfigProvider theme={tableThemeConfig}>
            <App>
                <OrderTableContent {...props} />
                <style jsx global>{`
                    .custom-scrollbar .ant-table-body { overflow-y: auto !important; }
                    .custom-scrollbar .ant-table-body::-webkit-scrollbar { width: 5px; }
                    .custom-scrollbar .ant-table-body::-webkit-scrollbar-track { background: transparent; }
                    .custom-scrollbar .ant-table-body::-webkit-scrollbar-thumb {
                        background: rgba(148, 163, 184, 0.2);
                        border-radius: 10px;
                        transition: all 0.3s ease;
                    }
                    .custom-scrollbar:hover .ant-table-body::-webkit-scrollbar-thumb {
                        background: rgba(148, 163, 184, 0.4);
                    }
                    .custom-scrollbar .ant-table-body::-webkit-scrollbar-thumb:active { background: #64748b; }
                    .custom-scrollbar .ant-table-body::-webkit-scrollbar-button { display: none !important; }
                    .ant-table-header { background: #1e293b !important; }
                    .ant-table-body {
                        scrollbar-width: thin;
                        scrollbar-color: rgba(148, 163, 184, 0.2) transparent;
                    }
                `}</style>
            </App>
        </ConfigProvider>
    );
}