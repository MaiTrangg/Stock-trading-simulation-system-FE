// export default function AuthLayout({ children }: { children: React.ReactNode }) {
//     return (
//         /* Thêm class auth-scope để kích hoạt các tùy chỉnh trong globals.css */
//         <div className="auth-scope min-h-screen flex items-center justify-center bg-[#0d091b] p-4">
//             <div className="relative group">
//                 {/* Lớp viền phát sáng nhẹ (Glow Effect) */}
//                 <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-[35px] blur-sm"></div>
//
//                 {/* Khung Card chính */}
//                 <div className="relative w-[360px] bg-[#1a162d] rounded-[32px] p-8 md:p-10 border border-white/5 shadow-2xl">
//                     {children}
//                 </div>
//             </div>
//         </div>
//     );
// }

import React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        /* Thêm class auth-scope để kích hoạt các tùy chỉnh trong globals.css */
        <div className="auth-scope min-h-screen flex items-center justify-center bg-[#0d091b] p-4">
            <div className="relative group">
                {/* Lớp viền phát sáng nhẹ (Glow Effect) */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-[35px] blur-sm"></div>

                {/* Khung Card chính */}
                <div className="relative w-[360px] bg-[#1a162d] rounded-[32px] p-8 md:p-10 border border-white/5 shadow-2xl">
                    {children}
                </div>
            </div>
        </div>
    );
}