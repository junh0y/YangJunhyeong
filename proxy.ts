import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, locales } from "@/data/locales";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 이미 /ko 또는 /en으로 시작하면 그대로 통과
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return;

  // 브라우저의 첫 번째 선호 언어가 지원 언어면 그 언어, 아니면 기본 언어
  const accept = request.headers.get("accept-language") ?? "";
  const preferred = accept.split(",")[0].split("-")[0].trim().toLowerCase();
  const locale = isLocale(preferred) ? preferred : defaultLocale;

  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // _next, api, 확장자가 있는 파일(favicon, 이미지 등)은 제외
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};