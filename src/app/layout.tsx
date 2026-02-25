import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "내 혜택 찾기 | 2030 맞춤 정부 보조금 알림",
    description:
        "나에게 딱 맞는 정부 보조금, 지원금을 쉽고 빠르게 찾아보세요. 2030 여성을 위한 맞춤 혜택 큐레이션 서비스.",
    keywords: ["정부보조금", "지원금", "2030여성", "월세지원", "창업지원", "육아지원"],
    icons: {
        icon: "/icon",
        apple: "/apple-icon",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ko">
            <head>
                <link
                    rel="stylesheet"
                    href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
                />
            </head>
            <body className="min-h-screen bg-white">
                <div className="mx-auto max-w-md min-h-screen bg-white relative shadow-[0_0_50px_rgba(0,0,0,0.02)]">
                    {children}
                </div>
            </body>
        </html>
    );
}
