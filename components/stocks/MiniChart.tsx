
"use client";

import { useId, useRef, useEffect, useState, useMemo } from "react";

interface MiniChartProps {
    color?: string;
    data?: number[];
    width?: number;
    height?: number;
}

export const MiniChart = ({
                              color = "#22c55e",
                              data = [30, 40, 35, 50, 45, 60],
                              width = 120, // Tăng chiều rộng một chút
                              height = 50, // Tăng chiều cao một chút
                          }: MiniChartProps) => {
    const uniqueId = useId(); // Tạo ID duy nhất cho gradient
    const pathRef = useRef<SVGPathElement>(null); // Ref đến đường kẻ
    const [pathLength, setPathLength] = useState(0); // Độ dài của đường kẻ

    if (data.length < 2) return null;

    const padding = 2; // Giảm padding để tận dụng không gian

    const { min, max } = useMemo(() => {
        return {
            min: Math.min(...data),
            max: Math.max(...data),
        };
    }, [data]);

    const range = max - min || 1;

    // Normalize dữ liệu và tạo điểm
    const points = useMemo(() => {
        return data.map((value, index) => {
            const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
            const y = height - ((value - min) / range) * (height - padding * 2) - padding;
            return { x, y };
        });
    }, [data, width, height, min, range, padding]);

    // Tạo smooth path (sử dụng Curve Catmull-Rom)
    const line = useMemo(() => {
        if (points.length < 2) return "";

        let d = `M ${points[0].x} ${points[0].y}`;

        for (let i = 0; i < points.length - 1; i++) {
            const p0 = points[i === 0 ? i : i - 1];
            const p1 = points[i];
            const p2 = points[i + 1];
            const p3 = points[i + 2] || p2;

            const cp1x = p1.x + (p2.x - p0.x) / 6;
            const cp1y = p1.y + (p2.y - p0.y) / 6;
            const cp2x = p2.x - (p3.x - p1.x) / 6;
            const cp2y = p2.y - (p3.y - p1.y) / 6;

            d += ` C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p2.x} ${p2.y}`;
        }

        return d;
    }, [points]);

    const area = useMemo(() => {
        if (!line) return "";
        return `${line} L ${width - padding} ${height} L ${padding} ${height} Z`;
    }, [line, width, height, padding]);

    // Hiệu ứng vẽ đường kẻ bằng useRef và useEffect
    useEffect(() => {
        if (pathRef.current) {
            const length = pathRef.current.getTotalLength();
            setPathLength(length);
        }
    }, [line]);

    return (
        <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="overflow-visible"
        >
            <defs>
                <linearGradient
                    id={`gradient-${uniqueId}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                >
                    <stop
                        offset="0%"
                        stopColor={color}
                        stopOpacity="0.4" // Tăng độ mờ gradient
                    />
                    <stop
                        offset="100%"
                        stopColor={color}
                        stopOpacity="0"
                    />
                </linearGradient>
            </defs>

            {/* Vùng fill */}
            <path
                d={area}
                fill={`url(#gradient-${uniqueId})`}
                className="transition-opacity duration-500"
                style={{ opacity: pathLength > 0 ? 1 : 0 }} // Chỉ hiện fill sau khi vẽ xong
            />

            {/* Line */}
            <path
                ref={pathRef}
                d={line}
                fill="none"
                stroke={color}
                strokeWidth="2" // Giảm độ dày đường kẻ
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLength}
                strokeDashoffset={pathLength}
                className="transition-all duration-1000 ease-out"
                style={{
                    strokeDashoffset: pathLength > 0 ? 0 : pathLength, // Hiệu ứng vẽ
                }}
            />
        </svg>
    );
};