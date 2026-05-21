//  "use client";
//
// import { SessionProvider } from "next-auth/react";
// import AppLayout from "@/components/layout/AppLayout";
//  import React from "react";
//
// export default function MainLayout({
//                                        children,
//                                    }: {
//     children: React.ReactNode;
// }) {
//     return (
//         <SessionProvider>
//             <AppLayout>{children}</AppLayout>
//         </SessionProvider>
//     );
// }
//

//v2
// "use client";
//
// import { SessionProvider } from "next-auth/react";
// import AppLayout from "@/components/layout/AppLayout";
// import React from "react";
// import { ConfigProvider, theme } from "antd";
//
// export default function MainLayout({
//                                        children,
//                                    }: {
//     children: React.ReactNode;
// }) {
//     return (
//         <SessionProvider>
//             <ConfigProvider
//                 theme={{
//                     // 1. Sử dụng thuật toán Dark Mode mặc định của Antd
//                     algorithm: theme.darkAlgorithm,
//                     token: {
//                         // 2. Tùy chỉnh màu nền chính (Container) thành màu xanh đen của bạn
//                         colorBgContainer: "#1e293b",
//                         // 3. Tùy chỉnh màu nền của toàn bộ layout (phía sau các Card)
//                         colorBgLayout: "#0f172a",
//                         // 4. Màu chữ chính
//                         colorText: "#ffffff",
//                         // 5. Màu sắc chủ đạo (Primary) - ví dụ màu xanh dương
//                         colorPrimary: "#3b82f6",
//                         // Bo góc đồng nhất
//                         borderRadius: 12,
//                     },
//                     components: {
//                         Card: {
//                             // Triệt tiêu border của Card để giao diện trông lì hơn
//                             colorBorderSecondary: "transparent",
//                         },
//                     },
//                 }}
//             >
//                 <AppLayout>{children}</AppLayout>
//             </ConfigProvider>
//         </SessionProvider>
//     );
// }

// app/(main)/layout.tsx
//12-5-2026
// "use client";
//
// import React from "react";
// import { SessionProvider } from "next-auth/react";
// import { ConfigProvider, theme } from "antd";
// import AppLayout from "@/components/layout/AppLayout";
// import { WebSocketProvider } from "@/contexts/WebSocketContext"; // 1 file duy nhất
//
// export default function MainLayout({ children }: { children: React.ReactNode }) {
//     return (
//         <SessionProvider>
//             <WebSocketProvider>  {/* 1 connection duy nhất cho toàn app */}
//                 <ConfigProvider theme={{
//                     algorithm: theme.darkAlgorithm,
//                     token: {
//                         colorBgContainer: "#1e293b",
//                         colorBgLayout: "#0f172a",
//                         colorText: "#ffffff",
//                         colorPrimary: "#3b82f6",
//                         borderRadius: 12,
//                     },
//                     components: { Card: { colorBorderSecondary: "transparent" } },
//                 }}>
//                     <AppLayout>{children}</AppLayout>
//                 </ConfigProvider>
//             </WebSocketProvider>
//         </SessionProvider>
//     );
// }

"use client";

import React from "react";
import { useSession, SessionProvider } from "next-auth/react";
import { ConfigProvider, theme } from "antd";
import AppLayout from "@/components/layout/AppLayout";
import { WebSocketProvider } from "@/contexts/WebSocketContext";
import { PortfolioProvider } from "@/contexts/PortfolioContext";

// Tách ra vì useSession chỉ dùng được bên trong SessionProvider
function Providers({ children }: { children: React.ReactNode }) {
    const { data: session } = useSession();
    const userId = session?.user?.id || "";

    return (
        <WebSocketProvider>
            {/*<PortfolioProvider userId={userId}>*/}
                <ConfigProvider theme={{
                    algorithm: theme.darkAlgorithm,
                    token: {
                        colorBgContainer: "#1e293b",
                        colorBgLayout: "#0f172a",
                        colorText: "#ffffff",
                        colorPrimary: "#3b82f6",
                        borderRadius: 12,
                    },
                    components: {
                        Card: { colorBorderSecondary: "transparent" },
                    },
                }}>
                    <AppLayout>{children}</AppLayout>
                </ConfigProvider>
            {/*</PortfolioProvider>*/}
        </WebSocketProvider>
    );
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider refetchInterval={0}
                         refetchOnWindowFocus={false}>
            <Providers>{children}</Providers>
        </SessionProvider>
    );
}