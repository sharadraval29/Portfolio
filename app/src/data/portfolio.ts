export interface Profile {
  name: string;
  brand: string;
  role: string;
  headlineTag: string;
  location: string;
  locationFull: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  summary: string;
  languages: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  product: string;
  period: string;
  summary: string;
  metrics: { value: number; suffix: string; label: string; prefix?: string }[];
  highlights: { title: string; detail: string; tag: string }[];
  stack: string[];
}

export type SkillCategory = 'all' | 'core' | 'practices' | 'working' | 'ai';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  iconKey: string;
  accent: string;
  description: string;
}

export type ProjectCategory = 'all' | 'laravel' | 'fullstack' | 'mobile';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  category: Exclude<ProjectCategory, 'all'>;
  accent: string;
  previewType:
    | 'servicebook'
    | 'beauty'
    | 'govexam'
    | 'patient'
    | 'event'
    | 'college'
    | 'whatsapp';
  summary: string;
  stack: string[];
  caseStudyTitle: string;
  caseStudyPoints: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
  note?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
  current?: boolean;
}

export const PROFILE: Profile = {
  name: 'Sharad Raval',
  brand: 'Sharad.Dev',
  role: 'Laravel & PHP Developer · Full Stack',
  headlineTag: 'AHMEDABAD, INDIA · LARAVEL & PHP',
  location: 'Ahmedabad, Gujarat',
  locationFull: 'Ahmedabad, Gujarat 382210, India',
  email: 'sharadraval101@gmail.com',
  phone: '8758443566',
  github: 'https://github.com/sharadraval29',
  linkedin: 'https://www.linkedin.com/in/sharad-raval/',
  resumeUrl: './Sharad_Raval_Resume.pdf',
  summary:
    'I build multi-tenant SaaS platforms, scheduling tools, dashboards, and REST APIs for teams that manage people, visits, and appointments—shipping end-to-end from schema design to dashboard.',
  languages: ['English', 'Hindi', 'Gujarati'],
};

export const ABOUT_PARAGRAPHS = [
  'I’m a developer based in Ahmedabad, Gujarat. Since January 2026, I’ve been building and maintaining a live multi-tenant field-force SaaS platform at EliteEvince Technology where teams track visits, manage recurring tasks, and review performance.',
  'Because multiple client organizations share the same platform, my day-to-day focus blends clean relational modeling, strict role-based access control, query performance, and REST APIs that connect dashboards and third-party services.',
];

export const CORE_STRENGTHS = [
  'Laravel backend architecture & version upgrades',
  'Multi-tenant data isolation & role-based access (RBAC)',
  'Relational MySQL / MariaDB schema & query tuning',
  'RESTful API design & third-party integrations',
  'Workflow-focused admin panels & dashboards',
  'Disciplined Git / GitHub branching workflows',
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'eliteevince-upteams',
    role: 'Laravel Developer',
    company: 'EliteEvince Technology',
    product: 'UpTeams',
    period: 'Jan 2026 – Present',
    summary:
      'Develop and maintain a live multi-tenant platform combining SFA, CRM, HRM, and GPS visit tracking used daily by field teams across client organizations.',
    metrics: [
      { value: 100, suffix: '+', label: 'Clients' },
      { value: 2500, suffix: '+', label: 'Active Users' },
      { value: 13, prefix: 'v7 → v', suffix: '', label: 'Laravel Upgrade' },
    ],
    highlights: [
      {
        tag: 'Upgrade',
        title: 'Live Laravel 7 → Laravel 13 Modernization',
        detail:
          'Upgraded the live production system from Laravel 7 to Laravel 13, including PHP runtime and web library upgrades, keeping the platform on supported versions.',
      },
      {
        tag: 'Modules',
        title: 'HRMS, Recurring Tasks & Performance',
        detail:
          'Built HRMS features, task management with recurring schedules, visit management, and performance management modules for field teams.',
      },
      {
        tag: 'Performance',
        title: 'Redis Caching & Query Optimization',
        detail:
          'Implemented Redis to improve application performance and scalability, and optimized MySQL/MariaDB schemas and queries across CRM, HRM, and task modules.',
      },
      {
        tag: 'APIs',
        title: 'REST APIs & External Integrations',
        detail:
          'Designed and integrated REST APIs connecting the Laravel back end to front-end dashboards and third-party services.',
      },
      {
        tag: 'Security',
        title: 'Authentication & Multi-Tenant RBAC',
        detail:
          'Implemented authentication, authorization, and role-based access control to strictly isolate tenant data across roles and client accounts.',
      },
    ],
    stack: [
      'Laravel 13',
      'PHP 8+',
      'MySQL / MariaDB',
      'Redis',
      'REST APIs',
      'RBAC',
      'Multi-Tenancy',
    ],
  },
];

