"use client";

import { SessionProvider } from "next-auth/react";
import { ConfigProvider, App } from "antd";
import React from "react";

export default function Providers({
                                      children,
                                  }: {
    children: React.ReactNode;
}) {
    return (
        <SessionProvider>
            <ConfigProvider
                theme={{
                    token: {
                        colorPrimary: "#1677ff",
                        borderRadius: 6,
                    },
                }}
            >
                <App>
                    {children}
                </App>
            </ConfigProvider>
        </SessionProvider>
    );
}

