import type { ReactNode } from "react";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { defaultLocale, isAppLocale } from "@/i18n/config";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";

// 内联脚本常量 - 必须在页面渲染前立即执行以避免抖动
const FONT_SIZE_INIT_SCRIPT = `
  (function() {
    const DESKTOP_BASE_WIDTH = 1920;
    const MOBILE_BASE_WIDTH = 375;
    const BASE_FONT_SIZE = 16;
    const MOBILE_BREAKPOINT = 768;
    const MIN_FONT_SIZE = 12;
    const MAX_FONT_SIZE = 26;
    
    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }
    
    const width = document.documentElement.clientWidth;
    const isMobile = width <= MOBILE_BREAKPOINT;
    let nextFontSize;
    
    if (isMobile) {
      nextFontSize = (width / MOBILE_BASE_WIDTH) * BASE_FONT_SIZE;
    } else {
      nextFontSize = clamp(
        (width / DESKTOP_BASE_WIDTH) * BASE_FONT_SIZE,
        MIN_FONT_SIZE,
        MAX_FONT_SIZE
      );
    }
    
    document.documentElement.style.fontSize = nextFontSize + 'px';
  })();
`;

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const localeHeader = headers().get("x-locale");
  const lang =
    localeHeader && isAppLocale(localeHeader) ? localeHeader : defaultLocale;

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FONT_SIZE_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
