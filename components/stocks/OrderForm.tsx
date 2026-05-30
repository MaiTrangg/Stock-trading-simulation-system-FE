// "use client";
// import { Card, Form, Select, InputNumber, Button, Divider, Typography, App } from "antd";
// import { useState } from "react";
// import { Stock } from "@/hooks/useStocks";
// import { useOrders } from "@/hooks/useOrders";
// import { useWallet } from "@/hooks/useWallet";
// import { useEffect } from "react";
//
// const { Text } = Typography;
//
// export const OrderForm = ({ stock, onSuccess }: { stock: Stock; onSuccess?: () => void }) => {
//     const [form] = Form.useForm();
//     const { message } = App.useApp();
//     const [side, setSide] = useState<"BUY" | "SELL">("BUY");
//     const [price, setPrice] = useState(0);
//     const [quantity, setQuantity] = useState(0);
//     const [submitting, setSubmitting] = useState(false);
//     const { placeOrder } = useOrders({ lazy: true });
//     const { balance } = useWallet();
//
//     const total = price * quantity;
//
//     const handleFinish = async (values: any) => {
//         setSubmitting(true);
//         try {
//             const res = await placeOrder({
//                 stockId: stock.id,
//                 side: values.side,
//                 type: "LIMIT",
//                 price: values.price,
//                 quantity: values.quantity,
//             });
//             message.success(`Đặt lệnh thành công! ${res.data?.orderNo || ""}`);
//             form.resetFields();
//             setPrice(0); setQuantity(0);
//             onSuccess?.();
//         } catch (err: any) {
//             message.error(err?.response?.data?.message || "Đặt lệnh thất bại!");
//         } finally {
//             setSubmitting(false);
//         }
//     };
//
//     // ================================== TỰ ĐỘNG ĐIỀN GIÁ REALTIME KHI MỞ FORM ==================================
//     useEffect(() => {
//         if (stock && stock.price) {
//             // Kiểm tra nếu người dùng CHƯA tự tay gõ vào ô nhập giá (chưa bị hoen ố bởi tương tác)
//             // thì mới tự động điền giá hiện tại vào Form
//             if (!form.isFieldTouched("price")) {
//                 form.setFieldsValue({
//                     price: stock.price
//                 });
//                 setPrice(stock.price); // Cập nhật luôn state 'price' để tính tổng tiền (total = price * quantity)
//             }
//         }
//     }, [stock?.price, stock?.id, form]);
//
//     return (
//         <Card title="Đặt lệnh" size="small">
//             <Form form={form} layout="vertical" onFinish={handleFinish}
//                   initialValues={{ side: "BUY", type: "LIMIT" }} requiredMark={false}>
//
//                 <Form.Item label="Loại lệnh" name="side" className="mb-3">
//                     <Select onChange={(v) => setSide(v)}
//                             options={[
//                                 { value: "BUY",  label: "🟢 Mua" },
//                                 { value: "SELL", label: "🔴 Bán" },
//                             ]}
//                     />
//                 </Form.Item>
//
//                 <Form.Item label="Giá (VNĐ)" name="price" className="mb-3"
//                            rules={[{ required: true, message: "Vui lòng nhập giá!" }]}>
//                     <InputNumber className="w-full" min={0}
//                                  formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
//                                  onChange={(v) => setPrice(v || 0)}
//                     />
//                 </Form.Item>
//
//                 <Form.Item label="Khối lượng" name="quantity" className="mb-3"
//                            rules={[
//                                { required: true, message: "Vui lòng nhập khối lượng!" },
//                                { type: "number", min: 1, message: "Tối thiểu 1!" },
//                            ]}>
//                     <InputNumber className="w-full" min={1}
//                                  onChange={(v) => setQuantity(v || 0)} />
//                 </Form.Item>
//
//                 <Divider className="my-3" />
//
//                 <div className="flex justify-between mb-1">
//                     <Text type="secondary" className="text-xs">Tổng giá trị:</Text>
//                     <Text strong className="text-blue-600 text-sm">
//                         {total.toLocaleString("vi-VN")} VNĐ
//                     </Text>
//                 </div>
//
//                 {side === "BUY" && balance && (
//                     <div className="flex justify-between mb-3">
//                         <Text type="secondary" className="text-xs">Số dư khả dụng:</Text>
//                         <Text className="text-xs">
//                             {(balance.available ?? balance.balance).toLocaleString("vi-VN")} VNĐ
//                         </Text>
//                     </div>
//                 )}
//
//                 <Button type="primary" htmlType="submit" block loading={submitting}
//                         danger={side === "SELL"}
//                         className={side === "BUY" ? "!bg-green-600 !border-green-600 hover:!bg-green-700" : ""}>
//                     {side === "BUY" ? "Đặt lệnh MUA" : "Đặt lệnh BÁN"}
//                 </Button>
//             </Form>
//         </Card>
//     );
// };

