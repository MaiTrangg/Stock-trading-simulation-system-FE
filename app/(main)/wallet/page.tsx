
"use client";

import React, { useState, useEffect } from 'react';
import { useWalletStore } from '@/store/useWalletStore';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import {
    EyeOutlined,
    EyeInvisibleOutlined,
    LoadingOutlined,
    CloseOutlined,
    CopyOutlined
} from '@ant-design/icons';
import {Modal, App} from 'antd';

function WalletPageContent() {
    const { message } = App.useApp();
    const { isLoggedIn } = useAuth();
    const router = useRouter();
    const [showBalance, setShowBalance] = useState<boolean>(true);

    // State quản lý Modal Nạp tiền và số tiền nhập
    const [isDepositOpen, setIsDepositOpen] = useState<boolean>(false);
    const [depositAmount, setDepositAmount] = useState<string>('10000000'); // Mặc định 10M như thiết kế

    const { balance, transactions, loading, fetchBalance, fetchTransactions, deposit } = useWalletStore();

    useEffect(() => {
        if (isLoggedIn) {
            fetchBalance();
            fetchTransactions('ALL', undefined, undefined, 0, 3);  // Lấy nhanh 3 transaction cho trang tổng quan
        }
    }, [isLoggedIn, fetchBalance, fetchTransactions]);

    const recentTx = transactions.slice(0, 3);
    const total = balance?.balance ?? 0;
    const available = balance?.availableBalance ?? balance?.balance ?? 0;
    const reserved = balance?.reservedBalance ?? 0;

    const availablePercent = total > 0 ? Number.parseFloat(((available / total) * 100).toFixed(2)) : 100;
    const reservedPercent = total > 0 ? Number.parseFloat(((reserved / total) * 100).toFixed(2)) : 0;

    // Hàm xử lý sao chép nhanh
    const handleCopy = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        message.success(`Đã sao chép ${label}`);
    };

    // "Gỉa lập TẠO ĐỘ TRỄ" KHI NẠP TIỀN
    const handleConfirmDeposit = () => {
        const amountNum = Number.parseFloat(depositAmount);
        if (Number.isNaN(amountNum) || amountNum <= 0) {
            message.error("Vui lòng nhập số tiền hợp lệ");
            return;
        }

        setIsDepositOpen(false);
        const hideLoading = message.loading("Hệ thống đang đối soát dữ liệu chuyển khoản...", 0);

        setTimeout(async () => {
            try {
                const data = await deposit(amountNum);

                hideLoading();

                if (data || data.success) {
                    message.success(`Nạp tiền thành công! Đã cộng +${amountNum.toLocaleString()} đ vào ví.`);

                    // Đồng bộ lại danh sách giao dịch mới nhất (Hàm deposit trong store đã tự gọi fetchBalance )
                    fetchTransactions('ALL', undefined, undefined, 0, 3);
                }
            } catch (error) {
                hideLoading();
                message.error("Giao dịch thất bại hoặc phiên đăng nhập hết hạn!");
                console.error(error);
            }
        }, 3000);
    };

    if (loading && !balance) {
        return (
            <div className="flex-1 bg-[#060b13] flex items-center justify-center min-h-[80vh]">
                <LoadingOutlined className="text-3xl text-blue-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="flex-1 bg-[#060b13] min-h-screen p-6 text-white space-y-6 font-sans">

            {/* KHỐI TỔNG TÀI SẢN LỚN CHÍNH */}
            <div className="bg-[#0b1324] border border-slate-900 rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>Tổng tài sản</span>
                    </div>
                    <button
                        onClick={() => setShowBalance(!showBalance)}
                        className="bg-[#1a2436] hover:bg-slate-700 text-slate-300 text-[11px] px-3 py-1.5 rounded-lg border border-slate-800/60 flex items-center gap-1.5 transition"
                    >
                        {showBalance ? <EyeInvisibleOutlined className="text-xs"/> : <EyeOutlined className="text-xs"/>}
                        {showBalance ? 'Ẩn số dư' : 'Hiện số dư'}
                    </button>
                </div>

                <div className="text-3xl font-bold font-mono text-white tracking-wide mb-6">
                    {showBalance ? `${total.toLocaleString()} đ` : '******** đ'}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-[#111c30] border border-slate-800/40 p-4 rounded-xl">
                        <p className="text-[11px] text-slate-400 mb-1">Số dư khả dụng</p>
                        <p className="text-base font-bold font-mono text-emerald-400">
                            {showBalance ? `${available.toLocaleString()} đ` : '********'}
                        </p>
                    </div>
                    <div className="bg-[#111c30] border border-slate-800/40 p-4 rounded-xl">
                        <p className="text-[11px] text-slate-400 mb-1">Đang tạm giữ</p>
                        <p className="text-base font-bold font-mono text-amber-500">
                            {showBalance ? `${reserved.toLocaleString()} đ` : '********'}
                        </p>
                    </div>
                </div>
            </div>

            {/* THAO TÁC NHANH & PHÂN BỔ TÀI SẢN */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div
                    className="md:col-span-2 bg-[#0f172a] border border-slate-800/60 rounded-2xl p-5 flex flex-col justify-between">
                    <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-4">Thao tác
                        nhanh</h3>
                    <div className="flex gap-4 my-auto">
                        <button
                            onClick={() => setIsDepositOpen(true)}
                            className="flex-1 bg-[#1a56db] hover:bg-blue-700 py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 text-xs shadow-md text-white transition"
                        >
                            ▼ Nạp tiền
                        </button>
                        <button
                            className="flex-1 bg-[#1f2a3d] hover:bg-slate-700 py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 text-xs border border-slate-800 text-blue-400 transition">▲
                            Rút tiền
                        </button>
                    </div>
                </div>

                <div
                    className="md:col-span-3 bg-[#0f172a] p-5 rounded-2xl border border-slate-800/60 flex flex-col justify-between">
                    <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-4">Phân bổ tài
                        sản</h3>
                    <div className="flex items-center gap-6 py-2">
                        <div className="relative w-16 h-16 rounded-full flex-shrink-0"
                             style={{background: `conic-gradient(#10b981 0% ${availablePercent}%, #f59e0b ${availablePercent}% 100%)`}}>
                            <div className="absolute inset-2.5 bg-[#0f172a] rounded-full"></div>
                        </div>
                        <div className="flex-1 flex flex-col gap-3">
                            <div className="flex items-center justify-between text-xs text-slate-300">
                                <span className="flex items-center gap-2"><span
                                    className="w-2.5 h-2.5 bg-[#10b981] rounded-full"></span>Số dư khả dụng</span>
                                <span
                                    className="font-mono">{available.toLocaleString()} đ ({availablePercent.toFixed(1)}%)</span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-slate-300">
                                <span className="flex items-center gap-2"><span
                                    className="w-2.5 h-2.5 bg-[#f59e0b] rounded-full"></span>Đang tạm giữ</span>
                                <span
                                    className="font-mono">{reserved.toLocaleString()} đ ({reservedPercent.toFixed(1)}%)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* BẢNG GIAO DỊCH GẦN ĐÂY */}
            <div
                className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800/60 min-h-[300px] flex flex-col justify-between w-full max-w-full overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Giao dịch gần đây</h3>
                    <button
                        onClick={() => router.push('/wallet/history')}
                        className="text-blue-500 text-xs hover:underline"
                    >
                        Xem tất cả
                    </button>
                </div>

                <div className="overflow-x-auto w-full max-w-full">
                    <table className="w-full text-left text-xs text-slate-300 table-fixed">
                        <thead>
                        <tr className="text-slate-500 border-b border-slate-800/80 font-normal">
                            <th className="pb-3.5 font-normal w-[22%]">Mã giao dịch</th>
                            <th className="pb-3.5 font-normal w-[15%]">Loại GD</th>
                            <th className="pb-3.5 font-normal w-[25%] pl-2">Chi tiết nội dung</th>
                            <th className="pb-3.5 text-right font-normal w-[18%]">Biến động</th>
                            <th className="pb-3.5 text-right font-normal w-[20%] pr-4">Thời gian</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/40">
                        {recentTx.length > 0 ? (
                                        recentTx.map((tx) => {
                                            let displayType = tx.type;
                                            if (tx.type === 'DEPOSIT') displayType = 'Nạp tiền';
                                            else if (tx.type === 'WITHDRAW') displayType = 'Rút tiền';
                                            else if (tx.type === 'RELEASE') displayType = 'Khớp lệnh mua';
                                            else if (tx.type === 'TRADE_SELL') displayType = 'Bán chứng khoán';
                                            else if (tx.type === 'REFUND') displayType = 'Hoàn tiền';
                                            else if (tx.type === 'RESERVE') displayType = 'Tiền bị khóa';

                                            const isFailed = tx.description?.includes('THAT BAI') ?? false;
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

                                            const formattedAmount = tx.amount ? tx.amount.toLocaleString("vi-VN") : "0";
                                            const formattedDate = tx.createdAt ? new Date(tx.createdAt).toLocaleString('vi-VN', { hour12: false }) : '--';

                                            return (
                                                <tr key={tx.id} className="hover:bg-slate-800/20 transition-colors">
                                                    {/* Mã giao dịch */}
                                                    <td className="py-3.5 font-mono text-slate-400 break-all pr-2">{tx.id}</td>

                                                    {/* Loại GD */}
                                                    <td className="py-3.5 text-slate-200 font-medium">{displayType}</td>

                                                    {/* Nội dung chi tiết */}
                                                    <td className="py-3.5 text-slate-300 break-all pl-2" title={tx.description}>
                                                        {tx.description || "Không có mô tả chi tiết"}
                                                    </td>

                                                    {/* Biến động số dư - Đã sạch bóng toán tử lồng nhau */}
                                                    <td className={`py-3.5 text-right font-mono font-bold text-sm ${textColorClass}`}>
                                                        {amountSign}{formattedAmount} đ
                                                    </td>

                                                    {/* Thời gian thực thi */}
                                                    <td className="py-3.5 text-right text-slate-500 font-mono pr-4">
                                                        {formattedDate}
                                                    </td>
                                                </tr>
                                            );
                                        })
                        ) : (
                            <tr>
                                <td colSpan={5} className="text-center py-16 text-slate-500">
                                    Chưa có giao dịch nào gần đây.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/*  MODAL NẠP TIỀN CHUYỂN KHOẢN TINH GỌN (THEO PHONG CÁCH DARK MODE TRADEX) */}
            <Modal
                open={isDepositOpen}
                onCancel={() => setIsDepositOpen(false)}
                footer={null}
                closeIcon={<CloseOutlined className="text-slate-400 hover:text-white"/>}
                centered
                destroyOnHidden
                styles={{
                    body: {
                        backgroundColor: '#0b1324',
                        border: '1px solid #1e293b',
                        borderRadius: '1rem',
                        color: '#fff',
                        padding: '1.5rem'
                    }
                }}
                width={450}
            >
                <div className="space-y-5 font-sans">
                    <div>
                        <h2 className="text-base font-bold text-slate-100">Nạp tiền vào tài khoản</h2>
                        <p className="text-slate-400 text-[11px]">Chuyển khoản thủ công qua ngân hàng để nhận số dư hệ
                            thống.</p>
                    </div>

                    {/* Bước 1: Nhập số tiền */}
                    <div className="space-y-1.5">
                        <label htmlFor="deposit-amount-input" className="text-xs text-slate-400">
                            1. Nhập số tiền muốn nạp (đ)
                        </label>
                        <input
                            id="deposit-amount-input"
                            type="text"
                            value={depositAmount}
                            //  .replaceAll(/\D/g, '') theo chuẩn ES2021
                            onChange={(e) => setDepositAmount(e.target.value.replaceAll(/\D/g, ''))}
                            className="w-full bg-[#111c30] border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-mono font-bold text-white focus:outline-none focus:border-blue-500 transition text-right"
                        />
                        <div className="flex gap-1.5 justify-end">
                            {['100000', '500000', '1000000', '5000000', '10000000'].map((val) => (
                                <button
                                    key={val}
                                    onClick={() => setDepositAmount(val)}
                                    className="text-[10px] bg-[#1a2436] border border-slate-800/80 px-2 py-1 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition font-mono"
                                >
                                    +{Number.parseInt(val).toLocaleString()}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Bước 2: Thông tin chuyển khoản */}
                    <div className="bg-[#111c30] border border-slate-800/60 rounded-xl p-4 space-y-3.5">
                        <div className="flex items-center gap-4 border-b border-slate-800/40 pb-3">
                            {/* Fake QR Tĩnh */}
                            <div
                                className="w-20 h-20 bg-white rounded-lg p-1.5 flex items-center justify-center flex-shrink-0 select-none">
                            <img
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=STK:123456789999|NH:Vietcombank|ND:TRADEX_NAP_TIEN`}
                                    alt="QR Chuyển khoản"
                                    className="w-full h-full"
                                />
                            </div>
                            <div className="text-[11px] text-slate-400 space-y-1">
                                <p className="font-semibold text-slate-300">Ngân hàng Vietcombank</p>
                                <p>Số tài khoản: <span className="font-mono text-slate-200">1234 5678 9999</span></p>
                                <p>Chủ tài khoản: <span className="text-slate-200 font-medium">CONG TY CP TRADEX</span>
                                </p>
                            </div>
                        </div>

                        {/* Nội dung chuyển khoản bắt buộc */}
                        <div className="space-y-1">
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-slate-400">Nội dung chuyển khoản bắt buộc:</span>
                                <button
                                    onClick={() => handleCopy("TRADEX 123456", "nội dung chuyển khoản")}
                                    className="text-blue-500 hover:text-blue-400 flex items-center gap-1 text-[11px]"
                                >
                                    <CopyOutlined/> Sao chép
                                </button>
                            </div>
                            <div
                                className="bg-[#1a2436] border border-dashed border-slate-700 rounded-lg p-2.5 text-center font-mono font-bold text-sm text-amber-400 select-all">
                                TRADEX 123456
                            </div>
                        </div>
                    </div>

                    <div
                        className="text-[10px] text-amber-500/90 bg-amber-500/5 border border-amber-500/10 p-2.5 rounded-lg">
                        <strong>Lưu ý quan trọng:</strong> Vui lòng chuyển khoản đúng số tiền đã nhập và ghi chính
                        xác nội dung hệ thống cung cấp ở trên để tài khoản được xử lý đồng bộ trơn tru.
                    </div>

                    {/* Bước 3: Nút xác nhận */}
                    <button
                        onClick={handleConfirmDeposit}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl text-xs transition shadow-md active:scale-[0.99]"
                    >
                        Tôi đã chuyển khoản xong
                    </button>
                </div>
            </Modal>
        </div>
    );
}

export default function WalletPage() {
    return (
        <App>
            <WalletPageContent/>
        </App>
    );
}