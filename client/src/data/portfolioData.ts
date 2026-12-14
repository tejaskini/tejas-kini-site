export type Availability = 'open' | 'casual' | 'available' | 'busy' | 'hidden';

export interface ProfileData {
  _id?: string;
  name?: string;
  headline?: string;
  bio?: string;
  photoUrl?: string;
  resumeUrl?: string;
  email?: string;
  phone?: string;
  location?: string;
  availability?: Availability;
  socials?: Record<string, string | undefined>;
}

export interface ProjectData {
  _id: string;
  slug: string;
  title: string;
  summary?: string;
  description?: string;
  coverImage?: string;
  techStack?: string[];
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
}

export interface ExperienceData {
  _id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface SkillData {
  _id: string;
  name: string;
  category?: string;
  level?: number;
}

export interface CertificateData {
  _id: string;
  title: string;
  category: string;
  issuer: string;
  issueDate?: string;
  fileUrl?: string;
  credentialUrl?: string;
  description?: string;
}

export interface BlogData {
  _id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  tags?: string[];
  publishedAt?: string;
}

export const navigation = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Certifications', href: '/#certificates' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
] as const;

export const skillGroupLabels = [
  'Languages',
  'Backend',
  'Databases',
  'Cloud/DevOps',
  'Tools',
] as const;
