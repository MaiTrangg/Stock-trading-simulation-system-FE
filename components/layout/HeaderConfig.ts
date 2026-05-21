// components/layout/HeaderConfig.ts
export const HEADER_CONFIG: Record<string, { title: string; desc: string }> = {
    '/dashboard': {
        title: 'Bảng điều khiển',
        desc: 'Tổng quan tình hình thị trường và tài sản của bạn'
    },
    '/stocks': {
        title: 'Thị trường',
        desc: 'Theo dõi biến động thị trường và các cổ phiếu yêu thích'
    },
    '/orders': {
        title: 'Sổ lệnh',
        desc: 'Quản lý danh sách lệnh đặt, lệnh chờ và lịch sử giao dịch'
    },
    '/portfolio': {
        title: 'Danh mục đầu tư',
        desc: 'Quản lý các mã cổ phiếu đang nắm giữ và hiệu suất'
    },
    '/wallet': {
        title: 'Ví của tôi',
        desc: 'Quản lý số dư, nạp tiền và rút tiền hệ thống'
    },
    '/profile': {
        title: 'Cá nhân',
        desc: 'Thông tin tài khoản và thiết lập bảo mật'
    }
};