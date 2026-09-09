import {
  PersonalInfo,
  StatItem,
  ExperienceItem,
  SkillCategory,
  ProjectItem,
  EducationItem,
  AchievementItem,
} from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Md Khalid",
  titles: [
    "Full Stack Developer",
    "Software Engineer",
    "MERN Stack Specialist",
    "Next.js & React Developer",
    "Node.js Backend Engineer",
    "AI & Web Solutions Developer",
  ],
  bio: "Software Engineer specializing in full-stack web development, scalable backend systems, modern React applications, and AI-powered solutions.",
  about: [
    "I am a Software Engineer with hands-on production experience in full-stack web engineering, scalable RESTful API architectures, healthcare technology platforms, and AI-powered web solutions.",
    "My technical background spans React.js, Next.js, Node.js, Express.js, MongoDB, Python, and FastAPI. In production environments, I have engineered mission-critical modules including Laboratory Information Management Systems (LIMS), lead generation architectures, dynamic PDF document generation with barcode integrations, role-based access control (RBAC), and real-time WebSocket communication.",
    "Driven by algorithmic problem solving and clean architecture, I have solved 180+ challenges across LeetCode and Codeforces and actively participate in national-level hackathons.",
  ],
  email: "mdkhalid8527@gmail.com",
  phone: "+91-8527619456",
  location: "New Delhi / Remote, India",
  github: "https://github.com/mdkhalidgithub",
  linkedin: "https://www.linkedin.com/in/md-khalid-6a33b5251",
  leetcode: "https://leetcode.com/u/mdkhalid07",
};

