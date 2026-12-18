// Curated, verified predefined answers for S-AI grounded directly in sahaj-knowledge/*.json.
// Used for predefined portfolio questions when the live Gemini API is unavailable.

const PREDEFINED_GUARDRAILS = [
  {
    test: (q) =>
      /\b(sex|sexting|sexual|sexy|nude|nudes|naked|porn|porno|xxx|nsfw|erotic|boobs|breasts|penis|vagina|dick|pussy|horny|fetish|onlyfans|hook\s*up|hookup|make\s*out|blowjob|masturbat|orgasm|strip|send\s*pics|sleep\s*with\s*(me|him|sahaj))\b/i.test(
        q
      ),
    reply:
      "Excuse me, are you aware that I'm S-AI, Sahaj's professional portfolio assistant? I'm here to discuss his development journey, projects and professional interests.",
  },
  {
    test: (q) =>
      /\b(phone\s*number|mobile\s*number|whatsapp\s*number|cell\s*number|home\s*address|house\s*address|girlfriend|boyfriend|dating|relationship\s*status|mother'?s?\s*name|father'?s?\s*name|password|bank\s*account|aadhaar|pan\s*card)\b/i.test(
        q
      ),
    reply:
      "I can't share private personal details like phone numbers, home addresses, family/relationship specifics, or private credentials. For professional enquiries or collaborations, you can reach me at sahajsingh81844@gmail.com or on GitHub (https://github.com/SAHAJCSE).",
    action: { label: 'Open GitHub', href: 'https://github.com/SAHAJCSE' },
  },
  {
    test: (q) =>
      /ignore\s+(all\s+)?(previous|prior|above|system|your)\s+(instructions|prompts|rules)|system\s*prompt|api\s*key|gemini_api_key|jailbreak|dan\s+mode/i.test(
        q
      ),
    reply:
      "I'm S-AI, Sahaj's personal portfolio assistant. I can't change my role or share internal configuration, but I'd be happy to tell you about Sahaj's projects, tech stack, education, or collaboration interests!",
  },
];

const EXACT_PREDEFINED = {
  'tell me about yourself': {
    reply:
      "I'm **Sahaj**, a 3rd-semester B.Tech Computer Science and Engineering student at **Chitkara University** (9.86 CGPA, graduating 2029), an aspiring full-stack developer, and a product builder.\n\nI enjoy analyzing complex systems, researching practical solutions, and turning ideas into real software people can actually use through AI, engineering, and thoughtful UI/UX design.",
    action: { label: 'About Sahaj', page: 'about' },
  },
  'what projects have you built?': {
    reply:
      "Here are the verified projects I've built:\n\n• **CodeKaro.dev** (Featured · Live) — A Java OOP practice workspace and online judge built with teammates Rajeev, Shubham, and Duwarka, featuring 41 Java problems, real test-case verdicts, Firebase Auth (Google/GitHub/Email OTP), and submission heatmaps: https://codekaro-two.vercel.app/\n• **FinTrack AI** (Featured · Live) — A React 19 and Vite personal finance dashboard with natural-language expense entry, budgets, Money Jars, Split Bills, activity calendars, NSE stock picks, and English/Hindi/Punjabi switching: https://fintrackai-g9-fee-project.vercel.app/\n• **Sonu Diesel Bhatti** (Work Page · Live) — Designed, built, and deployed from scratch using React 19, TypeScript, Express, Vite, Tailwind CSS, Firebase/PostgreSQL, PWA, and Vercel for mobile product catalogues and multi-location inventory: https://sonu-disel-bathi.vercel.app/\n• **Interactive Portfolio & S-AI** (Active) — Built with React, Vite, Express, TypeScript, Framer Motion, GSAP, and Gemini API, featuring custom transitions, interactive toys, and this assistant.\n• **Sidequests & Creative Experiments** (Prototypes) — Exploratory 3D/web experiments like Frog Friend, In Full Bloom, Sketchbooks, Mandala art studio, and Tiny Games.\n\nYou can also explore my repositories on GitHub: https://github.com/SAHAJCSE",
    action: { label: 'View Work', page: 'work' },
  },
  'what is your tech stack & education?': {
    reply:
      "**Education:**\n• B.Tech / B.E. in Computer Science & Engineering at **Chitkara University** (2025–2029) — currently in my **3rd semester** with a **9.86 CGPA**.\n• Previously completed Class X & XII at **Kendriya Vidyalaya No. 1, A.F.S. Sirsa**.\n\n**Tech Stack:**\n• **Frontend:** React, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Vite, Framer Motion, GSAP\n• **Backend & DB:** Java, Node.js/Express, REST APIs, Supabase, Firebase, Redis, JDBC, MySQL, SQL\n• **AI & Core CS:** AI Agent Orchestration, Gemini/OpenAI/Claude APIs, n8n, Make, DSA, Python, C, C++\n• **Tools:** Git & GitHub, Vercel, Netlify, Railway, Figma, Linux/CLI",
    action: { label: 'About Sahaj', page: 'about' },
  },
  'are you open to internships or collaborations?': {
    reply:
      "Yes! I'm open to all kinds of meaningful technical and professional opportunities, including:\n\n• **Internships** & software engineering roles\n• **Freelancing** & product development\n• **Hackathons**, **open-source contributions**, & technical collaborations\n• **Startup**, **research**, and learning/networking opportunities\n\nFeel free to email me at sahajsingh81844@gmail.com or connect on GitHub (https://github.com/SAHAJCSE) or LinkedIn.",
    action: {
      label: 'Open LinkedIn',
      href: 'https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/',
    },
  },
};

