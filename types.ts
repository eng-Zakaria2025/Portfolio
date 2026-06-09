export interface PersonalInfo {
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  bioAr: string;
  bioEn: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  locationAr: string;
  locationEn: string;
  avatarUrl?: string;
}

export interface Skill {
  id: string;
  name: string; // Dynamic enough for both
  categoryAr: string;
  categoryEn: string;
  level: number; // 1-5
}

export interface Project {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  techStack: string[];
  categoryAr: string;
  categoryEn: string;
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
}

export interface Education {
  id: string;
  degreeAr: string;
  degreeEn: string;
  schoolAr: string;
  schoolEn: string;
  year: string;
  detailsAr: string;
  detailsEn: string;
}

export interface Experience {
  id: string;
  roleAr: string;
  roleEn: string;
  companyAr: string;
  companyEn: string;
  period: string; // e.g. "2024 - 2025"
  detailsAr: string;
  detailsEn: string;
}

export interface Certification {
  id: string;
  nameAr: string;
  nameEn: string;
  issuerAr: string;
  issuerEn: string;
  year: string;
  credentialUrl?: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  skills: Skill[];
  projects: Project[];
  education: Education[];
  experience: Experience[];
  certifications: Certification[];
  theme: 'tech-dark' | 'swiss-light' | 'neo-brutal' | 'neon-terminal';
}
