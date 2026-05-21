// "use client";
// import { Card, Empty, Radio } from "antd";
// import { useState } from "react";
// import {
//     LineChart, Line, XAxis, YAxis, CartesianGrid,
//     Tooltip, ResponsiveContainer, Legend,
// } from "recharts";
// import { PriceHistory } from "@/hooks/useStocks";
//
// export const StockChart = ({ priceHistory, symbol }: { priceHistory: PriceHistory[]; symbol: string }) => {
//     const [showField, setShowField] = useState<"close" | "open" | "high" | "low">("close");
//
//     if (!priceHistory.length) {
//         return (
//             <Card title={`Lịch sử giá — ${symbol}`}>
//                 <Empty description="Chưa có dữ liệu lịch sử giá" />
//             </Card>
//         );
//     }
//
//     return (
//         <Card
//             title={`Lịch sử giá — ${symbol}`}
//             extra={
//                 <Radio.Group value={showField} onChange={(e) => setShowField(e.target.value)} size="small">
//                     <Radio.Button value="close">Đóng cửa</Radio.Button>
//                     <Radio.Button value="open">Mở cửa</Radio.Button>
//                     <Radio.Button value="high">Cao nhất</Radio.Button>
//                     <Radio.Button value="low">Thấp nhất</Radio.Button>
//                 </Radio.Group>
//             }
//         >
//             <ResponsiveContainer width="100%" height={280}>
//                 <LineChart data={priceHistory}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                     <XAxis dataKey="date" tick={{ fontSize: 11 }} />
//                     <YAxis domain={["auto", "auto"]} tick={{ fontSize: 11 }} />
//                     <Tooltip
//                         formatter={(v: number) => [`${v.toLocaleString("vi-VN")}`, "Giá"]}
//                         labelFormatter={(l) => `Ngày: ${l}`}
//                     />
//                     <Legend />
//                     <Line
//                         type="monotone"
//                         dataKey={showField}
//                         stroke="#1677ff"
//                         strokeWidth={2}
//                         dot={false}
//                         name="Giá (VNĐ)"
//                     />
//                 </LineChart>
//             </ResponsiveContainer>
//         </Card>
//     );
// };

