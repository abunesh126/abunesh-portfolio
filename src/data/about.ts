import { BookOpenCheck, GraduationCap, Lightbulb, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const aboutContent = {
  name: 'Abunesh R P',
  titleFirstLine: 'Build your',
  titleSecondLine: 'own path.',
  roles: ['AI & Data Science', 'Software Development'],
  introduction:
    "I'm pursuing a B.Tech in Artificial Intelligence and Data Science, with a strong interest in software engineering, artificial intelligence and full-stack development.",
  journey:
    'I build practical digital solutions by combining intelligent systems, thoughtful interfaces and modern software technologies. My work explores the intersection of engineering, creativity and real-world problem-solving.',
  outlook:
    'Driven by curiosity and continuous learning, I believe in building meaningful products, embracing challenges and creating my own path.',
  technicalPractice:
    'I use Python, JavaScript and TypeScript across React interfaces and Node.js, Flask and FastAPI backends. For HydroWatch, I worked with LSTM models and PostgreSQL to monitor water quality. In RARE, I used embeddings and Qdrant vector search to match résumés to roles.',
};

type Achievement = {
  category: string;
  title: string;
  event: string;
  year: string;
  description: string;
  icon: LucideIcon;
};

export const achievements: Achievement[] = [
  {
    category: 'Research',
    title: 'DOVE — Deaf Over Voice Engine',
    event: 'NCCI',
    year: '2026',
    description: 'Research paper accepted.',
    icon: BookOpenCheck,
  },
  {
    category: 'Innovation',
    title: 'Micro-Doppler Target Classification',
    event: 'Smart India Hackathon',
    year: '2024',
    description: 'Project participation.',
    icon: Lightbulb,
  },
  {
    category: 'Leadership',
    title: 'FISH — Focus-intense Student Habitation',
    event: 'SNS App-thon',
    year: '2026',
    description: 'Team leader.',
    icon: Users,
  },
];

export const professionalLearning = {
  title: 'NPTEL certifications and technical learning',
  description: 'Continuous learning',
  icon: GraduationCap,
};
