// // "use client";
// //
// // import { Card, Table, Tag } from "antd";
// //
// // export default function OpenOrdersTable({ orders }: any) {
// //
// //     const data = Array.isArray(orders)
// //         ? orders
// //         : Array.isArray(orders?.openOrders)
// //             ? orders.openOrders
// //             : orders?.data || [];
// //
// //     const columns = [
// //         {
// //             title: "Số lệnh",
// //             dataIndex: "orderNo",
// //             render: (v: string) => (
// //                 <span className="font-mono text-xs">{v}</span>
// //             ),
// //         },
// //         {
// //             title: "Mã",
// //             dataIndex: "symbol",
// //             render: (v: string) => (
// //                 <span className="font-semibold text-blue-600">{v}</span>
// //             ),
// //         },
// //         {
// //             title: "Loại",
// //             dataIndex: "side",
// //             render: (v: string) => (
// //                 <Tag color={v === "BUY" ? "green" : "red"}>
// //                     {v === "BUY" ? "MUA" : "BÁN"}
// //                 </Tag>
// //             ),
// //         },
// //         {
// //             title: "Kiểu",
// //             dataIndex: "type",
// //         },
// //         {
// //             title: "Giá",
// //             dataIndex: "price",
// //             render: (v: number) =>
// //                 v ? v.toLocaleString("vi-VN") : "-",
// //         },
// //         {
// //             title: "KL",
// //             dataIndex: "quantity",
// //         },
// //         {
// //             title: "Đã khớp",
// //             dataIndex: "executedQuantity",
// //         },
// //         {
// //             title: "Còn lại",
// //             dataIndex: "remainingQuantity",
// //         },
// //         {
// //             title: "Trạng thái",
// //             dataIndex: "status",
// //             render: (v: string) => {
// //                 const color =
// //                     v === "PENDING"
// //                         ? "blue"
// //                         : v === "PARTIALLY_FILLED"
// //                             ? "orange"
// //                             : "default";
// //
// //                 return <Tag color={color}>{v}</Tag>;
// //             },
// //         },
// //         {
// //             title: "Thời gian",
// //             dataIndex: "createdAt",
// //             render: (v: string) =>
// //                 v ? new Date(v).toLocaleString("vi-VN") : "-",
// //         },
// //     ];
// //
// //     return (
// //         <Card title="Lệnh đang mở">
// //             <Table
// //                 columns={columns}
// //                 dataSource={data.slice(0, 5)}
// //                 rowKey="id"
// //                 pagination={false}
// //                 size="small"
// //             />
// //         </Card>
// //     );
// // }
//
// "use client";
//
// import { Card, Table, Tag, ConfigProvider, theme ,Button, Modal, App} from "antd";
// import { CloseCircleOutlined } from "@ant-design/icons";
//
// // Cấu hình theme riêng cho bảng để khớp với tông màu Dashboard
// const tableThemeConfig = {
//     components: {
//         Table: {
//             headerBg: "#1e293b",
//             headerColor: "#94a3b8",
//             headerBorderRadius: 8,
//             colorBgContainer: "#1e293b",
//             colorText: "#f1f5f9",
//             colorTextHeading: "#94a3b8",
//             colorBorderSecondary: "#334155", // Màu đường kẻ giữa các hàng
//             borderColor: "#334155",
//             // Tùy chỉnh màu khi hover vào hàng
//             rowHoverBg: "#2d3a4f",
//         },
//     },
//     algorithm: theme.darkAlgorithm, // Sử dụng thuật toán dark mode của Antd
// };
//
// export default function OpenOrdersTable({ orders }: any) {
//     // 1. Xử lý dữ liệu đầu vào (giữ nguyên logic của bạn)
//     const data = Array.isArray(orders)
//         ? orders
//         : Array.isArray(orders?.openOrders)
//             ? orders.openOrders
//             : orders?.data || [];
//
//     // Hàm xử lý hủy lệnh
//     // Tạo một Component nội bộ để sử dụng hook modal
//     function OrderTableContent({ orders, onCancelOrder }: any) {
//         // Hook này giúp Modal nhận được context từ ConfigProvider
//         const {modal} = App.useApp();
//
//         const handleCancel = (record: any) => {
//             modal.confirm({ // Sử dụng modal từ hook App.useApp()
//                 title: <span className="text-white">Xác nhận hủy lệnh</span>,
//                 content: <span
//                     className="text-gray-300">Bạn có chắc chắn muốn hủy lệnh {record.side === 'BUY' ? 'MUA' : 'BÁN'} {record.symbol} không?</span>,
//                 okText: 'Hủy lệnh',
//                 okType: 'danger',
//                 cancelText: 'Quay lại',
//                 centered: true,
//                 onOk() {
//                     if (onCancelOrder) onCancelOrder(record.id);
//                 },
//             });
//         };
//     }
//
//     // 2. Định nghĩa cột (đã tối ưu màu sắc cho giao diện tối)
//     const columns = [
//         {
//             title: "Mã",
//             dataIndex: "symbol",
//             key: "symbol",
//             render: (v: string) => <span className="font-bold text-blue-400">{v}</span>,
//         },
//         {
//             title: "Loại",
//             dataIndex: "side",
//             key: "side",
//             render: (v: string) => (
//                 <Tag color={v === "BUY" ? "green" : "red"} className="border-none font-bold">
//                     {v === "BUY" ? "MUA" : "BÁN"}
//                 </Tag>
//             ),
//         },
//         {
//             title: "Giá",
//             dataIndex: "price",
//             key: "price",
//             align: 'right' as const,
//             render: (v: number) => v ? v.toLocaleString("vi-VN") : "-",
//         },
//         {
//             title: "KL",
//             dataIndex: "quantity",
//             key: "quantity",
//             align: 'right' as const,
//             render: (v: number) => v?.toLocaleString("vi-VN"),
//         },
//         {
//             title: "Trạng thái",
//             dataIndex: "status",
//             key: "status",
//             render: (v: string) => {
//                 let color = "default";
//                 if (v === "PENDING") color = "blue";
//                 if (v === "PARTIALLY_FILLED") color = "orange";
//                 if (v === "FILLED") color = "green";
//
//                 return <Tag color={color} variant="subtle" className="border-none text-[10px]">{v}</Tag>;
//             },
//         },
//         {
//             title: "", // Cột thao tác
//             key: "action",
//             width: 50,
//             align: 'center' as const,
//             render: (_: any, record: any) => (
//                 <Button
//                     type="text"
//                     danger
//                     icon={<CloseCircleOutlined />}
//                     onClick={() => handleCancel(record)}
//                     className="flex items-center justify-center hover:bg-red-500/10"
//                 />
//             ),
//         },
//     ];
//
//     return (
//         <ConfigProvider theme={tableThemeConfig}>
//             <App>
//                 <Card
//                     title={<span className="text-white font-semibold">Lệnh đang mở</span>}
//                     className="bg-[#1e293b] border-none rounded-xl overflow-hidden shadow-lg"
//                     styles={{
//                         header: {borderBottom: '1px solid #334155', padding: '0 24px'},
//                         body: {padding: 0}
//                     }}
//                 >
//                     <Table
//                         columns={columns}
//                         dataSource={data.slice(0, 5)}
//                         rowKey="id"
//                         pagination={false}
//                         size="middle"
//                         // Hiệu ứng hover hàng
//                         onRow={() => ({
//                             className: "cursor-pointer transition-colors hover:bg-[#2d3a4f]",
//                         })}
//                         scroll={{ y: 900 }}
//                         scrollToFirstRowOnChange={true}
//                         className="custom-scrollbar"
//                     />
//                 </Card>
//
//             </App>
//         </ConfigProvider>
//     );
// }
//12-5-2026
// "use client";
//
// import { Card, Table, Tag, ConfigProvider, theme, Button, App } from "antd";
// import { CloseCircleOutlined } from "@ant-design/icons";
//
// // 1. Cấu hình theme riêng cho bảng
// const tableThemeConfig = {
//     components: {
//         Table: {
//             headerBg: "#1e293b",
//             headerColor: "#94a3b8",
//             headerBorderRadius: 8,
//             colorBgContainer: "#1e293b",
//             colorText: "#f1f5f9",
//             colorTextHeading: "#94a3b8",
//             colorBorderSecondary: "#334155",
//             borderColor: "#334155",
//             rowHoverBg: "#2d3a4f",
//         },
//         // --- THÊM PHẦN NÀY ĐỂ FIX MODAL ---
//         Modal: {
//             contentBg: "#1e293b", // Màu nền của Modal khớp với Card
//             headerBg: "#1e293b",  // Màu nền header Modal
//             titleColor: "#ffffff",
//             colorTextDescription: "#94a3b8", // Màu chữ nội dung
//             colorIcon: "#94a3b8",
//         },
//         Button: {
//             // Tùy chỉnh màu nút "Quay lại" (Default Button trong dark mode)
//             colorBgContainer: "#334155",
//             colorBorder: "#475569",
//             colorText: "#f1f5f9",
//         }
//     },
//     algorithm: theme.darkAlgorithm,
// };
//
// // 2. Component nội bộ để xử lý logic Modal và Table
// function OrderTableContent({ orders, onCancelOrder }: any) {
//     const { modal } = App.useApp();
//
//     const handleCancel = (record: any) => {
//         modal.confirm({
//             title: <span className="text-white">Xác nhận hủy lệnh</span>,
//             content: (
//                 <span className="text-gray-400">
//                     Bạn có chắc chắn muốn hủy lệnh{" "}
//                     <b className={record.side === "BUY" ? "text-green-400" : "text-red-400"}>
//                         {record.side === "BUY" ? "MUA" : "BÁN"}
//                     </b>{" "}
//                     mã <b>{record.symbol}</b> không?
//                 </span>
//             ),
//             okText: "Hủy lệnh",
//             okType: "danger",
//             cancelText: "Quay lại",
//             centered: true,
//             onOk() {
//                 if (onCancelOrder) onCancelOrder(record.id);
//             },
//         });
//     };
//
//     const columns = [
//         {
//             title: "Mã",
//             dataIndex: "symbol",
//             key: "symbol",
//             width: 100,
//             render: (v: string) => <span className="font-bold text-blue-400">{v}</span>,
//         },
//         {
//             title: "Loại",
//             dataIndex: "side",
//             key: "side",
//             width: 80,
//             render: (v: string) => (
//                 <Tag color={v === "BUY" ? "green" : "red"} className="border-none font-bold">
//                     {v === "BUY" ? "MUA" : "BÁN"}
//                 </Tag>
//             ),
//         },
//         {
//             title: "Giá",
//             dataIndex: "price",
//             key: "price",
//             align: "right" as const,
//             render: (v: number) => (v ? v.toLocaleString("vi-VN") : "-"),
//         },
//         {
//             title: "KL",
//             dataIndex: "quantity",
//             key: "quantity",
//             align: "right" as const,
//             render: (v: number) => v?.toLocaleString("vi-VN"),
//         },
//         {
//             title: "Trạng thái",
//             dataIndex: "status",
//             key: "status",
//             width: 130,
//             render: (v: string) => {
//                 let color = "default";
//                 if (v === "PENDING") color = "blue";
//                 if (v === "PARTIALLY_FILLED") color = "orange";
//                 if (v === "FILLED") color = "green";
//                 return <Tag color={color} className="border-none text-[10px]">{v}</Tag>;
//             },
//         },
//         {
//             title: "",
//             key: "action",
//             width: 50,
//             align: "center" as const,
//             render: (_: any, record: any) => (
//                 <Button
//                     type="text"
//                     danger
//                     icon={<CloseCircleOutlined />}
//                     onClick={() => handleCancel(record)}
//                     className="flex items-center justify-center hover:bg-red-500/10"
//                 />
//             ),
//         },
//     ];
//
//     const data = Array.isArray(orders)
//         ? orders
//         : Array.isArray(orders?.openOrders)
//             ? orders.openOrders
//             : orders?.data || [];
//
//     return (
//         <Card
//             title={<span className="text-white font-semibold">Lệnh đang mở</span>}
//             className="bg-[#1e293b] border-none rounded-xl overflow-hidden shadow-lg"
//             styles={{
//                 header: { borderBottom: "1px solid #334155", padding: "0 24px" },
//                 body: { padding: 0 },
//             }}
//         >
//             <Table
//                 columns={columns}
//                 dataSource={data} // Không dùng slice để test scroll, Antd tự ẩn scroll nếu ít data
//                 rowKey="id"
//                 pagination={false}
//                 size="middle"
//                 scroll={{ y: 400 }} // Chiều cao vừa phải cho Dashboard
//                 scrollToFirstRowOnChange={true}
//                 className="custom-scrollbar"
//                 onRow={() => ({
//                     className: "cursor-pointer transition-colors hover:bg-[#2d3a4f]",
//                 })}
//             />
//         </Card>
//     );
// }
//
// // 3. Component Export chính
// export default function OpenOrdersTable(props: any) {
//     return (
//         <ConfigProvider theme={tableThemeConfig}>
//             <App>
//                 <OrderTableContent {...props} />
//
//                 {/* CSS Tùy chỉnh cho Scrollbar Dark Mode */}
//                 <style jsx global>{`
//                     /* Cập nhật trong thẻ <style jsx global> */
//
//                     /* 1. Đảm bảo thanh cuộn chỉ hiện khi nội dung tràn (overflow) */
//                     .custom-scrollbar .ant-table-body {
//                         overflow-y: auto !important;
//                     }
//
//                     /* 2. Cấu hình thanh cuộn tổng thể */
//                     .custom-scrollbar .ant-table-body::-webkit-scrollbar {
//                         width: 5px; /* Làm thanh cuộn rất mảnh */
//                     }
//
//                     /* 3. Phần đường ray (Track) - Để trong suốt để không lộ vệt đen */
//                     .custom-scrollbar .ant-table-body::-webkit-scrollbar-track {
//                         background: transparent;
//                     }
//
//                     /* 4. Phần tay kéo (Thumb) - Quan trọng nhất */
//                     .custom-scrollbar .ant-table-body::-webkit-scrollbar-thumb {
//                         /* Dùng màu xám xanh nhẹ, có độ trong suốt để hòa quyện vào nền */
//                         background: rgba(148, 163, 184, 0.2);
//                         border-radius: 10px; /* Bo tròn hoàn toàn hai đầu */
//                         transition: all 0.3s ease;
//                     }
//
//                     /* 5. Hiệu ứng khi người dùng di chuột vào vùng bảng */
//                     .custom-scrollbar:hover .ant-table-body::-webkit-scrollbar-thumb {
//                         background: rgba(148, 163, 184, 0.4); /* Hiện rõ hơn một chút khi hover bảng */
//                     }
//
//                     /* 6. Hiệu ứng khi người dùng cầm kéo thanh cuộn */
//                     .custom-scrollbar .ant-table-body::-webkit-scrollbar-thumb:active {
//                         background: #64748b; /* Đậm hẳn lên khi đang kéo */
//                     }
//
//                     /* 7. TRIỆT TIÊU hoàn toàn các nút mũi tên (scrollbar-button) */
//                     .custom-scrollbar .ant-table-body::-webkit-scrollbar-button {
//                         display: none !important;
//                         width: 0;
//                         height: 0;
//                     }
//
//                     /* 8. Fix lỗi góc bảng bị trắng/xám lạ khi có scroll */
//                     .ant-table-header {
//                         background: #1e293b !important;
//                     }
//                     .ant-table-body {
//                         scrollbar-width: thin; /* Hỗ trợ Firefox */
//                         scrollbar-color: rgba(148, 163, 184, 0.2) transparent; /* Hỗ trợ Firefox */
//                     }
//                 `}</style>
//             </App>
//         </ConfigProvider>
//     );
// }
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
                scrollToFirstRowOnChange={true}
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