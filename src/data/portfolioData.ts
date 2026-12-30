export type SkillCategory = 'All' | 'Languages' | 'Web' | 'Database & Tools';

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  context: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  availabilityNote?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
}

export const PROFILE = {
  name: 'Adikeshav M',
  initials: 'AM',
  program: 'B.Tech Computer Science and Engineering (AI & ML)',
  university: 'REVA University',
  location: 'Bengaluru',
  expectedGraduation: '2029',
  heroHeadline: "Hi, I'm Adikeshav M.",
  heroTitle: 'Computer Science Student | AI & ML Enthusiast | Developer',
  heroLead:
    'B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru.',
  heroPortraitBackdrop: '/src/assets/images/hero_studio_backdrop_1796359041739.jpg',
  aboutLead:
    'A self-motivated student and quick learner building a solid foundation in computer science, artificial intelligence, and modern software development.',
  aboutBody:
    'Currently pursuing a B.Tech in Computer Science and Engineering with a specialization in AI and Machine Learning at REVA University in Bengaluru. Outside coursework, I enjoy programming, exploring new technologies, staying active through sports, and gaming.',
  interests: [
    {
      title: 'Programming & Problem Solving',
      detail: 'Practicing core computer science fundamentals and building practical web applications.',
    },
    {
      title: 'Learning New Technologies',
      detail: 'Curiosity-driven exploration across AI, machine learning concepts, and developer tools.',
    },
    {
      title: 'Sports',
      detail: 'Staying active, competitive, and team-oriented away from the keyboard.',
    },
    {
      title: 'Gaming',
      detail: 'Appreciating interactive design, strategy, and fast decision-making in games.',
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'reva-btech',
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    institution: 'REVA University',
    location: 'Bengaluru',
    period: 'Expected 2029',
    detail: 'Specializing in Artificial Intelligence and Machine Learning',
  },
  {
    id: 'brindavan-pu',
    degree: '12th Grade — PCMC',
    institution: 'Brindavan Independent PU College',
    period: '2025',
    detail: '82.19%',
  },
  {
    id: 'yashasvi-cbse',
    degree: '10th Grade — CBSE',
    institution: 'Yashasvi Vidyanikethan',
    period: '2023',
    detail: 'Central Board of Secondary Education',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'Web',
  'Database & Tools',
];

export const SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'Languages',
    context: 'Foundational programming, memory concepts, and structured logic',
  },
  {
    name: 'Python',
    category: 'Languages',
    context: 'General-purpose programming and AI & ML coursework',
  },
  {
    name: 'JavaScript',
    category: 'Web',
    context: 'Interactive browser logic and modern web development',
  },
  {
    name: 'HTML',
    category: 'Web',
    context: 'Semantic document structure and accessible web markup',
  },
  {
    name: 'CSS',
    category: 'Web',
    context: 'Responsive layouts, typography, and modern styling',
  },
  {
    name: 'MySQL',
    category: 'Database & Tools',
    context: 'Relational database schemas and structured SQL queries',
  },
  {
    name: 'Git',
    category: 'Database & Tools',
    context: 'Version control, branching, and change history tracking',
  },
  {
    name: 'GitHub',
    category: 'Database & Tools',
    context: 'Code hosting, repository management, and collaboration',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'todo-app',
    index: '01',
    title: 'Todo App',
    subtitle: 'Task Management Web Application',
    summary:
      'A web application built for organizing, tracking, and managing day-to-day tasks in a clean interface.',
    overview:
      'Todo App is a focused task management web application created to practice building responsive user workflows and clean front-end state management. The source code is available on GitHub.',
    image: '/src/assets/images/project_todo_workspace_1796359041855.jpg',
    imageAlt: 'Minimalist dark workspace representing the Todo App task management web application',
    githubUrl: 'https://github.com/adikesavpaleti-cpu/todo-app',
  },
  {
    id: 'rescreen',
    index: '02',
    title: 'ReScreen',
    subtitle: 'Crowd-Powered Movie Revival & Theatre Screening Platform',
    summary:
      'A crowd-powered movie revival and theatre screening platform focused on bringing audience-requested films back to the big screen.',
    overview:
      'ReScreen explores a crowd-powered model for movie revivals and theatre screenings, connecting film audiences around shared screening demand. Public repository and live links will be added once published.',
    image: '/src/assets/images/project_rescreen_cinema_1796359041858.jpg',
    imageAlt: 'Atmospheric dark cinema auditorium illuminated by a warm projector beam representing ReScreen',
    availabilityNote: 'Repository link not yet published',
  },
  {
    id: 'void-club-connect-ai',
    index: '03',
    title: 'VOID Club Connect AI',
    subtitle: 'Student Club Discovery & Campus AI Platform',
    summary:
      'A web platform for discovering student clubs at REVA University with tailored recommendations and a campus AI assistant.',
    overview:
      'VOID Club Connect AI helps students at REVA University explore campus communities, discover clubs aligned with their interests, and ask questions about the club catalogue through an integrated AI assistant. Available as a live web application.',
    image: '/src/assets/images/project_void_club_connect_1796961696398.jpg',
    imageAlt:
      'Moody dark university collaborative space illuminated by warm amber lamps representing VOID Club Connect AI',
    liveUrl: 'https://void-club-connect-ai.vercel.app/',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in Action',
    issuer: 'Claude Academy',
    date: 'December 29, 2026',
    verificationUrl: 'https://academy.claude.com/verify/0eb5d00479fb51aca844b36d00cf0717',
  },
  {
    id: 'nvidia-ai-for-all',
    title: 'AI for All: From Basics to GenAI Practice',
    issuer: 'NVIDIA',
    date: 'December 29, 2026',
  },
  {
    id: 'ibm-ai-fundamentals',
    title: 'AI Fundamentals: Foundations for Understanding AI',
    issuer: 'IBM SkillsBuild',
    date: 'December 28, 2026',
    credentialId: 'PLAN-56705048DB3F',
    verificationUrl: 'https://skills.yourlearning.ibm.com/certificate/PLAN-56705048DB3F',
  },
];

export const CONTACT = {
  email: 'adikesavpateli@gmail.com',
  githubUrl: 'https://github.com/adikesavpaleti-cpu',
  githubHandle: 'github.com/adikesavpaleti-cpu',
  linkedinUrl: 'https://www.linkedin.com/in/adikeshav-m-b3a2b72ba',
  linkedinLabel: 'linkedin.com/in/adikeshav-m-b3a2b72ba',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
] as const;
