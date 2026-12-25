/**
 * Single source of truth for Ziyan Akrami's portfolio content.
 *
 * How to customize:
 * - Resume PDF: Place your file at `public/resume/Ziyan_Akrami_AI_Trainer_Enhanced.pdf`
 *   or update `resume.path` and `resume.fileName` below.
 * - Social links: Add full URLs (e.g., "https://github.com/your-username") to
 *   `socialLinks`. Empty strings are automatically hidden from the site.
 * - Profile photo: Leave `profilePhoto` empty to show the abstract geometric artwork,
 *   or place an image in `public/images/` and set `profilePhoto: "/images/photo.jpg"`.
 * - Projects: Add completed or active builds to `projects`. When empty, the site
 *   displays a clean "Projects in progress" state alongside proposed ideas.
 */

export type SkillCategoryId =
  | 'web'
  | 'programming'
  | 'ai'
  | 'tools'
  | 'professional';

export interface SkillItem {
  name: string;
  level: string;
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  duration: string;
  organization?: string;
  period?: string;
  location?: string;
  summary: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortTitle: string;
  institution: string;
  status: string;
  expectedGraduation: string;
  location: string;
  summary: string;
  highlights?: string[];
}

export type ProjectStatus = 'Completed' | 'In progress' | 'Prototype';

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  status: ProjectStatus;
  screenshot?: string;
  screenshotAlt?: string;
  githubUrl?: string;
  liveUrl?: string;
  year?: string;
}

export interface ProjectIdea {
  id: string;
  name: string;
  focus: string;
  description: string;
  plannedStack: string[];
}

export interface AIFocusTopic {
  title: string;
  context: string;
  description: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
}

