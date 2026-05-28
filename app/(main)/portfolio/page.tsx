// "use client";
// import { Typography } from "antd";
// import { usePortfolio } from "@/hooks/usePortfolio";
// import { PortfolioSummary } from "@/components/portfolio/PortfolioSummary";
// import { HoldingTable } from "@/components/portfolio/HoldingTable";
//
// const { Title } = Typography;
//
// export default function PortfolioPage() {
//
//     const { holdings, loading, totalValue, totalCost, totalPnL } = usePortfolio();
//
//     console.log("SESSION =", session);
//
//     return (
//         <div>
//             <Title level={3} className="!mb-6">Danh mục đầu tư</Title>
//             <PortfolioSummary totalValue={totalValue} totalCost={totalCost} totalPnL={totalPnL} />
//             <HoldingTable holdings={holdings} loading={loading} />
//         </div>
//     );
// }
