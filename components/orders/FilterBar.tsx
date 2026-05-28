

'use client';

import React from 'react';
import { Form, Input, Select, DatePicker, Button, Row, Col } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

const { RangePicker } = DatePicker;

interface FilterBarProps {
    onSearch: (values: any) => void;
    onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ onSearch, onReset }) => {
    const [form] = Form.useForm();

    const handleReset = () => {
        form.resetFields();
        onReset();
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={onSearch}
            initialValues={{ side: '' }}
            className="w-full mb-4"
        >
            <Row gutter={[12, 12]} align="bottom" className="w-full">
                {/* Ô Mã CK */}
                <Col xs={24} sm={12} md={5}>
                    <Form.Item name="stockId" label={<span className="text-gray-400 text-[11px] font-medium">Mã CK</span>} className="m-0">
                        <Input placeholder="Nhập hoặc chọn mã CK" prefix={<SearchOutlined className="text-gray-500" />} className="h-8 bg-[#1f2937] border-[#374151] text-white rounded placeholder-gray-500 text-xs" />
                    </Form.Item>
                </Col>

                {/* Ô Chiều Giao Dịch */}
                <Col xs={24} sm={12} md={4}>
                    <Form.Item name="side" label={<span className="text-gray-400 text-[11px] font-medium">Chiều giao dịch</span>} className="m-0">
                        <Select className="h-8 w-full bg-[#1f2937] text-xs rounded [&>.ant-select-selector]:!bg-[#1f2937] [&>.ant-select-selector]:!border-[#374151] [&>.ant-select-selector]:!h-8 [&>.ant-select-selector]:!text-white">
                            <Select.Option value="">Tất cả</Select.Option>
                            <Select.Option value="BUY">MUA</Select.Option>
                            <Select.Option value="SELL">BÁN</Select.Option>
                        </Select>
                    </Form.Item>
                </Col>

                {/* Ô Chọn Khoảng Thời Gian */}
                <Col xs={24} sm={24} md={9}>
                    <Form.Item name="dateRange" label={<span className="text-gray-400 text-[11px] font-medium">Thời gian</span>} className="m-0">
                        <RangePicker
                            className="h-8 w-full bg-[#1f2937] border-[#374151] text-white rounded text-xs [&>input]:!text-white [&>input]:placeholder-gray-500"
                            placeholder={['Từ ngày', 'Đến ngày']}
                            format="DD/MM/YYYY"
                        />
                    </Form.Item>
                </Col>

                {/* Khối nút bấm */}
                <Col xs={24} sm={24} md={6} className="flex items-center justify-end gap-2 h-8">
                    <Button
                        icon={<ReloadOutlined />}
                        onClick={handleReset}
                        className="h-8 px-4 bg-[#1f2937]/40 border border-gray-700 text-gray-300 rounded hover:!text-white hover:!border-gray-500 text-xs font-medium"
                    >
                        Đặt lại
                    </Button>
                    <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        htmlType="submit"
                        className="h-8 px-4 bg-[#2563eb] hover:bg-blue-500 border-none text-white rounded text-xs font-medium flex items-center gap-1"
                    >
                        Tìm kiếm
                    </Button>
                </Col>
            </Row>
        </Form>
    );
};