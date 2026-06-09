
"use client";

import React from "react";
import { ConfigProvider, theme, App } from "antd";
import { useSession } from "next-auth/react";
import dayjs from "dayjs";
import SummaryCards from "@/components/dashboard/SummaryCards";
import { LoadingSpin } from "@/components/common/LoadingSpin";

import { PortfolioProvider, usePortfolioContext } from "@/contexts/PortfolioContext";
import HoldingsTable from "@/components/portfolio/HoldingTable";
import PortfolioTransactionsTable from "@/components/portfolio/portfolioTransactionsTable";

const tableThemeConfig = {
    components: {
        Table: {
            headerBg: "#1e293b",
            headerColor: "#94a3b8",
            headerBorderRadius: 8,
            colorBgContainer: "#1e293b",
            colorText: "#f1f5f9",
            colorTextHeading: "#94a3b8",
            colorBorderSecondary: "#27354a",
            borderColor: "#27354a",
        },
    },
    algorithm: theme.darkAlgorithm,
};

function PortfolioContent() {
    const { fetchTransactions, txLoading, transactions } = usePortfolioContext();

    const handleFilterChange = (dates: any, type: string) => {
        const fromStr = dates && dates[0] ? dayjs(dates[0]).format("YYYY-MM-DDTHH:mm:ss") : undefined;
        const toStr = dates && dates[1] ? dayjs(dates[1]).format("YYYY-MM-DDTHH:mm:ss") : undefined;

        fetchTransactions(fromStr, toStr, type);
    };

    return (
        <div className="space-y-6 p-6 min-h-screen bg-[#0f172a]">
            <div>
                <h1 className="text-xl font-bold text-white tracking-wide">Danh mục đầu tư</h1>
                <p className="text-xs text-gray-500 mt-1">Tổng quan danh mục và lịch sử giao dịch của bạn</p>
            </div>
            <SummaryCards />
            <HoldingsTable />
            <PortfolioTransactionsTable
                transactions={transactions}
                loading={txLoading}
                onFilterChange={handleFilterChange}
            />
        </div>
    );
}

export default function PortfolioPage() {
    const { data: session, status } = useSession();

    if (status !== "authenticated") return <LoadingSpin />;

    return (
        <PortfolioProvider userId={session.user.id}>
            <ConfigProvider theme={tableThemeConfig}>
                <App>
                    <PortfolioContent />
                </App>
            </ConfigProvider>
        </PortfolioProvider>
    );
}