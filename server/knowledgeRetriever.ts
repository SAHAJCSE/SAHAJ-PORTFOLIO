import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export type KnowledgeTopic =
  | 'personal'
  | 'education'
  | 'skills'
  | 'projects'
  | 'achievements'
  | 'experience'
  | 'interests'
  | 'career-goals'
  | 'contact';

export interface SuggestedAction {
  label: string;
  page?: 'work' | 'about' | 'sidequests';
  href?: string;
}

export interface RetrievedKnowledge {
  topics: KnowledgeTopic[];
  contextJson: string;
  suggestedAction?: SuggestedAction;
}

const KNOWLEDGE_FILES: Record<KnowledgeTopic, string> = {
  personal: 'personal.json',
  education: 'education.json',
  skills: 'skills.json',
  projects: 'projects.json',
  achievements: 'achievements.json',
  experience: 'experience.json',
  interests: 'interests.json',
  'career-goals': 'career-goals.json',
  contact: 'contact.json',
};

const TOPIC_KEYWORDS: Record<Exclude<KnowledgeTopic, 'personal'>, string[]> = {
  education: [
    'education',
    'college',
    'university',
    'chitkara',
    'cgpa',
    'gpa',
    'grade',
    'semester',
    'degree',
    'btech',
    'b.tech',
    'b.e',
    'cse',
    'study',
    'studying',
    'student',
    'graduat',
    'school',
    'kv',
    'kendriya',
    'sirsa',
    '10th',
    '12th',
    'academic',
  ],
  skills: [
    'skill',
    'tech',
    'stack',
    'language',
    'framework',
    'tool',
    'react',
    'javascript',
    'typescript',
    'html',
    'css',
    'tailwind',
    'vite',
    'java',
    'sql',
    'mysql',
    'dbms',
    'database',
    'supabase',
    'firebase',
    'redis',
    'jdbc',
    'node',
    'express',
    'api',
    'backend',
    'frontend',
    'full-stack',
    'fullstack',
    'python',
    'c++',
    'dsa',
    'algorithm',
    'n8n',
    'make',
    'figma',
    'vercel',
    'git',
    'linux',
    'gsap',
    'framer',
    'ai',
    'automation',
    'agent',
    'know',
  ],
  projects: [
    'project',
    'work',
    'built',
    'build',
    'portfolio',
    'codekaro',
    'code-karo',
    'judge',
    'oops',
    'fintrack',
    'fintrackai',
    'budget',
    'java',
    'sonu',
    'diesel',
    'bhatti',
    'bathi',
    'sidequest',
    'experiment',
    'prototype',
    'unfinished',
    'in progress',
    'progress',
    'status',
    'demo',
    'live',
    'repo',
    'github',
    'finance',
    'app',
    'website',
    'shipped',
    'made',
    'create',
    'compare',
    'comparison',
    'contribution',
    'feature',
    'mandala',
    'frog',
    'bloom',
    'tiny game',
  ],
  achievements: [
    'achievement',
    'award',
    'proud',
    'accomplish',
    'highlight',
    'cgpa',
    'hackathon',
    'win',
    'certification',
    'best',
    'milestone',
  ],
  experience: [
    'experience',
    'job',
    'company',
    'intern',
    'internship',
    'work history',
    'employment',
    'worked at',
    'open source',
    'open-source',
    'opensource',
    'contributor',
    'contribute',
    'pr',
    'pull request',
    'resume',
    'cv',
    'mentor',
    'teach',
  ],
  interests: [
    'interest',
    'hobby',
    'hobbies',
    'passion',
    'like',
    'enjoy',
    'love',
    'free time',
    'outside',
    'personality',
    'drawing',
    'sketch',
    'mandala',
    'game',
    'gaming',
    'music',
    'philosophy',
    'buddha',
    'buddhism',
    'psychology',
    'badminton',
    'animation',
    'ui/ux',
    'design',
    'research',
  ],
  'career-goals': [
    'goal',
    'career',
    'future',
    'looking for',
    'opportunity',
    'opportunities',
    'hire',
    'hiring',
    'recruit',
    'recruiter',
    'intern',
    'internship',
    'freelance',
    'freelancing',
    'collaborat',
    'hackathon',
    'startup',
    'research',
    'role',
    'open to',
    'available',
    'availability',
    'network',
    'join',
    'work together',
    'partner',
  ],
  contact: [
    'contact',
    'email',
    'mail',
    'reach',
    'connect',
    'github',
    'linkedin',
    'instagram',
    'social',
    'link',
    'profile',
    'message',
    'talk',
    'get in touch',
    'dm',
    'handle',
  ],
};

