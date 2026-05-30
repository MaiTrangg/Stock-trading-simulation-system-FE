
'use client';

import React, { useState, useEffect } from 'react';
import { App, ConfigProvider, theme } from 'antd';
import axios from '@/lib/axios';
import dayjs from 'dayjs';

import ResponsiveWrapper from '@/components/ResponsiveWrapper';
import { FilterBar } from '@/components/orders/FilterBar';
import { OpenOrdersTable } from '@/components/orders/OpenOrdersTable';
import { OrderHistoryTable } from '@/components/orders/OrderHistoryTable';
import { TradeHistoryTable } from '@/components/orders/TradeHistoryTable';
import { OrderItem, TradeItem } from '@/types/order';

// Cấu hình bảng màu để map tự động sang biến CSS Variable cho phần Phân trang
const TAB_COLORS = {
    open: '#10b981',
    history: '#3b82f6',
    trades: '#a855f7'
};

export default function OrderManagementPage() {
    const { message } = App.useApp();

    const [openOrders, setOpenOrders] = useState<OrderItem[]>([]);
    const [orderHistory, setOrderHistory] = useState<OrderItem[]>([]);
    const [trades, setTrades] = useState<TradeItem[]>([]);
    const [loading, setLoading] = useState<Record<string, boolean>>({ open: false, history: false, trades: false });
    const [activeTab, setActiveTab] = useState<'open' | 'history' | 'trades'>('open');

    // 1. HÀM HELPER TỐI ƯU: Chữ luôn có màu từ đầu, Hover chỉ hiện gạch dưới
    const getTabClass = (tabKey: 'open' | 'history' | 'trades') => {
        const baseClass = 'flex items-center gap-2 pb-2 text-xs font-semibold whitespace-nowrap transition-all border-b-2 px-1 cursor-pointer';
        const isActive = activeTab === tabKey;

        const styles = {
            // Tab 1: Luôn chữ Xanh lá, hover chỉ hiện thêm gạch dưới xanh lá
            open: `text-[#10b981] ${isActive ? 'border-[#10b981]' : 'border-transparent hover:border-[#10b981]/50'}`,

            // Tab 2: Luôn chữ Xanh dương, hover chỉ hiện thêm gạch dưới xanh dương
            history: `text-[#3b82f6] ${isActive ? 'border-[#3b82f6]' : 'border-transparent hover:border-[#3b82f6]/50'}`,

            // Tab 3: Luôn chữ Tím, hover chỉ hiện thêm gạch dưới tím
            trades: `text-[#a855f7] ${isActive ? 'border-[#a855f7]' : 'border-transparent hover:border-[#a855f7]/50'}`,
        };

        return `${baseClass} ${styles[tabKey]}`;
    };

    // Hàm helper cho ô số (Badge): Luôn sáng màu nền + màu chữ theo đúng thương hiệu
    const getBadgeClass = (tabKey: 'open' | 'history' | 'trades') => {
        const baseBadge = 'text-[10px] px-1.5 py-0.5 rounded font-mono transition-colors';

        const badgeStyles = {
            open: 'bg-[#10b981]/20 text-[#10b981]',
            history: 'bg-[#3b82f6]/20 text-[#3b82f6]',
            trades: 'bg-[#a855f7]/20 text-[#a855f7]',
        };

        return `${baseBadge} ${badgeStyles[tabKey]}`;
    };

    const fetchOpenOrders = async () => {
        setLoading(prev => ({ ...prev, open: true }));
        try {
            const res = await axios.get('/api/orders/open');
            if (res.data.success) setOpenOrders(res.data.data);
        } catch (err) {
            message.error('Lỗi tải danh sách lệnh đang mở');
        } finally {
            setLoading(prev => ({ ...prev, open: false }));
        }
    };

    const handleSearch = async (filters?: any) => {
        let params: any = {};
        if (filters) {
            params = {
                stockId: filters.stockId || '',
                side: filters.side || '',
                from: filters.dateRange ? dayjs(filters.dateRange[0]).format('YYYY-MM-DD') : '',
                to: filters.dateRange ? dayjs(filters.dateRange[1]).format('YYYY-MM-DD') : '',
            };
        }

        setLoading(prev => ({ ...prev, history: true, trades: true }));
        try {
            const [resOrders, resTrades] = await Promise.all([
                axios.get('/api/orders/get-orders', { params }),
                axios.get('/api/trades', { params: { side: params.side } })
            ]);
            if (resOrders.data.success) setOrderHistory(resOrders.data.data);
            if (resTrades.data.success) setTrades(resTrades.data.data);
        } catch (err) {
            message.error('Lỗi kết nối dữ liệu máy chủ');
        } finally {
            setLoading(prev => ({ ...prev, history: false, trades: false }));
        }
    };

    const handleCancelOrder = async (id: string) => {
        try {
            const res = await axios.post(`/api/orders/${id}/cancel`);
            if (res.data.success) {
                message.success('Đã hủy lệnh thành công');
                fetchOpenOrders();
                handleSearch();
            }
        } catch (err) {
            message.error('Yêu cầu hủy lệnh không thành công');
        }
    };

    useEffect(() => {
        fetchOpenOrders();
        handleSearch();
    }, []);

    return (
        <ResponsiveWrapper>
            <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
                <App>
                {/* Đồng bộ màu phân trang tự động ăn theo Tab active */}
                <div
                    className="w-full min-h-screen bg-[#0b111e] p-4 text-slate-100 select-none"
                    style={{ '--tab-color': TAB_COLORS[activeTab] } as React.CSSProperties}
                >
                    <h1 className="text-xl font-bold text-white mb-4 tracking-tight">Sổ Lệnh Giao Dịch</h1>

                    <div className="flex flex-col gap-4 w-full">
                        {/* KHỐI 1: Bộ lọc đứng độc lập */}
                        <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 w-full">
                            <FilterBar onSearch={handleSearch} onReset={() => { handleSearch(); fetchOpenOrders(); }} />
                        </div>

                        {/* KHỐI 2: Hệ thống Tabs & Bảng hiển thị phẳng liền khối */}
                        <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 w-full flex flex-col gap-4">
                            <div className="flex items-center gap-6 border-b border-[#1f2937] pb-px overflow-x-auto scrollbar-none">

                                {/* Cấu trúc JSX siêu tối ưu, gọn gàng */}
                                <button onClick={() => setActiveTab('open')} className={getTabClass('open')}>
                                    <span className={getBadgeClass('open')}>1</span>
                                    Số Lệnh Chờ Khớp (Đang Mở)
                                </button>

                                <button onClick={() => setActiveTab('history')} className={getTabClass('history')}>
                                    <span className={getBadgeClass('history')}>2</span>
                                    Nhật Ký Lệnh Gốc (Lịch Sử Đặt Lệnh)
                                </button>

                                <button onClick={() => setActiveTab('trades')} className={getTabClass('trades')}>
                                    <span className={getBadgeClass('trades')}>3</span>
                                    Lịch Sử Khớp Lệnh Chi Tiết (Trades)
                                </button>
                            </div>

                            {/* VÙNG CHỨA BẢNG DỮ LIỆU */}
                            <div className="w-full pt-1">
                                {activeTab === 'open' && (
                                    <OpenOrdersTable data={openOrders} loading={loading.open} onCancel={handleCancelOrder} variant="compact" />
                                )}
                                {activeTab === 'history' && (
                                    <OrderHistoryTable data={orderHistory} loading={loading.history} />
                                )}
                                {activeTab === 'trades' && (
                                    <TradeHistoryTable data={trades} loading={loading.trades} />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                </App>
            </ConfigProvider>
        </ResponsiveWrapper>
    );
}