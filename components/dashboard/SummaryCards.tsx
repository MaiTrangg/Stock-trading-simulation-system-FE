// import { Card, Col, Row, Statistic } from "antd";
// import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
// import { usePortfolio } from "@/hooks/usePortfolio";
//
// const format = (v: number) => (v || 0).toLocaleString("vi-VN");
//
// export default function SummaryCards() {
//     const {
//         summary,
//         loading,
//         isPnLPositive,
//     } = usePortfolio();
//
//     return (
//         <Row gutter={16} className="mb-6">
//
//             {/* TOTAL ASSETS */}
//             <Col span={6}>
//                 <Card loading={loading}>
//                     <Statistic
//                         title="Tổng tài sản"
//                         value={format(summary?.totalMarketValue || 0)}
//                         suffix="VNĐ"
//                     />
//                 </Card>
//             </Col>
//
//             {/* PnL */}
//             <Col span={6}>
//                 <Card loading={loading}>
//                     <Statistic
//                         title="Lãi / Lỗ"
//                         value={format(Math.abs(summary?.totalPnL     || 0))}
//                         prefix={
//                             isPnLPositive ? (
//                                 <ArrowUpOutlined />
//                             ) : (
//                                 <ArrowDownOutlined />
//                             )
//                         }
//                         styles={{
//                             content: {
//                                 color: isPnLPositive
//                                     ? "#3f8600"
//                                     : "#cf1322",
//                             },
//                         }}
//                         suffix="VNĐ"
//                     />
//                 </Card>
//             </Col>
//
//             <Col span={6}>
//                 <Card>
//                     <div>% Lợi nhuận</div>
//                     <div className="text-2xl font-bold">
//                         {summary?.totalPnLPercent}%
//                     </div>
//                 </Card>
//             </Col>
//
//             {/* TOTAL COST */}
//             <Col span={6}>
//                 <Card loading={loading}>
//                     <Statistic
//                         title="Vốn đầu tư"
//                         value={format(summary?.totalCost || 0)}
//                         suffix="VNĐ"
//                     />
//                 </Card>
//             </Col>
//
//         </Row>
//     );
// }

// "use client";
//
// import { Card, Col, Row, Skeleton } from "antd";
// import {
//     ArrowUpOutlined,
//     ArrowDownOutlined,
//     WalletOutlined,
//     RiseOutlined,
//     StockOutlined,
//     PieChartOutlined
// } from "@ant-design/icons";
// import { usePortfolioContext } from "@/contexts/PortfolioContext";
//
// export default function SummaryCards() {
//     const { summary, loading } = usePortfolioContext();
//
//     const isPnLPositive =
//         (summary?.totalPnL ?? 0) >= 0;
//
//     // Màu nền #1e293b để khớp với Header và nổi bật trên nền #0f172a của AppLayout
//     const cardClass = "bg-[#1e293b] border-none rounded-xl shadow-lg hover:bg-[#253347] transition-all duration-300";
//
//     const format = (v: any) => {
//         const num = Number(v || 0);
//         return num.toLocaleString("vi-VN");
//     };
//
//     return (
//         <Row gutter={[16, 16]} className=" mb-6">
//             {/* TỔNG TÀI SẢN */}
//             <Col span={6}>
//                 <Card className={cardClass}>
//                     <Skeleton loading={loading} active paragraph={{ rows: 1 }} title={false}>
//                         <div className="flex justify-between items-start">
//                             <div>
//                                 <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">Tổng tài sản</p>
//                                 <div className="flex items-baseline gap-1">
//                                     <span className="text-2xl font-bold">{format(summary?.totalMarketValue)}</span>
//                                     <span className="text-gray-500 text-[10px]">VND</span>
//                                 </div>
//                             </div>
//                             <div className="p-2 bg-blue-500/20 rounded-lg">
//                                 <WalletOutlined className="text-blue-400 text-lg" />
//                             </div>
//                         </div>
//                     </Skeleton>
//                 </Card>
//             </Col>
//
//             {/* LÃI / LỖ */}
//             <Col span={6}>
//                 <Card className={cardClass}>
//                     <Skeleton loading={loading} active paragraph={{ rows: 1 }} title={false}>
//                         <div className="flex justify-between items-start">
//                             <div>
//                                 <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">Lãi / Lỗ</p>
//                                 <div className="flex items-baseline gap-1">
//                                     <span className={`text-2xl font-bold ${isPnLPositive ? "text-green-400" : "text-red-400"}`}>
//                                         {isPnLPositive ? <ArrowUpOutlined className="text-sm" /> : <ArrowDownOutlined className="text-sm" />}
//                                         {" "}{format(Math.abs(summary?.totalPnL || 0))}
//                                     </span>
//                                     <span className="text-gray-500 text-[10px]">VND</span>
//                                 </div>
//                             </div>
//                             <div className={`p-2 rounded-lg ${isPnLPositive ? "bg-green-500/20" : "bg-red-500/20"}`}>
//                                 <RiseOutlined className={isPnLPositive ? "text-green-400" : "text-red-400"} />
//                             </div>
//                         </div>
//                     </Skeleton>
//                 </Card>
//             </Col>
//
//             {/* % LỢI NHUẬN */}
//             <Col span={6}>
//                 <Card className={cardClass}>
//                     <Skeleton loading={loading} active paragraph={{ rows: 1 }} title={false}>
//                         <div className="flex justify-between items-start">
//                             <div>
//                                 <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">% Hiệu suất</p>
//                                 <div className={`text-2xl font-bold ${isPnLPositive ? "text-green-400" : "text-red-400"}`}>
//                                     {isPnLPositive ? "+" : ""}{summary?.totalPnLPercent}%
//                                 </div>
//                             </div>
//                             <div className="p-2 bg-purple-500/20 rounded-lg">
//                                 <PieChartOutlined className="text-purple-400 text-lg" />
//                             </div>
//                         </div>
//                     </Skeleton>
//                 </Card>
//             </Col>
//
//             {/* VỐN ĐẦU TƯ */}
//             <Col span={6}>
//                 <Card className={cardClass}>
//                     <Skeleton loading={loading} active paragraph={{ rows: 1 }} title={false}>
//                         <div className="flex justify-between items-start">
//                             <div>
//                                 <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">Vốn đầu tư</p>
//                                 <div className="flex items-baseline gap-1">
//                                     <span className=" text-2xl font-bold">{format(summary?.totalCost)}</span>
//                                     <span className="text-gray-500 text-[10px]">VND</span>
//                                 </div>
//                             </div>
//                             <div className="p-2 bg-orange-500/20 rounded-lg">
//                                 <StockOutlined className="text-orange-400 text-lg" />
//                             </div>
//                         </div>
//                     </Skeleton>
//                 </Card>
//             </Col>
//         </Row>
//     );
// }

