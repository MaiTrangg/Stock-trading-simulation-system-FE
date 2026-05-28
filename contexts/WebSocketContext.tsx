// contexts/WebSocketContext.tsx
// "use client";
//
// import React, { createContext, useContext, useEffect, useState } from "react";
// import { Client } from "@stomp/stompjs";
// import SockJS from "sockjs-client";
//
// const WebSocketContext = createContext<Client | null>(null);
//
// // Hook trả null thay vì throw — để caller tự xử lý
// export const useWebSocket = () => useContext(WebSocketContext);
//
// export function WebSocketProvider({ children }: { children: React.ReactNode }) {
//     // useState thay vì useRef → trigger re-render khi connect xong
//     const [client, setClient] = useState<Client | null>(null);
//
//     useEffect(() => {
//         const c = new Client({
//             webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
//             reconnectDelay: 5000,
//             heartbeatIncoming: 4000,
//             heartbeatOutgoing: 4000,
//             onConnect: () => {
//                 console.log("WebSocket Connected");
//                 setClient(c); // ← set sau khi connect thành công
//             },
//             onStompError: (frame) => {
//                 console.error("STOMP ERROR:", frame.headers["message"]);
//             },
//         });
//
//         c.activate();
//
//         return () => {
//             c.deactivate();
//             setClient(null);
//         };
//     }, []);
//
//     return (
//         <WebSocketContext.Provider value={client}>
//             {children}
//         </WebSocketContext.Provider>
//     );
// }

"use client";

import React, {
    createContext, useContext, useEffect,
    useRef, useState, MutableRefObject,
} from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

interface WebSocketContextValue {
    clientRef: MutableRefObject<Client | null>; // truyền ref (cái hộp), không phải .current
    isConnected: boolean;
}

const WebSocketContext = createContext<WebSocketContextValue>({
    clientRef: { current: null },
    isConnected: false,
});

export const useWebSocket = () => useContext(WebSocketContext);

export function WebSocketProvider({ children }: { children: React.ReactNode }) {
    const clientRef = useRef<Client | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const client = new Client({
            webSocketFactory: () =>
                new SockJS(process.env.NEXT_PUBLIC_WS_URL || "http://localhost:8080/ws"),
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
            onConnect: () => {
                console.log("✅ WebSocket Connected");
                setIsConnected(true);
            },
            onDisconnect: () => {
                console.log("🔌 WebSocket Disconnected");
                setIsConnected(false);
            },
            onStompError: (frame) => {
                console.error("❌ STOMP ERROR:", frame.headers["message"]);
                setIsConnected(false);
            },
            onWebSocketError: (err) => {
                console.error("❌ WS ERROR:", err);
                setIsConnected(false);
            },
        });

        clientRef.current = client; // gán trước khi activate
        client.activate();

        return () => {
            client.deactivate();
            clientRef.current = null;
            setIsConnected(false);
        };
    }, []);

    return (
        // Truyền clientRef (object bền vững qua mọi render)
        // KHÔNG truyền clientRef.current (snapshot tại thời điểm render)
        <WebSocketContext.Provider value={{ clientRef, isConnected }}>
            {children}
        </WebSocketContext.Provider>
    );
}