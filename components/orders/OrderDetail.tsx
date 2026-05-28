// "use client";
// import { Descriptions, Tag, Card } from "antd";
// import { Order } from "@/hooks/useOrders";
// import { StatusTag } from "@/components/common/StatusTag";
//
// export const OrderDetail = ({ order }: { order: Order }) => (
//     <Card title={`Chi tiết lệnh — ${order.orderNo}`} size="small">
//         <Descriptions column={2} size="small">
//             <Descriptions.Item label="Mã CK">
//                 <span className="font-bold text-blue-600">{order.symbol || "—"}</span>
//             </Descriptions.Item>
//             <Descriptions.Item label="Loại lệnh">
//                 <Tag color={order.side === "BUY" ? "green" : "red"}>
//                     {order.side === "BUY" ? "MUA" : "BÁN"}
//                 </Tag>
//             </Descriptions.Item>
//             <Descriptions.Item label="Giá">{order.price?.toLocaleString("vi-VN")} VNĐ</Descriptions.Item>
//             <Descriptions.Item label="Khối lượng">{order.quantity}</Descriptions.Item>
//             <Descriptions.Item label="KL đã khớp">{order.executedQuantity}</Descriptions.Item>
//             <Descriptions.Item label="KL còn lại">{order.remainingQuantity}</Descriptions.Item>
//             <Descriptions.Item label="Trạng thái"><StatusTag status={order.status} /></Descriptions.Item>
//             <Descriptions.Item label="Ngày đặt">
//                 {order.createdAt ? new Date(order.createdAt).toLocaleString("vi-VN") : "—"}
//             </Descriptions.Item>
//         </Descriptions>
//     </Card>
// );
