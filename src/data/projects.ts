import type { Fact } from './profile';

export type Status = 'Built' | 'Partly built' | 'Planned';

export type Project = {
  slug: string;
  name: string;
  status: Status;
  summary: string;
  stack: string[];
  built: string[];
  planned: string[];
};

export const projects: Project[] = [
  {
    slug: 'ledgerlabs',
    name: 'LedgerLabs',
    status: 'Partly built',
    summary: 'A digital banking demo: a tested read-only API and an account dashboard. The live site runs on demo data.',
    stack: ['Java 21', 'Spring Boot', 'React 19', 'TypeScript', 'GitHub Actions'],
    built: [
      'Read-only API for account summary, transaction list with type filter, and single transaction',
      'Responsive dashboard with balance, money in and out, and activity filter',
      '10 API tests and 2 dashboard tests',
      'Separate automated checks for the API and the dashboard',
      'Published dashboard running on demo data',
    ],
    planned: [
      'PostgreSQL instead of fixed sample data',
      'Login and customer sessions',
      'Transfers; the Send and Add money buttons do nothing yet',
      'Docker Compose',
      'Two API copies behind an Nginx load balancer',
      'Monitoring',
    ],
  },
  {
    slug: 'trading-workstation',
    name: 'Trading workstation',
    status: 'Planned',
    summary: 'A side project: a practice trading screen driven by simulated prices. Designed, not built yet.',
    stack: ['Angular 21', 'TypeScript'],
    built: ['Starter application and an empty market watch component'],
    planned: [
      'Watchlist of made-up tickers with simulated prices',
      'Price chart',
      'Order ticket for market and limit orders',
      'Positions with profit and loss',
      'Unit, browser and accessibility tests',
    ],
  },
];

export type LiveSite = { name: string; url: string; code?: string; about: string; role: Fact; points: string[] };

export const liveSites: LiveSite[] = [
  {
    name: 'Carrollton Periodontics',
    url: 'https://www.carrolltonperio.com/',
    code: 'https://github.com/AnujModi/dr-kadri-website',
    about: 'Website for a dental practice in Carrollton, Georgia. React, TypeScript, Vite and Tailwind CSS.',
    role: 'I designed and built this site from scratch as its only developer.',
    points: [
      'Pages for treatments, the doctors and the team, with menus that work from small phones to wide screens',
      'A dental implant presentation with 37 video chapters, education in English and Spanish, and a consultation mode',
      'Dialogs that work by keyboard and return focus when they close',
      'Unit tests, and browser tests that click every main menu link at six screen widths, run on every change',
    ],
  },
  {
    name: 'Government Medical College, Bhavnagar',
    url: 'https://gmcbhavnagar.edu.in/',
    about: 'Website for a government medical college in Gujarat, India.',
    role: 'I built the college website from scratch in 2017 as its only developer, while at Auromeera Technometrix. The college has kept updating it since.',
    points: [
      'Integrated Moodle, an open source learning platform, with the site',
      'Set up student accounts and login, homework, exams and lecture management',
    ],
  },
];

export const demos = [
  { name: 'Copperladle Kitchen', kind: 'Restaurant template', url: '/demos/restaurant/', about: 'Menu, catering enquiry form and contact details.' },
  { name: 'Quillbend Driving School', kind: 'Driving school template', url: '/demos/driving-school/', about: 'Packages with tax worked out, booking form and contact details.' },
];
