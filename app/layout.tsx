// // import type { Metadata } from "next";
// // import { Geist, Geist_Mono } from "next/font/google";
// // import { AntdRegistry } from "@ant-design/nextjs-registry";
// // import { ConfigProvider, App } from "antd"; // Thêm App vào đây
// // import "./globals.css";
// //
// // const geistSans = Geist({
// //     variable: "--font-geist-sans",
// //     subsets: ["latin"],
// // });
// //
// // const geistMono = Geist_Mono({
// //     variable: "--font-geist-mono",
// //     subsets: ["latin"],
// // });
// //
// // export const metadata: Metadata = {
// //     title: "Hệ thống Giao dịch Chứng khoán",
// //     description: "Nền tảng giao dịch chứng khoán chuyên nghiệp",
// // };
// //
// // export default function RootLayout({
// //                                        children,
// //                                    }: Readonly<{
// //     children: React.ReactNode;
// // }>) {
// //     return (
// //         <html lang="en" className="h-full">
// //         <body
// //             className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
// //         >
// //         <AntdRegistry>
// //             <ConfigProvider
// //                 theme={{
// //                     token: {
// //                         colorPrimary: "#1677ff",
// //                         borderRadius: 6,
// //                     },
// //                 }}
// //             >
// //                 {/* 3. Bọc App ở đây để fix lỗi static message warning */}
// //                 <App>
// //                     {children}
// //                 </App>
// //             </ConfigProvider>
// //         </AntdRegistry>
// //         </body>
// //         </html>
// //     );
// // }
// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import { AntdRegistry } from "@ant-design/nextjs-registry";
// import { ConfigProvider, App } from "antd"; // Thêm App vào đây
// import "./globals.css";
// import React from "react";
//
// const geistSans = Geist({
//     variable: "--font-geist-sans",
//     subsets: ["latin"],
// });
//
// const geistMono = Geist_Mono({
//     variable: "--font-geist-mono",
//     subsets: ["latin"],
// });
//
// export const metadata: Metadata = {
//     title: "Hệ thống Giao dịch Chứng khoán",
//     description: "Nền tảng giao dịch chứng khoán chuyên nghiệp",
// };
//
// export default function RootLayout(
//     {
//         children,
//     }: Readonly<{
//     children: React.ReactNode;
// }>) {
//     return (
//         <html lang="en" className="h-full">
//         <body
//             className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
//         >
//         <AntdRegistry>
//             <ConfigProvider
//                 theme={{
//                     token: {
//                         colorPrimary: "#1677ff",
//                         borderRadius: 6,
//                     },
//                 }}
//             >
//                 {/* 3. Bọc App ở đây để fix lỗi static message warning */}
//                 <App>
//                     {children}
//                 </App>
//             </ConfigProvider>
//         </AntdRegistry>
//         </body>
//         </html>
//     );
// }
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { AntdRegistry } from "@ant-design/nextjs-registry";

import "./globals.css";

import Providers from "./providers/SessionProvider";
import React from "react";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Hệ thống Giao dịch Chứng khoán",
    description: "Nền tảng giao dịch chứng khoán chuyên nghiệp",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <html lang="en" className="h-full">
        <body
            className={`
                    ${geistSans.variable}
                    ${geistMono.variable}
                    min-h-full
                    antialiased
                `}
        >

        <AntdRegistry>

            <Providers>
                {children}
            </Providers>

        </AntdRegistry>

        </body>
        </html>
    );
}