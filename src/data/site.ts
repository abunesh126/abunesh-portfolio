export const profile = {
  initials: 'ARP.',
  name: 'ABUNESH R P',
  role: 'Creative Web Developer',
  headline: 'Designing digital experiences.\nBuilding meaningful products.',
  description: 'I bring thoughtful design and practical engineering together to create digital products that feel clear, useful, and memorable.',
  location: 'Coimbatore, India',
  availability: 'Open to meaningful opportunities',
  email: 'hello@yourdomain.com', // Replace with your preferred public contact email.
  github: 'https://github.com/Abunesh126',
  linkedin: 'https://linkedin.com/in/abunesh-r-p-803677278',
  resumeUrl: '/assets/Abunesh-RP-Resume.pdf',
};

export const capabilities = [
  { number: '01', title: 'UI / UX Design', detail: 'Clear interfaces with thoughtful user journeys.' },
  { number: '02', title: 'Web Development', detail: 'Responsive, accessible and maintainable products.' },
  { number: '03', title: 'AI-powered Products', detail: 'Useful intelligence, connected to real workflows.' },
];

export const featuredProjects = [
  { number: '01', name: 'DOVE', type: 'AI · Accessibility · Research', description: 'A speech-to-Indian-Sign-Language pipeline exploring grammar-aware gloss generation and avatar motion output.', stack: ['Python', 'Whisper', 'NLP', 'FastAPI'], status: 'Research prototype', slug: 'dove' },
  { number: '02', name: 'RARE', type: 'Full-stack · Semantic Search', description: 'A resume analysis and ranking experience combining a web dashboard with vector-based retrieval.', stack: ['React', 'TypeScript', 'Flask', 'Qdrant'], status: 'Project showcase', slug: 'rare' },
  { number: '03', name: 'XFRI', type: 'Machine Learning · Explainability', description: 'An explainable risk-focused ML concept using model insights to make predictions easier to interpret.', stack: ['Python', 'XGBoost', 'SHAP', 'FastAPI'], status: 'Project showcase', slug: 'xfri' },
];

export const socialLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Instagram', href: 'https://instagram.com/' },
  { label: 'X / Twitter', href: 'https://x.com/' },
  { label: 'YouTube', href: 'https://youtube.com/' },
];

export const contactSocialLinks: { label: string; href: string | null }[] = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Instagram', href: null },
  { label: 'X / Twitter', href: null },
  { label: 'YouTube', href: null },
];
