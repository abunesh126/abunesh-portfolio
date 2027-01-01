import type { Certificate } from '../types/background';

export const certificates: readonly Certificate[] = [
  { id: 'alpha', title: 'Certificate Alpha', issuer: 'Example issuer', date: '2026', category: 'Software', featured: true, document: { kind: 'pdf', src: '/background/sample-certificate.pdf' } },
  { id: 'beta', title: 'Certificate Beta', issuer: 'Example issuer', date: '2026', category: 'Data & AI', featured: true, document: { kind: 'image', src: '/background/sample-certificate.png', alt: 'Sample document placeholder for Certificate Beta' } },
  { id: 'gamma', title: 'Certificate Gamma', issuer: 'Example issuer', date: '2025', category: 'Design', featured: true },
  { id: 'delta', title: 'Certificate Delta', issuer: 'Example issuer', date: '2025', category: 'Software', featured: true },
  { id: 'epsilon', title: 'Certificate Epsilon', issuer: 'Example issuer', date: '2025', category: 'Data & AI' },
  { id: 'zeta', title: 'Certificate Zeta', issuer: 'Example issuer', date: '2024', category: 'Design' },
];
