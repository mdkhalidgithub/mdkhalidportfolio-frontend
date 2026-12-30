import { CHUNKS, TECHNOLOGIES, type AnswerLink, type Chunk, type Technology } from "./chunks";
import { editDistance, SOFT_WORDS, SYNONYM_WORDS, tokenize } from "./text";

export interface AnswerBlock {
  text: string;
  bullets?: string[];
}

export interface Answer {
  blocks: AnswerBlock[];
  links: AnswerLink[];
  /** Page sections the answer was taken from. */
  sources: Chunk["section"][];
  suggestions: string[];
  /** Best chunk, kept so a follow-up such as "what did Khalid do there?" makes sense. */
  topicId?: string;
}

// ---------- Index (built once, when the chat is first opened) ----------

const K1 = 1.4;
const B = 0.6;
/** A match in a chunk's title or sample questions counts more than one in its text. */
const FIELD_WEIGHTS = { asks: 3, title: 2, text: 1 };
/** Share of the question's meaning a chunk must cover before it is used. */
const MIN_COVERAGE = 0.5;

const INDEX = CHUNKS.filter((chunk) => chunk.id !== "assistant").map((chunk) => {
  const terms = new Map<string, number>();
  const add = (text: string, weight: number) => {
    for (const term of tokenize(text)) terms.set(term, (terms.get(term) ?? 0) + weight);
  };
  add(chunk.title, FIELD_WEIGHTS.title);
  chunk.asks.forEach((ask) => add(ask, FIELD_WEIGHTS.asks));
  add([chunk.text, ...(chunk.bullets ?? [])].join(" "), FIELD_WEIGHTS.text);
  const asks = chunk.asks.map((ask) => Array.from(new Set(tokenize(ask))).sort().join(" "));
  return { chunk, terms, asks, length: Array.from(terms.values()).reduce((a, b) => a + b, 0) };
});

const AVERAGE_LENGTH = INDEX.reduce((sum, doc) => sum + doc.length, 0) / INDEX.length;

const VOCABULARY = new Set(INDEX.flatMap((doc) => Array.from(doc.terms.keys())));

const idf = (term: string) => {
  const matches = INDEX.filter((doc) => doc.terms.has(term)).length;
  return Math.log(1 + (INDEX.length - matches + 0.5) / (matches + 0.5));
};

const TECH_TERMS = TECHNOLOGIES.map((tech) => ({ tech, terms: tokenize(tech.name) })).filter(
  ({ terms }) => terms.length > 0
);
const TECH_VOCABULARY = new Set(TECH_TERMS.flatMap(({ terms }) => terms));

// ---------- Retrieval ----------

/** Replaces a misspelt word with the closest one the portfolio uses. */
const correct = (term: string): string => {
  if (VOCABULARY.has(term) || TECH_VOCABULARY.has(term) || SOFT_WORDS.has(term) || term.length < 5) return term;
  const allowed = term.length >= 10 ? 2 : 1;
  let best = term;
  let bestDistance = allowed + 1;
  const consider = (word: string, result: string) => {
    if (word.length < 5 || word[0] !== term[0] || Math.abs(word.length - term.length) > allowed) return;
    const distance = editDistance(term, word);
    if (distance < bestDistance) {
      best = result;
      bestDistance = distance;
    }
  };
  VOCABULARY.forEach((word) => consider(word, word));
  TECH_VOCABULARY.forEach((word) => consider(word, word));
  SYNONYM_WORDS.forEach(([word, term]) => consider(word, term));
  return best;
};

