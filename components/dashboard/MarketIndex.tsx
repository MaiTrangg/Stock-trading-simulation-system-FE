// // import { Card, Row, Col, Typography } from "antd";
// //
// // const { Text } = Typography;
// //
// // const data = [
// //     { name: "VN-INDEX", value: 1248.45, change: 15.42, pct: 1.25 },
// //     { name: "HNX-INDEX", value: 230.35, change: 2.97, pct: 1.26 },
// //     { name: "UPCOM-INDEX", value: 95.5, change: -0.45, pct: -0.47 },
// // ];
// //
// // export default function MarketIndex() {
// //     return (
// //         <Row gutter={16} className="mb-6">
// //             {data.map((i) => {
// //                 const up = i.change >= 0;
// //
// //                 return (
// //                     <Col span={8} key={i.name}>
// //                         <Card size="small">
// //                             <div className="flex justify-between">
// //                                 <Text strong>{i.name}</Text>
// //                                 <Text className={up ? "text-green-600" : "text-red-500"}>
// //                                     {up ? "+" : ""}{i.pct}%
// //                                 </Text>
// //                             </div>
// //
// //                             <div className="text-2xl font-bold">
// //                                 {i.value.toLocaleString("vi-VN")}
// //                             </div>
// //
// //                             <Text className={up ? "text-green-600" : "text-red-500"}>
// //                                 {up ? "+" : ""}{i.change}
// //                             </Text>
// //                         </Card>
// //                     </Col>
// //                 );
// //             })}
// //         </Row>
// //     );
// // }
import {  Typography } from "antd";
import {MiniChart} from "@/components/stocks/MiniChart";
const { Text } = Typography;

export default function MarketIndex() {
    const data = [
    { name: "VN-INDEX", value: 1248.45, change: 15.42, pct: 1.25 },
    { name: "HNX-INDEX", value: 230.35, change: 2.97, pct: 1.26 },
    { name: "UPCOM-INDEX", value: 95.5, change: -0.45, pct: -0.47 },
];
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[
                {
                    label: "VN-INDEX",
                    val: "1,245.67",
                    chg: "+12.34",
                    pct: "+1.00%",
                    up: true,
                    data: [20, 35, 25, 45, 30, 50]
                },
                {
                    label: "HNX-INDEX",
                    val: "236.45",
                    chg: "+1.87",
                    pct: "+0.80%",
                    up: true,
                    data: [30, 25, 40, 35, 50, 55]
                },
                {
                    label: "UPCOM-INDEX",
                    val: "93.21",
                    chg: "-0.21",
                    pct: "-0.22%",
                    up: false,
                    data: [50, 45, 30, 35, 25, 20]
                },
                {
                    label: "VN30-INDEX",
                    val: "1,324.85",
                    chg: "+15.32",
                    pct: "+1.17%",
                    up: true,
                    data: [15, 30, 45, 40, 55, 60]
                },
            ].map((item) => (
                <div key={item.label}
                     className="p-4 bg-[#1e293b] rounded-xl border border-gray-800 flex justify-between">
                    <div>
                        <span className="text-blue-400 font-medium text-xs tracking-wider">{item.label}</span>
                        <div className="text-2xl font-bold mt-1">{item.val}</div>
                        <div className={`${item.up ? "text-green-500" : "text-red-500"} text-xs font-medium mt-1`}>
                            {item.chg} ({item.pct})
                        </div>
                        <div className="text-[10px] text-gray-500 mt-2">KL: 512.45 triệu | GT: 12,842 tỷ</div>
                    </div>
                    <div className="flex items-center pt-2">
                        <MiniChart color={item.up ? "#22c55e" : "#ef4444"} data={item.data}/>
                    </div>
                </div>
            ))}
        </div>
    );
}
