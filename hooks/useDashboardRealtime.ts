// "use client";
//
// import { useEffect } from "react";
// import { useWebSocket } from "@/contexts/WebSocketProvider";
//
// export function useDashboardRealtime({
//                                          userId,
//                                          onOrdersChange,
//                                          onPortfolioChange,
//                                          onWalletChange,
//                                      }: {
//     userId: string;
//     onOrdersChange: () => void;
//     onPortfolioChange: () => void;
//     onWalletChange: () => void;
// }) {
//
//     const client = useWebSocket();
//
//     useEffect(() => {
//
//         if (!client || !userId) return;
//
//         const sub = client.subscribe(
//             `/topic/dashboard/${userId}`,
//             (msg) => {
//
//                 const event = JSON.parse(msg.body);
//
//                 switch (event.type) {
//
//                     case "ORDER_MATCHED":
//                     case "ORDER_PARTIALLY_FILLED":
//                     case "ORDER_CANCELLED":
//
//                         onOrdersChange();
//                         onPortfolioChange();
//                         onWalletChange();
//
//                         break;
//                 }
//             }
//         );
//
//         return () => {
//             sub.unsubscribe();
//         };
//
//     }, [client, userId]);
// }
// hooks/useDashboardRealtime.ts
// "use client";
//
// import { useEffect, useCallback } from "react";
// import { useWebSocket } from "@/contexts/WebSocketContext";
//
// export function useDashboardRealtime({
//                                          userId,
//                                          onOrdersChange,
//                                          onPortfolioChange,
//                                          onWalletChange,
//                                      }: {
//     userId?: string;
//     onOrdersChange: () => void;
//     onPortfolioChange: () => void;
//     onWalletChange: () => void;
// }) {
//     const client = useWebSocket(); // null-safe, không throw
//
//     useEffect(() => {
//         // client null = chưa connect, userId null = chưa login → bỏ qua
//         if (!client || !userId) return;
//
//         const sub = client.subscribe(
//             `/topic/dashboard/${userId}`,
//             (msg) => {
//                 if (!msg.body) return;
//
//                 const event = JSON.parse(msg.body);
//
//                 switch (event.type) {
//                     case "ORDER_MATCHED":
//                     case "ORDER_PARTIALLY_FILLED":
//                     case "ORDER_CANCELLED":
//                         onOrdersChange();
//                         onPortfolioChange();
//                         onWalletChange();
//                         break;
//                 }
//             }
//         );
//
//         return () => sub.unsubscribe();
//
//         // thêm đủ dependencies để tránh stale closure
//     }, [client, userId, onOrdersChange, onPortfolioChange, onWalletChange]);
// }

"use client";

import { useEffect, useRef } from "react";
import { useWebSocket } from "@/contexts/WebSocketContext";

export function useDashboardRealtime({
                                         userId,
                                         onOrdersChange,
                                         onPortfolioChange,
                                         onWalletChange,
                                     }: {
    userId?: string;
    onOrdersChange: () => void;
    onPortfolioChange: () => void;
    onWalletChange: () => void;
}) {
    // 1. Lấy clientRef + isConnected thay vì client trực tiếp
    const { clientRef, isConnected } = useWebSocket();

    // 2. Dùng ref cho các callback để tránh unsubscribe/resubscribe
    //    mỗi khi parent re-render truyền xuống function mới
    const onOrdersChangeRef = useRef(onOrdersChange);
    const onPortfolioChangeRef = useRef(onPortfolioChange);
    const onWalletChangeRef = useRef(onWalletChange);

    // Luôn giữ ref trỏ đến callback mới nhất
    useEffect(() => {
        onOrdersChangeRef.current = onOrdersChange;
        onPortfolioChangeRef.current = onPortfolioChange;
        onWalletChangeRef.current = onWalletChange;
    }, [onOrdersChange, onPortfolioChange, onWalletChange]);

    useEffect(() => {
        // 3. Đọc clientRef.current BÊN TRONG effect → luôn fresh
        //    isConnected = true đảm bảo client đã connected, gọi .subscribe() an toàn
        const client = clientRef.current;
        if (!client || !isConnected || !userId) return;

        const sub = client.subscribe(
            `/topic/dashboard/${userId}`,
            (msg) => {
                if (!msg.body) return;

                const event = JSON.parse(msg.body);

                switch (event.type) {
                    case "ORDER_MATCHED":
                    case "ORDER_PARTIALLY_FILLED":
                    case "ORDER_CANCELLED":
                        // 4. Gọi qua ref → luôn là callback mới nhất
                        //    không cần thêm vào deps → không trigger resubscribe
                        onOrdersChangeRef.current();
                        onPortfolioChangeRef.current();
                        onWalletChangeRef.current();
                        break;
                }
            }
        );

        return () => sub.unsubscribe();

        // 5. Chỉ cần isConnected + userId trong deps
        //    - isConnected: false→true khi connect/reconnect → subscribe lại
        //    - userId: đổi user → subscribe topic mới
        //    - clientRef: ref không trigger re-render → không cần trong deps
        //    - callbacks: đã dùng ref → không cần trong deps
    }, [isConnected, userId]);
}