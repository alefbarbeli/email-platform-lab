import { type Campaign } from '../types';

export const campaigns: Campaign[] = [
  {
    id: 'cmp_001',
    name: 'Lifecycle Reboot Week 14',
    subject: 'Finish the warmup flow',
    owner: 'Ashley',
    status: 'Draft',
    previewUrl: 'http://localhost:4178/newsletter.html',
    qaPassed: false,
    lastUpdated: '2026-02-15T14:00:00Z'
  },
  {
    id: 'cmp_002',
    name: 'Security OTP Save',
    subject: 'Reset confirmation OTP',
    owner: 'Miguel',
    status: 'In Review',
    previewUrl: 'http://localhost:4178/transactional-reset.html',
    qaPassed: true,
    lastUpdated: '2026-02-18T18:42:00Z'
  },
  {
    id: 'cmp_003',
    name: 'Dark Mode Launch',
    subject: 'A/B test safe colors',
    owner: 'Priya',
    status: 'Approved',
    previewUrl: 'http://localhost:4178/darkmode-strategies.html',
    qaPassed: true,
    lastUpdated: '2026-02-12T10:22:00Z'
  }
];