/** Ranks chunks with BM25, the scoring method used by most search engines. */
const retrieve = (terms: string[], context: string[] = []) => {
  const unique = Array.from(new Set(terms));
  const hard = unique.filter((term) => !SOFT_WORDS.has(term));
  const total = hard.reduce((sum, term) => sum + idf(term), 0);
  const signature = [...unique].sort().join(" ");
  const hardSignature = [...hard].sort().join(" ");

  return INDEX.map((doc) => {
    const scoreOf = (term: string) => {
      const frequency = doc.terms.get(term);
      if (!frequency) return 0;
      const norm = K1 * (1 - B + (B * doc.length) / AVERAGE_LENGTH);
      return (idf(term) * frequency * (K1 + 1)) / (frequency + norm);
    };
    let score = 0;
    for (const term of unique) score += scoreOf(term) * (SOFT_WORDS.has(term) && hard.length ? 0.3 : 1);
    for (const term of context) score += scoreOf(term) * 0.6;
    // Asking exactly one of a chunk's sample questions is the strongest signal
    if (doc.asks.includes(signature)) score *= 2;
    else if (hardSignature && doc.asks.includes(hardSignature)) score *= 1.6;

    const covered = hard.filter((term) => doc.terms.has(term)).reduce((sum, term) => sum + idf(term), 0);
    return { chunk: doc.chunk, score, coverage: total ? covered / total : 1 };
  })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score);
};

// ---------- Answer writing ----------

const SUGGESTIONS: Record<Chunk["section"], string[]> = {
  About: ["Where does Khalid work now?", "What are Khalid's skills?", "Show me the projects"],
  Experience: ["What are Khalid's skills?", "Which internships has Khalid done?", "How can I contact Khalid?"],
  Skills: ["What AI work has Khalid done?", "Show me the projects", "Where does Khalid work now?"],
  Projects: ["Tell me about AI Code Review", "Tell me about Car Rental", "What are Khalid's skills?"],
  Education: ["What coursework did Khalid study?", "What are Khalid's achievements?", "Tell me about work experience"],
  Achievements: ["Which hackathons did Khalid join?", "Where did Khalid study?", "Show me the projects"],
  Contact: ["Is Khalid open to work?", "Download the resume", "Who is Md Khalid?"],
};

export const STARTER_QUESTIONS = [
  "Who is Md Khalid?",
  "Where does Khalid work now?",
  "What are Khalid's skills?",
  "Show me the projects",
  "How can I contact Khalid?",
];

const unique = <T,>(items: T[]) => Array.from(new Set(items));

const fallback = (): Answer => ({
  blocks: [
    {
      text: "I couldn't find that in Khalid's portfolio or resume, so I won't guess. You can ask about experience, skills, projects, education, or achievements, or ask Khalid directly.",
    },
  ],
  links: CHUNKS.find((c) => c.id === "email")?.links ?? [],
  sources: [],
  suggestions: STARTER_QUESTIONS.slice(0, 3),
});

const OFFER = "I can help you with Khalid's experience, skills, projects, education, or contact details. What would you like to know?";

