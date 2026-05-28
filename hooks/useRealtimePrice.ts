
"use client";

import { useEffect, useRef } from "react";
import { useWebSocket } from "@/contexts/WebSocketContext";

export const useRealtimePrices = (
    onMessage: (data: any) => void,
    topic: string = "/topic/prices"
) => {
    // Dùng clientRef thay vì client
    const { clientRef, isConnected } = useWebSocket();

    const callbackRef = useRef(onMessage);
    useEffect(() => {
        callbackRef.current = onMessage;
    }, [onMessage]);

    useEffect(() => {
        // Đọc clientRef.current bên trong effect → luôn fresh
        const client = clientRef.current;
        if (!client || !isConnected) return;

        console.log(`📡 Subscribing: ${topic}`);
        const sub = client.subscribe(topic, (msg) => {
            try {
                // callbackRef.current(JSON.parse(msg.body));
                // console.log("📩 RAW MESSAGE:", msg);
                // console.log("📩 BODY:", msg.body);
                //
                const data = JSON.parse(msg.body);
                //
                // console.log("✅ PARSED DATA:", data);
                //
                callbackRef.current(data);
                //
                // console.log("🔥 CALLBACK DONE");
            } catch (e) {
                console.error("WebSocket parse error:", e);
            }
        });

        return () => {
            console.log(`Unsubscribing: ${topic}`);
            sub.unsubscribe();
        };
    }, [isConnected, topic]); // clientRef không cần trong deps
};