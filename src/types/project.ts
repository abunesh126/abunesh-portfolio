export type ProjectScreenshot = {
  src?: string;
  alt: string;
  caption: string;
};

export type CaseStudy = {
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  screenshots: readonly ProjectScreenshot[];
  results: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: number;
  description: string;
  coverImage?: string;
  imageAlt: string;
  technologies: readonly string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  caseStudy?: CaseStudy;
};
