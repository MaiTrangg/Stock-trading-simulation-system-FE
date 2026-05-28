"use client";
import { Card, Row, Col, Statistic } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

interface Props {
    totalValue: number;
    totalCost: number;
    totalPnL: number;
}

export const PortfolioSummary = ({ totalValue, totalCost, totalPnL }: Props) => {
    const isPos = totalPnL >= 0;
    const pct = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0;

    return (
        <Row gutter={16} className="mb-6">
            <Col span={8}>
                <Card>
                    <Statistic
                        title="Tổng giá trị danh mục"
                        value={totalValue}
                        suffix="VNĐ"
                        formatter={(v) => Number(v).toLocaleString("vi-VN")}
                    />
                </Card>
            </Col>
            <Col span={8}>
                <Card>
                    <Statistic
                        title="Tổng giá vốn"
                        value={totalCost}
                        suffix="VNĐ"
                        formatter={(v) => Number(v).toLocaleString("vi-VN")}
                    />
                </Card>
            </Col>
            <Col span={8}>
                <Card>
                    <Statistic
                        title="Lãi/Lỗ chưa thực hiện"
                        value={Math.abs(totalPnL)}
                        prefix={isPos ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                        suffix={`VNĐ (${isPos ? "+" : "-"}${Math.abs(pct).toFixed(2)}%)`}
                        valueStyle={{ color: isPos ? "#3f8600" : "#cf1322" }}
                        formatter={(v) => Number(v).toLocaleString("vi-VN")}
                    />
                </Card>
            </Col>
        </Row>
    );
};
