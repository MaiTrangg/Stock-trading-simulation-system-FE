
"use client";

import { useSession } from "next-auth/react";
import { useWallet } from "@/hooks/useWallet";
import { useOpenOrders } from "@/hooks/useOrders";
import { usePortfolioContext } from "@/contexts/PortfolioContext";

export function useDashboard() {
    const { data: session } = useSession();
    const userId = session?.user?.id || "";

    const wallet = useWallet();
    const orders = useOpenOrders();

    // Lấy từ Context — không fetch lại
    const portfolio = usePortfolioContext();

    return {
        userId,
        session,
        wallet,
        portfolio,
        orders,
    };
}