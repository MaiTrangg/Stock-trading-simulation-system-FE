
"use client";

import React, { useState, useEffect } from 'react';
import { useWalletStore } from '@/store/useWalletStore';
import { useRouter } from 'next/navigation';
import { LeftOutlined, LoadingOutlined } from '@ant-design/icons';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;
type FilterType = 'ALL' | 'DEPOSIT' | 'WITHDRAW' | 'RELEASE' | 'TRADE_SELL' | 'REFUND' | 'RESERVE';

export default function WalletHistoryPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<FilterType>('ALL');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const pageSize = 10;

    // Quản lý khoảng thời gian (Đồng bộ chuẩn ISO YYYY-MM-DD để Spring Boot tiếp nhận)
    const [dates, setDates] = useState<[string, string]>([
        dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
        dayjs().format('YYYY-MM-DD')
    ]);

    const { transactions, txLoading, fetchTransactions, totalElements = 0 } = useWalletStore();
    const totalPages = Math.max(1, Math.ceil(totalElements / pageSize));

    useEffect(() => {
        const typeParam = activeTab === 'ALL' ? undefined : activeTab;
        const [from, to] = dates;

        fetchTransactions(typeParam, from, to, currentPage - 1, pageSize);
    }, [activeTab, currentPage, dates, fetchTransactions]);

    const handleTabChange = (tab: FilterType) => {
        setActiveTab(tab);
        setCurrentPage(1); // Ép buộc reset về trang 1 khi đổi bộ lọc
    };

    const renderPaginationNodes = () => {
        const nodes = [];
        nodes.push(
            <button
                key="prev"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className="p-1 px-2.5 bg-[#11192e] hover:bg-slate-800 text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-xs transition border border-slate-800/50"
            >
                &lt;
            </button>
        );

        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
                nodes.push(
                    <button
                        key={i}
                        onClick={() => setCurrentPage(i)}
                        className={`p-1 px-2.5 rounded-lg text-xs font-mono transition-all duration-150 ${
                            currentPage === i
                                ? 'bg-blue-600 text-white font-semibold shadow-sm'
                                : 'bg-[#11192e] text-slate-400 border border-slate-800/50 hover:bg-slate-800 hover:text-slate-200'
                        }`}
                    >
                        {i}
                    </button>
                );
            } else if (i === currentPage - 2 || i === currentPage + 2) {
                nodes.push(<span key={`dot-${i}`} className="text-slate-600 text-xs px-1 font-mono">...</span>);
            }
        }

        nodes.push(
            <button
                key="next"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className="p-1 px-2.5 bg-[#11192e] hover:bg-slate-800 text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-xs transition border border-slate-800/50"
            >
                &gt;
            </button>
        );
        return nodes;
    };

    return (
        <div className="flex-1 bg-[#060b18] min-h-screen p-6 text-white space-y-4 font-sans">

            {/* Nút điều hướng nhanh về tổng quan ví */}
            <div className="flex items-center">
                <button
                    onClick={() => router.push('/wallet')}
                    className="px-3 py-1.5 bg-[#0f172a] hover:bg-slate-800 border border-slate-800/80 rounded-xl text-slate-400 hover:text-white transition text-xs flex items-center gap-1.5"
                >
                    <LeftOutlined className="text-[10px]" /> Quay lại ví
                </button>
            </div>

            {/* BỘ LỌC TABS & DATE RANGEPICKER */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-slate-800/60 pb-4">
                <div className="flex flex-wrap gap-1.5 text-xs">
                    {([
                        { key: 'ALL', label: 'Tất cả' },
                        { key: 'DEPOSIT', label: 'Nạp tiền' },
                        { key: 'RELEASE', label: 'Khớp lệnh mua' },
                        { key: 'TRADE_SELL', label: 'Bán chứng khoán' },
                        { key: 'REFUND', label: 'Hoàn tiền' },
                        { key: 'RESERVE', label: 'Tiền bị khóa' }
                    ] as { key: FilterType; label: string }[]).map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => handleTabChange(tab.key)}
                            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-150 border ${
                                activeTab === tab.key
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                                    : 'bg-[#11192e] text-slate-400 border-slate-800/80 hover:bg-slate-800 hover:text-slate-200'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2 bg-[#11192e] p-1.5 rounded-xl border border-slate-800/80 text-xs text-slate-300">
                    <span className="text-slate-500 pl-2">Khoảng thời gian</span>
                    <RangePicker
                        allowClear={false}
                        value={[dayjs(dates[0]), dayjs(dates[1])]}
                        onChange={(values) => {
                            if (values?.[0] && values?.[1]) {
                                setDates([
                                    values[0].format('YYYY-MM-DD'),
                                    values[1].format('YYYY-MM-DD')
                                ]);
                                setCurrentPage(1);
                            }
                        }}
                        classNames={{
                            popup: {
                                root: "wallet-date-picker-popup"
                            }
                        }}
                        className="!bg-[#0f172a] !border-slate-800 !text-slate-300 font-mono text-xs rounded-lg placeholder-slate-600"
                    />
                </div>
            </div>

            {/* BẢNG DỮ LIỆU */}
            <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800/60 min-h-[460px] flex flex-col justify-between w-full max-w-full overflow-hidden">
                {txLoading ? (
                    <div className="my-auto text-center py-12">
                        <LoadingOutlined className="text-2xl text-blue-500 mb-2 animate-spin" />
                        <p className="text-slate-400 text-xs">Đang đồng bộ dữ liệu giao dịch...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto w-full max-w-full">

                        <table className="w-full text-left text-xs text-slate-300 table-fixed">
                            <thead>
                            <tr className="text-slate-500 border-b border-slate-800/80 font-normal">
                                <th className="pb-3.5 font-normal w-[18%]">Mã giao dịch</th>
                                <th className="pb-3.5 font-normal w-[11%]">Loại GD</th>
                                <th className="pb-3.5 font-normal w-[18%] pl-2">Chi tiết nội dung</th>
                                <th className="pb-3.5 text-right font-normal w-[10%]">Biến động</th>
                                <th className="pb-3.5 text-right font-normal w-[12%] text-blue-400 font-medium">Số dư khả dụng</th>
                                <th className="pb-3.5 font-normal w-[18%] pl-4">Mã tham chiếu</th>
                                <th className="pb-3.5 text-right font-normal w-[13%] pr-2">Thời gian</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/40">
                            {transactions && transactions.length > 0 ? (
                                transactions.map((tx) => {
                                    let displayType = tx.type;
                                    if (tx.type === 'DEPOSIT') displayType = 'Nạp tiền';
                                    else if (tx.type === 'WITHDRAW') displayType = 'Rút tiền';
                                    else if (tx.type === 'RELEASE') displayType = 'Khớp lệnh mua';
                                    else if (tx.type === 'TRADE_SELL') displayType = 'Bán chứng khoán';
                                    else if (tx.type === 'REFUND') displayType = 'Hoàn tiền';
                                    else if (tx.type === 'RESERVE') displayType = 'Tiền bị khóa';

                                    const txText = (tx as any).description || "";
                                    const isFailed = txText.includes('THAT BAI');
                                    const isPositive = tx.type === 'DEPOSIT' || tx.type === 'TRADE_SELL' || tx.type === 'REFUND';

                                    let textColorClass = 'text-rose-500';
                                    if (isFailed) {
                                        textColorClass = 'text-slate-500 line-through';
                                    } else if (isPositive) {
                                        textColorClass = 'text-emerald-400';
                                    }

                                    let amountSign = '-';
                                    if (isFailed) {
                                        amountSign = '';
                                    } else if (isPositive) {
                                        amountSign = '+';
                                    }

                                    const hasPostBalance = tx.postBalance !== undefined && tx.postBalance !== null;

                                    let displayReferenceId = tx.referenceId;
                                    if (!displayReferenceId) {
                                        const shortType = tx.type ? tx.type.substring(0, 3) : "TX";
                                        const shortId = tx.id ? tx.id.substring(0, 6).toUpperCase() : "XXXXXX";
                                        displayReferenceId = `${shortType}-${shortId}`;
                                    }

                                    return (
                                        <tr key={tx.id} className="hover:bg-slate-800/20 transition-colors">
                                            {/* Mã giao dịch */}
                                            <td className="py-3.5 font-mono text-slate-400 break-all pr-2">{tx.id}</td>

                                            <td className="py-3.5 text-slate-200 font-medium">{displayType}</td>

                                            {/* Chi tiết nội dung */}
                                            <td className="py-3.5 text-slate-300 break-all pl-2" title={txText}>
                                                {txText || "Không có mô tả chi tiết"}
                                            </td>

                                            {/* Biến động số dư */}
                                            <td className={`py-3.5 text-right font-mono font-bold text-sm ${textColorClass}`}>
                                                {amountSign}{tx.amount.toLocaleString("vi-VN")} đ
                                            </td>

                                            {/* Số dư khả dụng */}
                                            <td className="py-3.5 text-right font-mono font-semibold text-slate-200 text-sm bg-slate-800/5">
                                                {hasPostBalance ? `${tx.postBalance!.toLocaleString("vi-VN")} đ` : '--'}
                                            </td>

                                            {/* Mã tham chiếu - Đã sửa thành công sang biến đơn giản */}
                                            <td className="py-3.5 font-mono text-slate-400 pl-4 break-all pr-2">
                                                {displayReferenceId}
                                            </td>

                                            <td className="py-3.5 text-right text-slate-500 font-mono pr-2">
                                                {new Date(tx.createdAt).toLocaleString('vi-VN', {hour12: false})}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan={7} className="text-center py-16 text-slate-500">
                                        Không tìm thấy lịch sử biến động số dư phù hợp.
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* PAGINATION */}
                {!txLoading && transactions && transactions.length > 0 && (
                    <div className="flex justify-center items-center gap-1.5 pt-4 border-t border-slate-800/60 mt-auto select-none">
                        {renderPaginationNodes()}
                    </div>
                )}
            </div>
        </div>
    );
}