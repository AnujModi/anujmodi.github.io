/**
 * Facts about me. `null` means "not confirmed yet": the page shows a marked gap,
 * and `npm run check:release` refuses to publish until it is filled.
 */
export type Fact = string | null;

export const profile = {
  name: 'Anuj Modi',
  headline: 'I design and build backend systems.',
  intro:
    'Data platforms, distributed services and the architecture behind them. I have worked on online upgrades for more than 100,000 databases, synchronous read replication, and splitting monoliths into services.',
  location: 'Toronto, Canada',
  focus: 'Backend and architecture',
  availability: 'Open to freelance and consulting — websites for local businesses, backend systems',
  email: 'amgsmodi@gmail.com' as Fact,
  github: 'https://github.com/AnujModi',
  linkedin: 'https://www.linkedin.com/in/anujmodi95',
};

export type Job = {
  company: string;
  title: Fact;
  place: string;
  start: Fact;
  end: Fact;
  summary?: Fact;
  points: string[];
};

export const jobs: Job[] = [
  {
    company: 'CIBC',
    title: 'Senior Full Stack Developer',
    place: 'Toronto',
    start: 'Oct 2026',
    end: 'Present',
    summary: 'The details of this role are confidential for now.',
    points: [],
  },
  {
    company: 'Geotab',
    title: 'Senior Developer',
    place: 'Toronto',
    start: 'Oct 2024',
    end: 'Jul 2026',
    points: [
      'Designed and built an online upgrade platform that rolled out schema migrations across more than 100,000 databases on over 4,000 production servers while they stayed online.',
      'Designed and implemented synchronous read replication to scale reads for enterprise database workloads, with failure mode analysis, failover validation and monitoring.',
      'Built a modular partitioning tool supporting range, list and multi-level partitioning, with automated purge workflows.',
      'Led design discussions, architecture reviews and code reviews, and mentored four engineers.',
      'Raised line coverage of owned code from 28% to 73% with a test-first workflow.',
      'Built on-call automation that cut mean time to resolution from more than 13 hours to 2 hours.',
    ],
  },
  {
    company: 'John Deere',
    title: 'Developer',
    place: 'Chicago',
    start: 'Jan 2023',
    end: 'Jan 2024',
    points: [
      'Built services that automated schema migrations and ETL between IBM DB2 and PostgreSQL.',
      'Automated deployment to AWS with Terraform, Liquibase and GitHub Actions, shortening each release cycle by about a week.',
      'Extended a pricing application to use DB2 and PostgreSQL at the same time, with a backend resource lock.',
    ],
  },
  {
    company: 'SMS Assist',
    title: 'Software Development Engineer II',
    place: 'Chicago',
    start: 'Feb 2022',
    end: 'Dec 2022',
    points: [
      'Helped split a monolithic application into microservices with a React front end.',
      'Designed and implemented webhook integrations between internal services and external applications.',
      'Led the live support rotation, and maintained Redis caching and MongoDB persistence.',
    ],
  },
  {
    company: 'CNA Insurance',
    title: 'Software Engineer',
    place: 'Chicago',
    start: 'Jun 2020',
    end: 'Feb 2022',
    points: [
      'Led the migration of a legacy Visual Basic and Sybase billing application to a web application on Kubernetes and Google Cloud.',
      'Helped build an automatic bill payment system covering payments, invoices and transaction records.',
      'Developed scheduled batch services for documents, email and print.',
    ],
  },
];

export const earlierJobs = [
  { company: 'Auromeera Technometrix', title: 'Developer', place: 'Bhavnagar, India', dates: 'Jun 2017 to Dec 2017' },
  { company: 'Ernst & Young', title: 'Developer', place: 'Chennai, India', dates: 'Jul 2016 to Dec 2016' },
];

export const education = [
  { school: 'Roosevelt University, Chicago', degree: 'M.S. in Computer Science', date: 'Dec 2019' },
  { school: 'Birla Institute of Technology and Science, Pilani', degree: 'B.E. in Computer Science', date: 'May 2017' },
];

export const skills = [
  { name: 'System design', items: ['Microservices', 'Domain-driven design', 'SOLID', 'Architecture reviews', 'Failure mode analysis'] },
  { name: 'Data at scale', items: ['PostgreSQL', 'IBM DB2', 'Oracle', 'MySQL', 'MongoDB', 'Redis', 'Replication', 'Partitioning', 'Online migrations'] },
  { name: 'APIs and messaging', items: ['REST', 'gRPC', 'Webhooks', 'Kafka', 'Amazon Kinesis'] },
  { name: 'Cloud and delivery', items: ['AWS', 'Google Cloud', 'Kubernetes', 'Docker', 'Terraform', 'GitLab CI/CD', 'GitHub Actions'] },
  { name: 'Reliability', items: ['Grafana', 'Prometheus', 'Sentry', 'On-call', 'Root cause analysis'] },
  { name: 'Front end', items: ['React', 'TypeScript', 'HTML', 'CSS'] },
];
export const languages = ['Java', 'Python', 'C#', 'SQL', 'TypeScript'];
