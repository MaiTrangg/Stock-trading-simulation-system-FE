export interface OrderItem {
    id: string;
    orderNo: string;
    stockId: string;
    symbol: string;
    companyName: string;
    side: 'BUY' | 'SELL';
    type: string;
    price: number;
    quantity: number;
    executedQuantity: number;
    remainingQuantity: number;
    status: 'PENDING' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELLED' | 'REJECTED';
    createdAt: string;
}

export interface StatusHistory {
    changedAt: string | null;
    oldStatus: string;
    newStatus: string;
}

export interface TradeItem {
    id: string;
    stockId: string;
    symbol: string;
    side: 'BUY' | 'SELL';
    price: number;
    quantity: number;
    totalAmount: number;
    executedAt: string;
}