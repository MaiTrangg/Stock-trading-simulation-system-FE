
"use client";

import React, { useId, useMemo } from "react";

interface MiniChartProps {
    color?: string;
    data?: number[];
    width?: number;
    height?: number;
    basePrice?: number;
}

export const MiniChart = React.memo(
    ({
         color = "#22c55e",
         data = [],
         width = 120,
         height = 50,
     }: MiniChartProps) => {
        const uniqueId = useId();
        const padding  = 2;

        // 1. Lọc giá trị <= 0 / NaN, rồi lọc giá trùng liền kề
        const filteredData = useMemo(() => {
            if (!data || data.length === 0) return [];

            const validData = data.filter((v) => Number.isFinite(v) && v > 0);
            if (validData.length === 0) return [];

            const result: number[] = [validData[0]];
            for (let i = 1; i < validData.length; i++) {
                if (validData[i] !== validData[i - 1]) result.push(validData[i]);
            }

            if (result.length === 1) result.push(result[0]);
            return result;
        }, [data]);

        // 2. Cực trị — luôn chạy, không early return trước hook này
        const { min, max } = useMemo(() => {
            if (filteredData.length < 2) return { min: 0, max: 0 };
            return {
                min: Math.min(...filteredData),
                max: Math.max(...filteredData),
            };
        }, [filteredData]);

        // 3. Tọa độ SVG
        const points = useMemo(() => {
            if (filteredData.length < 2) return [];
            const range      = max - min || min * 0.01 || 1;
            const verticalPad = range * 0.1;
            const yMin       = min - verticalPad;
            const yRange     = range + verticalPad * 2;

            return filteredData.map((value, index) => ({
                x:
                    (index / (filteredData.length - 1)) * (width - padding * 2) +
                    padding,
                y:
                    height -
                    ((value - yMin) / yRange) * (height - padding * 2) -
                    padding,
            }));
        }, [filteredData, width, height, min, max]);

        // 4. BIẾN ĐỔI TOẠ ĐỘ THÀNH ĐƯỜNG CONG SMOOTH BEZIER (ĐÃ CẬP NHẬT)
        const line = useMemo(() => {
            if (points.length < 2) return "";

            let path = `M ${points[0].x} ${points[0].y}`;

            // Hệ số làm mượt (0.15 - 0.2 là đẹp nhất, mượt tự nhiên không bị méo lệch đỉnh)
            const smoothing = 0.18;

            for (let i = 0; i < points.length - 1; i++) {
                const p0 = points[i - 1] || points[i];
                const p1 = points[i];
                const p2 = points[i + 1];
                const p3 = points[i + 2] || p2;

                // Tính điểm điều hướng bên trái cho điểm đích
                const cp1X = p1.x + (p2.x - p0.x) * smoothing;
                const cp1Y = p1.y + (p2.y - p0.y) * smoothing;

                // Tính điểm điều hướng bên phải cho điểm đích
                const cp2X = p2.x - (p3.x - p1.x) * smoothing;
                const cp2Y = p2.y - (p3.y - p1.y) * smoothing;

                // Vẽ lệnh Bezier bậc ba C cp1X cp1Y, cp2X cp2Y, p2.x p2.y
                path += ` C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${p2.x} ${p2.y}`;
            }

            return path;
        }, [points]);

        // 5. Vùng gradient fill ăn theo đường cong mượt mới
        const area = useMemo(() => {
            if (!line || points.length === 0) return "";
            return `${line} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;
        }, [line, points, height]);

        // ── Early return SAU tất cả hooks ──
        if (filteredData.length < 2) return null;

        return (
            <svg
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                className="overflow-visible"
            >
                <defs>
                    <linearGradient id={`grad-${uniqueId}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%"   stopColor={color} stopOpacity="0.22" />
                        <stop offset="100%" stopColor={color} stopOpacity="0"    />
                    </linearGradient>
                </defs>

                <path
                    d={area}
                    fill={`url(#grad-${uniqueId})`}
                    className="transition-all duration-300 ease-in-out"
                />
                <path
                    d={line}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-all duration-300 ease-in-out"
                />
            </svg>
        );
    },

    // Custom areEqual: so sánh toàn bộ mảng
    (prev, next) => {
        if (prev.color  !== next.color)  return false;
        if (prev.width  !== next.width)  return false;
        if (prev.height !== next.height) return false;
        const a = prev.data ?? [];
        const b = next.data ?? [];
        if (a.length !== b.length) return false;
        return a.every((v, i) => v === b[i]);
    }
);

MiniChart.displayName = "MiniChart";
