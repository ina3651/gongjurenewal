import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "공주고등학교 | 자율형 공립고 2.0",
    description: "AI·SW 융합 교육과 선진형 교과교실제로 미래를 여는 공주고등학교 공식 홈페이지입니다.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ko">
            <body className="antialiased min-h-screen flex flex-col">
                {children}
                <Footer />
            </body>
        </html>
    );
}
