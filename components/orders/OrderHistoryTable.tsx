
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
                if (res.data.success) setExpandedHistory(prev => ({ ...prev, [record.id]: res.data.data }));
            } catch (err) {
                message.error('Không thể lấy lịch sử trạng thái');
            }
        }
    };

    const getTimelineColor = (status: string) => {
        if (status === 'FILLED') return '#4ade80';
        if (status === 'PARTIALLY_FILLED') return '#3b82f6';
        if (status === 'PENDING') return '#f59e0b';
        return '#64748b';
    };

    const fullColumns = [
        { title: 'Mã Lệnh', dataIndex: 'orderNo', render: (text: string) => <span className="font-mono text-gray-400 ">#ORD-{text?.substring(4, 10).toUpperCase() || '450982'}</span> },
        { title: 'Thời Gian', dataIndex: 'createdAt', render: (text: string) => <span className="font-mono text-gray-400 ">{dayjs(text).format('DD/MM/YYYY HH:mm:ss')}</span> },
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
                                    items={history.map((h) => ({
                                        dot: <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getTimelineColor(h.newStatus) }} />,
                                        children: (
                                            <div className="flex items-center gap-x-4  pl-1">
                                                <span className="text-gray-500 font-mono">{dayjs(h.changedAt || record.createdAt).format('DD/MM/YYYY HH:mm:ss')}</span>
                                                <span className="text-slate-300">Cập nhật trạng thái hệ thống</span>
                                                <StatusTag status={h.newStatus} />
                                            </div>
                                        )
                                    }))}
                                />
                            </div>
                        );
                    }
                }}
            />
        </div>
    );
};