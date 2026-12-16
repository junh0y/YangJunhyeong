// 배포 도메인이 정해지면 NEXT_PUBLIC_SITE_URL 환경변수에 넣어 주세요 (예: https://example.com)
// Vercel에 배포하면 도메인이 없어도 프로젝트 기본 주소(*.vercel.app)를 사용해요
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
