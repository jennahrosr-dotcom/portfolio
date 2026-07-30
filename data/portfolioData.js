export const projectsData = [
  {
    title: "Automated VAPT Report Generator",
    tag: "Enterprise Case Study @ AppFuxion",
    image: "/vapt.jpg",
    isCenterpiece: true,
    tech: ["Python", "Jinja2", "JSON", "JavaScript", "PPTX"],
    problem:
      "Security auditors spent up to 2 hours manually copying vulnerability scan findings (CSV/XML) into client presentation decks and compliance PDF reports.",
    solution:
      "Engineered an automated end-to-end Python parsing and templating engine that converts structured scan datasets directly into presentation-ready PowerPoint slides and HTML/PDF reports.",
    contributions: [
      "Designed UI/UX reporting layouts and structured template schemas in Figma.",
      "Refactored manual JavaScript reporting routines into a Python automated processing engine.",
      "Engineered XML/CSV parsing logic with custom pagination and dynamic screenshot placement.",
      "Automated slide deck rendering, standardizing report formatting across auditor teams.",
    ],
    impact: "Reduced manual report preparation time from ~2 hours down to under 2 minutes per assessment.",
    isPrivate: true,
    github: "#",
    featured: true,
  },
  {
    title: "LifeSaver Hub: Blood Donation System",
    tag: "Award Winner @ IEEE SCORED 2025",
    image: "/lifesaver.jpg",
    isCenterpiece: false,
    tech: ["PHP (Laravel)", "MySQL", "Hostinger", "Tailwind CSS"],
    problem:
      "UiTM Jasin donor campaigns experienced low participation due to tedious manual health screening and lack of timely donation reminders.",
    solution:
      "Built a full-stack donor management system featuring dynamic pre-screening eligibility checks, gamified milestone badges, and automated email notifications.",
    contributions: [
      "Designed user-centered donor dashboard and interactive eligibility form.",
      "Integrated multi-trigger mail gateway for automated campaign notifications.",
    ],
    impact: "Awarded High Impact Project Award during Final Year Project Exhibition and published in IEEE SCORED 2025.",
    isPrivate: false,
    github: "https://github.com/jennahrosr-dotcom/lifesaver-hub",
    featured: true,
  },
  {
    title: "Discover Melaka Tourism App",
    tag: "Cross-Platform Mobile App",
    image: "/melaka.jpg",
    isCenterpiece: false,
    tech: ["Flutter", "Dart", "Figma", "Android Studio"],
    problem:
      "Visitors lacked a unified mobile interface to discover local cultural festivals, bookmark venues, and filter real-time events.",
    solution:
      "Created complete interactive Figma prototypes and implemented a cross-platform Flutter application for Android and iOS.",
    contributions: [
      "Architected interactive Figma UI flows and mobile wireframes.",
      "Built Flutter event listing screens and bookmark state persistence.",
    ],
    impact: "Delivered responsive cross-platform UI with zero layout shift.",
    isPrivate: true,
    github: "#",
    featured: false,
  },
];

export const groupedSkills = {
  Frontend: ["React", "Next.js", "JavaScript", "HTML5/CSS3", "Tailwind CSS", "AngularJS"],
  Backend: ["Python", "Java Spring Boot", "PHP (Laravel)", "Node.js", "REST APIs"],
  Databases: ["PostgreSQL", "MySQL", "phpMyAdmin"],
  ToolsDesign: ["Git / GitLab", "Figma (UI/UX)", "Docker", "AWS S3", "VS Code"],
};

export const technicalHighlights = [
  "Python Workflow Automation & Data Engine Pipelines",
  "React / Next.js Modern Frontend Development",
  "Automated XML/CSV Processing & PPTX/PDF Generation",
  "UI/UX Design Systems, Wireframing & Prototyping (Figma)",
  "Agile Workflows with Git & GitLab Enterprise Repositories",
];

export const experienceData = [
  {
    role: "UI/UX Designer & Software Developer",
    company: "AppFuxion Consulting Sdn Bhd",
    period: "May 2026 - Present",
    highlights: [
      "Contributed to AGIS (Advanced Generative Intelligent System), an AI-powered enterprise knowledge management platform.",
      "Redesigned compliance dashboards and simplified complex data-heavy interfaces using user-centered design principles.",
      "Built an automated VAPT Report Generator transforming security scan data into branded HTML, PDF, and PowerPoint deliverables using Jinja2 and JSON templates.",
      "Created reusable Figma UI component libraries to maintain visual consistency across software modules.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "iMocha Sdn. Bhd.",
    period: "Sep 2025 - Feb 2026",
    highlights: [
      "Contributed to Yayasan Hijrah Selangor Loan Management System (YHSLMS) using Java Spring Boot, AngularJS, and PostgreSQL in an Agile environment.",
      "Implemented secure user signup featuring Google reCAPTCHA, PDPA compliance notices, and loan cancellation logic.",
      "Engineered password reset routines with automated bilingual notifications via WhatsApp Business API.",
    ],
  },
];