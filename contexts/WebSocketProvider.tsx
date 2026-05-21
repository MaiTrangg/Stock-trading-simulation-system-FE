"use client";

import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
} from "react";

import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

/* =========================
   CONTEXT
========================= */

const WebSocketContext = createContext<Client | null>(null);

/* =========================
   HOOK
========================= */

export const useWebSocket = () => {
    const client = useContext(WebSocketContext);

    if (!client) {
        throw new Error("useWebSocket must be used inside WebSocketProvider");
    }

    return client;
};

/* =========================
   PROVIDER (SINGLETON SOCKET)
========================= */

export function WebSocketProvider({
                                      children,
                                  }: {
    children: React.ReactNode;
}) {
    const clientRef = useRef<Client | null>(null);

    useEffect(() => {
        const client = new Client({
            webSocketFactory: () =>
                new SockJS("http://localhost:8080/ws"),

            reconnectDelay: 5000,

            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,

            debug: (str) => console.log("[STOMP]", str),

            onConnect: () => {
                console.log("✅ WebSocket Connected");
            },

            onStompError: (frame) => {
                console.error("❌ STOMP ERROR:", frame.headers["message"]);
            },

            onWebSocketError: (err) => {
                console.error("❌ WS ERROR:", err);
            },
        });

        client.activate();
        clientRef.current = client;

        return () => {
            client.deactivate();
            clientRef.current = null;
        };
    }, []);

    return (
        <WebSocketContext.Provider value={clientRef.current}>
            {children}
        </WebSocketContext.Provider>
    );
}