// ============================================================
// types/stock.ts  –  Dùng chung cho page.tsx và StockTable.tsx
// ============================================================

export interface LiveStock {
    id: string;
    symbol: string;
    companyName: string;
    exchange: string;
    /** Giá tham chiếu (referencePrice từ backend) */
    basePrice: number;
    price: number;
    priceChange: number;
    percentChange: number;
    /** Khối lượng khớp gần nhất */
    volume: number;
    /** Tổng khối lượng cả phiên */
    totalVolume: number;
    priceHistory: number[];
    ceilingPrice?: number;
    floorPrice?: number;
    bestBidPrice?: number;
    bestBidQuantity?: number;
    bestAskPrice?: number;
    bestAskQuantity?: number;
}

/** StockRecord = LiveStock nhưng bỏ các field chỉ dùng ở page level */
// export type StockRecord = Omit<LiveStock, "companyName">;
// StockRecord = LiveStock, cùng type, không Omit
export type StockRecord = LiveStock