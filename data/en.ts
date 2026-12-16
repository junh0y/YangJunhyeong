import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Junhyeong Yang | Frontend Developer",
    description:
      "Portfolio of Junhyeong Yang, a frontend developer working with React and TypeScript. Experience in building an in-house GenAI service, design systems, and full-stack development with Laravel.",
  },
  ui: {
    sections: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
    },
    viewProject: "View Project",
    close: "Close",
    otherLocaleLabel: "한국어",
    copyright: "All copyright reserved",
  },
  profile: {
    name: "Junhyeong Yang",
    title: "Frontend Developer",
    intro:
      "Frontend developer working with React and TypeScript. While building an in-house GenAI service, I led design system development and structural design with type safety in mind. I also have experience in full-stack development with Laravel, and in working for an overseas web agency and as a freelancer.",
    github: "https://github.com/junh0y",
    linkedin: "https://www.linkedin.com/in/jun-hyeong-yang-95246b126/",
    email: "y.junh0y@gmail.com",
  },
  experiences: [
    {
      company: "Favorite Medium",
      period: "MAY 2025 - NOV 2026",
      role: "Frontend Developer",
      tasks: [
        "Frontend development for GS Caltex's in-house GenAI service",
        "Built and maintained a Tailwind CSS-based design system",
        "Developed backend APIs with FastAPI",
        "Operated a GitOps deployment pipeline (Docker, ArgoCD)",
      ],
      stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "FastAPI", "Docker", "ArgoCD"],
      logo: "/logos/FavoriteMedium.png",
      link: "https://www.favoritemedium.com/",
      detail: {
        tabs: [
          {
            label: "AiU",
            role: "Frontend · DevOps",
            stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "FastAPI", "Docker", "ArgoCD"],
            milestones: [
              {
                title: "AiU (In-house GenAI Service) Development & Deployment",
                description: "Mobile and desktop frontend development and production server deployment",
                period: "MAY 2025 - JUN 2025",
              },
              {
                title: "TypeScript Migration",
                description: "Migrated the JavaScript codebase to TypeScript",
                period: "JUL 2025",
              },
              {
                title: "Answer Feedback Feature",
                description: "Developed the user feedback UI for AI answers",
                period: "JUL 2025 - AUG 2025",
              },
              {
                title: "Voice Input/Output (STT·TTS)",
                description: "Developed speech-to-text input and text-to-speech playback of answers",
                period: "JUL 2025 - AUG 2025",
              },
              {
                title: "Conversation Group Feature",
                description: "Developed a feature to organize conversations into groups",
                period: "AUG 2025",
              },
              {
                title: "App Exploration Page",
                description: "Developed a page listing all recommended apps the user can access",
                period: "SEP 2025 - OCT 2025",
              },
              {
                title: "Internal Knowledge Feature",
                description: "Developed a feature to select and insert internal knowledge into a contentEditable-based input",
                period: "OCT 2025 - NOV 2025",
              },
              {
                title: "Response Personalization & Role Feature",
                description: "Developed the UI for per-user response role settings and managed role-generation prompts",
                period: "NOV 2025",
              },
              {
                title: "Version 2.0 Release",
                description: "Updated and deployed the API, Worker, and admin versions; frontend development for the release changes",
                period: "MAR 2026",
              },
              {
                title: "Deep Research Feature",
                description: "Developed the Deep Research feature",
                period: "APR 2026",
              },
              {
                title: "HTML Viewer",
                description: "Developed a preview feature for AI-generated HTML code",
                period: "APR 2026",
              },
              {
                title: "Workplace Assistant Page",
                description: "Developed answer features integrated with M365 and internal information",
                period: "MAY 2026 - JUN 2026",
              },
              {
                title: "AiU Design Renewal",
                description: "Built the design system for the design overhaul and applied the renewal",
                period: "JUN 2026 - JUL 2026",
              },
              {
                title: "Custom Response Feature",
                description: "Merged the existing response role and personalization features into a single custom response feature",
                period: "AUG 2026",
              },
              {
                title: "User Logging",
                description: "Developed frontend and backend logging for the App Exploration page",
                period: "SEP 2026",
              },
            ]
          }
        ]
      }
    },
    {
      company: "Arrow Design",
      period: "AUG 2024 - MAR 2025",
      role: "Software Architect",
      tasks: [
        "Developed websites and a commerce platform on PHP (WordPress)",
        "Built custom WordPress themes and plugins",
        "Designed and optimized MySQL databases",
      ],
      stack: ["jQuery", "PHP", "WordPress", "WooCommerce", "MySQL"],
      logo: "/logos/ArrowDesign.png",
      link: "https://arrowdesign.ie/",
      detail: {
        tabs: [
          {
            label: "Arrow Design",
            role: "Frontend · Backend",
            stack: ["PHP", "WordPress", "WooCommerce", "DIVI", "jQuery", "MySQL"],
            milestones: [
              {
                title: "Smart Sale",
                description: "Planned and developed a vehicle and goods trading site",
                period: "AUG 2024",
              },
              {
                title: "Precision Kitchens",
                description: "Designed the UI/UX and developed the website for a kitchen interior company",
                period: "SEP 2024",
              },
              {
                title: "Decorum",
                description: "Website maintenance for a painting company",
                period: "SEP 2024",
              },
              {
                title: "ePosters",
                description: "Website maintenance for a conference and exhibition event agency",
                period: "OCT 2024",
              },
              {
                title: "Sonia's Holistics Therapies",
                description: "Designed the UI/UX and developed the website for a therapy business",
                period: "OCT 2024",
              },
              {
                title: "Plugin - Form",
                description: "Designed the UI and developed CRUD features for a customizable form plugin",
                period: "NOV 2024",
              },
              {
                title: "Hibernian Estates",
                description: "Website maintenance for a real estate agency; implemented property listings via the daft.ie API",
                period: "NOV 2024",
              },
              {
                title: "RTAI",
                description: "Redesigned the retired teachers' association site; developed PDF generation/download and label printing",
                period: "NOV 2024 - DEC 2024",
              },
              {
                title: "Plugin - Custom Support",
                description: "Developed a live chat support plugin",
                period: "DEC 2024",
              },
              {
                title: "Gevents",
                description: "Designed the UI/UX and developed the website for an event and party services company",
                period: "DEC 2024",
              },
              {
                title: "NTOI",
                description: "Maintained and renewed the CPD management pages for the nutrition field",
                period: "DEC 2024 - JAN 2025",
              },
              {
                title: "Gutters Plus",
                description: "Designed the UI/UX and developed the website for an interior and exterior company",
                period: "JAN 2025 - FEB 2025",
              },
              {
                title: "Agrivetstore",
                description: "Website maintenance for an agricultural and livestock supplies company",
                period: "FEB 2025",
              },
              {
                title: "St. Vincent's Hospital Fairview",
                description: "Hospital website renewal",
                period: "MAR 2025",
              },
            ],
          },
        ],
      }
    },
    {
      company: "CTK",
      period: "APR 2022 - APR 2024",
      role: "Full-stack Developer / Manager",
      tasks: [
        "CTKCLIP: cosmetics development platform (Laravel)",
        "CTKCLIP ADMIN: platform admin system (Laravel)",
        "CTKCLIP PARTNER: partner-only site (Vue.js)",
        "CTK COSMETICS: corporate website (Laravel)",
        "Planned and developed an ingredient screening feature",
      ],
      stack: ["PHP (Laravel)", "MySQL", "Vue.js", "jQuery", "GSAP", "Docker"],
      logo: "/logos/CTK.png",
      link: "https://www.ctkclip.com/",
      detail: {
        tabs: [
          {
            label: "CTKCLIP",
            role: "Frontend · Backend",
            stack: ["PHP (Laravel)", "jQuery", "GSAP", "MySQL"],
            milestones: [
              {
                title: "CTKCLIP Site Renewal",
                description: "Developed the My Page, My Clip, and FAQ pages",
                period: "APR 2022 - JUN 2022",
              },
              {
                title: "Inquiry Feature Renewal",
                description: "Developed the email sending feature",
                period: "DEC 2022",
              },
              {
                title: "MOQ1000 (Small-Batch Production) Service Renewal",
                description: "Developed small-batch order management features",
                period: "JAN 2023 - FEB 2023",
              },
              {
                title: "Custom Packaging Service",
                description: "Developed an inquiry feature for the Custom Packaging service on the product detail page",
                period: "MAR 2023",
              },
              {
                title: "Inquiry Feature Renewal",
                description: "Connected the inquiry feature to the product detail page and developed a follow-up inquiry feature",
                period: "APR 2023 - MAY 2023",
              },
              {
                title: "Blog Page",
                description: "Developed a blog page for product promotion",
                period: "MAY 2023 - JUN 2023",
              },
              {
                title: "Spotlight On Page",
                description: "Developed a promotional page about company information and activities",
                period: "MAY 2023",
              },
              {
                title: "Service Guide Page",
                description: "Developed the CTKCLIP introduction and usage guide page",
                period: "JUL 2023",
              },
              {
                title: "Promotional Samples Service",
                description: "Developed an inquiry page for formulation sample development",
                period: "AUG 2023",
              },
              {
                title: "Speed Market Service",
                description: "Developed a feature to display formulation colors on the product detail page",
                period: "SEP 2023 - OCT 2023",
              },
              {
                title: "Main Page Renewal",
                description: "Developed APIs for product curation",
                period: "JAN 2024 - FEB 2024",
              },
            ],
          },
          {
            label: "CTKCLIP Admin",
            role: "Frontend · Backend",
            stack: ["PHP (Laravel)", "jQuery", "Bootstrap", "MySQL"],
            milestones: [
              {
                title: "CTKCLIP Admin Site Development",
                description: "Developed user management, product category management, GNB, TNB, banner, and popup features",
                period: "APR 2022 - JUN 2022",
              },
              {
                title: "Ingredient Regulation Screening",
                description: "Integrated an external API (The Good Face Project) and developed an Excel download for ingredient regulation results",
                period: "AUG 2022 - SEP 2022",
              },
              {
                title: "MOQ1000 (Small-Batch Production) Service Management",
                description: "Developed small-batch schedule, artwork, and inquiry management features",
                period: "OCT 2022 - NOV 2022",
              },
              {
                title: "MOQ1000 (Small-Batch Production) Service Management Renewal",
                description: "Developed small-batch order management features",
                period: "JAN 2023 - FEB 2023",
              },
              {
                title: "Formulation Evaluation Review",
                description:
                  "Developed INCI and regulatory comment management and the formulation review page\nDeveloped a screening API for partner-registered formulations",
                period: "FEB 2023 - APR 2023",
              },
              {
                title: "Inquiry Management Renewal",
                description: "Developed follow-up replies, draft saving, and email CC features",
                period: "APR 2023 - MAY 2023",
              },
              {
                title: "Blog Management",
                description: "Developed management features for the CTKCLIP blog page",
                period: "MAY 2023 - JUN 2023",
              },
              {
                title: "Speed Market Management",
                description: "Developed formulation color management on the product detail page",
                period: "SEP 2023 - OCT 2023",
              },
              {
                title: "Partial Shipment",
                description: "Developed single and partial delivery handling for sample orders",
                period: "DEC 2023",
              },
              {
                title: "CTKCLIP Admin Site Renewal",
                description: "Renewed the layout and design system following the menu restructuring",
                period: "JAN 2024",
              },
              {
                title: "Main Page Management",
                description: "Renewed the GNB and banner management pages and developed the product curation management page",
                period: "JAN 2024 - FEB 2024",
              },
            ],
          },
          {
            label: "CTKCLIP Partner",
            role: "Frontend · Backend",
            stack: ["PHP (Laravel)", "Vue.js", "MySQL"],
            milestones: [
              {
                title: "CTKCLIP Partner Site Development",
                description: "Developed full-ingredient formulation information, partner information and inquiries, and registered product management",
                period: "APR 2023",
              },
            ],
          },
          {
            label: "CTK HQ",
            role: "Frontend",
            stack: ["PHP (Laravel)", "jQuery", "GSAP"],
            milestones: [
              {
                title: "CTK Headquarters Site Development",
                description: "Developed the headquarters introduction pages and implemented GSAP scroll interactions",
                period: "JUL 2023",
              },
            ],
          },
        ],
      }
    },
    {
      company: "Innerbottle",
      period: "JUN 2019 - JUN 2021",
      role: "Senior Researcher",
      tasks: [
        "Cosmetic packaging development and quality management",
        "Production technology development and process establishment",
      ],
      stack: ["AutoCAD", "SolidWorks"],
      logo: "/logos/InnerBottle.png",
      link: "https://www.innerbottle.com/",
    },
  ],
  projects: [
    {
      name: "Musizic",
      period: "DEC 2024 - MAY 2025",
      role: "Frontend Developer",
      tasks: [
        "Frontend development for a promotion platform for indie musicians",
        "Improved search visibility and social sharing with meta tags and Open Graph",
        "Designed UI/UX in Figma",
      ],
      stack: ["React", "TypeScript", "Figma"],
      logo: "/logos/Musizic.png",
      link: "https://musizic.com/",
    },
  ],
  skills: [
    { label: "Frontend", items: ["React · TypeScript · Tailwind CSS · Vue.js", "jQuery · GSAP · Swiper · Bootstrap"] },
    { label: "Backend", items: ["PHP · Laravel · FastAPI · MySQL · WordPress"] },
    { label: "Deployment · Infra", items: ["Docker · Kubernetes (OpenLens) · ArgoCD · AWS Code Commit · Git · GitLab"] },
    { label: "Collaboration", items: ["Figma · Jira · Confluence · Slack"] },
    { label: "Certifications", items: ["Craftsman Web Design Development (2025)"] },
    {
      label: "Languages",
      items: ["Korean (Native)", "English (Intermediate)"],
      notes: [
        "Customer service at trade shows (Cosmoprof 2019, 2022)",
        "Email communication on external API matters",
        "Worked at an Irish web agency (Arrow Design)",
      ],
    },
  ],
  education: [
    {
      school: "KOSMO",
      period: "SEP 2021 - MAR 2022",
      lines: [
        "Korea Software ManPower Organization",
        "Completed a full-stack course and carried out development projects"
      ],
      logo: "/logos/KOSMO.png"
    },
    {
      school: "Hongik University",
      period: "MAR 2010 - FEB 2017",
      lines: [
        "B.S. in Mechanical System Design Engineering",
        "Minor in Ceramic · Glass",
      ],
      logo: "/logos/HongIk.png"
    },
  ],
};