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

export type SdlcMode = 'traditional' | 'withAI';

export interface SdlcPhaseDetails {
  activity: string;
  tools: string[];
  verify: string;
}

export interface SdlcPhase {
  id: string;
  title: string;
  traditional: SdlcPhaseDetails;
  withAI: SdlcPhaseDetails;
}

export const sdlcModes: Record<SdlcMode, string> = {
  traditional: 'Traditional',
  withAI: 'With AI',
};

export const sdlcPhases: SdlcPhase[] = [
  {
    id: 'requirements',
    title: 'Requirements',
    traditional: {
      activity: 'Read specs and list cases',
      tools: ['docs', 'notes'],
      verify: 'Scope and business rules',
    },
    withAI: {
      activity: 'Draft edge cases and open questions',
      tools: ['Claude'],
      verify: 'Each case against the actual requirement',
    },
  },
  {
    id: 'design',
    title: 'Design',
    traditional: {
      activity: 'Sketch schemas and API contracts',
      tools: ['diagrams', 'docs'],
      verify: 'Data model and failure handling',
    },
    withAI: {
      activity: 'Compare design options and draft contracts',
      tools: ['Claude'],
      verify: 'Trade-offs, security and scalability',
    },
  },
  {
    id: 'development',
    title: 'Development',
    traditional: {
      activity: 'Write services and boilerplate by hand',
      tools: ['VS Code', 'Git'],
      verify: 'Logic and error handling',
    },
    withAI: {
      activity: 'Generate scaffolding and refactor',
      tools: ['Cursor', 'GitHub Copilot'],
      verify: 'Every diff before committing',
    },
  },
  {
    id: 'testing',
    title: 'Testing',
    traditional: {
      activity: 'Write tests and mock data by hand',
      tools: ['Postman', 'test runners'],
      verify: 'Expected behaviour',
    },
    withAI: {
      activity: 'Draft unit tests and mock data',
      tools: ['GitHub Copilot', 'Claude'],
      verify: 'Assertions and missed edge cases',
    },
  },
  {
    id: 'deployment',
    title: 'Deployment',
    traditional: {
      activity: 'Write pipeline and container configs',
      tools: ['Docker', 'Jenkins', 'AWS'],
      verify: 'Environment settings and rollback',
    },
    withAI: {
      activity: 'Draft and review configs',
      tools: ['Claude', 'Docker', 'Jenkins', 'AWS'],
      verify: 'Secrets, permissions and rollback',
    },
  },
  {
    id: 'monitoring-observability',
    title: 'Monitoring & Observability',
    traditional: {
      activity: 'Check dashboards, logs and alerts by hand',
      tools: ['CloudWatch', 'application logs'],
      verify: 'Latency, error rates and resource usage',
    },
    withAI: {
      activity: 'Summarise log patterns and draft alert rules and queries',
      tools: ['Claude', 'CloudWatch'],
      verify: 'Alert thresholds and findings against raw logs',
    },
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    traditional: {
      activity: 'Fix bugs, update dependencies and refactor old code',
      tools: ['VS Code', 'Git'],
      verify: "Fixes work and existing behaviour isn't broken",
    },
    withAI: {
      activity: 'Explain unfamiliar code, suggest fixes and draft regression tests',
      tools: ['Claude', 'Cursor', 'GitHub Copilot'],
      verify: 'Every diff, test results and dependency changes',
    },
  },
];

export const navigation = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'How I Build', href: '/#how-i-build' },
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
