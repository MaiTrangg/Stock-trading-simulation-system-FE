'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function ResponsiveWrapper({ children }: { children: React.ReactNode }) {
    const setIsMobile = useAppStore((state) => state.setIsMobile);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768); // Dưới 768px kích hoạt chế độ Mobile
        };

        handleResize(); // Chạy kiểm tra lần đầu khi mount
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [setIsMobile]);

    return <>{children}</>;
}