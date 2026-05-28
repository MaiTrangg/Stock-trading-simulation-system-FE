

    "use client";

    import {
        useEffect,
        useState,
        useCallback,
        useRef,
    } from "react";

    import api from "@/lib/axios";

    import { Client } from "@stomp/stompjs";

    /* THÊM */
    import SockJS from "sockjs-client";

    /* =========================
       TYPES
    ========================= */

    export interface Holding {
        stockId: string;
        symbol: string;
        name: string;
        totalQuantity: number;
        lockedQuantity: number;
        availableQuantity: number;
        avgPrice: number;
        currentPrice: number;
        value: number;
    }

    export interface PortfolioSummary {
        totalMarketValue: number;
        totalCost: number;
        totalPnL: number;
        totalPnLPercent: number;
        totalQuantity: number;
    }

    export interface PortfolioTransaction {
        id: string;
        stockId: string;
        quantity: number;
        type: string;
        referenceId: string;
        createdAt: string;
    }

    /* =========================
       HOOK
    ========================= */

    export const usePortfolio = (userId: string) => {
        console.log("USE PORTFOLIO HOOK RUNNING");
        console.log("USER ID =", userId);


        const [summary, setSummary] =
            useState<PortfolioSummary | null>(null);

        const [holdings, setHoldings] =
            useState<Holding[]>([]);

        const [transactions, setTransactions] =
            useState<PortfolioTransaction[]>([]);

        const [loading, setLoading] =
            useState(false);

        const [error, setError] =
            useState<string | null>(null);

        const stompClient =
            useRef<Client | null>(null);

        /* =========================
           FETCH SNAPSHOT
        ========================= */

        const fetchPortfolio = useCallback(async () => {

            setLoading(true);
            setError(null);

            try {

                const [
                    summaryRes,
                    holdingsRes,
                    txRes
                ] = await Promise.all([

                    api.get("/api/portfolio/summary"),

                    api.get("/api/portfolio/holdings"),

                    api.get(
                        "/api/portfolio/transactions?from=2026-04-29T00:00:00"
                    ),
                ]);

                setSummary(summaryRes.data.data || null);

                setHoldings(holdingsRes.data.data || []);

                setTransactions(txRes.data.data || []);

            } catch (err: any) {

                setError(
                    err?.response?.data?.message ||
                    "Failed to load portfolio"
                );

            } finally {

                setLoading(false);
            }

        }, []);

        /* =========================
           WEBSOCKET REALTIME
        ========================= */

        useEffect(() => {


            if (!userId) return;

            fetchPortfolio();

            const client = new Client({

                webSocketFactory: () =>
                    new SockJS("http://localhost:8080/ws"),

                reconnectDelay: 5000,

                heartbeatIncoming: 4000,

                heartbeatOutgoing: 4000,

                debug: (str) => {
                    console.log("STOMP:", str);
                },

                onConnect: () => {

                    console.log("Portfolio WS Connected");

                    client.subscribe(
                        `/topic/portfolio/${userId}`,
                        (message) => {

                            console.log("RAW WS =", message.body);

                            if (!message.body) {
                                return;
                            }

                            const realtimeSummary =
                                JSON.parse(message.body);

                            console.log(
                                "Realtime Summary:",
                                realtimeSummary
                            );

                            setSummary(realtimeSummary);
                        }
                    );
                },

                onWebSocketError: (event) => {
                    console.error("WS ERROR", event);
                },

                onStompError: (frame) => {
                    console.error(
                        "Broker error:",
                        frame.headers["message"]
                    );
                },
            });

            client.activate();

            stompClient.current = client;

            return () => {

                if (stompClient.current) {
                    stompClient.current.deactivate();
                }
            };

        }, [fetchPortfolio, userId]);

        /* =========================
           DERIVED
        ========================= */

        const isPnLPositive =
            (summary?.totalPnL ?? 0) >= 0;

        return {

            summary,

            holdings,

            transactions,

            loading,

            error,

            isPnLPositive,

            refetch: fetchPortfolio,
        };
    };