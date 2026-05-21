//12-5-2026
// "use client";
//
// import { useAuth } from "@/hooks/useAuth";
// import { useWallet } from "@/hooks/useWallet";
// import { usePortfolio } from "@/hooks/usePortfolio";
// import { useOpenOrders } from "@/hooks/useOrders";
// import {useSession} from "next-auth/react";
//
// export function useDashboard() {
//     const { data: session } = useSession();
//     const userId = session?.user?.id;
//     const auth = useAuth();
//     const wallet = useWallet();
//      const portfolio = usePortfolio(userId || "");
//     const orders = useOpenOrders();
//
//     return {
//         auth,
//         wallet,
//         portfolio,
//         orders,
//     };
// }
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