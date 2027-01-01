import type { Education } from '../types/background';

export const education: readonly Education[] = [
  {
    id: 'primary',
    qualification: 'Sample degree programme',
    field: 'Example field · Computing and data systems',
    institution: 'Example university',
    location: 'Sample location',
    startYear: 2023,
    endYear: 2027,
    information: 'Use this space to describe the academic programme, relevant coursework and areas of study.',
  },
  {
    id: 'secondary',
    qualification: 'Sample higher secondary programme',
    field: 'Example field · Science and mathematics',
    institution: 'Example school',
    startYear: 2021,
    endYear: 2023,
  },
  {
    id: 'earlier',
    qualification: 'Sample secondary programme',
    institution: 'Example school',
    endYear: 2021,
  },
];
