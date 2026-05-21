// "use client";
// import { Row, Col, Tag, Typography, Breadcrumb } from "antd";
// import { useParams } from "next/navigation";
// import { useStockDetail } from "@/hooks/useStocks";
// import { StockChart } from "@/components/stocks/StockChart";
// import { OrderForm } from "@/components/stocks/OrderForm";
// import { LoadingSpin } from "@/components/common/LoadingSpin";
// import Link from "next/link";
//
// const { Title, Text } = Typography;
// const EXCHANGE_COLOR: Record<string, string> = { HOSE: "blue", HNX: "green", UPCOM: "orange" };
//
// export default function StockDetailPage() {
//     const params = useParams();
//     const id = params.id as string;
//     const { stock, priceHistory, loading } = useStockDetail(id);
//
//     if (loading) return <LoadingSpin />;
//     if (!stock) return <div className="text-center mt-10">Không tìm thấy cổ phiếu</div>;
//
//     return (
//         <div>
//             <Breadcrumb className="mb-4" items={[
//                 { title: <Link href="/stocks">Thị trường</Link> },
//                 { title: stock.symbol },
//             ]} />
//             <div className="flex items-center gap-3 mb-6">
//                 <Title level={3} className="!mb-0">{stock.symbol}</Title>
//                 <Tag color={EXCHANGE_COLOR[stock.exchange] || "default"}>{stock.exchange}</Tag>
//                 <Text type="secondary">{stock.companyName}</Text>
//             </div>
//             <Row gutter={16}>
//                 <Col span={16}><StockChart priceHistory={priceHistory} symbol={stock.symbol} /></Col>
//                 <Col span={8}><OrderForm stock={stock} /></Col>
//             </Row>
//         </div>
//     );
// }
"use client";

import { Row, Col, Tag, Typography, Breadcrumb } from "antd";
import { useParams } from "next/navigation";
import { useStockDetail } from "@/hooks/useStocks";
import { useRealtimePrices } from "@/hooks/useRealtimePrice";
import { StockChart } from "@/components/stocks/StockChart";
import { OrderForm } from "@/components/stocks/OrderForm";
import { LoadingSpin } from "@/components/common/LoadingSpin";
import { useState, useRef } from "react";
import Link from "next/link";

const { Title, Text } = Typography;
const EXCHANGE_COLOR: Record<string, string> = {
    HOSE: "blue", HNX: "green", UPCOM: "orange",
};

interface LivePrice {
    price: number;
    change: number;
    changePercent: number;
    bestBidPrice: number;
    bestAskPrice: number;
    bestBidQuantity: number;
    bestAskQuantity: number;
    ceilingPrice: number;
    floorPrice: number;
}

export default function StockDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const { stock, priceHistory, loading } = useStockDetail(id);
    const [livePrice, setLivePrice] = useState<LivePrice | null>(null);

    // Giữ basePrice để tính change đúng
    const basePriceRef = useRef<number>(0);

    // Khi stock load xong, lưu basePrice
    const handlePrice = (price: any) => {
        if (!stock) return;

        // Lần đầu tiên nhận price, lưu base
        if (!basePriceRef.current) {
            basePriceRef.current = Number((stock as any).price) || Number(price.close);
        }

        const newPrice = Number(price.close);
        const base = basePriceRef.current;

        setLivePrice({
            price: newPrice,
            change: newPrice - base,
            changePercent: base > 0 ? ((newPrice - base) / base) * 100 : 0,
            bestBidPrice: Number(price.bestBidPrice),
            bestAskPrice: Number(price.bestAskPrice),
            bestBidQuantity: Number(price.bestBidQuantity),
            bestAskQuantity: Number(price.bestAskQuantity),
            ceilingPrice: Number(price.ceilingPrice),
            floorPrice: Number(price.floorPrice),
        });
    };

    // Subscribe riêng theo symbol → chỉ nhận data cổ phiếu này, không nhận noise
    useRealtimePrices(
        handlePrice,
        stock?.symbol ? `/topic/prices/${stock.symbol}` : "/topic/prices/__skip__"
    );

    if (loading) return <LoadingSpin />;
    if (!stock) return <div className="text-center mt-10">Không tìm thấy cổ phiếu</div>;

    const displayPrice = livePrice?.price ?? (stock as any).price ?? 0;
    const change = livePrice?.change ?? 0;
    const changePercent = livePrice?.changePercent ?? 0;

    return (
        <div>
            <Breadcrumb className="mb-4" items={[
                { title: <Link href="/stocks">Thị trường</Link> },
                { title: stock.symbol },
            ]} />

            <div className="flex items-center gap-3 mb-2">
                <Title level={3} className="!mb-0">{stock.symbol}</Title>
                <Tag color={EXCHANGE_COLOR[stock.exchange] || "default"}>{stock.exchange}</Tag>
                <Text type="secondary">{stock.companyName}</Text>
            </div>

            {/* Giá + thay đổi realtime */}
            <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold">
                    {Number(displayPrice).toLocaleString("vi-VN")}
                </span>
                <span className={change >= 0 ? "text-green-500 text-lg" : "text-red-500 text-lg"}>
                    {change >= 0 ? "▲" : "▼"} {Math.abs(change).toFixed(2)}
                    ({changePercent.toFixed(2)}%)
                </span>
            </div>

            {/* Bid/Ask realtime */}
            {livePrice && (
                <div className="flex gap-6 mb-6 text-sm">
                    <span className="text-green-400">
                        Mua: {livePrice.bestBidPrice?.toLocaleString("vi-VN")}
                        ({livePrice.bestBidQuantity?.toLocaleString("vi-VN")})
                    </span>
                    <span className="text-red-400">
                        Bán: {livePrice.bestAskPrice?.toLocaleString("vi-VN")}
                        ({livePrice.bestAskQuantity?.toLocaleString("vi-VN")})
                    </span>
                    <span className="text-yellow-400">
                        Trần: {livePrice.ceilingPrice?.toLocaleString("vi-VN")} |
                        Sàn: {livePrice.floorPrice?.toLocaleString("vi-VN")}
                    </span>
                </div>
            )}

            <Row gutter={16}>
                <Col span={16}>
                    <StockChart priceHistory={priceHistory} symbol={stock.symbol} />
                </Col>
                <Col span={8}>
                    <OrderForm stock={{ ...stock, price: displayPrice }} />
                </Col>
            </Row>
        </div>
    );
}
