// "use client";
// import { useState } from "react";
// import { Layout } from "antd";
// import { Sidebar } from "./Sidebar";
// import { Header } from "./Header";
//
// const { Content } = Layout;
//
// export default function AppLayout({ children }: { children: React.ReactNode }) {
//     const [collapsed, setCollapsed] = useState(false);
//
//     return (
//         <Layout style={{ minHeight: "100vh" }}>
//             <Sidebar collapsed={collapsed} />
//             <Layout>
//                 <Header collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
//                 <Content style={{ margin: 24, padding: 24, background: "#fff", borderRadius: 8, minHeight: "calc(100vh - 112px)" }}>
//                     {children}
//                 </Content>
//             </Layout>
//         </Layout>
//     );
// }

//v1
// 'use client';
// import { Layout, theme } from 'antd';
// import {Sidebar} from './Sidebar';
// import {Header} from './Header';
// import { ReactNode } from 'react';
//
// const { Content } = Layout;
//
// export default function AppLayout({ children }: { children: ReactNode }) {
//     const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();
//
//     return (
//         <Layout style={{ minHeight: '100vh' }}>
//             <Sidebar />
//             <Layout>
//                 <Header />
//                 <Content className="m-4 p-6" style={{ background: colorBgContainer, borderRadius: borderRadiusLG }}>
//                     {children}
//                 </Content>
//             </Layout>
//         </Layout>
//     );
// }

"use client";

import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export default function AppLayout ({ children }: any)  {
    return (
        <div className="flex h-screen bg-[#0f172a] text-white">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                <Header />

                <main className="p-4 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};