export const TECH_MARQUEE = [
  { name: 'Laravel', iconKey: 'laravel', accent: '#f87171' },
  { name: 'PHP 8+', iconKey: 'php', accent: '#818cf8' },
  { name: 'MySQL', iconKey: 'mysql', accent: '#60a5fa' },
  { name: 'Redis', iconKey: 'redis', accent: '#fb7185' },
  { name: 'REST APIs', iconKey: 'api', accent: '#34d399' },
  { name: 'Eloquent ORM', iconKey: 'eloquent', accent: '#f472b6' },
  { name: 'Blade', iconKey: 'blade', accent: '#fb923c' },
  { name: 'JavaScript', iconKey: 'js', accent: '#facc15' },
  { name: 'Tailwind CSS', iconKey: 'tailwind', accent: '#38bdf8' },
  { name: 'Bootstrap', iconKey: 'bootstrap', accent: '#93c5fd' },
  { name: 'React', iconKey: 'react', accent: '#22d3ee' },
  { name: 'TypeScript', iconKey: 'ts', accent: '#60a5fa' },
  { name: 'Node.js', iconKey: 'node', accent: '#4ade80' },
  { name: 'MongoDB', iconKey: 'mongo', accent: '#34d399' },
  { name: 'Flutter', iconKey: 'flutter', accent: '#38bdf8' },
  { name: 'Git / GitHub', iconKey: 'git', accent: '#fb923c' },
];