"use client";
import { Card, Form, Select, InputNumber, Button, Divider, Typography, App } from "antd";
import { useState, useEffect } from "react";
import { useOrders } from "@/hooks/useOrders";
import { useWallet } from "@/hooks/useWallet";

const { Text } = Typography;

// Định nghĩa interface riêng – không phụ thuộc type Stock từ hook
interface OrderStock {
    id: string;
    symbol: string;
    price: number;
    exchange: string;
}

export const OrderForm = ({ stock, onSuccess }: { stock: OrderStock; onSuccess?: () => void }) => {
    const [form] = Form.useForm();
    const { message } = App.useApp();
    const [side, setSide] = useState<"BUY" | "SELL">("BUY");
    const [price, setPrice] = useState(0);
    const [quantity, setQuantity] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const { placeOrder } = useOrders({ lazy: true });
    const { balance } = useWallet();

    const total = price * quantity;

    const handleFinish = async (values: any) => {
        setSubmitting(true);
        try {
            const res = await placeOrder({
                stockId: stock.id,
                side: values.side,
                type: "LIMIT",
                price: values.price,
                quantity: values.quantity,
            });
            message.success(`Đặt lệnh thành công! ${res.data?.orderNo || ""}`);
            form.resetFields();
            setPrice(0);
            setQuantity(0);
            onSuccess?.();
        } catch (err: any) {
            message.error(err?.response?.data?.message || "Đặt lệnh thất bại!");
        } finally {
            setSubmitting(false);
        }
    };

    // Tự động điền giá realtime khi mở form hoặc giá thay đổi
    // Chỉ điền nếu người dùng chưa tự tay chỉnh giá
    useEffect(() => {
        if (stock?.price && !form.isFieldTouched("price")) {
            form.setFieldsValue({ price: stock.price });
            setPrice(stock.price);
        }
    }, [stock?.price, stock?.id, form]);

    return (
        <Card title="Đặt lệnh" size="small">
            <Form
                form={form}
                layout="vertical"
                onFinish={handleFinish}
                initialValues={{ side: "BUY", type: "LIMIT" }}
                requiredMark={false}
            >
                <Form.Item label="Loại lệnh" name="side" className="mb-3">
                    <Select
                        onChange={(v) => setSide(v)}
                        options={[
                            { value: "BUY",  label: "🟢 Mua" },
                            { value: "SELL", label: "🔴 Bán" },
                        ]}
                    />
                </Form.Item>

                <Form.Item
                    label="Giá (VNĐ)"
                    name="price"
                    className="mb-3"
                    rules={[{ required: true, message: "Vui lòng nhập giá!" }]}
                >
                    <InputNumber
                        className="w-full"
                        min={0}
                        formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                        onChange={(v) => setPrice(v || 0)}
                    />
                </Form.Item>

                <Form.Item
                    label="Khối lượng"
                    name="quantity"
                    className="mb-3"
                    rules={[
                        { required: true, message: "Vui lòng nhập khối lượng!" },
                        { type: "number", min: 1, message: "Tối thiểu 1!" },
                    ]}
                >
                    <InputNumber
                        className="w-full"
                        min={1}
                        onChange={(v) => setQuantity(v || 0)}
                    />
                </Form.Item>

                <Divider className="my-3" />

                <div className="flex justify-between mb-1">
                    <Text type="secondary" className="text-xs">Tổng giá trị:</Text>
                    <Text strong className="text-blue-600 text-sm">
                        {total.toLocaleString("vi-VN")} VNĐ
                    </Text>
                </div>

                {side === "BUY" && balance && (
                    <div className="flex justify-between mb-3">
                        <Text type="secondary" className="text-xs">Số dư khả dụng:</Text>
                        <Text className="text-xs">
                            {(balance.available ?? balance.balance).toLocaleString("vi-VN")} VNĐ
                        </Text>
                    </div>
                )}

                <Button
                    type="primary"
                    htmlType="submit"
                    block
                    loading={submitting}
                    danger={side === "SELL"}
                    className={side === "BUY" ? "!bg-green-600 !border-green-600 hover:!bg-green-700" : ""}
                >
                    {side === "BUY" ? "Đặt lệnh MUA" : "Đặt lệnh BÁN"}
                </Button>
            </Form>
        </Card>
    );
};
