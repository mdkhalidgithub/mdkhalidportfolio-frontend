/** Turns questions and portfolio text into comparable search terms. */

/** Words that say nothing about the topic, in English and common Hinglish. */
const STOP_WORDS = new Set(
  `a an the is are was were be been am do does did done has have had can could will would should shall may might must
  i me my mine you your yours u he him his she her they them their it its we us our this that these those there here
  of in on at to for from by with as into about over under and or but if so than then also just only very really
  what which whom whose why please tell give show share explain describe say let know want need like get got make made
  some any all every each more much most other another something anything everything info information detail detailed
  details portfolio website site page khalid khalids khaled mdkhalid mdkhalids md mr mohd sir bro yes no not ok okay
  use used using good best currently exactly actually brief briefly short summary summarize overview question answer
  kaun kon hai hain h kya ka ki ke ko se mein main karta karte kar kiya batao bata bare baare uska unka uski iska aur
  person guy man thing things kind type list full complete entire next new yourself himself name hey long duration overall strong strongest top main tha thi raha rahe`.split(/\s+/)
);

/** Question words: they steer the ranking but never count as a topic. */
export const SOFT_WORDS = new Set(["who", "where", "when", "how", "many"]);

/** Different words for one idea, mapped to a single term. */
const SYNONYM_GROUPS: Record<string, string> = {
  // Plural means the whole history; "company" alone usually means the current one
  companies: "companies employers organisations organizations",
  work: "work job jobs company employer employment employed career occupation profession professional organisation organization kaam naukri workplace",
  experience: "experience experienced experiences fresher seniority",
  education: "education educational study studied studies studying college university degree graduate graduated graduation qualification qualifications academic academics school btech padhai bachelor bachelors",
  gpa: "gpa cgpa marks grade grades percentage",
  skill: "skill skills skil skils skilled tech technology technologies stack expertise strength strengths technical expert",
  database: "database databases db",
  project: "project projects application applications app apps",
  contact: "contact reach connect touch",
  phone: "phone mobile number call telephone",
  email: "email mail gmail",
  location: "location live lives living city based address country stay rehta rehte",
  hire: "hire hiring hireable recruit available availability opportunity opportunities opening freelance",
  resume: "resume cv biodata",
  achievement: "achievement achievements award awards accomplishment accomplishments milestone milestones extracurricular activities activity",
  hackathon: "hackathon hackathons competition competitions",
  intern: "intern interns internship internships",
  current: "current present now today latest abhi",
  build: "build built building create created develop developed developing development engineered",
  role: "role roles position designation",
  chatbot: "chatbot chatbots bot bots assistant",
  coursework: "coursework course courses subject subjects curriculum",
  social: "social socials profile profiles",
  problem: "problem problems challenge challenges",
  lims: "lims healthcare hospital laboratory lab medical",
};

const CANONICAL = new Map<string, string>();
for (const [term, words] of Object.entries(SYNONYM_GROUPS)) {
  for (const word of words.split(" ")) CANONICAL.set(word, term);
}

/** Spellings that need fixing before the text is split into words. */
const REWRITES: [RegExp, string][] = [
  [/\*\*/g, ""],
  [/['’]s\b/g, ""],
  [/\b(react|node|express|next)[\s.]*js\b/g, "$1js"],
  [/\b(react|node|express)\b/g, "$1js"],
  [/\b(mny|meny|mani|kitna|kitne|kitni)\b/g, "many"],
  [/\bhow long\b/g, "how years"],
  [/\bhw\b/g, "how"],
  [/\b(wht|wat)\b/g, "what"],
  [/\b(whr|wher)\b/g, "where"],
  [/\b(exp|xp)\b/g, "experience"],
  [/\b(yrs?|yoe|saal)\b/g, "years"],
  [/\bfull[\s-]*stack\b/g, "fullstack"],
  [/\bmern[\s-]*stack\b/g, "mern"],
  [/\bb\.?\s?tech\b/g, "btech"],
  [/\bgen[\s.-]*ai\b/g, "generative ai"],
  [/\bjs\b/g, "javascript"],
  [/\bts\b/g, "typescript"],
  [/\bmongo\b/g, "mongodb"],
  [/\bpostgres\b/g, "postgresql"],
  [/\bfast[\s-]api\b/g, "fastapi"],
  [/\brestful\b/g, "rest"],
  [/\bgit[\s-]hub\b/g, "github"],
  [/\bleet[\s-]code\b/g, "leetcode"],
  [/\bpremac[\s-]ai\b/g, "premacai"],
  [/\bkaha[an]?\b/g, "where"],
  [/\bweb[\s-]sockets?\b/g, "websocket"],
];

const stem = (word: string) => {
  if (word.length <= 4 || /\d/.test(word)) return word.length === 4 ? word.replace(/([^s])s$/, "$1") : word;
  return word
    .replace(/ie[sd]$/, "y")
    .replace(/(ing|ed)$/, "")
    .replace(/([^s])s$/, "$1")
    .replace(/e$/, "");
};

/** Splits text into normalised terms, without filler words. */
export const tokenize = (text: string): string[] => {
  let clean = text.toLowerCase();
  for (const [pattern, replacement] of REWRITES) clean = clean.replace(pattern, replacement);
  return (clean.match(/[a-z0-9]+[+#]*/g) ?? [])
    .filter((word) => !STOP_WORDS.has(word))
    .map((word) => CANONICAL.get(word) ?? stem(word));
};

/** Number of single-letter edits (swaps included) between two words. */
export const editDistance = (a: string, b: string): number => {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
};

/** Topic words, stemmed the way misspelt input will be, with the term each maps to. */
export const SYNONYM_WORDS = Array.from(CANONICAL, ([word, term]) => [stem(word), term] as const);
