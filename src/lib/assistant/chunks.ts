import {
  achievements,
  education,
  experiences,
  personalInfo,
  projects,
  skillCategories,
} from "@/data/portfolioData";
import { formatMonths, monthsWorked } from "@/lib/experience";

export interface AnswerLink {
  label: string;
  href: string;
}

/** One searchable piece of the portfolio, written so it can be shown as an answer. */
export interface Chunk {
  id: string;
  /** Page section it comes from, shown as the source. */
  section: "About" | "Experience" | "Skills" | "Projects" | "Education" | "Achievements" | "Contact";
  title: string;
  text: string;
  bullets?: string[];
  links?: AnswerLink[];
  /** Questions this chunk answers; indexed so everyday wording finds it. */
  asks: string[];
  /** Overviews answer alone. Details are combined with other matching details. */
  kind: "overview" | "detail";
  /** Overviews in one group are shown together, e.g. two jobs at one company. */
  group?: string;
}

const NAME = personalInfo.name;
const currentJob = experiences.find((exp) => exp.isCurrent) ?? experiences[0];
const firstJob = experiences[experiences.length - 1];
// Worked out when the chat opens, so it grows with the current role
const totalMonths = monthsWorked(experiences.map((exp) => exp.duration));
const totalExperience = `**${formatMonths(totalMonths)}**${totalMonths > 12 && totalMonths % 12 ? ` (about ${(totalMonths / 12).toFixed(1)} years)` : ""}`;
const skillNames = (names: { name: string }[]) => names.map((s) => s.name).join(", ");

const profileLinks: AnswerLink[] = [
  { label: "GitHub", href: personalInfo.github },
  { label: "LinkedIn", href: personalInfo.linkedin },
  { label: "LeetCode", href: personalInfo.leetcode },
];
const emailLink: AnswerLink = { label: "Send an email", href: `mailto:${personalInfo.email}` };
const resumeLink: AnswerLink = { label: "Open resume (PDF)", href: "/resume.pdf" };

const aboutChunks: Chunk[] = [
  {
    id: "profile",
    section: "About",
    kind: "overview",
    title: `Who is ${NAME}`,
    text: `**${NAME}** is a Software Engineer based in New Delhi, currently working as a **${currentJob.role} at ${currentJob.company}**.`,
    bullets: [
      `**Focus:** full-stack web development, scalable backend systems, modern React applications, and AI-powered solutions.`,
      `**Experience:** ${formatMonths(totalMonths)} across ${experiences.length} roles, including ${Array.from(new Set(experiences.map((e) => e.company))).join(", ")}.`,
      `**Education:** ${education.degree} in ${education.major}, ${education.institution}.`,
      `**Problem solving:** 180+ challenges solved across LeetCode and Codeforces.`,
    ],
    links: [resumeLink],
    asks: ["who is", "introduce introduction", "background bio biography", "who"],
  },
  {
    id: "background",
    section: "About",
    kind: "detail",
    title: "Technical background",
    text: personalInfo.about[1].replace(/^My technical background/, "Khalid's technical background").replace("I have engineered", "Khalid has engineered"),
    asks: ["technical background", "production modules"],
  },
  {
    id: "assistant",
    section: "About",
    kind: "overview",
    title: "About this assistant",
    text: "I'm a retrieval-based assistant built into this portfolio. Khalid's resume and portfolio are split into small chunks. When you ask something, I find the chunks that match best and answer only from them. Everything runs in your browser, with no outside AI service.",
    // Reached through ABOUT_ASSISTANT, not by search
    asks: [],
  },
];