export const portfolioData = {
  brand: {
    monogram: 'ZA',
    fullName: 'Ziyan Akrami',
    roleLine: 'BCA Student | Aspiring Software Developer | AI Enthusiast',
  },

  nav: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as NavItem[],

  personal: {
    fullName: 'Ziyan Akrami',
    greeting: 'Hi, I’m Ziyan Akrami.',
    headline: 'BCA Student | Aspiring Software Developer | AI Enthusiast',
    supportingText:
      'I’m a final-year BCA student building my foundation in web development, programming, and artificial intelligence. I bring experience in retail operations, structured problem-solving, and a strong commitment to learning.',
    location: 'Bhatkal, Karnataka, India',
    shortLocation: 'Bhatkal, India',
    education: 'Bachelor of Computer Applications (BCA)',
    college: 'Anjuman Institute of Management and Computer Applications',
    academicStatus: 'Final-year student',
    expectedGraduation: '2027',
    email: 'ziyan.a.k456@gmail.com',
    languages: ['English', 'Hindi'],
    careerLevel: 'Entry-level technology candidate',
    profilePhoto: '', // Optional: e.g. '/images/ziyan-portrait.jpg'
    profilePhotoAlt: 'Portrait of Ziyan Akrami',
  },

  resume: {
    // Vite serves files inside `public/` from the site root `/`
    path: '/resume/Ziyan_Akrami_AI_Trainer_Enhanced.pdf',
    fileName: 'Ziyan_Akrami_AI_Trainer_Enhanced.pdf',
    label: 'Download Resume',
    repoLocation: 'public/resume/Ziyan_Akrami_AI_Trainer_Enhanced.pdf',
  },

  /**
   * Add your real profile URLs here when ready.
   * Empty values are automatically omitted so no broken links appear.
   */
  socialLinks: {
    github: '',
    linkedin: '',
  } as SocialLinks,

  about: {
    heading: 'Practical discipline meets a growing technical foundation.',
    paragraphs: [
      'I am a final-year Bachelor of Computer Applications student based in Bhatkal, Karnataka, India. My technical focus spans web development fundamentals, C++, data structures and algorithms, Python, and foundational artificial intelligence concepts.',
      'Alongside my academic studies, two years as a Retail Operations Manager strengthened my ability to coordinate daily workflows, stay organized under routine pressure, pay close attention to accuracy, and solve practical problems methodically.',
      'I am seeking entry-level technology roles, software development internships, AI Trainer and response evaluation positions, and remote opportunities where I can contribute reliably while continuing to grow as a developer.',
    ],
    facts: [
      { label: 'Location', value: 'Bhatkal, Karnataka, India' },
      { label: 'Education', value: 'BCA, Final Year' },
      { label: 'Expected Graduation', value: '2027' },
      { label: 'Languages', value: 'English, Hindi' },
      { label: 'Experience', value: 'Two years, Retail Operations' },
      {
        label: 'Career Interests',
        value: 'Software & Web Development, Backend, AI & Evaluation, Remote Roles',
      },
    ],
  },

  careerInterests: [
    'Software development',
    'Web & backend development',
    'Artificial intelligence & generative AI',
    'AI Trainer & response evaluation',
    'Remote internships & entry-level roles',
  ],

  skills: [
    {
      id: 'web',
      title: 'Web Development',
      summary: 'Core front-end building blocks for clean, accessible interfaces.',
      items: [
        { name: 'HTML', level: 'Fundamentals', note: 'Semantic page structure' },
        { name: 'CSS', level: 'Fundamentals', note: 'Layouts and responsive styling' },
        { name: 'JavaScript', level: 'Fundamentals', note: 'Interactive web logic' },
      ],
    },
    {
      id: 'programming',
      title: 'Programming & DSA',
      summary: 'Building algorithmic clarity and structured coding habits.',
      items: [
        { name: 'C++', level: 'Fundamentals', note: 'Core syntax and programming logic' },
        {
          name: 'Data Structures & Algorithms',
          level: 'Currently learning',
          note: 'Step-by-step problem analysis',
        },
        {
          name: 'Logical Problem-Solving',
          level: 'Developing strength',
          note: 'Breaking tasks into verifiable steps',
        },
      ],
    },
    {
      id: 'ai',
      title: 'AI & Machine Learning',
      summary: 'Foundational knowledge and practical familiarity with modern AI workflows.',
      items: [
        { name: 'Python', level: 'Foundational learning', note: 'Core scripting concepts' },
        {
          name: 'Machine Learning Concepts',
          level: 'Foundational learning',
          note: 'Core terminology and workflows',
        },
        {
          name: 'Generative AI Concepts',
          level: 'Learning & applied',
          note: 'Understanding model outputs and limits',
        },
        {
          name: 'Prompt Writing',
          level: 'Applied interest',
          note: 'Clear, structured instructions',
        },
        {
          name: 'API Concepts',
          level: 'Foundational learning',
          note: 'Requests, responses, and data flow',
        },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      summary: 'Daily workspace tools supporting coding, research, and drafting.',
      items: [
        { name: 'Visual Studio Code', level: 'Regular use', note: 'Primary code editor' },
        { name: 'ChatGPT', level: 'Regular use', note: 'Research, learning, and drafting' },
        { name: 'Gemini', level: 'Regular use', note: 'Exploration and response review' },
      ],
    },
    {
      id: 'professional',
      title: 'Professional Skills',
      summary: 'Workplace habits sharpened through two years managing store operations.',
      items: [
        { name: 'Attention to Detail', level: 'Practical experience' },
        { name: 'Communication', level: 'Practical experience' },
        { name: 'Operational Coordination', level: 'Practical experience' },
        { name: 'Time Management', level: 'Practical experience' },
        { name: 'Research', level: 'Applied strength' },
        { name: 'Information Verification', level: 'Applied strength' },
        { name: 'Quality Checking', level: 'Applied strength' },
        { name: 'Problem-Solving', level: 'Practical experience' },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'retail-ops',
      role: 'Retail Operations Manager',
      duration: 'Two years',
      organization: '', // Optional: add employer name here when ready
      period: '', // Optional: e.g. '2023 – 2025'
      location: '', // Optional: e.g. 'Bhatkal, Karnataka'
      summary:
        'Led consistent day-to-day store execution with a focus on accuracy, routine coordination, and calm issue resolution.',
      responsibilities: [
        'Managed day-to-day retail operations.',
        'Coordinated routine operational activities.',
        'Helped resolve operational issues.',
        'Maintained accuracy and consistency in daily tasks.',
        'Followed established procedures to support efficient store operations.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      id: 'bca-anjuman',
      degree: 'Bachelor of Computer Applications (BCA)',
      shortTitle: 'BCA',
      institution: 'Anjuman Institute of Management and Computer Applications',
      status: 'Final year',
      expectedGraduation: '2027',
      location: 'Bhatkal, Karnataka, India',
      summary:
        'Undergraduate degree focused on computer applications, building a practical base for software development, web technologies, and AI-related roles.',
      highlights: [], // Optional: add real coursework, labs, or awards later
    },
  ] as EducationItem[],

  /**
   * Add your real, completed, or active projects here.
   * Each card supports screenshot, githubUrl, liveUrl, and status.
   */
  projects: [] as ProjectItem[],

  /**
   * Clearly separated proposed ideas for upcoming practice builds.
   * These are NOT published or completed projects.
   */
  projectIdeas: [
    {
      id: 'idea-portfolio',
      name: 'Responsive Personal Portfolio',
      focus: 'Web Development',
      description:
        'A fast, accessible portfolio site designed to showcase coursework, skills, and future builds across desktop and mobile.',
      plannedStack: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'idea-task-manager',
      name: 'JavaScript Task Manager',
      focus: 'Front-End Logic',
      description:
        'A lightweight browser task list supporting adding, filtering, completing, and persisting everyday tasks cleanly.',
      plannedStack: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'idea-weather-app',
      name: 'Weather App Using an API',
      focus: 'API Integration',
      description:
        'A minimal weather lookup interface to practice requesting external JSON data, handling errors, and rendering states.',
      plannedStack: ['JavaScript', 'REST API', 'CSS'],
    },
    {
      id: 'idea-python-notebook',
      name: 'Python Data Analysis Notebook',
      focus: 'Python & Research',
      description:
        'An exploratory notebook focused on cleaning, inspecting, and summarizing a small public dataset step by step.',
      plannedStack: ['Python', 'Data Exploration'],
    },
    {
      id: 'idea-ml-demo',
      name: 'Simple ML Classification Demo',
      focus: 'Machine Learning Basics',
      description:
        'An introductory classification experiment to understand training data, evaluation checks, and prediction limitations.',
      plannedStack: ['Python', 'ML Concepts'],
    },
  ] as ProjectIdea[],

  aiFocus: {
    heading: 'AI Trainer & evaluation interests',
    intro:
      'These reflect areas I am actively studying and align closely with my strengths in careful review, clear writing, and following structured guidelines. They are presented as interests and learning areas rather than prior professional AI employment.',
    topics: [
      {
        title: 'AI Response Evaluation',
        context: 'Interest & learning area',
        description:
          'Assessing model responses for clarity, instruction following, relevance, and factual consistency.',
      },
      {
        title: 'Data Annotation',
        context: 'Interest & learning area',
        description:
          'Applying disciplined, guideline-driven labeling where accuracy and consistency matter across batches.',
      },
      {
        title: 'Prompt Writing',
        context: 'Applied interest',
        description:
          'Drafting unambiguous prompts with clear constraints to test and guide generative AI outputs.',
      },
      {
        title: 'Generative AI',
        context: 'Foundational learning',
        description:
          'Exploring how modern language models behave, where they excel, and where careful verification is required.',
      },
      {
        title: 'Machine Learning Fundamentals',
        context: 'Foundational learning',
        description:
          'Studying core concepts including data quality, basic modeling workflows, and evaluation terminology.',
      },
      {
        title: 'Quality Assessment',
        context: 'Transferable strength',
        description:
          'Applying operational habits of checking work against established checklists and spotting subtle mistakes.',
      },
      {
        title: 'Information Verification',
        context: 'Transferable strength',
        description:
          'Cross-checking claims, researching unfamiliar topics patiently, and prioritizing accuracy over guesswork.',
      },
    ] as AIFocusTopic[],
  },

  contact: {
    heading: 'Let’s Connect',
    description:
      'Open to entry-level technology opportunities, internships, and AI-related projects.',
    note: 'Email is the most reliable way to reach me regarding software development internships, remote roles, or AI Trainer opportunities.',
  },
};

export const heroArtwork = {
  dark: '/src/assets/images/hero_network_dark_1798198607502.jpg',
  light: '/src/assets/images/hero_network_light_1798198607375.jpg',
};
