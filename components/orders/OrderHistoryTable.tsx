
'use client';

import React, { useState } from 'react';
import { Table, Timeline, message } from 'antd';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import axios from '@/lib/axios';
import { OrderItem, StatusHistory } from '@/types/order';
import { useAppStore } from '@/store/useAppStore';
import { StatusTag } from '@/components/common/StatusTag';

interface OrderHistoryTableProps {
    data: OrderItem[];
    loading: boolean;
}

export const OrderHistoryTable: React.FC<OrderHistoryTableProps> = ({ data, loading }) => {
    const [expandedHistory, setExpandedHistory] = useState<Record<string, StatusHistory[]>>({});
    const isMobile = useAppStore((state) => state.isMobile);

    const handleExpandRow = async (expanded: boolean, record: OrderItem) => {
        if (expanded && !expandedHistory[record.id]) {
            try {
                const res = await axios.get(`/api/orders/${record.id}/history`);
                const historyData = res.data.success ? res.data.data : res.data;
                setExpandedHistory(prev => ({ ...prev, [record.id]: historyData }));
            } catch (err) {
                message.error('Không thể lấy lịch sử trạng thái');
            }
        }
    };

    const getTimelineColor = (status: string) => {
        if (status === 'FILLED') return '#4ade80';
        if (status === 'PARTIALLY_FILLED') return '#3b82f6';
        if (status === 'PENDING') return '#f59e0b';
        if (status === 'CANCELLED' || status === 'CANCELED') return '#ef4444'; // Đỏ cho trạng thái hủy
        return '#64748b';
    };

    //  Hàm xử lý text mô tả chi tiết khối lượng khớp/hủy theo từng bước trạng thái
    const renderTimelineContent = (h: any, record: OrderItem) => {
        // Lấy số lượng đã khớp tích lũy tại bước này (nếu Backend trả về, không thì dùng mặc định của bản ghi)
        const currentExecuted = h.executedQuantity !== undefined ? h.executedQuantity : record.executedQuantity;
        const totalQty = record.quantity;
        const remainingQty = totalQty - currentExecuted;

        const statusUpper = h.newStatus?.toUpperCase();

        if (statusUpper === 'PENDING') {
            return (
                <span className="text-slate-300">
                    Lệnh đã gửi: Khớp <b className="text-gray-400 font-mono">0</b> / Còn <b className="text-amber-400 font-mono">{totalQty}</b> CP
                </span>
            );
        }

        if (statusUpper === 'PARTIALLY_FILLED') {
            return (
                <span className="text-slate-300">
                    Khớp một phần: Đã khớp <b className="text-blue-400 font-mono">+{currentExecuted}</b> / Còn <b className="text-amber-500 font-mono">{remainingQty}</b> CP
                </span>
            );
        }

        if (statusUpper === 'FILLED') {
            return (
                <span className="text-slate-300">
                    Khớp toàn bộ: Đã khớp <b className="text-green-400 font-mono">{totalQty}</b> / Còn <b className="text-gray-500 font-mono">0</b> CP
                </span>
            );
        }

        //  Xử lý khi trạng thái là HỦY LỆNH
        if (statusUpper === 'CANCELLED' || statusUpper === 'CANCELED') {
            // Số lượng hủy chính bằng phần còn lại chưa khớp tính đến thời điểm bấm hủy
            const cancelledQty = h.remainingQuantity !== undefined ? h.remainingQuantity : (totalQty - currentExecuted);

            return (
                <span className="text-red-400">
                    Hủy lệnh thành công: Đã hủy <b className="text-red-500 font-mono font-bold">{cancelledQty}</b> CP chưa khớp
                </span>
            );
        }

        if (statusUpper === 'REJECTED') {
            return <span className="text-rose-500 font-medium">Lệnh bị hệ thống từ chối</span>;
        }

        return <span className="text-slate-400">Cập nhật trạng thái hệ thống</span>;
    };

    const fullColumns = [
        { title: 'Mã Lệnh', dataIndex: 'orderNo', render: (text: string) => <span className="font-mono text-gray-400 ">#ORD-{text?.substring(4, 10).toUpperCase() || '450982'}</span> },
        {
            title: 'Thời Gian',
            dataIndex: 'createdAt',
            render: (text: string) => {
                if (!text) return <span className="font-mono text-gray-500">-</span>;
                return <span className="font-mono text-gray-400 ">{dayjs(text).format('DD/MM/YYYY HH:mm:ss')}</span>;
            }
        },
        { title: 'Mã CK', dataIndex: 'symbol', render: (text: string) => <span className="text-slate-300 font-bold ">{text}</span> },
        { title: 'Chiều', dataIndex: 'side', render: (side: string) => <span className={`font-bold  ${side === 'BUY' ? 'text-[#4ade80]' : 'text-[#ef4444]'}`}>{side === 'BUY' ? 'MUA' : 'BÁN'}</span> },
        { title: 'Giá Đặt', dataIndex: 'price', align: 'right' as const, render: (num: number) => <span className="font-mono ">{num?.toLocaleString()}</span> },
        { title: 'Khối Lượng (Khớp / Đặt)', align: 'center' as const, render: (_: any, r: OrderItem) => <span className="font-mono text-slate-400 ">{r.executedQuantity} / {r.quantity}</span> },
        { title: 'Trạng Thái', dataIndex: 'status', render: (status: string) => <StatusTag status={status} /> }
    ];

    return (
        <div className="w-full bg-transparent">
            <Table
                dataSource={data}
                columns={fullColumns}
                rowKey="id"
                pagination={{ pageSize: 5, showSizeChanger: true, locale: { items_per_page: '/ trang' } }}
                loading={loading}
                size="small"
                className="custom-bloomberg-table"
                scroll={isMobile ? { x: 650 } : undefined}
                expandable={{
                    onExpand: handleExpandRow,
                    expandIcon: ({ expanded, onExpand, record }) => expanded ? (
                        <MinusOutlined className="text-gray-500 bg-[#1f2937] p-1 rounded border border-gray-700 cursor-pointer text-[10px]" onClick={e => onExpand(record, e)} />
                    ) : (
                        <PlusOutlined className="text-gray-500 bg-[#1f2937] p-1 rounded border border-gray-700 cursor-pointer text-[10px]" onClick={e => onExpand(record, e)} />
                    ),
                    expandedRowRender: (record) => {
                        const history = expandedHistory[record.id] || [];
                        return (
                            <div className="p-4 bg-[#0f1624] rounded-lg border border-[#1f2937] my-2 ml-6">
                                <Timeline
                                    className="bloomberg-timeline"
                                    items={history.map((h) => {
                                        const timeTarget = h.changedAt || record.createdAt;

                                        return {
                                            icon: <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getTimelineColor(h.newStatus) }} />,
                                            content: (
                                                <div className="flex items-center gap-x-6 pl-1">
                                                    {/* Khung thời gian đồng bộ timezone máy khách */}
                                                    <span className="text-gray-500 font-mono min-w-[140px]">
                                                        {timeTarget ? dayjs(timeTarget).format('DD/MM/YYYY HH:mm:ss') : '-'}
                                                    </span>

                                                    {/* Ruột thông báo chứa khối lượng tính toán thông minh */}
                                                    <div className="min-w-[260px]">
                                                        {renderTimelineContent(h, record)}
                                                    </div>

                                                    {/* Nhãn Tag trạng thái hệ thống */}
                                                    <StatusTag status={h.newStatus} />
                                                </div>
                                            )
                                        };
                                    })}
                                />
                            </div>
                        );
                    }
                }}
            />
        </div>
    );
};