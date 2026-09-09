export interface PersonalInfo {
  name: string;
  titles: string[];
  bio: string;
  about: string[];
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  leetcode: string;
}

export interface StatItem {
  label: string;
  value: string;
  sublabel: string;
  iconName: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  period: string;
  isCurrent?: boolean;
  project?: string;
  projectUrl?: string;
  description: string[];
  technologies: string[];
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
    color?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  category: "Full Stack" | "AI & Web" | "Backend";
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  major: string;
  duration: string;
  gpa: string;
  highlights: string[];
}

export interface AchievementItem {
  title: string;
  category: string;
  organization?: string;
  description: string;
  metrics?: string;
}
