
"use client";

import { Card, Col, Row } from "antd";

interface Props {
    holdings: any[];
}

export default function HoldingsCard({
                                         holdings,
                                     }: Props) {

    if (!holdings || holdings.length === 0) {
        return null;
    }
    const validHoldings = holdings?.filter((h: any) => h.totalQuantity > 0) || [];

    if (validHoldings.length === 0) {
        return null;
    }

    return (
        <Card
            title={
                <span className="text-white">
                    Danh mục nắm giữ
                </span>
            }

            className="
                bg-[#1e293b]
                border-none
                rounded-xl
            "
        >
            <Row gutter={[12, 12]}>

                {validHoldings
                    .slice(0, 4)
                    .map((h: any) => {

                        const pnl =
                            (h.currentPrice - h.avgPrice)
                            * h.totalQuantity;

                        const up = pnl >= 0;

                        return (
                            <Col
                                xs={24}
                                sm={12}
                                lg={6}
                                key={h.stockId}
                            >
                                <div
                                    className="
                                        bg-[#0f172a]
                                        p-4
                                        rounded-lg
                                        border
                                        border-gray-800
                                        hover:border-blue-500
                                        transition-all
                                        cursor-pointer
                                    "
                                >
                                    <div className="flex justify-between items-center mb-2">

                                        <span className="font-bold text-lg text-blue-400">
                                            {h.symbol}
                                        </span>

                                        <span className="text-xs text-gray-500">
                                            {h.totalQuantity} CP
                                        </span>
                                    </div>

                                    <div
                                        className={`
                                            text-sm
                                            font-semibold
                                            ${
                                            up
                                                ? "text-green-500"
                                                : "text-red-500"
                                        }
                                        `}
                                    >
                                        {up ? "+" : ""}

                                        {pnl.toLocaleString("vi-VN")}

                                        <span className="text-[10px] ml-1">
                                            VND
                                        </span>
                                    </div>
                                </div>
                            </Col>
                        );
                    })}
            </Row>
        </Card>
    );
}