let cachedStore: Record<KnowledgeTopic, unknown> | null = null;

function resolveKnowledgeBaseDir(): string {
  const cwdCandidate = path.resolve(process.cwd(), 'sahaj-knowledge');
  if (fs.existsSync(cwdCandidate)) {
    return cwdCandidate;
  }
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  const siblingCandidate = path.resolve(moduleDir, '..', 'sahaj-knowledge');
  if (fs.existsSync(siblingCandidate)) {
    return siblingCandidate;
  }
  return cwdCandidate;
}

function loadKnowledgeStore(): Record<KnowledgeTopic, unknown> {
  if (cachedStore) return cachedStore;

  const baseDir = resolveKnowledgeBaseDir();
  const store = {} as Record<KnowledgeTopic, unknown>;

  for (const [topic, fileName] of Object.entries(KNOWLEDGE_FILES) as Array<
    [KnowledgeTopic, string]
  >) {
    const resolved = path.resolve(baseDir, fileName);
    if (!resolved.startsWith(baseDir + path.sep)) {
      throw new Error(`Invalid knowledge path for topic: ${topic}`);
    }
    const raw = fs.readFileSync(resolved, 'utf8');
    store[topic] = JSON.parse(raw);
  }

  cachedStore = store;
  return store;
}

function chooseSuggestedAction(
  query: string,
  matchedTopics: KnowledgeTopic[]
): SuggestedAction | undefined {
  const q = query.toLowerCase();

  if (/\b(github|repo|repository|open[\s-]?source|codebase)\b/.test(q)) {
    return { label: 'Open GitHub', href: 'https://github.com/SAHAJCSE' };
  }
  if (/\b(codekaro|code[\s-]?karo|oops[\s-]?judge)\b/.test(q)) {
    return { label: 'Visit CodeKaro.dev', href: 'https://codekaro-two.vercel.app/' };
  }
  if (/\b(fintrack|fin[\s-]?track|fintrackai)\b/.test(q)) {
    return { label: 'Visit FinTrack AI', href: 'https://fintrackai-g9-fee-project.vercel.app/' };
  }
  if (/\b(sonu|diesel|bhatti|bathi)\b/.test(q)) {
    return { label: 'Visit Sonu Diesel Bhatti', href: 'https://sonu-disel-bathi.vercel.app/' };
  }
  if (/\b(linkedin)\b/.test(q)) {
    return {
      label: 'Open LinkedIn',
      href: 'https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/',
    };
  }
  if (/\b(sidequests?|hobb(y|ies)|mandala|drawing|tiny\s+games?|frog\s+friend|in\s+full\s+bloom)\b/.test(q)) {
    return { label: 'Explore Sidequests', page: 'sidequests' };
  }
  if (
    matchedTopics.includes('education') ||
    matchedTopics.includes('skills') ||
    matchedTopics.includes('interests')
  ) {
    return { label: 'About Sahaj', page: 'about' };
  }
  if (matchedTopics.includes('projects')) {
    return { label: 'View Work', page: 'work' };
  }
  return undefined;
}

function matchesKeyword(haystack: string, kw: string): boolean {
  if (kw.length <= 3 && /^[a-z0-9]+$/i.test(kw)) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(haystack);
  }
  return haystack.includes(kw);
}

