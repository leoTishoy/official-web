import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { isAppLocale } from "@/i18n/config";
import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

function getLocaleFromPathname(pathname: string): string {
  const segment = pathname.split("/")[1];
  return isAppLocale(segment) ? segment : routing.defaultLocale;
}

export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request);
  const locale = getLocaleFromPathname(request.nextUrl.pathname);
  response.headers.set("x-locale", locale);
  return response;
}

export const config = {
  matcher: ["/", "/(en|zh|es)/:path*"],
};