/** Everyday messages and their replies. The first pattern found decides the reply. */
const SMALL_TALK: { pattern: RegExp; reply: string }[] = [
  {
    pattern: /\b(how (are|r) (you|u)|how('?s| is) it going|how do you do|kais[ei] (ho|hain?)|kya haal( hai)?|what'?s ?up|wass?up|sup)\b/g,
    reply: `I'm doing well, thank you for asking! ${OFFER}`,
  },
  {
    pattern: /\b((w[ao]?[ -]?)?al[ae]y?[ie]?kum[ -]?(u?s[ -]?)?)?(as[ -])?(ass?alaa?m[ou]?|aslam|salaa?m)([ -]?o)?([ -]?(w?[ao]?[ -]?)?al[ae]y?[ie]?kum)?([ -]?(wa )?rahmatullah(i)?( wa barakatuh[ou]?)?)?\b/g,
    reply: `Wa alaikum assalam! Welcome to Khalid's portfolio. ${OFFER}`,
  },
  { pattern: /\b(namast[ey]|namaskar|pranam)\b/g, reply: `Namaste! Welcome to Khalid's portfolio. ${OFFER}` },
  { pattern: /\b(sat sri akal|sasriyakal)\b/g, reply: `Sat Sri Akal! Welcome to Khalid's portfolio. ${OFFER}` },
  { pattern: /\b(good ?morning|gm)\b/g, reply: `Good morning! Welcome to Khalid's portfolio. ${OFFER}` },
  { pattern: /\bgood ?afternoon\b/g, reply: `Good afternoon! Welcome to Khalid's portfolio. ${OFFER}` },
  { pattern: /\bgood ?evening\b/g, reply: `Good evening! Welcome to Khalid's portfolio. ${OFFER}` },
  {
    pattern: /\b(good ?night|(good ?)?bye+( ?bye+)?|see (you|ya)|take care|allah hafiz|khuda hafiz)\b/g,
    reply: "Goodbye, and thank you for visiting Khalid's portfolio. Have a great day!",
  },
  {
    pattern: /\b(thanks?( you)?|thank ?u|thx|tysm|ty|shukriya|dhanyavaa?d|jazak ?allah( khair(an)?)?)\b/g,
    reply: "You're welcome! Feel free to ask anything else about Khalid's work.",
  },
  {
    pattern: /\b(nice|pleased|glad) to meet (you|u)\b/g,
    reply: `Nice to meet you too! ${OFFER}`,
  },
  {
    pattern: /\b(hi+|hey+|hell?o+|hlo+|hlw|hola|greetings|welcome)\b/g,
    reply: `Hello, and welcome to Khalid's portfolio! ${OFFER}`,
  },
  {
    pattern: /\b(great|nice|cool|awesome|perfect|excellent|amazing|wow|good|okay|ok|got it|understood)\b/g,
    reply: "Glad that helped! Feel free to ask anything else about Khalid's work.",
  },
];

/** Words that can sit around a greeting without turning it into a question. */
const GREETING_FILLER =
  /\b(md|mohd|mr|khalid|mdkhalid|sir|madam|ma'?am|bhai|bro|brother|ji|there|everyone|all|dear|friend|buddy|team|you|u|to|so|very|much|a|lot|for|your|the|this|that'?s|is|it|help(ing)?|info(rmation)?|answers?|doing|today|again|and|aap|tum)\b/g;

/** Reply for a message that is only a greeting, thanks or goodbye; otherwise null. */
const answerSmallTalk = (message: string): Answer | null => {
  const first = SMALL_TALK.find(({ pattern }) => message.search(pattern) >= 0);
  if (!first) return null;
  const withoutTalk = SMALL_TALK.reduce((text, { pattern }) => text.replace(pattern, " "), message);
  if (/[a-z0-9]/.test(withoutTalk.replace(GREETING_FILLER, " "))) return null;
  return { blocks: [{ text: first.reply }], links: [], sources: [], suggestions: STARTER_QUESTIONS.slice(0, 3) };
};

/** Removes an opening greeting, so "Hello, where does Khalid work?" is searched as a question. */
const withoutGreeting = (message: string) => {
  for (const { pattern } of SMALL_TALK) {
    const opening = message.match(new RegExp(`^\\s*(?:${pattern.source})[\\s,!.]*`, "i"));
    if (opening) return message.slice(opening[0].length);
  }
  return message;
};

/** Questions about the chatbot rather than about Khalid. */
const ABOUT_ASSISTANT = /^(help|(what|who) are (you|u)|what can (you|u) do|who (made|built|created) (you|u|this)|are (you|u) (an? )?(ai|bot|robot|human|real|chatgpt|gpt|gemini|claude)|how (do|does) (you|this) .*work|how does the (chat)?bot work)\b/;

/** Words that may surround a technology without changing what is being asked. */
const TECH_FILLER = new Set(
  tokenize("experience work skill project build role level proficient familiar comfortable learn developer engineer code coding knowledge how many where problem")
);

const describeTechnology = (tech: Technology): AnswerBlock => {
  const listed = tech.isListedSkill
    ? `Yes, **${tech.name}** is one of Khalid's listed skills${tech.level ? ` (${tech.level})` : ""}.`
    : `Yes, Khalid has worked with **${tech.name}**.`;
  return tech.usedIn.length
    ? { text: `${listed} It was used in:`, bullets: tech.usedIn }
    : { text: listed };
};

/** Answers "does Khalid know X" from the technology list, and says what is missing. */
const answerTechnology = (terms: string[]): Answer | null => {
  const found = TECH_TERMS.filter(({ terms: t }) => t.every((term) => terms.includes(term)));
  // Keep "AI Voice Agents" but drop shorter names contained in it
  const specific = found.filter(
    (a) => !found.some((b) => b !== a && b.terms.length > a.terms.length && a.terms.every((t) => b.terms.includes(t)))
  );
  if (!specific.length) return null;

  const matched = new Set(specific.flatMap(({ terms: t }) => t));
  const rest = unique(terms).filter((t) => !matched.has(t) && !TECH_FILLER.has(t) && !SOFT_WORDS.has(t));
  if (rest.some((term) => VOCABULARY.has(term))) return null;

  const techs = specific.slice(0, 4).map(({ tech }) => tech);
  const blocks = techs.map(describeTechnology);
  if (rest.length) {
    blocks.push({ text: `I couldn't find anything about ${rest.map((t) => `"${t}"`).join(" or ")} in the portfolio or resume.` });
  }
  return {
    blocks,
    links: [],
    sources: unique(techs.flatMap((t) => t.sections)),
    suggestions: SUGGESTIONS.Skills,
  };
};

const answerOne = (question: string, topicId?: string): Answer => {
  const lower = question.toLowerCase().trim();
  const terms = tokenize(question).map(correct);
  const topic = CHUNKS.find((c) => c.id === topicId);

  // "Tell me more" continues with the rest of the section being discussed
  if (!terms.length && topic && /\b(more|details?|else)\b/.test(lower) && !/khalid/.test(lower)) {
    const more = CHUNKS.filter((c) => c.section === topic.section && c.id !== topic.id && c.kind === "overview").slice(0, 2);
    if (more.length) return fromChunks(more);
  }

  if (ABOUT_ASSISTANT.test(lower)) return fromChunks(CHUNKS.filter((c) => c.id === "assistant"));

  // Only a name or filler ("khalid", "tell me about mdkhalid") means the profile
  if (!terms.length) {
    return /\w/.test(lower) ? fromChunks(CHUNKS.filter((c) => c.id === "profile")) : fallback();
  }

  const technology = answerTechnology(terms);
  if (technology) return technology;

  const refersBack = topic && /\b(there|it|that|this|they|them)\b/.test(lower);
  const hits = retrieve(terms, refersBack ? tokenize(topic.title) : []);
  const best = hits.find((hit) => hit.coverage >= MIN_COVERAGE);
  if (!best) return fallback();

  if (best.chunk.kind === "overview") {
    const { group } = best.chunk;
    return fromChunks(group ? CHUNKS.filter((c) => c.group === group) : [best.chunk]);
  }

  const details = hits
    .filter((h) => h.chunk.kind === "detail" && h.coverage >= MIN_COVERAGE && h.score >= best.score * 0.55)
    .slice(0, 3)
    .map((h) => h.chunk);
  return {
    ...fromChunks(details),
    blocks: [
      {
        text: "Here's what Khalid's portfolio says about that:",
        bullets: details.map((c) => `**${c.title}:** ${c.text.replace(/\*\*/g, "")}`),
      },
    ],
  };
};

const fromChunks = (chunks: Chunk[]): Answer => ({
  blocks: chunks.map(({ text, bullets }) => ({ text, bullets })),
  links: chunks.flatMap((c) => c.links ?? []),
  sources: unique(chunks.map((c) => c.section)),
  suggestions: SUGGESTIONS[chunks[0].section],
  topicId: chunks[0].id,
});

/** Answers a question using only the portfolio and resume content. */
export const ask = (question: string, topicId?: string): Answer => {
  const smallTalk = answerSmallTalk(question.toLowerCase());
  if (smallTalk) return smallTalk;
  const cleaned = withoutGreeting(question);

  // Two questions in one message are answered one after the other
  const parts = cleaned
    .split(/[?\n;]+|(?:,\s*)?\band\s+(?=(?:what|where|who|how|when|which|does|is|tell|show)\b)/i)
    .map((part) => part.trim())
    .filter((part) => /\w/.test(part))
    .slice(0, 3);
  if (!parts.length) return fallback();

  const answers = parts.map((part) => answerOne(part, topicId));
  if (answers.length === 1) return answers[0];
  const last = answers[answers.length - 1];
  const seen = new Set<string>();
  return {
    blocks: answers.flatMap((a) => a.blocks).filter(({ text }) => !seen.has(text) && seen.add(text)),
    links: answers.flatMap((a) => a.links).filter((l, i, all) => all.findIndex((o) => o.href === l.href) === i),
    sources: unique(answers.flatMap((a) => a.sources)),
    suggestions: last.suggestions,
    topicId: last.topicId,
  };
};
