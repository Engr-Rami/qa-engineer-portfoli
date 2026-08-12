import type { SiteContent } from "../types";

export const en: SiteContent = {
  meta: {
    title:
      "Rami Al-Dhaifani | Senior Software Quality Assurance Engineer | QA Lead | Test Manager",
    description:
      "Rami Al-Dhaifani is a QA & SQA Engineer specializing in software testing, test automation, API testing, AI testing, Selenium, Playwright, and quality assurance.",
  },
  nav: [
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Portfolio", href: "/#portfolio" },
    { label: "Contact", href: "/#contact" },
  ],
  header: {
    logo: "Rami Al-Dhaifani",
    bookCall: "Book a call",
    lightMode: "Light mode",
    darkMode: "Dark mode",
  },
  hero: {
    badge: "Senior QA Engineer · QA Lead · Test Manager",
    headlinePrimary: "QA Engineering",
    headlineAccent: "You Can Trust",
    summary:
      "Over 10 years delivering quality for government, banking, fintech, eCommerce, AI, SaaS, and enterprise platforms — through structured testing, automation, and QA leadership.",
    bookConsultation: "Book a Consultation",
    downloadCv: "Download CV",
    stats: [
      { value: "10+ Years", label: "QA & Testing Experience" },
      { value: "10+ Projects", label: "Major Platforms & Products" },
      { value: "4+ Team Members", label: "Team Leadership" },
      { value: "4 Industries", label: "Banking, Government, AI & eCommerce" },
    ],
    terminal: {
      title: "qa-suite",
      suites: [
        { name: "login_flow.spec", status: "PASS" },
        { name: "payment_gateway.spec", status: "PASS" },
        { name: "api_regression.spec", status: "PASS" },
        { name: "load_10k_users.spec", status: "PASS" },
        { name: "security_scan.spec", status: "PASS" },
      ],
      footer: "5 suites · 100% passed · 0 defects shipped",
    },
  },
  services: {
    title: "One-Time QA Packages",
    subtitle:
      "Focused deliverables for startups, product teams, and business owners who need expert QA without a long-term commitment.",
    bookNow: "Book now",
    packages: [
      {
        id: "manual-testing",
        title: "Manual Testing Session",
        description:
          "Comprehensive manual testing covering functional flows, usability, and detailed bug reports.",
        price: "From $180",
        timeframe: "1–2 business days",
        features: [
          "Functional & regression testing",
          "Usability review",
          "Detailed bug reports with steps",
          "Priority & severity classification",
          "Test summary report",
        ],
      },
      {
        id: "test-plan",
        title: "Test Plan & Test Case Creation",
        description:
          "Full test strategy documentation aligned with your product requirements and release goals.",
        price: "From $350",
        timeframe: "3–5 business days",
        features: [
          "Test strategy & scope definition",
          "Test case design & traceability",
          "Risk-based testing approach",
          "Entry & exit criteria",
          "Ready-to-execute test documentation",
        ],
      },
      {
        id: "automation-audit",
        title: "Automation Audit / Selenium Setup",
        description:
          "Review existing automation or build a solid Selenium foundation for your web application.",
        price: "From $450",
        timeframe: "5–7 business days",
        features: [
          "Automation framework review",
          "Selenium script development",
          "Best practices recommendations",
          "CI integration guidance",
          "Handover documentation",
        ],
      },
      {
        id: "bug-rca",
        title: "Bug Report & Root Cause Analysis",
        description:
          "In-depth analysis of critical production or staging issues with actionable remediation steps.",
        price: "From $120",
        timeframe: "Per critical issue",
        features: [
          "Reproduction & environment analysis",
          "Root cause investigation",
          "Impact assessment",
          "Fix validation steps",
          "Prevention recommendations",
        ],
      },
      {
        id: "api-db",
        title: "API & Database (SQL) Testing",
        description:
          "Validate backend integrations, API contracts, and data integrity across your stack.",
        price: "From $280",
        timeframe: "2–4 business days",
        features: [
          "API endpoint validation",
          "Postman collection setup",
          "SQL query & data integrity checks",
          "Error handling verification",
          "Test results documentation",
        ],
      },
      {
        id: "uat",
        title: "UAT Management & Runbooks",
        description:
          "Structured UAT planning, execution support, and runbooks for stakeholder sign-off.",
        price: "From $550",
        timeframe: "1–2 weeks",
        features: [
          "UAT plan & schedule",
          "Stakeholder runbooks",
          "Test execution coordination",
          "Defect triage support",
          "Sign-off documentation",
        ],
      },
    ],
  },
  retainer: {
    title: "Retainer Packages",
    subtitle:
      "Ongoing QA support for companies that need consistent quality coverage month after month.",
    getStarted: "Get Started",
    bestValue: "Best value",
    packages: [
      {
        id: "monthly",
        title: "QA Retainer (Monthly)",
        price: "$1,800",
        period: "/ month",
        description:
          "Dedicated QA support with flexible hours for active product teams.",
        features: [
          "Up to 40 hours per month",
          "Weekly testing cycles",
          "Priority bug triage",
          "Regression & smoke testing",
          "Slack / Email support",
          "Monthly QA summary report",
        ],
      },
      {
        id: "quarterly",
        title: "QA Retainer (Quarterly)",
        price: "$4,800",
        period: "/ quarter",
        description:
          "Same ongoing support with a quarterly commitment and built-in savings.",
        highlighted: true,
        features: [
          "Up to 120 hours per quarter",
          "Weekly testing cycles",
          "Priority bug triage & documentation",
          "Test plan maintenance",
          "Slack / Email / call support",
          "Quarterly QA health review",
        ],
      },
    ],
  },
  hireMe: {
    title: "Hire Me",
    subtitle:
      "Looking for a Senior QA Engineer, QA Lead, or Test Manager on a full-time or long-term contract basis?",
    contactForHiring: "Contact for Hiring",
    options: [
      {
        id: "fulltime",
        title: "Full-time Employment",
        description:
          "Dedicated QA leadership or senior IC role embedded in your team.",
        price: "Monthly salary: negotiable (market range)",
        locations: ["Remote", "Hybrid", "On-site: Riyadh", "On-site: Cairo"],
      },
      {
        id: "contract-3",
        title: "Contract — 3 Months",
        description:
          "Short-term engagement for release cycles, QA setup, or team transition.",
        price: "From $4,500 / month",
        locations: ["Remote", "Hybrid", "On-site: Riyadh", "On-site: Cairo"],
      },
      {
        id: "contract-6",
        title: "Contract — 6 Months",
        description:
          "Mid-term QA leadership with process improvement and team mentoring.",
        price: "From $4,200 / month",
        locations: ["Remote", "Hybrid", "On-site: Riyadh", "On-site: Cairo"],
      },
      {
        id: "contract-12",
        title: "Contract — 12 Months",
        description:
          "Long-term QA partnership with strategic test management and delivery oversight.",
        price: "From $3,900 / month",
        locations: ["Remote", "Hybrid", "On-site: Riyadh", "On-site: Cairo"],
      },
    ],
  },
  howItWorks: {
    title: "How It Works",
    subtitle: "A simple, transparent process from first contact to delivered results.",
    steps: [
      {
        title: "Pick a service",
        description:
          "Choose a one-time package, retainer plan, or hiring option that fits your needs.",
      },
      {
        title: "Share details",
        description:
          "Tell me about your product, timeline, and goals via the contact form or a quick call.",
      },
      {
        title: "Get results",
        description:
          "Receive structured testing, documentation, and clear communication throughout delivery.",
      },
    ],
  },
  about: {
    title: "About & Experience",
    subtitle:
      "Over 10 years of QA leadership across government, banking, enterprise, fintech, and freelance engagements.",
    summary: [
      "Senior Software Quality Assurance Engineer with over 10 years of experience delivering high-quality web, mobile, enterprise, ERP, SaaS, eCommerce, and AI-driven applications. Extensive expertise in designing and implementing QA strategies, leading testing activities throughout the Software Development Life Cycle (SDLC), and ensuring software quality through comprehensive manual testing practices.",
      "Proven ability to collaborate with cross-functional Agile teams, mentor QA engineers, improve testing processes, and drive successful product releases. Experienced in leading QA initiatives for banking, government, fintech, eCommerce, AI, and enterprise solutions while consistently reducing production defects and improving software reliability.",
    ],
    experienceTitle: "Professional Experience",
    experience: [
      {
        role: "Senior Software Quality Control Engineer",
        company: "Ministry of Justice",
        location: "Riyadh – Saudi Arabia",
        period: "Sep 2023 – Present",
        highlights: [
          "Led software quality assurance initiatives for mission-critical government systems",
          "Estimated and prepared sprint test planning along with testing workload distribution",
          "Managed resource allocation and assigned sprint testing tasks across team members",
          "Monitored and evaluated the testing team's performance across sprint cycles",
          "Designed and executed comprehensive test cases aligned with business and technical requirements",
          "Developed Selenium automation scripts to streamline and complement manual testing",
          "Compiled sprint test closure reports and led training sessions to upskill team members",
        ],
      },
      {
        role: "Senior Software QA/QC Engineer",
        company: "Saham IT",
        location: "Khobar – Saudi Arabia",
        period: "Sep 2022 – Sep 2023",
        highlights: [
          "Implemented a comprehensive Testing Framework rolled out organization-wide",
          "Managed a distributed team of over 10 members across onsite and offsite locations",
          "Led QA operations for Food Services and eCommerce delivery, including client engagement",
          "Stabilized project delivery through a critical team transition, including reassigning responsibilities after 30% team turnover",
          "Produced monthly and quarterly cost and revenue forecasts to support financial planning",
          "Mentored team members in process adherence, test case development, and productivity",
        ],
      },
      {
        role: "Software Quality Assurance Engineer",
        company: "Upwork",
        location: "Worldwide",
        period: "Jun 2021 – Present",
        highlights: [
          "Performed comprehensive manual testing on mobile and web applications across platforms",
          "Authored and executed detailed test cases in JIRA and Azure DevOps",
          "Identified, documented, and reported defects with clear reproduction steps",
          "Conducted regression testing on new builds to validate bug fixes and stability",
          "Communicated testing progress and results proactively with clients",
        ],
      },
      {
        role: "Software Quality Assurance Engineer — Banque Saudi Fransi (BSF)",
        company: "Kualitatem Inc.",
        location: "Riyadh – Saudi Arabia",
        period: "Jan 2020 – Dec 2022",
        highlights: [
          "Reviewed banking domain requirements and technical design documents for QA feedback",
          "Developed comprehensive test plans, test cases, and scenarios for system and UAT testing",
          "Coordinated testing activities for bilingual (English/Arabic) web and mobile geospatial applications",
          "Conducted performance, load, stress, functional, and full regression testing",
          "Tracked QA metrics such as defect density and unresolved issue counts",
          "Developed UAT runbooks and performed retesting and regression validation",
        ],
      },
      {
        role: "Web Content Manager / Proofreader",
        company: "SaleFinder",
        location: "Riyadh – Saudi Arabia & New Zealand",
        period: "Feb 2019 – Feb 2020",
        highlights: [
          "Led a team of writers and creative professionals delivering content for client websites",
          "Oversaw writing, editing, and proofreading to align with brand guidelines",
          "Developed cross-platform content strategies to maximize engagement and SEO visibility",
        ],
      },
      {
        role: "CSR & QA Analyst",
        company: "LiveAdmins DMCC",
        location: "Dubai – UAE",
        period: "Feb 2016 – Feb 2019",
        highlights: [
          "Refined chat and call monitoring formats against defined quality standards",
          "Compiled and analyzed performance metrics at team and individual levels",
          "Delivered internal and external quality reports for management decision-making",
          "Identified training gaps and initiated programs to improve staff readiness",
        ],
      },
    ],
  },
  skills: {
    title: "Skills & Tools",
    subtitle:
      "Core competencies, tools, and languages used to deliver structured, measurable QA outcomes.",
    competenciesTitle: "Core Competencies",
    toolsTitle: "Tools",
    languagesTitle: "Languages",
    competencies: [
      "Software Quality Assurance",
      "QA Leadership & Test Management",
      "Manual, Functional & Regression Testing",
      "API & Database Testing (SQL)",
      "UAT & Test Case Design",
      "Defect Management",
      "Requirement & Risk Analysis",
      "Agile / Scrum / SDLC / STLC",
    ],
    tools: [
      "Jira",
      "Azure DevOps",
      "TestRail",
      "Zephyr",
      "Kualitee",
      "Postman",
      "Selenium",
      "Trello",
      "ClickUp",
      "Asana",
      "Miro",
    ],
    languages: [
      "Arabic — Native",
      "English — Professional Working Proficiency",
      "Urdu — Limited Working Proficiency",
    ],
  },
  projects: {
    title: "Selected Projects",
    subtitle:
      "Representative platforms and systems delivered across government, banking, fintech, eCommerce, AI, SaaS, and enterprise environments.",
    items: [
      { title: "Ministry of Justice Digital Services" },
      { title: "BSF Digital Banking Services" },
      { title: "Food Delivery Digital Services" },
      { title: "Lightspeed Global Platform" },
      { title: "eCommerce Digital Services" },
      { title: "eCapital Financial Platform" },
      { title: "Governwell Platform" },
      { title: "AI Restaurant Platform" },
      { title: "RunRob AI" },
      { title: "Vizii ERP Solutions" },
      { title: "SaaS Platforms" },
      { title: "Enterprise Government Systems" },
    ],
  },
  achievements: {
    title: "Professional Achievements",
    subtitle:
      "Key outcomes delivered through structured QA leadership, testing, and continuous improvement.",
    items: [
      "Successfully delivered quality assurance activities for government, enterprise, fintech, AI, SaaS, and eCommerce platforms",
      "Led cross-functional QA efforts within Agile environments",
      "Improved release quality by implementing structured testing processes",
      "Reduced production defects through comprehensive regression and risk-based testing",
      "Mentored QA professionals and contributed to QA process improvements",
    ],
  },
  education: {
    title: "Education & Certifications",
    subtitle:
      "Academic background and industry certifications in Agile, Scrum, and software testing.",
    certificationsTitle: "Certifications",
    degrees: [
      {
        degree: "M.Sc. Project Management",
        institution: "The Superior University",
        period: "2021 – 2023",
      },
      {
        degree: "M.Sc. Engineering Management",
        institution: "Riphah International University",
        period: "2019 – 2020",
      },
      {
        degree: "B.Sc. Engineering",
        institution: "University of Engineering and Technology",
        period: "2014 – 2018",
      },
    ],
    certifications: [
      "Scrum Fundamentals",
      "Agile Methodologies",
      "Software Testing Certifications",
      "Professional QA Training",
    ],
  },
  contact: {
    title: "Get in Touch",
    subtitle:
      "Tell me about your product, hiring need, or the QA support you're looking for.",
    name: "Full name",
    phone: "Phone number",
    company: "Company",
    requestType: "Request type",
    requestTypes: [
      { value: "service", label: "Service / Consulting" },
      { value: "retainer", label: "Retainer Package" },
      { value: "hiring", label: "Hiring / Employment" },
      { value: "other", label: "Other" },
    ],
    message: "Message",
    submit: "Submit",
    reviewTitle: "Review your message",
    reviewSubtitle:
      "Please confirm the details below. Gmail will open in a new tab with a prepared message. Choose your Gmail account, review the message, then click Send.",
    confirmSend: "Open & Confirm",
    edit: "Edit",
    sendSuccessTitle: "Gmail ready to send",
    sendSuccess:
      "Gmail should have opened in a new tab with your message prepared. Choose your Gmail account if prompted, review the message, and click Send to complete your submission.",
    gmailBlocked:
      "Your browser blocked the Gmail popup. Use the button below to open Gmail in a new tab, choose your account, review the message, and send.",
    openGmail: "Open Gmail",
    whatsapp: "Chat on WhatsApp",
    directContact: "Direct contact",
    location: "Location",
    locationNote:
      "Available for remote, hybrid, and on-site engagements in Riyadh and Cairo.",
    linkedin: "LinkedIn",
    github: "GitHub",
  },
  footer: {
    tagline:
      "Senior Software Quality Assurance Engineer | QA Lead | Test Manager",
    copyright: "© 2026 Rami Al-Dhaifani. All rights reserved.",
  },
  booking: {
    title: "Book a Service",
    subtitle:
      "Fill in your details and describe what you need. After confirming, Gmail will open so you can send the request directly to Rami.",
    selectedPackage: "Selected Package / Plan",
    generalInquiry: "General inquiry",
    fullName: "Full Name",
    phone: "Phone Number",
    email: "Email",
    requirements: "Requirements",
    requirementsHint: "Describe what you need — scope, goals, timeline, etc.",
    workMethodology: "Work Methodology / Job Details",
    workMethodologyHint:
      "Describe the nature of the task, environment, tools, or workflow.",
    submit: "Submit Request",
    reviewTitle: "Review your request",
    reviewSubtitle:
      "Please confirm the details below. Gmail will open in a new tab with a prepared message. Choose your Gmail account, review the message, then click Send.",
    confirmSend: "Open & Confirm",
    edit: "Edit",
    successTitle: "Gmail ready to send",
    successMessage:
      "Gmail should have opened in a new tab with your request prepared. Choose your Gmail account if prompted, review the message, and click Send to complete your submission.",
    gmailBlocked:
      "Your browser blocked the Gmail popup. Use the button below to open Gmail in a new tab, choose your account, review the message, and send.",
    openGmail: "Open Gmail",
    backHome: "Back to Home",
  },
  splash: {
    welcome: "Welcome",
    status: "Initializing experience…",
    words: [
      "Precision",
      "Intelligence",
      "Quality",
      "Innovation",
      "Excellence",
    ],
  },
};
