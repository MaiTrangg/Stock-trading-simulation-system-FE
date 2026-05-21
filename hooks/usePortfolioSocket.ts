import { useEffect, useState } from "react";
import { Client } from "@stomp/stompjs";

export const usePortfolioSocket = (userId: string) => {
    const [wsData, setWsData] = useState<any>(null);

    useEffect(() => {
        const client = new Client({
            brokerURL: "ws://localhost:8080/ws", // URL endpoint WebSocket của Spring Boot
            onConnect: () => {
                console.log("Connected to WebSocket");
                // Subscribe vào topic riêng của user hoặc topic chung
                client.subscribe(`/topic/portfolio/${userId}`, (message) => {
                    if (message.body) {
                        setWsData(JSON.parse(message.body));
                    }
                });
            },
            onStompError: (frame) => {
                console.error("Broker reported error: " + frame.headers["message"]);
            },
        });

        client.activate();

        return () => {
            client.deactivate();
        };
    }, [userId]);

    return wsData;
};