const experienceChunks: Chunk[] = [
  {
    id: "experience",
    section: "Experience",
    kind: "overview",
    title: "Work experience",
    text: `Khalid has ${totalExperience} of total work experience, including internships, across **${experiences.length} roles** since ${firstJob.duration.split(" – ")[0]}:`,
    bullets: experiences.map((exp) => `**${exp.company}**, ${exp.role} (${exp.duration}, ${formatMonths(monthsWorked([exp.duration]))})`),
    asks: [
      "total experience",
      "how work years",
      "total years of experience",
      "how many months of experience",
      "work experience",
      "experience",
      "how many years of experience",
      "companies worked for",
      "work history previous past",
      "how many roles",
      "how many companies",
    ],
  },
  {
    id: "current-job",
    section: "Experience",
    kind: "overview",
    title: "Current role",
    text: `Khalid is currently a **${currentJob.role} at ${currentJob.company}** in ${currentJob.location} (${currentJob.duration}).`,
    bullets: currentJob.description,
    asks: ["current work", "current role", "where work", "work now", "current company", "work", "what is role"],
  },
  {
    id: "internships",
    section: "Experience",
    kind: "overview",
    title: "Internships",
    text: "Khalid has completed these internships:",
    bullets: experiences
      .filter((exp) => /intern/i.test(exp.role))
      .map((exp) => `**${exp.company}**, ${exp.role} (${exp.duration}): ${exp.project}`),
    asks: ["internship", "intern", "where intern", "how many internships", "internship experience"],
  },
  {
    id: "ai-work",
    section: "Experience",
    kind: "overview",
    title: "AI work",
    text: "Khalid's work with AI:",
    bullets: [
      ...experiences.flatMap((exp) =>
        exp.description.filter((text) => /\bAI\b/.test(text)).map((text) => `**${exp.company}:** ${text.replace(/\*\*/g, "")}`)
      ),
      ...projects.filter((p) => /\bAI\b/.test(p.title)).map((p) => `**${p.title} project:** ${p.description}`),
    ],
    asks: ["ai work", "ai projects", "ai experience", "ai built", "chatbot work", "chatbot built"],
  },
  ...experiences.flatMap((exp): Chunk[] => [
    {
      id: `job-${exp.id}`,
      section: "Experience",
      kind: "overview",
      group: exp.company,
      title: exp.company,
      text: `**${exp.role} at ${exp.company}** (${exp.duration}, ${formatMonths(monthsWorked([exp.duration]))}), ${exp.location}. Main work: **${exp.project}**.`,
      bullets: [...exp.description, `**Technologies:** ${exp.technologies.join(", ")}`],
      links: exp.projectUrl ? [{ label: "Visit project", href: exp.projectUrl }] : undefined,
      asks: [
        exp.company,
        `work at ${exp.company}`,
        `role at ${exp.company}`,
        `when join ${exp.company}`,
        `project ${exp.project}`,
        `skills at ${exp.company}`,
      ],
    },
    ...exp.description.map(
      (text, i): Chunk => ({
        id: `job-${exp.id}-${i}`,
        section: "Experience",
        kind: "detail",
        title: `${exp.company}, ${exp.role}`,
        text,
        asks: [],
      })
    ),
  ]),
];

const skillChunks: Chunk[] = [
  {
    id: "skills",
    section: "Skills",
    kind: "overview",
    title: "Technical skills",
    text: "Khalid's technical skills, by area:",
    bullets: skillCategories.map((c) => `**${c.name}:** ${skillNames(c.skills)}`),
    asks: ["skills", "technical skills", "tech stack", "what technologies", "skills and strengths"],
  },
  ...skillCategories.map(
    (c): Chunk => ({
      id: `skills-${c.name}`,
      section: "Skills",
      kind: "overview",
      title: c.name,
      text: `**${c.name}:** ${c.skills.map((s) => (s.level ? `${s.name} (${s.level})` : s.name)).join(", ")}.`,
      asks: {
        Languages: ["programming languages", "coding languages", "language"],
        "Web Development": ["frontend", "backend", "framework", "web development", "frontend backend skills"],
        "AI Development & Integration": ["ai skills", "ai", "artificial intelligence", "llm generative ai"],
        "Tools & Development": ["tools", "version control", "devops", "ai coding tools", "developer tools"],
      }[c.name] ?? [c.name],
    })
  ),
];

const DATABASES = /^(mongodb|postgresql|supabase|sql)$/i;

const databaseNames = Array.from(
  new Set([...skillCategories.flatMap((c) => c.skills.map((s) => s.name)), ...experiences.flatMap((e) => e.technologies)])
).filter((name) => DATABASES.test(name));

