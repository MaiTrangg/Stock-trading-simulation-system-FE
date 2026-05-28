"use client";
import { Typography } from "antd";
import { useWallet } from "@/hooks/useWallet";
import { WalletBalance } from "@/components/wallet/WalletBalance";
import { TransactionTable } from "@/components/wallet/TransactionTable";

const { Title } = Typography;

export default function WalletPage() {
    const { balance, transactions, loading, txLoading, deposit, withdraw, fetchTransactions } = useWallet();
    return (
        <div>
            <Title level={3} className="!mb-6">Ví tiền</Title>
            <WalletBalance balance={balance} loading={loading} onDeposit={deposit} onWithdraw={withdraw} />
            <Title level={5} className="!mb-4">Lịch sử giao dịch</Title>
            <TransactionTable transactions={transactions} loading={txLoading} onFilter={fetchTransactions} />
        </div>
    );
}
