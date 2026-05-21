
    "use client";
    import { Table, Tag, Button, Select } from "antd";
    import { MiniChart } from "./MiniChart";
    import { StarOutlined, MoreOutlined, FilterOutlined, AppstoreOutlined, MenuOutlined } from "@ant-design/icons";

    const EXCHANGE_COLOR: Record<string, string> = {
        HOSE: "#1e293b",
        HNX: "#1e293b",
        UPCOM: "#1e293b",
    };

    export const StockTable = ({ stocks = [], loading, onSortChange, activeTab = "Tất cả", onTabChange }: any) => {
        const columns = [
            {
                title: "#",
                dataIndex: "index",
                render: (_: any, __: any, index: number) => <StarOutlined className="text-gray-500" />,
                width: 40,
            },
            {
                title: "Mã CK",
                dataIndex: "symbol",
                render: (v: string) => <span className="font-bold text-blue-400">{v}</span>,
            },
            {
                title: "Tên công ty",
                dataIndex: "companyName",
                className: "text-gray-300",
            },
            {
                title: "Sàn",
                dataIndex: "exchange",
                render: (v: string) => (
                    <Tag borderless="true" className="bg-[#1e293b] text-blue-400 border border-blue-900/50">{v}</Tag>
                ),
            },
            {
                title: "Giá hiện tại",
                dataIndex: "price",
                align: 'right' as const,
                render: (v: number) => <span className="font-semibold text-gray-200">{v?.toLocaleString("vi-VN")}</span>,
            },
            {
                title: "Thay đổi",
                dataIndex: "change",
                render: (v: number) => (
                    <span className={v > 0 ? "text-green-500" : "text-red-500"}>
                    {v > 0 ? "+" : ""}{v?.toLocaleString("vi-VN")}
                </span>
                ),
            },
            {
                title: "% Thay đổi",
                dataIndex: "changePercent",
                render: (v: number) => (
                    <span className={v > 0 ? "text-green-500" : "text-red-500"}>
                    {v > 0 ? "+" : ""}{v?.toFixed(2)}%
                </span>
                ),
            },
            {
                title: "KL khớp",
                dataIndex: "volume",
                render: (v: number) => <span className="text-gray-400">{v?.toLocaleString("vi-VN")}</span>,
            },
            {
                title: "Biểu đồ",
                render: (_: any, record: any) => (
                    <div className="flex items-center justify-center">
                        <MiniChart
                            color={record.change >= 0 ? "#22c55e" : "#ef4444"}
                            data={record.priceHistory?.length >= 2 ? record.priceHistory : record.change >= 0 ? [30, 35, 45, 40, 55, 50] : [50, 45, 35, 40, 30, 25]}
                        />
                    </div>
                ),
            },
            {
                title: "",
                render: () => <MoreOutlined className="text-gray-500 cursor-pointer" />,
            },
        ];

        return (
            <div className="bg-[#0f172a] text-white">
                {/* Index Cards Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    {[
                        { label: "VN-INDEX", val: "1,245.67", chg: "+12.34", pct: "+1.00%", up: true, data: [20, 35, 25, 45, 30, 50] },
                        { label: "HNX-INDEX", val: "236.45", chg: "+1.87", pct: "+0.80%", up: true, data: [30, 25, 40, 35, 50, 55] },
                        { label: "UPCOM-INDEX", val: "93.21", chg: "-0.21", pct: "-0.22%", up: false, data: [50, 45, 30, 35, 25, 20] },
                        { label: "VN30-INDEX", val: "1,324.85", chg: "+15.32", pct: "+1.17%", up: true, data: [15, 30, 45, 40, 55, 60] },
                    ].map((item) => (
                        <div key={item.label} className="p-4 bg-[#1e293b] rounded-xl border border-gray-800 flex justify-between">
                            <div>
                                <span className="text-blue-400 font-medium text-xs tracking-wider">{item.label}</span>
                                <div className="text-2xl font-bold mt-1">{item.val}</div>
                                <div className={`${item.up ? "text-green-500" : "text-red-500"} text-xs font-medium mt-1`}>
                                    {item.chg} ({item.pct})
                                </div>
                                <div className="text-[10px] text-gray-500 mt-2">KL: 512.45 triệu | GT: 12,842 tỷ</div>
                            </div>
                            <div className="flex items-center pt-2">
                                <MiniChart color={item.up ? "#22c55e" : "#ef4444"} data={item.data} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Filter Tabs */}
                <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-2 bg-[#1e293b] p-1 rounded-lg">
                        {["Tất cả", "HOSE", "HNX", "UPCOM", "Yêu thích"].map((tab) => (
                            <button
                                key={tab}
                                className={`px-4 py-1.5 rounded-md text-sm transition-colors ${activeTab === tab ? 'bg-blue-600 text-white font-medium' : 'text-gray-400 hover:bg-gray-800'}`}
                                onClick={() => onTabChange(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-3">
                        <Button icon={<FilterOutlined/>} ghost className="border-gray-700 text-gray-400">Bộ lọc</Button>
                        <Select
                            defaultValue="default"
                            style={{width: 200}}
                            onChange={onSortChange}
                            className="custom-dark-select border-gray-700 text-gray-400"
                            options={[
                                {value: "default", label: "Sắp xếp: Mặc định"},
                                {value: "price_asc", label: "Giá tăng dần"},
                                {value: "price_desc", label: "Giá giảm dần"},
                                {value: "volume_desc", label: "KL cao nhất"},
                                {value: "change_desc", label: "Tăng mạnh nhất"},
                            ]}
                        />
                        <div className="flex items-center bg-[#1e293b] rounded-lg p-1">
                            <Button type="text" icon={<MenuOutlined/>} className="text-gray-400"/>
                            <Button type="text" icon={<AppstoreOutlined/>} className="text-blue-500"/>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <Table columns={columns} dataSource={stocks} loading={loading} rowKey="id" pagination={{ pageSize: 10, className: "custom-pagination" }} className="ant-table-dark" />
            </div>
        );
    };