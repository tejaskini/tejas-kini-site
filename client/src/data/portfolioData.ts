export type Availability = 'open' | 'casual' | 'available' | 'busy' | 'hidden';

export interface TimestampedData {
  createdAt?: string;
  updatedAt?: string;
}

export interface OrderedData extends TimestampedData {
  order?: number;
}

export interface ProfileData extends TimestampedData {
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
  socials?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

export interface ProjectData extends OrderedData {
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

export interface ExperienceData extends OrderedData {
  _id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface SkillData extends OrderedData {
  _id: string;
  name: string;
  category?: string;
  level?: number;
}

export interface CertificateData extends OrderedData {
  _id: string;
  title: string;
  category: string;
  issuer: string;
  issueDate?: string;
  fileUrl?: string;
  credentialUrl?: string;
  description?: string;
}

export interface BlogData extends TimestampedData {
  _id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  tags?: string[];
  published?: boolean;
  publishedAt?: string;
}

export interface MessageData extends TimestampedData {
  _id?: string;
  name: string;
  email: string;
  body: string;
  read?: boolean;
}

export interface PortfolioData {
  profile: ProfileData;
  projects: ProjectData[];
  experience: ExperienceData[];
  skills: SkillData[];
  certificates: CertificateData[];
  blogs: BlogData[];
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
