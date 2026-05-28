"use client";
import { Spin } from "antd";

export const LoadingSpin = () => (
    <div className="flex items-center justify-center h-64">
        <Spin size="large" />
    </div>
);
