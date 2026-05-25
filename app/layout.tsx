import type { Metadata } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YOLO26 浏览器端实时检测 · Real-time Vision AI in Browser",
  description:
    "用 YOLO26n 在浏览器中实时跑目标检测,无后端 · 数据不离开设备。基于 ONNX Runtime Web (WebGPU)。",
  keywords: ["YOLO", "YOLO26", "目标检测", "Object Detection", "ONNX", "WebGPU", "Computer Vision"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning className={`${inter.variable} ${notoSansSC.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