function compactPersonal(personalObj: Record<string, unknown>) {
  return {
    name: personalObj.name,
    assistantName: personalObj.assistantName,
    portfolioUrl: personalObj.portfolioUrl,
    githubUrl: personalObj.githubUrl,
    summary: personalObj.summary,
  };
}

function compactProjects(
  projectsStore: Record<string, unknown>,
  combinedLower: string
) {
  const allProjects = Array.isArray(projectsStore.projects)
    ? (projectsStore.projects as Array<Record<string, unknown>>)
    : [];

  const specificMatches = allProjects.filter((p) => {
    const name = String(p.name || '').toLowerCase();
    if (name.includes('codekaro') && /\bcode\s*karo|codekaro|oops\b/.test(combinedLower)) return true;
    if (name.includes('fintrack') && /\bfin\s*track|fintrack\b/.test(combinedLower)) return true;
    if (name.includes('sonu') && /\bsonu|diesel|bhatti|bathi\b/.test(combinedLower)) return true;
    if (name.includes('portfolio') && /\bportfolio|s-?ai\b/.test(combinedLower)) return true;
    if (name.includes('sidequest') && /\bsidequest|frog|bloom|mandala|tiny\s*game\b/.test(combinedLower)) return true;
    return false;
  });

  const chosen = specificMatches.length > 0 ? specificMatches : allProjects;
  return {
    projects: chosen.map((p) => ({
      name: p.name,
      status: p.status,
      description: p.description,
      technologies: p.technologies,
      features: specificMatches.length > 0 ? p.features : undefined,
      sahajContribution: p.sahajContribution,
      liveDemoUrl: p.liveDemoUrl,
      githubUrl: p.githubUrl,
    })),
  };
}

export function retrieveRelevantKnowledge(
  currentMessage: string,
  recentHistory: Array<{ role: 'user' | 'assistant'; content: string }>
): RetrievedKnowledge {
  const store = loadKnowledgeStore();
  const recentContextText = recentHistory
    .slice(-4)
    .map((m) => m.content)
    .join(' ');
  const combined = `${currentMessage} ${recentContextText}`.toLowerCase();
  const currentLower = currentMessage.toLowerCase();

  const scores: Array<{ topic: Exclude<KnowledgeTopic, 'personal'>; score: number }> = [];

  for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS) as Array<
    [Exclude<KnowledgeTopic, 'personal'>, string[]]
  >) {
    let score = 0;
    for (const kw of keywords) {
      if (matchesKeyword(currentLower, kw)) {
        score += kw.length > 5 ? 3 : 2;
      } else if (matchesKeyword(combined, kw)) {
        score += 1;
      }
    }
    if (score > 0) {
      scores.push({ topic, score });
    }
  }

  scores.sort((a, b) => b.score - a.score);

  const selected = new Set<KnowledgeTopic>(['personal']);

  if (scores.length === 0) {
    selected.add('education');
    selected.add('skills');
    selected.add('projects');
    selected.add('contact');
  } else {
    for (const entry of scores.slice(0, 3)) {
      selected.add(entry.topic);
    }
    if (selected.has('career-goals') || selected.has('experience')) {
      selected.add('contact');
    }
    if (
      selected.has('projects') &&
      /\b(tech|stack|language|framework|tool|built|build|used|how)\b/i.test(currentLower)
    ) {
      selected.add('skills');
    }
  }

  const topics = Array.from(selected);
  const payload: Record<string, unknown> = {};
  for (const topic of topics) {
    if (topic === 'personal' && scores.length > 0 && store.personal && typeof store.personal === 'object') {
      payload[topic] = compactPersonal(store.personal as Record<string, unknown>);
    } else if (topic === 'projects' && store.projects && typeof store.projects === 'object') {
      payload[topic] = compactProjects(store.projects as Record<string, unknown>, combined);
    } else {
      payload[topic] = store[topic];
    }
  }

  const matchedTopicNames = scores.map((s) => s.topic);
  return {
    topics,
    contextJson: JSON.stringify(payload),
    suggestedAction: chooseSuggestedAction(currentMessage, matchedTopicNames),
  };
}