skillChunks.push({
  id: "databases",
  section: "Skills",
  kind: "overview",
  title: "Databases",
  text: `Khalid works with these databases and data tools: **${databaseNames.join(", ")}**.`,
  asks: ["database", "which databases", "database skills", "database experience"],
});

const projectChunks: Chunk[] = [
  {
    id: "projects",
    section: "Projects",
    kind: "overview",
    title: "Projects",
    text: "Khalid's featured projects:",
    bullets: [
      ...projects.map((p) => `**${p.title}:** ${p.subtitle}`),
      `**At work:** ${experiences.map((e) => `${e.project?.replace(/ \(.*\)/, "")} (${e.company})`).join(", ")}`,
    ],
    links: projects.flatMap((p) => (p.liveUrl ? [{ label: `${p.title} demo`, href: p.liveUrl }] : [])),
    asks: ["projects", "what built", "what projects build", "featured projects", "live demo", "project links", "how many projects"],
  },
  ...projects.flatMap((p): Chunk[] => [
    {
      id: `project-${p.id}`,
      section: "Projects",
      kind: "overview",
      title: p.title,
      text: `**${p.title}** (${p.subtitle}). ${p.description}`,
      bullets: [...p.features, `**Technologies:** ${p.technologies.join(", ")}`, `**Role:** ${p.role}`],
      links: [
        ...(p.liveUrl ? [{ label: "Live demo", href: p.liveUrl }] : []),
        ...(p.githubUrl ? [{ label: "GitHub", href: p.githubUrl }] : []),
      ],
      asks: [p.title, `${p.title} project`, `${p.title} skills`, `${p.title} live demo link`, `${p.title} features`],
    },
    {
      id: `project-${p.id}-detail`,
      section: "Projects",
      kind: "detail",
      title: `${p.title} project`,
      text: p.description,
      asks: [],
    },
  ]),
];

const educationChunks: Chunk[] = [
  {
    id: "education",
    section: "Education",
    kind: "overview",
    title: "Education",
    text: `Khalid holds a **${education.degree} in ${education.major}** from **${education.institution}**, ${education.location}.`,
    bullets: [`**Duration:** ${education.duration}`, `**CGPA:** ${education.gpa}`],
    asks: ["education", "where study", "which college", "when graduate", "cgpa gpa", "branch major", "how many marks"],
  },
  {
    id: "coursework",
    section: "Education",
    kind: "overview",
    title: "Coursework",
    text: education.highlights[0].replace(/^Core Coursework: /, "**Core coursework:** "),
    asks: ["coursework", "subjects in college", "dbms operating systems computer networks data structures"],
  },
];

const achievementChunks: Chunk[] = [
  {
    id: "achievements",
    section: "Achievements",
    kind: "overview",
    title: "Achievements",
    text: "Khalid's achievements and activities:",
    bullets: achievements.map((a) => `**${a.title}:** ${a.description}`),
    asks: ["achievements", "extracurricular activities", "achievements and awards"],
  },
  {
    id: "hackathons",
    section: "Achievements",
    kind: "overview",
    title: "Hackathons",
    text: "Khalid has taken part in these hackathons:",
    bullets: achievements
      .filter((a) => /hackathon/i.test(a.title))
      .map((a) => `**${a.title}** (${a.organization}): ${a.description}`),
    asks: ["hackathon", "which hackathons", "how many hackathons", "srm builds", "hackvision vault"],
  },
  {
    id: "problem-solving",
    section: "Achievements",
    kind: "overview",
    title: "Problem solving",
    text: achievements[0].description.replace(/^Consistently solved 180\+/, "Khalid has consistently solved **180+**"),
    links: [{ label: "LeetCode profile", href: personalInfo.leetcode }],
    asks: [
      "leetcode",
      "codeforces",
      "how many problems solved",
      "dsa data structures algorithms",
      "competitive programming coding",
      "problem solving",
    ],
  },
];