"use client";

import { Card, Col, Row, Skeleton } from "antd";
import {
    ArrowUpOutlined,
    ArrowDownOutlined,
    WalletOutlined,
    RiseOutlined,
    StockOutlined,
    PieChartOutlined,
} from "@ant-design/icons";

import { usePortfolioContext } from "@/contexts/PortfolioContext";

export default function SummaryCards() {

    const { summary, loading } = usePortfolioContext();

    const isPnLPositive =
        (summary?.totalPnL ?? 0) >= 0;

    const cardClass =
        "bg-[#1e293b] border-none rounded-xl shadow-lg hover:bg-[#253347] transition-all duration-300";

    const format = (v?: number) => {
        return Number(v || 0).toLocaleString("vi-VN");
    };

    return (
        <Row gutter={[16, 16]} className="mb-6">

            {/* TOTAL ASSETS */}
            <Col xs={24} sm={12} lg={6}>
                <Card className={cardClass}>
                    <Skeleton
                        loading={loading}
                        active
                        paragraph={{ rows: 1 }}
                        title={false}
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">
                                    Tổng tài sản
                                </p>

                                <div className="flex items-baseline gap-1">
                                    <span className="text-2xl font-bold text-white">
                                        {format(summary?.totalMarketValue)}
                                    </span>

                                    <span className="text-gray-500 text-[10px]">
                                        VND
                                    </span>
                                </div>
                            </div>

                            <div className="p-2 bg-blue-500/20 rounded-lg">
                                <WalletOutlined className="text-blue-400 text-lg" />
                            </div>
                        </div>
                    </Skeleton>
                </Card>
            </Col>

            {/* PNL */}
            <Col xs={24} sm={12} lg={6}>
                <Card className={cardClass}>
                    <Skeleton
                        loading={loading}
                        active
                        paragraph={{ rows: 1 }}
                        title={false}
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">
                                    Lãi / Lỗ
                                </p>

                                <div className="flex items-baseline gap-1">
                                    <span
                                        className={`text-2xl font-bold ${
                                            isPnLPositive
                                                ? "text-green-400"
                                                : "text-red-400"
                                        }`}
                                    >
                                        {isPnLPositive ? (
                                            <ArrowUpOutlined className="text-sm" />
                                        ) : (
                                            <ArrowDownOutlined className="text-sm" />
                                        )}

                                        {" "}
                                        {format(Math.abs(summary?.totalPnL || 0))}
                                    </span>

                                    <span className="text-gray-500 text-[10px]">
                                        VND
                                    </span>
                                </div>
                            </div>

                            <div
                                className={`p-2 rounded-lg ${
                                    isPnLPositive
                                        ? "bg-green-500/20"
                                        : "bg-red-500/20"
                                }`}
                            >
                                <RiseOutlined
                                    className={
                                        isPnLPositive
                                            ? "text-green-400"
                                            : "text-red-400"
                                    }
                                />
                            </div>
                        </div>
                    </Skeleton>
                </Card>
            </Col>

            {/* PERFORMANCE */}
            <Col xs={24} sm={12} lg={6}>
                <Card className={cardClass}>
                    <Skeleton
                        loading={loading}
                        active
                        paragraph={{ rows: 1 }}
                        title={false}
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">
                                    % Hiệu suất
                                </p>

                                <div
                                    className={`text-2xl font-bold ${
                                        isPnLPositive
                                            ? "text-green-400"
                                            : "text-red-400"
                                    }`}
                                >
                                    {isPnLPositive ? "+" : ""}
                                    {summary?.totalPnLPercent ?? 0}%
                                </div>
                            </div>

                            <div className="p-2 bg-purple-500/20 rounded-lg">
                                <PieChartOutlined className="text-purple-400 text-lg" />
                            </div>
                        </div>
                    </Skeleton>
                </Card>
            </Col>

            {/* TOTAL COST */}
            <Col xs={24} sm={12} lg={6}>
                <Card className={cardClass}>
                    <Skeleton
                        loading={loading}
                        active
                        paragraph={{ rows: 1 }}
                        title={false}
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-400 text-xs font-medium uppercase mb-2 tracking-wider">
                                    Vốn đầu tư
                                </p>

                                <div className="flex items-baseline gap-1">
                                    <span className="text-2xl font-bold text-white">
                                        {format(summary?.totalCost)}
                                    </span>

                                    <span className="text-gray-500 text-[10px]">
                                        VND
                                    </span>
                                </div>
                            </div>

                            <div className="p-2 bg-orange-500/20 rounded-lg">
                                <StockOutlined className="text-orange-400 text-lg" />
                            </div>
                        </div>
                    </Skeleton>
                </Card>
            </Col>

        </Row>
    );
}
