import type { ReactNode } from "react";
import { headers } from "next/headers";
import { defaultLocale, isAppLocale } from "@/i18n/config";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const localeHeader = headers().get("x-locale");
  const lang =
    localeHeader && isAppLocale(localeHeader) ? localeHeader : defaultLocale;

  return (
    <html lang={lang} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
