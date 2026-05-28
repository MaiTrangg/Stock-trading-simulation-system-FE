"use client";

import { useSession } from "next-auth/react";
import { PortfolioProvider } from "@/contexts/PortfolioContext";
import DashboardClient from "@/app/(main)/dashboard/DashboardClient";

export default function DashboardPage() {
    const { data: session, status } = useSession();

    if (status !== "authenticated") {
        return <div>Loading...</div>;
    }
    console.log("userid: ",session.user.id)

    return (
        <PortfolioProvider userId={session.user.id}>
            <DashboardClient />
        </PortfolioProvider>
    );
}
