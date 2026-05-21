// "use client";
//
// import { useDashboard } from "@/hooks/useDashboard";
//
// import HoldingsCard from "@/components/dashboard/HoldingsCard";
// import TransactionsTable from "@/components/dashboard/TransactionsTable";
// import OpenOrdersTable from "@/components/dashboard/OpenOrdersTable";
// import SummaryCards from "@/components/dashboard/SummaryCards";
// import MarketIndex from "@/components/dashboard/MarketIndex";
//
// export default function DashboardClient() {
//     const { auth, wallet, portfolio, orders, computed } = useDashboard();
//
//     return (
//         <div>
//             {/* 1. HEADER  */}
//             <h2>
//                 Chào mừng trở lại,{" "}
//                 {auth.session?.user?.userName ||
//                     auth.session?.user?.email ||
//                     "Nhà đầu tư"}
//             </h2>
//
//             <p className="text-gray-500 mb-6">
//                 Cập nhật thông tin đầu tư của bạn hôm nay.
//             </p>
//
//             <MarketIndex/>
//
//             <SummaryCards
//             />
//
//             {/* 4. ORDERS + TRANSACTIONS */}
//             <div className="grid grid-cols-12 gap-4 mb-6">
//
//                 {/* LEFT - ORDERS */}
//                 <div className="col-span-8">
//                     <OpenOrdersTable orders={orders} />
//                 </div>
//
//                 {/* RIGHT - TRANSACTIONS */}
//                 <div className="col-span-4">
//                     <TransactionsTable wallet={wallet} />
//                 </div>
//             </div>
//
//             {/* 5. HOLDINGS */}
//             <HoldingsCard portfolio={portfolio} />
//         </div>
//     );
// }

// "use client";
// import { useDashboard } from "@/hooks/useDashboard";
// import HoldingsCard from "@/components/dashboard/HoldingsCard";
// import TransactionsTable from "@/components/dashboard/TransactionsTable";
// import OpenOrdersTable from "@/components/dashboard/OpenOrdersTable";
// import SummaryCards from "@/components/dashboard/SummaryCards";
// import MarketIndex from "@/components/dashboard/MarketIndex";
// import {usePortfolioContext} from "@/contexts/PortfolioContext";
//
// export default function DashboardClient() {
//     const { auth, wallet, orders } = useDashboard();
//     // const { auth, wallet, portfolio, orders } = useDashboard();
//     const { summary, holdings, transactions, loading } = usePortfolioContext();
//     return (
//         <div className="space-y-6">
//             {/* 1. WELCOME SECTION */}
//             <div className="mb-8">
//                 <h2 className="text-2xl font-bold text-white">
//                     Chào mừng trở lại,{" "}
//                     <span className="text-blue-500">
//                         {auth.session?.user?.userName || auth.session?.user?.email || "Nhà đầu tư"}
//                     </span>
//                 </h2>
//                 <p className="text-gray-400">Cập nhật thông tin đầu tư của bạn hôm nay.</p>
//             </div>
//
//             <MarketIndex />
//
//             <SummaryCards />
//
//             {/* 4. ORDERS + TRANSACTIONS */}
//             <div className="grid grid-cols-12 gap-6">
//                 <div className="col-span-12 lg:col-span-8">
//                     <OpenOrdersTable orders={orders} />
//                 </div>
//                 <div className="col-span-12 lg:col-span-4">
//                     <TransactionsTable wallet={wallet} />
//                 </div>
//             </div>
//
//             {/* 5. HOLDINGS */}
//             <HoldingsCard portfolio={portfolio} />
//         </div>
//     );
// }
//v2
// "use client";
//
// import { useDashboard } from "@/hooks/useDashboard";
//
// import HoldingsCard from "@/components/dashboard/HoldingsCard";
// import TransactionsTable from "@/components/dashboard/TransactionsTable";
// import OpenOrdersTable from "@/components/dashboard/OpenOrdersTable";
// import SummaryCards from "@/components/dashboard/SummaryCards";
// import MarketIndex from "@/components/dashboard/MarketIndex";
//
// export default function DashboardClient() {
//
//     const {
//         auth,
//         wallet,
//         orders,
//         portfolio,
//     } = useDashboard();
//     console.log("portfolio: ",portfolio)
//
//     return (
//         <div className="space-y-6">
//
//             {/* 1. WELCOME */}
//             <div className="mb-8">
//
//                 <h2 className="text-2xl font-bold text-white">
//
//                     Chào mừng trở lại{" "}
//
//                     <span className="text-blue-500">
//                         {
//                             auth.session?.user?.userName
//                             || auth.session?.user?.email
//                             || "Nhà đầu tư"
//                         }
//                     </span>
//
//                 </h2>
//
//                 <p className="text-gray-400">
//                     Cập nhật thông tin đầu tư của bạn hôm nay.
//                 </p>
//
//             </div>
//
//             {/* 2. MARKET */}
//             <MarketIndex />
//
//             {/* 3. REALTIME SUMMARY */}
//             <SummaryCards />
//
//             {/* 4. ORDERS + TRANSACTIONS */}
//             <div className="grid grid-cols-12 gap-6">
//
//                 <div className="col-span-12 lg:col-span-8">
//                     <OpenOrdersTable orders={orders} />
//                 </div>
//
//                 <div className="col-span-12 lg:col-span-4">
//                     <TransactionsTable wallet={wallet} />
//                 </div>
//
//             </div>
//
//             {/* 5. HOLDINGS */}
//             <HoldingsCard
//                 holdings={portfolio?.holdings || []}
//             />
//
//         </div>
//     );
// }