const contactChunks: Chunk[] = [
  {
    id: "contact",
    section: "Contact",
    kind: "overview",
    title: "Contact details",
    text: "You can reach Khalid here:",
    bullets: [
      `**Email:** ${personalInfo.email}`,
      `**Phone:** ${personalInfo.phone}`,
      `**Location:** ${personalInfo.location}`,
    ],
    links: [emailLink, ...profileLinks],
    asks: ["contact", "how contact", "contact details", "email phone", "message", "talk"],
  },
  {
    id: "email",
    section: "Contact",
    kind: "overview",
    title: "Email",
    text: `Khalid's email is **${personalInfo.email}**.`,
    links: [emailLink],
    asks: ["email", "email id", "email address"],
  },
  {
    id: "phone",
    section: "Contact",
    kind: "overview",
    title: "Phone",
    text: `Khalid's phone number is **${personalInfo.phone}**.`,
    links: [{ label: "Call", href: `tel:${personalInfo.phone}` }],
    asks: ["phone", "phone number", "contact number"],
  },
  {
    id: "location",
    section: "Contact",
    kind: "overview",
    title: "Location",
    text: `Khalid is based in **${personalInfo.location}**.`,
    asks: ["location", "where", "where live", "remote", "where located", "relocate"],
  },
  {
    id: "profiles",
    section: "Contact",
    kind: "overview",
    title: "Online profiles",
    text: "Khalid's profiles online:",
    bullets: [`**Website:** www.mdkhalid.in`],
    links: profileLinks,
    asks: ["social profiles", "github profile", "linkedin", "linkedin profile", "github link", "links"],
  },
  {
    id: "resume",
    section: "Contact",
    kind: "overview",
    title: "Resume",
    text: "You can open or download Khalid's latest resume here.",
    links: [resumeLink],
    asks: ["resume", "download resume", "resume link", "pdf"],
  },
  {
    id: "hire",
    section: "Contact",
    kind: "overview",
    title: "Availability",
    text: "Khalid is open to software engineering opportunities, full-stack development projects, and technically challenging products. In short:",
    bullets: [
      `Currently **${currentJob.role} at ${currentJob.company}**`,
      "Production experience in real estate CRM, healthcare (LIMS), and lead generation systems",
      "Works across React.js, Next.js, Node.js, Python, and AI integration",
      `Contact: **${personalInfo.email}**`,
    ],
    links: [emailLink, resumeLink],
    asks: ["hire", "why hire", "available for work", "open to work", "hire for project", "looking for work", "join team"],
  },
];

export const CHUNKS: Chunk[] = [
  ...aboutChunks,
  ...experienceChunks,
  ...skillChunks,
  ...projectChunks,
  ...educationChunks,
  ...achievementChunks,
  ...contactChunks,
];

/** Where a technology appears, for questions such as "Does Khalid know Docker?". */
export interface Technology {
  name: string;
  level?: string;
  isListedSkill: boolean;
  usedIn: string[];
  sections: Chunk["section"][];
}

const plain = (name: string) => name.toLowerCase().replace(/\.js$/, "").replace(/^restful/, "rest");

export const TECHNOLOGIES: Technology[] = (() => {
  const skills = skillCategories.flatMap((c) => c.skills);
  const names = new Map<string, string>();
  for (const name of [
    ...skills.map((s) => s.name),
    ...experiences.flatMap((e) => e.technologies),
    ...projects.flatMap((p) => p.technologies),
  ]) {
    if (!names.has(plain(name))) names.set(plain(name), name);
  }

  return Array.from(names, ([key, name]) => {
    const skill = skills.find((s) => plain(s.name) === key);
    const has = (list: string[]) => list.some((t) => plain(t) === key);
    const jobs = experiences.filter((e) => has(e.technologies));
    const work = projects.filter((p) => has(p.technologies));
    const sections: Chunk["section"][] = [];
    if (skill) sections.push("Skills");
    if (jobs.length) sections.push("Experience");
    if (work.length) sections.push("Projects");
    return {
      name,
      level: skill?.level,
      isListedSkill: !!skill,
      usedIn: [
        ...jobs.map((e) => `**${e.company}**, ${e.role} (${e.duration}): ${e.project}`),
        ...work.map((p) => `**${p.title}** project: ${p.subtitle}`),
      ],
      sections,
    };
  });
})();
