export interface PersonalInfo {
  name: string;
  role: string;
  badge: string;
  heroHeadline1: string;
  heroHeadline2: string;
  heroHeadlineAccent: string;
  quote?: string;
  ctaGalleryText?: string;
  ctaContactText?: string;
  scrollText?: string;
  whatsapp: string;
  email: string;
  birthDate: string;
  profileImage: string;
  location: string;
  shortBio: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface AboutInfo {
  tagline: string;
  description: string;
  badge?: string;
  title1?: string;
  title2?: string;
  visionSubtitle?: string;
  visionTitle?: string;
  birthDateLabel?: string;
  whatsappLabel?: string;
  galleryTitle?: string;
  cards: {
    num: string;
    title: string;
    desc: string;
  }[];
}

export interface TimelineTexts {
  badge?: string;
  title1?: string;
  title2?: string;
  expTabLabel?: string;
  eduTabLabel?: string;
}

export interface ServicesTexts {
  badge?: string;
  title1?: string;
  title2?: string;
  languagesTitle?: string;
}

export interface CertificatesTexts {
  badge?: string;
  title1?: string;
  title2?: string;
}

export interface ContactTexts {
  badge?: string;
  title1?: string;
  title2?: string;
  emailLabel?: string;
  formTitle?: string;
  formSubtitle?: string;
  formMessageLabel?: string;
  formPlaceholder?: string;
  whatsappBtnText?: string;
  emailBtnText?: string;
  locationLabel?: string;
  socialsLabel?: string;
  backToTopText?: string;
}

export interface NavTexts {
  home?: string;
  about?: string;
  gallery?: string;
  timeline?: string;
  skills?: string;
  certs?: string;
  contact?: string;
  ctaButton?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  mediaType?: "image" | "video";
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  desc: string;
  image: string;
  liveUrl?: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  degree: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  desc: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  items: string[];
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  desc: string;
  features: string[];
  featured?: boolean;
  ctaText: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: string;
  credentialUrl?: string;
}

export interface SocialItem {
  id: string;
  name: string;
  url: string;
}

export interface SocialLinks {
  instagram?: string;
  linkedin?: string;
  tiktok?: string;
  facebook?: string;
  github?: string;
}

export interface SiteMeta {
  brandName: string;
  tagline: string;
  copyrightYear: string;
  copyrightName: string;
  marqueeItems: string[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  stats: StatItem[];
  about: AboutInfo;
  gallery: GalleryItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  services: ServiceItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  pricing: PricingPlan[];
  certificates: CertificateItem[];
  socials: SocialItem[];
  meta: SiteMeta;
  timelineTexts?: TimelineTexts;
  servicesTexts?: ServicesTexts;
  certificatesTexts?: CertificatesTexts;
  contactTexts?: ContactTexts;
  navTexts?: NavTexts;
}
