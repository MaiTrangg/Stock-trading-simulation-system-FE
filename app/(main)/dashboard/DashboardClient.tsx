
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