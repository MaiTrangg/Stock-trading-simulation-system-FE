
'use client';

import React from 'react';
import { Table, Popconfirm } from 'antd';
import dayjs from 'dayjs';
import { OrderItem } from '@/types/order';
import { useAppStore } from '@/store/useAppStore';
import { StatusTag } from '@/components/common/StatusTag';

interface OpenOrdersTableProps {
    data: OrderItem[];
    loading: boolean;
    onCancel: (id: string) => void;
    variant?: 'full' | 'compact';
}

export const OpenOrdersTable: React.FC<OpenOrdersTableProps> = ({ data, loading, onCancel }) => {
    const isMobile = useAppStore((state) => state.isMobile);

    const columns = [
        {
            title: 'Thời gian',
            dataIndex: 'createdAt',
            render: (text: string) => <span className="text-gray-400 font-mono">{dayjs(text).format('HH:mm:ss')}</span>
        },
        {
            title: 'Mã CK',
            dataIndex: 'symbol',
            render: (text: string) => <span className="text-slate-300 font-bold tracking-wide ">{text}</span>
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
            title: 'Giá Đặt',
            dataIndex: 'price',
            align: 'right' as const,
            render: (num: number) => <span className="font-mono text-slate-300 ">{num?.toLocaleString()}</span>
        },
        {
            title: 'Khối Lượng Đặt',
            dataIndex: 'quantity',
            align: 'right' as const,
            render: (num: number) => <span className="font-mono text-slate-300 ">{num?.toLocaleString()}</span>
        },
        {
            title: 'Đã Khớp',
            dataIndex: 'executedQuantity',
            align: 'right' as const,
            render: (num: number) => <span className="font-mono text-slate-300 ">{num?.toLocaleString()}</span>
        },
        {
            title: 'Trạng Thái',
            dataIndex: 'status',
            align: 'center' as const,
            render: (status: string) => <StatusTag status={status} />
        },
        {
            title: 'Thao Tác',
            align: 'center' as const,
            width: 110,
            render: (_: any, record: OrderItem) => (
                <Popconfirm title="Xác nhận hủy lệnh?" onConfirm={() => onCancel(record.id)} okText="Có" cancelText="Không">
                    <button className=" text-[#ef4444] bg-transparent hover:bg-[#ef4444] hover:text-white border border-[#ef4444]/40 hover:border-transparent px-2.5 py-0.5 rounded transition-all duration-150 cursor-pointer font-medium whitespace-nowrap">
                        Hủy Lệnh
                    </button>
                </Popconfirm>
            )
        }
    ];

    return (
        <div className="w-full bg-transparent">
            <Table
                dataSource={data}
                columns={columns}
                rowKey="id"
                pagination={{ pageSize: 4, showSizeChanger: true, locale: { items_per_page: '/ trang' } }}
                loading={loading}
                size="small"
                className="custom-bloomberg-table"
                scroll={isMobile ? { x: 650 } : undefined}
            />
        </div>
    );
};