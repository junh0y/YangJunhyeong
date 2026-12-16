import type { Content } from "./types";

export const ko: Content = {
  meta: {
    title: "양준형 | 프론트엔드 개발자",
    description:
      "React·TypeScript 기반 프론트엔드 개발자 양준형의 포트폴리오입니다. 사내 GenAI 서비스 개발, 디자인 시스템 구축, Laravel 풀스택 개발 경험을 소개합니다.",
  },
  ui: {
    sections: {
      about: "소개",
      experience: "경력사항",
      projects: "프로젝트",
      skills: "스킬",
      education: "교육",
    },
    viewProject: "프로젝트 보기",
    close: "닫기",
    otherLocaleLabel: "English",
    copyright: "All copyright reserved",
  },
  profile: {
    name: "양준형",
    title: "프론트엔드 개발자",
    intro: "React와 TypeScript 기반의 프론트엔드 개발자입니다. 사내 GenAI 서비스를 개발하며 디자인 시스템 구축과 타입 안정성을 고려한 구조 설계를 맡았습니다. Laravel 기반 풀스택 개발과 해외 웹 에이전시·프리랜서로 일한 경험이 있습니다.",
    github: "https://github.com/junh0y",
    linkedin: "https://www.linkedin.com/in/jun-hyeong-yang-95246b126/",
    email: "y.junh0y@gmail.com",
  },
  experiences: [
    {
      company: "페이버릿 미디엄",
      period: "2025.05 - 2026.11",
      role: "프론트엔드 개발자",
      tasks: [
        "GS 칼텍스 사내 GenAI 서비스 프론트엔드 개발",
        "Tailwind CSS 기반 디자인 시스템 구축 및 운영",
        "FastAPI 기반 백엔드 API 개발",
        "GitOps 배포 파이프라인 운영 (Docker, ArgoCD)",
      ],
      stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "FastAPI", "Docker", "ArgoCD"],
      logo: "/logos/FavoriteMedium.png",
      link: "https://www.favoritemedium.com/",
      detail: {
        tabs: [
          {
            label: "AiU",
            role: "프론트엔드 · DevOps",
            stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "FastAPI", "Docker", "ArgoCD"],
            milestones: [
              {
                title: "AiU (사내 GenAI 서비스) 개발 및 배포",
                description: "모바일·데스크탑 프론트엔드 개발 및 운영 서버 배포",
                period: "2025.05 - 2025.06",
              },
              {
                title: "TypeScript 전환",
                description: "JavaScript 코드베이스를 TypeScript로 전환",
                period: "2025.07",
              },
              {
                title: "답변 피드백 기능",
                description: "AI 답변에 대한 사용자 피드백 UI 개발",
                period: "2025.07 - 2025.08",
              },
              {
                title: "음성 입출력 기능 (STT·TTS)",
                description: "음성 입력 텍스트 변환과 답변 음성 재생 기능 개발",
                period: "2025.07 - 2025.08",
              },
              {
                title: "대화 그룹 관리 기능",
                description: "대화를 그룹별로 묶어 관리하는 기능 개발",
                period: "2025.08",
              },
              {
                title: "앱 둘러보기 페이지",
                description: "사용자가 접근 가능한 앱 전체 추천 목록 조회 페이지 개발",
                period: "2025.09 - 2025.10",
              },
              {
                title: "사내 지식 활용 기능",
                description: "contentEditable 기반 입력창에서 사내 지식을 선택 삽입하는 기능 개발",
                period: "2025.10 - 2025.11",
              },
              {
                title: "응답 개인화/역할 기능",
                description: "사용자별 응답 역할 설정 UI 개발 및 역할 생성 프롬프트 관리",
                period: "2025.11",
              },
              {
                title: "버전 2.0 배포",
                description: "API 및 Worker, 어드민 버전 업데이트 · 배포 및 업데이트 사항 관련 프론트엔드 개발",
                period: "2026.03",
              },
              {
                title: "딥 리서치 기능",
                description: "딥 리서치 기능 개발",
                period: "2026.04",
              },
              {
                title: "HTML 뷰어 기능",
                description: "AI가 생성한 HTML 코드 미리보기 기능 개발",
                period: "2026.04",
              },
              {
                title: "사내비서 페이지",
                description: "M365 및 사내 정보 연동한 답변 기능 개발",
                period: "2026.05 - 2026.06",
              },
              {
                title: "AiU 디자인 리뉴얼",
                description: "디자인 개선에 따른 디자인 시스템 개발 및 리뉴얼 적용",
                period: "2026.06 - 2026.07",
              },
              {
                title: "맞춤 응답 기능",
                description: "기존 응답 역할 및 개인화 기능을 맞춤 응답 기능으로 통합",
                period: "2026.08",
              },
              {
                title: "사용자 로그 기능",
                description: "앱 둘러보기 페이지 관련 로그 기능 프론트 · 백엔드 개발",
                period: "2026.09",
              },
            ],
          },
        ],
      },
    },
    {
      company: "Arrow Design",
      period: "2024.08 - 2025.03",
      role: "Software Architect",
      tasks: [
        "PHP (WordPress) 기반 웹사이트 및 커머스 플랫폼 개발",
        "커스텀 WordPress 테마 및 플러그인 개발",
        "MySQL을 활용한 데이터베이스 설계 및 최적화",
      ],
      stack: ["jQuery", "PHP", "WordPress", "WooCommerce", "MySQL"],
      logo: "/logos/ArrowDesign.png",
      link: "https://arrowdesign.ie/",
      detail: {
        tabs: [
          {
            label: "Arrow Design",
            role: "프론트엔드 · 백엔드",
            stack: ["PHP", "WordPress", "WooCommerce", "DIVI", "jQuery", "MySQL"],
            milestones: [
              {
                title: "Smart Sale",
                description: "자동차 및 상품 거래 사이트 기획 및 개발",
                period: "2024.08",
              },
              {
                title: "Precision Kitchens",
                description: "주방 인테리어 업체 웹사이트 UI/UX 설계 및 개발",
                period: "2024.09",
              },
              {
                title: "Decorum",
                description: "페인팅 업체 웹사이트 유지보수",
                period: "2024.09",
              },
              {
                title: "ePosters",
                description: "컨퍼런스·전시 행사 대행 업체 웹사이트 유지보수",
                period: "2024.10",
              },
              {
                title: "Sonia's Holistics Therapies",
                description: "테라피 업체 웹사이트 UI/UX 설계 및 개발",
                period: "2024.10",
              },
              {
                title: "플러그인 - Form",
                description: "커스터마이징 Form 플러그인 UI 설계 및 CRUD 기능 개발",
                period: "2024.11",
              },
              {
                title: "Hibernian Estates",
                description: "부동산 업체 웹사이트 유지보수 및 daft.ie API 연동 매물 목록 구현",
                period: "2024.11",
              },
              {
                title: "RTAI",
                description: "퇴직 교사 협회 사이트 리디자인, PDF 생성·다운로드, 라벨 인쇄 기능 개발",
                period: "2024.11 - 2024.12",
              },
              {
                title: "플러그인 - Custom Support",
                description: "실시간 채팅 상담 플러그인 개발",
                period: "2024.12",
              },
              {
                title: "Gevents",
                description: "이벤트·파티 서비스 업체 웹사이트 UI/UX 설계 및 개발",
                period: "2024.12",
              },
              {
                title: "NTOI",
                description: "영양학 분야 CPD 관리 페이지 유지보수 및 리뉴얼",
                period: "2024.12 - 2025.01",
              },
              {
                title: "Gutters Plus",
                description: "내·외장 인테리어 업체 웹사이트 UI/UX 설계 및 개발",
                period: "2025.01 - 2025.02",
              },
              {
                title: "Agrivetstore",
                description: "농축산 기자재 공급 업체 웹사이트 유지보수",
                period: "2025.02",
              },
              {
                title: "St. Vincent's Hospital Fairview",
                description: "병원 웹사이트 리뉴얼",
                period: "2025.03",
              },
            ],
          },
        ],
      },
    },
    {
      company: "씨티케이",
      period: "2022.04 - 2024.04",
      role: "풀스택 개발자 / 매니저",
      tasks: [
        "CTKCLIP: 화장품 개발 플랫폼 개발 (Laravel)",
        "CTKCLIP ADMIN: 플랫폼 관리자 시스템 개발 (Laravel)",
        "CTKCLIP PARTNER: 파트너 전용 사이트 개발 (Vue.js)",
        "CTK COSMETICS: 본사 홈페이지 개발 (Laravel)",
        "성분 스크리닝 기능 기획 및 개발",
      ],
      stack: ["PHP (Laravel)", "MySQL", "Vue.js", "jQuery", "GSAP", "Docker"],
      logo: "/logos/CTK.png",
      link: "https://www.ctkclip.com/",
      detail: {
        tabs: [
          {
            label: "CTKCLIP",
            role: "프론트엔드 · 백엔드",
            stack: ["PHP (Laravel)", "jQuery", "GSAP", "MySQL"],
            milestones: [
              {
                title: "CTKCLIP 사이트 리뉴얼",
                description: "마이 페이지 · 관심 상품 · FAQ 페이지 개발",
                period: "2022.04 - 2022.06",
              },
              {
                title: "문의 기능 리뉴얼",
                description: "이메일 발송 기능 개발",
                period: "2022.12",
              },
              {
                title: "MOQ1000 (소량생산) 서비스 기능 리뉴얼",
                description: "소량생산 주문 관리 기능 개발",
                period: "2023.01 - 2023.02",
              },
              {
                title: "커스텀툴링 서비스",
                description: "상품 상세 페이지 내 패키지 커스텀 문의 기능 개발",
                period: "2023.03",
              },
              {
                title: "문의 기능 리뉴얼",
                description: "상품 상세 페이지 내 문의 기능 연결 및 재문의 기능 개발",
                period: "2023.04 - 2023.05",
              },
              {
                title: "블로그 페이지",
                description: "상품 관련 홍보 목적 블로그 페이지 개발",
                period: "2023.05 - 2023.06",
              },
              {
                title: "Spotlight On 페이지",
                description: "회사 정보 및 활동 관련 홍보 페이지 개발",
                period: "2023.05",
              },
              {
                title: "서비스 가이드 페이지",
                description: "CTKCLIP 소개 및 사용 가이드 페이지 개발",
                period: "2023.07",
              },
              {
                title: "마케팅 샘플 서비스",
                description: "제형 샘플 개발 관련 문의 페이지 개발",
                period: "2023.08",
              },
              {
                title: "빠른 런칭 서비스",
                description: "상품 상세 페이지 내 제형 색상 표시 기능 개발",
                period: "2023.09 - 2023.10",
              },
              {
                title: "메인 페이지 리뉴얼",
                description: "상품 큐레이션 관련 API 개발",
                period: "2024.01 - 2024.02",
              },
            ],
          },
          {
            label: "CTKCLIP 어드민",
            role: "프론트엔드 · 백엔드",
            stack: ["PHP (Laravel)", "jQuery", "Bootstrap", "MySQL"],
            milestones: [
              {
                title: "CTKCLIP 어드민 사이트 개발",
                description: "사용자 관리, 제품 카테고리 관리, GNB, TNB, 배너, 팝업 기능 개발",
                period: "2022.04 - 2022.06",
              },
              {
                title: "성분 규제 스크리닝 기능",
                description: "외부 API (The Good Face Project)를 연동한 성분 규제 결과 엑셀 다운로드 기능 개발",
                period: "2022.08 - 2022.09",
              },
              {
                title: "MOQ1000 (소량생산) 서비스 관리 기능",
                description: "소량생산 일정 · 아트워크 · 문의 관리 기능 개발",
                period: "2022.10 - 2022.11",
              },
              {
                title: "MOQ1000 (소량생산) 서비스 관리 기능 리뉴얼",
                description: "소량생산 주문 관리 기능 개발",
                period: "2023.01 - 2023.02",
              },
              {
                title: "제형 처방 검토 기능",
                description: "INCI · 규제 코멘트 관리 기능 및 처방 검토 페이지 개발\n파트너 등록 제형 스크리닝 API 개발",
                period: "2023.02 - 2023.04",
              },
              {
                title: "문의 관리 기능 리뉴얼",
                description: "재문의 답변 · 임시 저장 · 이메일 참조 기능 개발",
                period: "2023.04 - 2023.05",
              },
              {
                title: "블로그 관리 기능",
                description: "CTKCLIP 블로그 페이지 관리 기능 개발",
                period: "2023.05 - 2023.06",
              },
              {
                title: "빠른 런칭 서비스 관리 기능",
                description: "제품 상세 페이지 내 제형 색상 관리 기능 개발",
                period: "2023.09 - 2023.10",
              },
              {
                title: "분할 배송 기능",
                description: "샘플 주문 관련 분할/일괄 처리 기능 개발",
                period: "2023.12",
              },
              {
                title: "CTKCLIP 어드민 사이트 리뉴얼",
                description: "메뉴 개편에 따른 레이아웃 및 디자인 시스템 리뉴얼",
                period: "2024.01",
              },
              {
                title: "메인 페이지 관리 기능",
                description: "GNB · 배너 관리 페이지 리뉴얼 및 상품 큐레이션 관리 페이지 개발",
                period: "2024.01 - 2024.02",
              },
            ],
          },
          {
            label: "CTKCLIP 파트너",
            role: "프론트엔드 · 백엔드",
            stack: ["PHP (Laravel)", "Vue.js", "MySQL"],
            milestones: [
              {
                title: "CTKCLIP 파트너 사이트 개발",
                description: "제형 전성분 정보 · 파트너 정보 및 문의 · 등록 제품 관리 기능 개발",
                period: "2023.04",
              },
            ],
          },
          {
            label: "CTK HQ",
            role: "프론트엔드",
            stack: ["PHP (Laravel)", "jQuery", "GSAP"],
            milestones: [
              {
                title: "씨티케이 본사 사이트 개발",
                description: "본사 사이트 소개 페이지 개발 및 GSAP 스크롤 인터랙션 구현",
                period: "2023.07",
              },
            ],
          },
        ],
      },
    },
    {
      company: "이너보틀",
      period: "2019.06 - 2021.06",
      role: "선임 연구원",
      tasks: [
        "화장품 패키지 개발 및 품질 업무 담당",
        "생산 기술 개발 및 공정 확립",
      ],
      stack: ["AutoCAD", "SolidWorks"],
      logo: "/logos/InnerBottle.png",
      link: "https://www.innerbottle.com/",
    },
  ],
  projects: [
    {
      name: "뮤지직",
      period: "2024.12 - 2025.05",
      role: "프론트엔드 개발",
      tasks: [
        "인디 뮤지션 홍보 플랫폼 프론트엔드 개발",
        "메타태그·Open Graph 설정으로 검색 노출 및 SNS 공유 개선",
        "Figma로 UI/UX 설계 및 디자인",
      ],
      stack: ["React", "TypeScript", "Figma"],
      logo: "/logos/Musizic.png",
      link: "https://musizic.com/",
    },
  ],
  skills: [
    { label: "프론트엔드", items: ["React · TypeScript · Tailwind CSS · Vue.js", "jQuery · GSAP · Swiper · Bootstrap"] },
    { label: "백엔드", items: ["PHP · Laravel · FastAPI · MySQL · WordPress"] },
    { label: "배포 · 인프라", items: ["Docker · Kubernetes (OpenLens) · ArgoCD · AWS Code Commit · Git · GitLab"] },
    { label: "협업", items: ["Figma · Jira · Confluence · Slack"] },
    { label: "자격증", items: ["웹디자인개발기능사 (2025)"] },
    {
      label: "언어",
      items: ["한국어 (원어민)", "영어 (중급)"],
      notes: [
        "전시회 고객 응대 (코스모프로프 2019, 2022)",
        "외부 API 관련 이메일 소통",
        "아일랜드 웹 에이전시 근무 (Arrow Design)",
      ],
    },
  ],
  education: [
    {
      school: "KOSMO",
      period: "2021.09 - 2022.03",
      lines: ["한국소프트웨어인재개발원", "풀스택 과정 수료 및 개발 프로젝트 수행"],
      logo: "/logos/KOSMO.png"
    },
    {
      school: "홍익대학교",
      period: "2010.03 - 2017.02",
      lines: [
        "기계시스템디자인공학 (학사)",
        "도예유리 (부전공)",
      ],
      logo: "/logos/HongIk.png"
    },
  ],
};