export const stats: StatItem[] = [
  {
    label: "Problems Solved",
    value: "180+",
    sublabel: "LeetCode & Codeforces",
    iconName: "Code2",
  },
  {
    label: "Professional Roles",
    value: "4+",
    sublabel: "Full-Stack & Engineering Roles",
    iconName: "Briefcase",
  },
  {
    label: "Featured Projects",
    value: "2",
    sublabel: "Production & AI Platforms",
    iconName: "FolderGit2",
  },
  {
    label: "B.Tech CGPA",
    value: "7.0 / 10",
    sublabel: "Computer Science (2022–2026)",
    iconName: "GraduationCap",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "mobiloitte-fullstack",
    company: "Mobiloitte",
    role: "Software Engineer (Full Stack)",
    location: "New Delhi, India",
    duration: "Jun 2026 – Present",
    period: "2026 – Present",
    isCurrent: true,
    project: "Bikaner Laboratory (bikanerlaboratory.com)",
    projectUrl: "https://bikanerlaboratory.com",
    description: [
      "Developed and maintained a scalable Laboratory Information Management System (LIMS) using Next.js, Python, FastAPI, MongoDB, and RESTful APIs.",
      "Engineered full production modules for Patient Management, Laboratory Operations, Billing, Report Generation, and Dashboard Analytics.",
      "Built high-performance backend services, dynamic PDF laboratory reports with barcode integration, and AI-powered chatbot features.",
      "Implemented Excel/CSV bulk import, role-based authentication (RBAC), and optimized application performance, security, and responsiveness for a production healthcare platform.",
    ],
    technologies: [
      "Next.js",
      "Python",
      "FastAPI",
      "MongoDB",
      "RESTful APIs",
      "Dynamic PDF",
      "Barcode Integration",
      "AI Chatbot",
      "RBAC",
    ],
  },
  {
    id: "mobiloitte-intern",
    company: "Mobiloitte",
    role: "Software Engineer Intern",
    location: "New Delhi, India",
    duration: "Apr 2026 – Jun 2026",
    period: "2026",
    project: "Converiqo.ai",
    description: [
      "Developed the Lead Generation & Management Module for Converiqo.ai using the full MERN Stack.",
      "Built robust backend schemas, state management, and API integrations for automated lead capture, status workflows, and pipeline analytics.",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "MERN Stack"],
  },
  {
    id: "infosys-springboard",
    company: "Infosys Springboard",
    role: "Software Development Intern",
    location: "Remote",
    duration: "Feb 2026 – Apr 2026",
    period: "2026",
    project: "Web-Based Kanban Task Manager",
    description: [
      "Created a Web-Based Kanban Task Manager using Angular with drag-and-drop functionality for efficient agile workflow management.",
      "Optimised full CRUD operations enabling smooth task creation, multi-column status transitions, updates, and deletion.",
    ],
    technologies: ["Angular", "TypeScript", "CRUD Operations", "Drag & Drop", "Workflow Management"],
  },
  {
    id: "premac-ai",
    company: "PremacAI",
    role: "Software Engineer Intern",
    location: "Remote",
    duration: "Jul 2025 – Oct 2025",
    period: "2025",
    project: "Interactive Interview Application",
    description: [
      "Orchestrated the development of an interactive interview application utilizing React.js and Vite.",
      "Enabled low-latency bidirectional communication through WebSockets for seamless, instant interviewer–candidate collaboration.",
    ],
    technologies: ["React.js", "Vite", "WebSockets", "Real-Time Sync", "JavaScript"],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    description: "Core programming languages used for application logic, systems, and algorithms.",
    skills: [
      { name: "JavaScript", level: "Advanced", icon: "FileCode", color: "text-amber-400" },
      { name: "Java", level: "Proficient", icon: "Coffee", color: "text-red-400" },
      { name: "SQL", level: "Proficient", icon: "Database", color: "text-cyan-400" },
      { name: "Python (Basic)", level: "Intermediate", icon: "Terminal", color: "text-emerald-400" },
    ],
  },
  {
    name: "Web Development",
    description: "Modern frontend and backend frameworks for scalable full-stack applications.",
    skills: [
      { name: "React.js", level: "Advanced", icon: "Atom", color: "text-cyan-400" },
      { name: "Next.js", level: "Advanced", icon: "Layers", color: "text-white" },
      { name: "Node.js", level: "Advanced", icon: "Server", color: "text-emerald-500" },
      { name: "Express.js", level: "Advanced", icon: "Cpu", color: "text-slate-300" },
      { name: "MongoDB", level: "Proficient", icon: "DatabaseZap", color: "text-green-500" },
    ],
  },
  {
    name: "Tools & Development",
    description: "Development environments, version control, API testing, and AI-accelerated tooling.",
    skills: [
      { name: "Git", level: "Proficient", icon: "GitBranch", color: "text-orange-500" },
      { name: "GitHub", level: "Proficient", icon: "Github", color: "text-purple-400" },
      { name: "GitLab", level: "Proficient", icon: "Gitlab", color: "text-orange-400" },
      { name: "Postman", level: "Proficient", icon: "Send", color: "text-orange-500" },
      { name: "Docker", level: "Intermediate", icon: "Box", color: "text-blue-400" },
      { name: "Antigravity-AI", level: "Advanced", icon: "Sparkles", color: "text-purple-300" },
      { name: "Cursor-AI", level: "Advanced", icon: "Wand2", color: "text-violet-400" },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "car-rental",
    title: "Car Rental",
    subtitle: "Full-Stack MERN Vehicle Reservation Platform",
    category: "Full Stack",
    description:
      "A comprehensive, full-stack vehicle rental platform built with the MERN stack featuring secure JSON Web Token (JWT) authentication, an automated reservation pipeline, and real-time fleet management.",
    features: [
      "Real-time booking engine with date validation and dynamic collision checks",
      "Automated vehicle availability checking and rental slot allocation",
      "Automated transactional email confirmations on reservation placement",
      "RESTful API architecture handling vehicle catalogs, bookings, and user profiles",
      "Role-protected routes and JWT session token validation",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
    role: "Full Stack Engineer (Frontend, Backend & Auth Architecture)",
    githubUrl: "https://github.com/mdkhalidgithub",
    liveUrl: "https://github.com/mdkhalidgithub",
  },
  {
    id: "ai-code-review",
    title: "AI Code Review",
    subtitle: "Automated Code Analysis & Algorithm Optimization Platform",
    category: "AI & Web",
    description:
      "An intelligent developer platform that analyzes source code using Google Gemini AI to provide actionable audits on algorithm efficiency, code quality, security vulnerabilities, and complexity metrics.",
    features: [
      "Automated Big-O time and space complexity evaluation for optimization",
      "In-depth static code quality, structure, and readability recommendations",
      "Real-time security vulnerability detection & actionable remediation feedback",
      "Interactive code editor with annotated feedback tabs and scorecards",
      "High-throughput REST API integration with Google Gemini LLM API",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "Google Gemini API", "LLM Integration"],
    role: "AI & Full Stack Developer (API Integration & Prompt Architecture)",
    githubUrl: "https://github.com/mdkhalidgithub",
    liveUrl: "https://github.com/mdkhalidgithub",
  },
];

export const education: EducationItem = {
  institution: "Maharishi Markandeshwar (Deemed to be University)",
  location: "Ambala, Haryana",
  degree: "Bachelor of Technology",
  major: "Computer Science and Engineering",
  duration: "Sep 2022 – May 2026",
  gpa: "7.0 / 10",
  highlights: [
    "Core Coursework: Data Structures & Algorithms, Database Management Systems (DBMS), Object-Oriented Programming (Java), Operating Systems, Computer Networks, Software Engineering.",
    "Active participation in campus technical societies, hackathons, and competitive programming coding rounds.",
  ],
};

export const achievements: AchievementItem[] = [
  {
    title: "180+ Algorithmic Challenges Solved",
    category: "Competitive Programming",
    organization: "LeetCode & Codeforces",
    metrics: "180+ Problems",
    description:
      "Consistently solved 180+ algorithmic problems across LeetCode and Codeforces, covering Arrays, Strings, Trees, Graphs, Dynamic Programming, and Two-Pointers.",
  },
  {
    title: "SRM Builds 6.0 Hackathon",
    category: "Hackathon & Innovation",
    organization: "The Verge Technical Fest (MMEC)",
    metrics: "MMEC Representative",
    description:
      "Represented MMEC at The Verge Technical Fest during the national SRM Builds 6.0 Hackathon, developing collaborative technology solutions under strict time constraints.",
  },
  {
    title: "Hackvision Vault 2K25 Hackathon",
    category: "Hackathon & Prototyping",
    organization: "Hackvision Technical Guild",
    metrics: "Full-Stack Development",
    description:
      "Participated in Hackvision Vault 2K25 Hackathon, showcasing agile full-stack development, rapid prototyping, and high-impact teamwork.",
  },
];

export const heroCodeSnippet = `const softwareEngineer = {
  name: "Md Khalid",
  title: "Software Engineer | Full Stack",
  education: {
    degree: "B.Tech Computer Science",
    university: "MMU (Deemed University)",
    year: "2022 - 2026",
    gpa: "7.0 / 10"
  },
  coreStack: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "FastAPI",
    "Python"
  ],
  metrics: {
    problemsSolved: "180+",
    professionalRoles: 4,
    productionSystems: ["Bikaner Laboratory LIMS", "Converiqo.ai"]
  },
  status: "Open to Software Engineering Opportunities",
  hireable: () => true
};`;