//12-5-2026
// "use client";
//
// import { useDashboard } from "@/hooks/useDashboard";
// import { useDashboardRealtime } from "@/hooks/useDashboardRealtime";
//
// import HoldingsCard from "@/components/dashboard/HoldingsCard";
// import TransactionsTable from "@/components/dashboard/TransactionsTable";
// import OpenOrdersTable from "@/components/dashboard/OpenOrdersTable";
// import SummaryCards from "@/components/dashboard/SummaryCards";
// import MarketIndex from "@/components/dashboard/MarketIndex";
//
// export default function DashboardClient() {
//
//     const {
//         auth,
//         wallet,
//         orders,
//         portfolio,
//     } = useDashboard();
//
//    // const userId = auth.session?.user?.id;
//
//     /* =========================
//        REALTIME DASHBOARD SYNC
//     ========================= */
//
//     useDashboardRealtime({
//         onOrdersChange: orders.refetch,    // new reference mỗi render
//         onPortfolioChange: portfolio.refetch,
//         onWalletChange: wallet.refetch,
//     });
//
//     return (
//         <div className="space-y-6">
//
//             <MarketIndex />
//
//             <SummaryCards />
//
//             <div className="grid grid-cols-12 gap-6">
//
//                 <div className="col-span-12 lg:col-span-8">
//                     <OpenOrdersTable orders={orders} />
//                 </div>
//
//                 <div className="col-span-12 lg:col-span-4">
//                     <TransactionsTable wallet={wallet} />
//                 </div>
//
//             </div>
//
//             <HoldingsCard
//                 holdings={portfolio?.holdings || []}
//             />
//
//         </div>
//     );
// }

"use client";

import { useCallback } from "react";
import { useDashboard } from "@/hooks/useDashboard";
import { useDashboardRealtime } from "@/hooks/useDashboardRealtime";
import OpenOrdersTable from "@/components/dashboard/OpenOrdersTable";
import TransactionsTable from "@/components/dashboard/TransactionsTable";
import HoldingsCard from "@/components/dashboard/HoldingsCard";
import SummaryCards from "@/components/dashboard/SummaryCards";
import MarketIndex from "@/components/dashboard/MarketIndex";
import { App } from "antd";

export default function DashboardClient() {
    const { userId, wallet, portfolio, orders } = useDashboard();
    const { message } = App.useApp();

    const handleOrdersChange = useCallback(
        () => orders.refetch(), [orders.refetch]
    );
    const handlePortfolioChange = useCallback(
        () => portfolio.refetch(), [portfolio.refetch]
    );
    const handleWalletChange = useCallback(
        () => wallet.refetch(), [wallet.refetch]
    );
    const handleCancelOrder = useCallback(
        async (orderId: string) => {
            try {
                // 1. Gọi hàm cancel từ hook và CHỜ nó thực hiện xong các bước bên trong
                await orders.cancelOrder(orderId, async () => {
                    console.log("Đang bắt đầu refetch...");

                    // 2. Khi API cancel thành công, thực hiện refetch các dữ liệu liên quan
                    // Dùng Promise.all để gọi đồng thời, giúp UI cập nhật nhanh nhất
                    await Promise.all([
                        wallet.refetch(),    // Cập nhật số dư & lịch sử giao dịch
                        portfolio.refetch(), // Cập nhật tổng tài sản
                    ]);

                    console.log("Refetch xong, hiện thông báo");
                    // 3. Sau khi dữ liệu đã mới, hiển thị thông báo thành công
                    message.success("Hủy lệnh thành công!");
                });
            } catch (error: any) {
                // Nếu có lỗi (lệnh đã khớp, lỗi mạng...), modal sẽ không đóng và hiện lỗi ở đây
                const errorMsg = error?.response?.data?.message || "Không thể hủy lệnh lúc này.";
                message.error(errorMsg);

                // QUAN TRỌNG: Phải ném lỗi ra để Antd Modal biết là thất bại (không đóng modal)
                throw error;
            }
        },
        [orders, wallet, portfolio, message]
    );
    useDashboardRealtime({
        userId,
        onOrdersChange: handleOrdersChange,
        onPortfolioChange: handlePortfolioChange,
        onWalletChange: handleWalletChange,
    });
    console.log("Wallet: ", wallet.transactions)

    return (
        <div className="space-y-6">
            <MarketIndex />

            <SummaryCards
                summary={portfolio.summary}
                balance={wallet.balance}
                loading={portfolio.loading || wallet.loading}
            />

            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-8">
                    <OpenOrdersTable
                        orders={orders.openOrders}
                        onCancelOrder={handleCancelOrder}
                        cancelling={orders.cancelling}
                    />
                </div>
                <div className="col-span-12 lg:col-span-4">
                    <TransactionsTable
                        transactions={wallet.transactions}
                        loading={wallet.txLoading}
                    />
                </div>
            </div>

            <HoldingsCard
                holdings={portfolio.holdings}
                loading={portfolio.loading}
            />
        </div>
    );
}