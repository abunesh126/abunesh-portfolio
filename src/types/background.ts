export type ImageAsset = { src: string; alt: string };

export type Education = {
  id: string;
  qualification: string;
  field?: string;
  institution: string;
  location?: string;
  startYear?: number;
  endYear?: number;
  information?: string;
  accomplishments?: readonly string[];
  photo?: ImageAsset;
};

export type SkillCategory = 'Languages' | 'Frontend' | 'Backend' | 'Database' | 'AI & ML' | 'Tools' | 'Design';

export type Skill = {
  id: string;
  name: string;
  category: SkillCategory;
  logo: string;
  description: string;
  capabilities: string;
  concepts: readonly string[];
  applications: string;
  relatedProjectSlugs?: readonly string[];
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  featured?: boolean;
  credentialId?: string;
  verificationUrl?: string;
  thumbnail?: ImageAsset;
  document?: (ImageAsset & { kind: 'image' }) | { kind: 'pdf'; src: string };
};
