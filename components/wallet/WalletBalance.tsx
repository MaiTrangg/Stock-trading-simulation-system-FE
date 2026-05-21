"use client";
import { Card, Row, Col, Statistic, Button, Modal, Form, InputNumber, App } from "antd";
import { WalletOutlined } from "@ant-design/icons";
import { useState } from "react";
import { WalletBalance as WBType } from "@/hooks/useWallet";

interface Props {
    balance: WBType | null;
    loading: boolean;
    onDeposit: (amount: number) => Promise<any>;
    onWithdraw: (amount: number) => Promise<any>;
}

export const WalletBalance = ({ balance, loading, onDeposit, onWithdraw }: Props) => {
    const { message } = App.useApp();
    const [depositOpen, setDepositOpen] = useState(false);
    const [withdrawOpen, setWithdrawOpen] = useState(false);
    const [form] = Form.useForm();
    const [submitting, setSubmitting] = useState(false);

    const handleAction = async (action: "deposit" | "withdraw", values: { amount: number }) => {
        setSubmitting(true);
        try {
            if (action === "deposit") await onDeposit(values.amount);
            else await onWithdraw(values.amount);
            message.success(action === "deposit" ? "Nạp tiền thành công!" : "Rút tiền thành công!");
            form.resetFields();
            action === "deposit" ? setDepositOpen(false) : setWithdrawOpen(false);
        } catch (err: any) {
            message.error(err?.response?.data?.message || "Thao tác thất bại!");
        } finally {
            setSubmitting(false);
        }
    };

    const AmountModal = ({ open, onClose, type }: { open: boolean; onClose: () => void; type: "deposit" | "withdraw" }) => (
        <Modal title={type === "deposit" ? "Nạp tiền" : "Rút tiền"} open={open} onCancel={onClose} footer={null}>
            <Form form={form} layout="vertical" onFinish={(v) => handleAction(type, v)}>
                <Form.Item label={`Số tiền ${type === "deposit" ? "nạp" : "rút"} (VNĐ)`} name="amount"
                           rules={[
                               { required: true, message: "Vui lòng nhập số tiền!" },
                               { type: "number", min: 1000, message: "Tối thiểu 1,000 VNĐ!" },
                           ]}>
                    <InputNumber className="w-full" min={1000}
                                 formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")} />
                </Form.Item>
                <div className="flex gap-2 justify-end">
                    <Button onClick={onClose}>Huỷ</Button>
                    <Button type="primary" htmlType="submit" loading={submitting} danger={type === "withdraw"}>
                        {type === "deposit" ? "Nạp tiền" : "Rút tiền"}
                    </Button>
                </div>
            </Form>
        </Modal>
    );

    return (
        <>
            <Row gutter={16} className="mb-4">
                <Col span={8}>
                    <Card loading={loading}>
                        <Statistic title="Số dư tổng" value={balance?.balance || 0}
                                   suffix="VNĐ" prefix={<WalletOutlined />}
                                   formatter={(v) => Number(v).toLocaleString("vi-VN")} />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card loading={loading}>
                        <Statistic title="Khả dụng" value={balance?.available ?? balance?.balance ?? 0}
                                   suffix="VNĐ" valueStyle={{ color: "#3f8600" }}
                                   formatter={(v) => Number(v).toLocaleString("vi-VN")} />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card loading={loading}>
                        <Statistic title="Đang đặt cọc" value={balance?.reserved || 0}
                                   suffix="VNĐ" valueStyle={{ color: "#faad14" }}
                                   formatter={(v) => Number(v).toLocaleString("vi-VN")} />
                    </Card>
                </Col>
            </Row>

            <div className="flex gap-3 mb-6">
                <Button type="primary" onClick={() => setDepositOpen(true)}>Nạp tiền</Button>
                <Button danger onClick={() => setWithdrawOpen(true)}>Rút tiền</Button>
            </div>

            <AmountModal open={depositOpen} onClose={() => setDepositOpen(false)} type="deposit" />
            <AmountModal open={withdrawOpen} onClose={() => setWithdrawOpen(false)} type="withdraw" />
        </>
    );
};
