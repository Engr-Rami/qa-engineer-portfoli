export interface NavItem {
  label: string;
  href: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  description: string;
  price: string;
  timeframe: string;
  features: string[];
}

export interface RetainerPackage {
  id: string;
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface HireOption {
  id: string;
  title: string;
  description: string;
  price: string;
  locations: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  description?: string;
  industry?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  header: {
    logo: string;
    bookCall: string;
    lightMode: string;
    darkMode: string;
  };
  hero: {
    headlinePrimary: string;
    headlineAccent: string;
    summary: string;
    bookConsultation: string;
    downloadCv: string;
    stats: StatItem[];
    terminal: {
      title: string;
      suites: { name: string; status: string }[];
      footer: string;
    };
  };
  services: {
    title: string;
    subtitle: string;
    bookNow: string;
    packages: ServicePackage[];
  };
  retainer: {
    title: string;
    subtitle: string;
    getStarted: string;
    bestValue: string;
    packages: RetainerPackage[];
  };
  hireMe: {
    title: string;
    subtitle: string;
    contactForHiring: string;
    options: HireOption[];
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  about: {
    title: string;
    subtitle: string;
    summary: string[];
    experienceTitle: string;
    experience: ExperienceItem[];
  };
  skills: {
    title: string;
    subtitle: string;
    competenciesTitle: string;
    toolsTitle: string;
    languagesTitle: string;
    competencies: string[];
    tools: string[];
    languages: string[];
  };
  projects: {
    title: string;
    subtitle: string;
    items: ProjectItem[];
  };
  achievements: {
    title: string;
    subtitle: string;
    items: string[];
  };
  education: {
    title: string;
    subtitle: string;
    certificationsTitle: string;
    degrees: EducationItem[];
    certifications: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    country: string;
    phone: string;
    company: string;
    requestType: string;
    requestTypes: { value: string; label: string }[];
    message: string;
    submit: string;
    reviewTitle: string;
    reviewSubtitle: string;
    confirmSend: string;
    edit: string;
    sendSuccess: string;
    sendSuccessTitle: string;
    gmailBlocked: string;
    openGmail: string;
    whatsapp: string;
    directContact: string;
    location: string;
    locationNote: string;
    linkedin: string;
    github: string;
  };
  footer: {
    copyright: string;
  };
  booking: {
    title: string;
    subtitle: string;
    selectedPackage: string;
    generalInquiry: string;
    fullName: string;
    country: string;
    phone: string;
    email: string;
    requirements: string;
    requirementsHint: string;
    workMethodology: string;
    workMethodologyHint: string;
    submit: string;
    reviewTitle: string;
    reviewSubtitle: string;
    confirmSend: string;
    edit: string;
    successTitle: string;
    successMessage: string;
    gmailBlocked: string;
    openGmail: string;
    backHome: string;
  };
  splash: {
    welcome: string;
    status: string;
    words: string[];
  };
}