export const SKILL_CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'core', label: 'Core Stack' },
  { id: 'practices', label: 'Architecture' },
  { id: 'working', label: 'Extended' },
  { id: 'ai', label: 'AI Workflow' },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Laravel (7–13)',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'laravel',
    accent: '#f87171',
    description:
      'Routing, middleware, authentication, RBAC, Eloquent ORM, Blade views, and major-version upgrades.',
  },
  {
    name: 'PHP 8+',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'php',
    accent: '#818cf8',
    description:
      'Clean, readable business logic, strict validation flows, and reusable service modules.',
  },
  {
    name: 'MySQL / MariaDB',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'mysql',
    accent: '#60a5fa',
    description:
      'Normalized schema design, foreign-key relationships, indexing, and query optimization.',
  },
  {
    name: 'Redis',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'redis',
    accent: '#fb7185',
    description:
      'Caching and performance optimization for high-activity production SaaS modules.',
  },
  {
    name: 'REST APIs',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'api',
    accent: '#34d399',
    description:
      'Consistent resource modeling, validation, error handling, and third-party integrations.',
  },
  {
    name: 'JavaScript',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'js',
    accent: '#facc15',
    description:
      'Interactive front-end behavior, asynchronous AJAX/fetch requests, and responsive UX.',
  },
  {
    name: 'Eloquent ORM & Blade',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'eloquent',
    accent: '#f472b6',
    description:
      'Expressive model relationships, eager loading, and responsive server-rendered Blade templates.',
  },
  {
    name: 'Tailwind CSS',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'tailwind',
    accent: '#38bdf8',
    description:
      'Modern utility-first styling, HTML5/CSS3 layouts, and crisp responsive interfaces.',
  },
  {
    name: 'Bootstrap',
    category: 'core',
    categoryLabel: 'Core Stack',
    iconKey: 'bootstrap',
    accent: '#93c5fd',
    description:
      'Responsive grid components and rapid admin dashboard UI delivery.',
  },
  {
    name: 'Auth & RBAC Isolation',
    category: 'practices',
    categoryLabel: 'Architecture',
    iconKey: 'shield',
    accent: '#34d399',
    description:
      'Multi-tenant data separation, session security, and granular role-based permissions.',
  },
  {
    name: 'Schema & Query Tuning',
    category: 'practices',
    categoryLabel: 'Architecture',
    iconKey: 'database',
    accent: '#60a5fa',
    description:
      'Profiling and optimizing CRM, HRM, and task queries as tenant data grows.',
  },
  {
    name: 'Git / GitHub',
    category: 'practices',
    categoryLabel: 'Architecture',
    iconKey: 'git',
    accent: '#fb923c',
    description:
      'Clean commit discipline, feature branching, pull requests, and collaborative workflows.',
  },
  {
    name: 'React & TypeScript',
    category: 'working',
    categoryLabel: 'Working Knowledge',
    iconKey: 'react',
    accent: '#22d3ee',
    description:
      'Typed component architectures and modern single-page interfaces backed by REST APIs.',
  },
  {
    name: 'Node.js & MongoDB',
    category: 'working',
    categoryLabel: 'Working Knowledge',
    iconKey: 'node',
    accent: '#4ade80',
    description:
      'API services and document-based persistence for full-stack JavaScript projects.',
  },
  {
    name: 'Flutter / Dart',
    category: 'working',
    categoryLabel: 'Working Knowledge',
    iconKey: 'flutter',
    accent: '#38bdf8',
    description:
      'Cross-platform mobile UI prototyping with reusable, adaptive widget structures.',
  },
  {
    name: 'AI-Assisted Development',
    category: 'ai',
    categoryLabel: 'AI Workflow',
    iconKey: 'sparkles',
    accent: '#65daca',
    description:
      'Accelerating implementation, debugging, and iteration with OpenAI, Claude, Gemini, and Antigravity.',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'laravel', label: 'Laravel & PHP' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'mobile', label: 'Mobile UI' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'skillslot',
    title: 'SkillSlot',
    subtitle: 'Online Service Booking & Management Platform',
    domain: 'Multi-Industry SaaS',
    category: 'laravel',
    accent: '#38bdf8',
    previewType: 'servicebook',
    featured: true,
    summary:
      'A multi-industry booking platform (formerly ServiceBook) where customers discover providers, manage favorites, and book appointments across categories with provider payouts and admin approvals.',
    stack: ['Laravel 12', 'PHP 8.2+', 'Blade', 'Tailwind CSS', 'MySQL', 'Spatie RBAC', 'GSAP'],
    caseStudyTitle: 'Role separation & booking insights',
    caseStudyPoints: [
      'Built separate role-based workflows and permissions (Spatie RBAC) for customers, service providers, and administrators.',
      'Designed provider discovery, favorites, availability slots, reviews, payments, and payout flows backed by relational MySQL schemas.',
      'Enhanced UX with smooth GSAP animations and skeleton loading screens for snappy browsing.',
    ],
    githubUrl: 'https://github.com/sharadraval29/SkillSlot',
    liveUrl: 'https://skillslot-pi.vercel.app',
    liveLabel: 'Live Demo',
  },
  {
    id: 'beauty-parlour',
    title: 'Beauty Parlour Platform',
    subtitle: 'VS / Aura Beauty Studio — Full-Stack Salon App',
    domain: 'Full-Stack SaaS',
    category: 'fullstack',
    accent: '#34d399',
    previewType: 'beauty',
    featured: true,
    summary:
      'A full-stack beauty parlour and salon management platform featuring service bookings, product checkout, JWT authentication with rotating refresh tokens, and analytics dashboards.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'Recharts'],
    caseStudyTitle: 'Clean layered architecture & concurrency safety',
    caseStudyPoints: [
      'Structured a layered backend (Routes → Middleware → Controllers → Services → Repositories) with atomic MySQL transactions to prevent double-booking and overselling.',
      'Implemented JWT access tokens with rotating hashed refresh tokens, Zod validation, rate limiting, and Helmet security headers.',
      'Built a responsive React + TypeScript front end with Tailwind CSS and Recharts analytics dashboards.',
    ],
    githubUrl: 'https://github.com/sharadraval29/BeautyCare',
    liveUrl: 'https://beautycare-flame.vercel.app',
    liveLabel: 'Live Demo',
  },
  {
    id: 'govexam-prep',
    title: 'GovExam Prep',
    subtitle: 'Data-Driven Government Exam Preparation Platform',
    domain: 'EdTech',
    category: 'fullstack',
    accent: '#a78bfa',
    previewType: 'govexam',
    featured: true,
    summary:
      'A preparation platform for SSC, UPSC, Banking, Railway, and State PSC exams featuring targeted mock tests, student search trends, and interactive study tools.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Express.js', 'MongoDB'],
    caseStudyTitle: 'Interactive mock tests & study workflows',
    caseStudyPoints: [
      'Built responsive study dashboards and mock test experiences for major competitive exams using React, Tailwind CSS, and Framer Motion.',
      'Backed user authentication and progress tracking with an Express.js, Mongoose/MongoDB, and JWT REST API.',
      'Designed clean visual hierarchies so students can revise comfortably across desktop, tablet, and mobile screens.',
    ],
    githubUrl: 'https://github.com/sharadraval29/PREPARATION',
    liveUrl: 'https://govexam-prep.vercel.app',
    liveLabel: 'Live Demo',
  },
  {
    id: 'patient-appointment',
    title: 'Patient Appointment System',
    subtitle: 'Clinic & Doctor Scheduling App',
    domain: 'Healthcare',
    category: 'laravel',
    accent: '#60a5fa',
    previewType: 'patient',
    summary:
      'A role-based scheduling application that lets clinic staff manage doctor and patient records and prevent booking conflicts.',
    stack: ['Laravel', 'PHP', 'MySQL', 'RBAC', 'Bootstrap', 'JavaScript'],
    caseStudyTitle: 'How I handled scheduling conflicts',
    caseStudyPoints: [
      'Linked appointments to doctor and patient records in MySQL and added conflict checks so staff cannot double-book a doctor.',
      'Secured access with session-based authentication and role checks separating admin and staff CRUD actions.',
      'Built responsive Blade templates so appointments can be created, edited, and deleted on desktop and mobile.',
    ],
    githubUrl: 'https://github.com/sharadraval29/appointmnet-system',
  },
  {
    id: 'event-management',
    title: 'Event Management Platform',
    subtitle: 'Registration & Organizer Dashboards',
    domain: 'Operations',
    category: 'laravel',
    accent: '#2dd4bf',
    previewType: 'event',
    summary:
      'Separate views for attendees, organizers, and admins to manage event registrations and bookings, with responsive SweetAlert feedback.',
    stack: ['Laravel', 'PHP', 'MySQL', 'AJAX', 'Bootstrap', 'SweetAlert'],
    caseStudyTitle: 'End-to-end registration flow',
    caseStudyPoints: [
      'Attendees browse and register for events, organizers manage their listings, and admins oversee platform bookings.',
      'Used Laravel and MySQL for reliable record storage, paired with AJAX updates to keep the interface snappy.',
      'Added SweetAlert feedback dialogs after user actions for clear confirmation and error handling.',
    ],
    githubUrl: 'https://github.com/sharadraval29',
  },
  {
    id: 'college-management',
    title: 'College Management System',
    subtitle: 'Normalized Academic Record Platform',
    domain: 'Education',
    category: 'laravel',
    accent: '#93c5fd',
    previewType: 'college',
    summary:
      'Designed a normalized relational database so administrators can track attendance and results against a single student record.',
    stack: ['Core PHP', 'MySQL', 'Relational DB'],
    caseStudyTitle: 'Clean relational data modeling',
    caseStudyPoints: [
      'Student details, attendance entries, and exam results evolve on separate schedules—normalizing them into linked tables keeps historical records intact.',
      'Enabled administrators to update profile data without rewriting or risking past attendance logs.',
    ],
    githubUrl: 'https://github.com/sharadraval29',
  },
  {
    id: 'whatsapp-clone',
    title: 'WhatsApp Clone (UI)',
    subtitle: 'Adaptive Mobile Interface Study',
    domain: 'Mobile UI',
    category: 'mobile',
    accent: '#4ade80',
    previewType: 'whatsapp',
    note: 'UI Only',
    summary:
      'Recreated the messaging interface in Flutter to practice reusable widget systems and layouts that adapt smoothly across screen sizes.',
    stack: ['Flutter', 'Dart', 'UI Systems'],
    caseStudyTitle: 'Reusable widget architecture',
    caseStudyPoints: [
      'Focused on crafting crisp, reusable Dart and Flutter widgets for chat lists, tabs, and conversation views.',
      'Tested responsive layout behavior across different mobile screen dimensions. Covers UI only.',
    ],
    githubUrl: 'https://github.com/sharadraval29',
  },
];

export const CAPABILITIES = [
  {
    number: '01',
    title: 'Backend Development',
    description:
      'Scalable Laravel applications with clean architecture, session/token authentication, RBAC, and maintainable service layers built for long-term support.',
  },
  {
    number: '02',
    title: 'Admin Dashboards',
    description:
      'Workflow-focused interfaces for daily operations, multi-tenant reporting, scheduling, and recurring task tracking.',
  },
  {
    number: '03',
    title: 'API Integration',
    description:
      'Consistent RESTful API structures and third-party integrations with thorough validation, clear error handling, and security best practices.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'LJ University, Ahmedabad',
    period: 'March 2026',
    detail: 'Postgraduate focus in full-stack software engineering, databases, and application architecture.',
    current: true,
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Hemchandracharya North Gujarat University, Patan',
    period: 'Completed 2024',
    detail: 'CGPA: 7.25',
  },
  {
    degree: 'Higher Secondary Certificate (HSC · Gujarat Board)',
    institution: 'S.C.W. High School, Deesa',
    period: '2021',
  },
  {
    degree: 'Secondary School Certificate (SSC · Gujarat Board)',
    institution: 'Gujarat Secondary & Higher Secondary Education Board',
    period: '2019',
  },
];
