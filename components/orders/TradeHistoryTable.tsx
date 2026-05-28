

'use client';

import React from 'react';
import { Table } from 'antd';
import dayjs from 'dayjs';
import { TradeItem } from '@/types/order';
import { useAppStore } from '@/store/useAppStore';

interface TradeHistoryTableProps {
    data: TradeItem[];
    loading: boolean;
}

export const TradeHistoryTable: React.FC<TradeHistoryTableProps> = ({ data, loading }) => {
    const isMobile = useAppStore((state) => state.isMobile);

    const columns = [
        {
            title: 'Mã Giao Dịch',
            dataIndex: 'id',
            render: (text: string) => <span className="font-mono text-gray-500 ">#TX-{text?.substring(0, 8).toUpperCase() || '---'}</span>
        },
        {
            title: 'Thời Gian Khớp',
            dataIndex: 'executedAt',
            render: (text: string) => <span className="font-mono text-gray-400 ">{dayjs(text).format('DD/MM/YYYY HH:mm:ss')}</span>
        },
        {
            title: 'Mã CK',
            dataIndex: 'symbol',
            render: (text: string) => <span className="text-white font-bold tracking-wide ">{text || '---'}</span>
        },
        {
            title: 'Chiều',
            dataIndex: 'side',
            render: (side: string) => (
                <span className={`font-bold  ${side === 'BUY' ? 'text-[#4ade80]' : 'text-[#ef4444]'}`}>
                    {side === 'BUY' ? 'MUA' : 'BÁN'}
                </span>
            )
        },
        {
            title: 'Giá Khớp',
            dataIndex: 'price',
            align: 'right' as const,
            render: (num: number) => <span className="font-mono text-slate-300 ">{num?.toLocaleString()}</span>
        },
        {
            title: 'SL Khớp',
            dataIndex: 'quantity',
            align: 'right' as const,
            render: (num: number) => <span className="font-mono text-slate-300 ">{num?.toLocaleString()}</span>
        },
        {
            title: 'Tổng Giá Trị',
            dataIndex: 'totalAmount',
            align: 'right' as const,
            render: (num: number) => <b className="font-mono text-slate-200 ">{num?.toLocaleString()}</b>
        }
    ];

    return (
        <div className="w-full bg-transparent">
            <Table
                dataSource={data}
                columns={columns}
                rowKey="id"
                pagination={{ pageSize: 7, showSizeChanger: true, locale: { items_per_page: '/ trang' } }}
                loading={loading}
                size="small"
                className="custom-bloomberg-table"
                scroll={isMobile ? { x: 650 } : undefined}
            />
        </div>
    );
};