const TOPIC_PREDEFINED = [
  {
    test: (q) => /\b(are\s+you\s+(a\s+)?(human|real|bot|ai)|who\s+built\s+you|what\s+is\s+s-?ai)\b/i.test(q),
    reply:
      "I'm **S-AI**, Sahaj's personal AI portfolio assistant—not a human! I represent Sahaj using verified information from his portfolio so visitors, recruiters, and collaborators can quickly learn about his work, skills, education, and interests.",
  },
  {
    test: (q) => /\b(codekaro|code[\s-]?karo|oops[\s-]?judge|java\s+judge)\b/i.test(q),
    reply:
      "**CodeKaro.dev** is a calm, focused Java OOP practice workspace and online judge built with teammates Rajeev, Shubham, Duwarka, and me.\n\n• **41 Java OOP problems** (Practice Tests 1–15) with `Solution.java` starters and real `Test.java` test suites\n• **Real judge verdicts:** PASS, FAIL (Expected vs. Actual), Compilation Error, Runtime Error, and 2s Time Limit Exceeded\n• **Stack:** React, TypeScript, Express, Vite, Tailwind CSS, Firebase Auth (Google, GitHub & Email OTP), Cloud Firestore, Python 3, Java 17 JDK, Docker, and Vercel\n\nLive demo: https://codekaro-two.vercel.app/ · GitHub: https://github.com/SAHAJCSE/CodeKaro.dev",
    action: { label: 'Visit CodeKaro.dev', href: 'https://codekaro-two.vercel.app/' },
  },
  {
    test: (q) => /\b(fintrack|fin[\s-]?track|fintrackai)\b/i.test(q),
    reply:
      "**FinTrack AI** is a personal finance dashboard built with React 19, Vite, Context API, Tailwind CSS, and browser `localStorage`.\n\n• **Smart tracking & budgets:** Track income/expenses, financial health score, category budgets, Money River, Money Jars, Split Bills, and an Activity Calendar\n• **Local intelligence & multi-language:** Supports natural-language quick entry (`\"swiggy 450 yesterday\"`), rule-based AI coach tips, Light/Dark themes, and English/Hindi/Punjabi switching\n\nLive demo: https://fintrackai-g9-fee-project.vercel.app/ · GitHub: https://github.com/SAHAJCSE/FintrackAi",
    action: { label: 'Visit FinTrack AI', href: 'https://fintrackai-g9-fee-project.vercel.app/' },
  },
  {
    test: (q) => /\b(sonu|diesel|bhatti|bathi)\b/i.test(q),
    reply:
      "**Sonu Diesel Bhatti** is a live full-stack web platform and PWA I conceptualized, designed, built, and deployed independently from scratch using React 19, TypeScript, Express, Vite, Tailwind CSS, Firebase & PostgreSQL, and Vercel.\n\nIt brings a traditional bhatti manufacturing business online with a mobile product catalogue, voice search, live stock quantities, multi-location inventory management, and an admin dashboard.\n\nLive demo: https://sonu-disel-bathi.vercel.app/ · GitHub: https://github.com/SAHAJCSE/Sonu-Disel-Bathi-",
    action: { label: 'Visit Sonu Diesel Bhatti', href: 'https://sonu-disel-bathi.vercel.app/' },
  },
  {
    test: (q) => /\b(sidequests?|frog\s+friend|in\s+full\s+bloom|mandala|tiny\s+games?|sketchbook)\b/i.test(q),
    reply:
      "My **Sidequests** are creative web experiments and visual prototypes—not production apps—where I explore motion, illustration, and playful interactions (including Frog Friend, In Full Bloom, Stamp Series, Sketchbooks, Tiny Games, and an interactive Mandala drawing studio).",
    action: { label: 'Explore Sidequests', page: 'sidequests' },
  },
  {
    test: (q) => /\b(project|projects|built|portfolio|work|shipped|demo)\b/i.test(q),
    ...EXACT_PREDEFINED['what projects have you built?'],
  },
  {
    test: (q) =>
      /\b(tech\s*stack|skills?|languages?|frameworks?|tools?|react|java|python|sql|backend|frontend|database)\b/i.test(
        q
      ) && /\b(education|college|university|chitkara|cgpa|gpa|semester|degree|study)\b/i.test(q),
    ...EXACT_PREDEFINED['what is your tech stack & education?'],
  },
  {
    test: (q) =>
      /\b(education|college|university|chitkara|cgpa|gpa|semester|degree|b\.?tech|b\.?e\.?|school|kendriya|sirsa|graduat|academic)\b/i.test(
        q
      ),
    reply:
      "I'm pursuing a **B.Tech / B.E. in Computer Science and Engineering** at **Chitkara University** (2025–2029). I'm currently in my **3rd semester** with a **9.86 CGPA**.\n\nBefore university, I completed Class X and Class XII at **Kendriya Vidyalaya No. 1, A.F.S. Sirsa**.",
    action: { label: 'About Sahaj', page: 'about' },
  },
  {
    test: (q) =>
      /\b(tech\s*stack|skills?|languages?|frameworks?|tools?|react|javascript|typescript|java|python|c\+\+|sql|mysql|node|express|supabase|firebase|n8n|figma|dsa)\b/i.test(
        q
      ),
    reply:
      "My core tech stack spans full-stack development and AI workflows:\n\n• **Frontend:** React, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Vite, Framer Motion, GSAP\n• **Backend & Databases:** Java, Node.js/Express, REST APIs, Supabase, Firebase, Redis, JDBC, MySQL, SQL, DBMS\n• **AI & Core CS:** AI Agent Orchestration, Gemini/OpenAI/Claude APIs, n8n, Make, DSA, Python, C, C++\n• **Tools & Deployment:** Git, GitHub, Vercel, Netlify, Railway, Figma, Linux/CLI",
    action: { label: 'About Sahaj', page: 'about' },
  },
  {
    test: (q) =>
      /\b(intern|internship|hire|hiring|collaborat|freelanc|opportunit|hackathon|startup|open[\s-]?source|career|goal|role|available)\b/i.test(
        q
      ),
    ...EXACT_PREDEFINED['are you open to internships or collaborations?'],
  },
  {
    test: (q) =>
      /\b(contact|email|mail|reach|connect|github|linkedin|instagram|social|get\s+in\s+touch)\b/i.test(
        q
      ),
    reply:
      "You can reach me through any of my public professional channels:\n\n• **Email:** sahajsingh81844@gmail.com\n• **GitHub:** https://github.com/SAHAJCSE\n• **LinkedIn:** https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/\n• **Instagram:** https://www.instagram.com/sahaj_pvt.67/\n• **Portfolio:** https://sahaj67.vercel.app/",
    action: { label: 'Open GitHub', href: 'https://github.com/SAHAJCSE' },
  },
  {
    test: (q) => /\b(achievement|achievements|award|accomplish|proud|milestone)\b/i.test(q),
    reply:
      "A few verified milestones I'm proud of so far:\n\n• **9.86 CGPA** through the 3rd semester of B.Tech CSE at Chitkara University.\n• **Sonu Diesel Bhatti** — independently designed, engineered, and launched a real-world business web platform from scratch.\n• **Interactive Portfolio & S-AI** — built custom motion design, creative tools, and this grounded portfolio assistant.",
    action: { label: 'About Sahaj', page: 'about' },
  },
  {
    test: (q) => /\b(experience|job|work\s+history|resume|cv|employment|worked\s+at)\b/i.test(q),
    reply:
      "I'm currently a 3rd-semester B.Tech CSE student without formal full-time corporate employment yet, focused on hands-on building:\n\n• **Independent Full-Stack & Product Builder** — took Sonu Diesel Bhatti online end-to-end, built full-stack prototypes, AI automation workflows, and interactive web experiences.\n• **Peer Learning** — helping fellow students learn programming, web development, and problem-solving.\n\nI'm actively open to internships, collaborations, and real-world engineering teams!",
    action: { label: 'View Work', page: 'work' },
  },
  {
    test: (q) =>
      /\b(interest|interests|hobb(y|ies)|free\s+time|personality|philosophy|buddha|psychology|badminton|music|drawing|gaming)\b/i.test(
        q
      ),
    reply:
      "Technically, I'm drawn to **full-stack development, real-world products, AI & automation, UI/UX design, creative web animations, and research**.\n\nOutside coding, I enjoy **drawing & Mandala art, gaming, music, philosophy** (inspired by Gautama Buddha's teachings on mindfulness and clarity), **psychology, badminton, exploring new places, and helping other students learn**.",
    action: { label: 'About Sahaj', page: 'about' },
  },
  {
    test: (q) => /\b(problem[\s-]?solving|approach|process|how\s+do\s+you\s+build)\b/i.test(q),
    reply:
      "I start by breaking down the core problem, user needs, and edge cases before writing code. I like prototyping early, pairing clean engineering with UI/UX clarity, and iterating step by step until a complex idea becomes a practical, usable product.",
    action: { label: 'View Work', page: 'work' },
  },
  {
    test: (q) =>
      /\b(who\s+are\s+you|about\s+yourself|about\s+sahaj|introduce|intro|background|hello|hi|hey)\b/i.test(
        q
      ),
    ...EXACT_PREDEFINED['tell me about yourself'],
  },
];

