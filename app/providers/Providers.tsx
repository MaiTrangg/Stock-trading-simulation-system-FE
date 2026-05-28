

"use client";

import { WebSocketProvider } from "@/contexts/WebSocketProvider";
import { PortfolioProvider } from "@/contexts/PortfolioContext";
import React from "react";

export function Providers({
                              children,
                              userId,
                          }: {
    children: React.ReactNode;
    userId: string;
}) {

    return (
        <WebSocketProvider>

            <PortfolioProvider userId={userId}>

                {children}

            </PortfolioProvider>

        </WebSocketProvider>
    );
}