import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { isAppLocale } from "@/i18n/config";
import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

function getLocaleFromPathname(pathname: string): string {
  const segment = pathname.split("/")[1];
  return isAppLocale(segment) ? segment : routing.defaultLocale;
}

function isMobileDevice(userAgent: string): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    userAgent,
  );
}

export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request);
  const locale = getLocaleFromPathname(request.nextUrl.pathname);
  const userAgent = request.headers.get("user-agent") || "";

  const isMobile = isMobileDevice(userAgent);

  response.headers.set("x-locale", locale);
  response.headers.set("x-is-mobile", isMobile ? "1" : "0");

  return response;
}

/** 与 @ctlsite/i18n 的 locales 保持一致，须为静态字面量供 Next 解析 */
export const config = {
  matcher: ["/", "/(en|zh|es)/:path*"],
};