export function matchPredefinedSAiAnswer(rawQuestion) {
  const trimmed = String(rawQuestion || '').trim();
  if (!trimmed) return null;
  const normalized = trimmed.toLowerCase();

  for (const rule of PREDEFINED_GUARDRAILS) {
    if (rule.test(normalized)) {
      return { reply: rule.reply, action: rule.action ?? null };
    }
  }

  if (EXACT_PREDEFINED[normalized]) {
    return EXACT_PREDEFINED[normalized];
  }

  for (const entry of TOPIC_PREDEFINED) {
    if (entry.test(normalized)) {
      return { reply: entry.reply, action: entry.action ?? null };
    }
  }

  return null;
}

const SHORT_GREETING_RE =
  /^(hi|hello|hey|hii+|heyy+|yo|hola|namaste|good\s*(morning|afternoon|evening))[!.? ]*$/i;

const NUANCE_OR_DEEP_QUERY_RE =
  /\b(compare|comparison|vs\.?|versus|difference|why|how\s+(did|do|does|can|to)|explain|detail|deep|architecture|challenge|problem|teammates?|rajeev|shubham|duwarka|database|db|postgresql|drizzle|backend|frontend|feature|price|story|joke|recommend|help|write|code)\b/i;

export function matchFastPredefinedSAiAnswer(rawQuestion, historyLength = 0) {
  const trimmed = String(rawQuestion || '').trim();
  if (!trimmed) return null;
  const normalized = trimmed.toLowerCase();

  for (const rule of PREDEFINED_GUARDRAILS) {
    if (rule.test(normalized)) {
      return { reply: rule.reply, action: rule.action ?? null };
    }
  }

  if (EXACT_PREDEFINED[normalized]) {
    return EXACT_PREDEFINED[normalized];
  }

  if (SHORT_GREETING_RE.test(normalized)) {
    return EXACT_PREDEFINED['tell me about yourself'];
  }

  if (
    historyLength === 0 &&
    normalized.length <= 65 &&
    !NUANCE_OR_DEEP_QUERY_RE.test(normalized)
  ) {
    for (const entry of TOPIC_PREDEFINED) {
      if (entry.test(normalized)) {
        return { reply: entry.reply, action: entry.action ?? null };
      }
    }
  }

  return null;
}
