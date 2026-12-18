export const ASSETS = {
  logoFace: '/assets/brand/logo.jpg',
  aboutPortrait: '/assets/about/portrait.jpg',
  navHighlights: {
    work: '/assets/nav/work-highlight.webp',
    sidequests: '/assets/nav/sidequests-highlight.webp',
    about: '/assets/nav/about-highlight.png',
  },
  hero: {
    underline: '/assets/hero/underline.svg',
    glow: '/assets/hero/glow.webp',
    cards: [
      {
        id: 'code',
        title: 'Building in Code',
        go: 'work',
        webp: '/assets/hero/card-building-code.webp',
        avif: '/assets/hero/card-building-code.avif',
        doodle: 'burst',
      },
      {
        id: 'ai',
        title: 'Designing AI Products',
        go: 'work',
        webp: '/assets/hero/card-designing.webp',
        avif: '/assets/hero/card-designing.avif',
        doodle: 'burst',
      },
      {
        id: 'story',
        title: 'Storytelling + Play',
        go: 'sidequests',
        webp: '/assets/hero/card-storytelling.webp',
        avif: '/assets/hero/card-storytelling.avif',
        doodle: 'burst',
      },
    ],
  },
  icons: {
    tools: '/assets/work/icons/tools.svg',
    tree: '/assets/work/icons/tree.svg',
  },
};

export const WORK_ITEMS = [
  {
    id: 'codekaro-dev',
    title: 'CodeKaro.dev',
    meta: 'JAVA OOP • FULL-STACK • WEB APP',
    type: 'images',
    image: '/assets/aistudio/image_9210488e.png',
    liveUrl: 'https://codekaro-two.vercel.app/',
    githubUrl: 'https://github.com/SAHAJCSE/CodeKaro.dev',
    tech: [
      'React',
      'TypeScript',
      'Express',
      'Vite',
      'Tailwind CSS',
      'Firebase Auth & Firestore',
      'Java 17 JDK',
      'Python 3',
      'Docker',
      'Vercel',
    ],
    gallery: [
      {
        src: '/assets/aistudio/image_9210488e.png',
        caption: 'CodeKaro.dev landing hero — ASCII matrix backdrop & focused coding entry',
      },
      {
        src: '/assets/aistudio/image_a5caec06.png',
        caption: 'Interactive footer & navigation — write Java, run real tests, built with Rajeev, Shubham, Duwarka & Sahaj',
      },
    ],
    brief:
      'A calm Java OOP practice workspace built with three Chitkara University teammates. Features 41 Java problems with real test-case verdicts, Firebase Auth, and submission heatmaps.',
    summary:
      'A calm, focused Java practice workspace and online judge built with three Chitkara University teammates (Rajeev, Shubham, Duwarka, and Sahaj) to master Object-Oriented Programming. Features 41 curated Java problems across Practice Tests 1–15 with real test-case execution, instant verdicts, Firebase Auth (Google, GitHub & Email OTP), submission heatmaps, and both local Python/JDK and cloud deployment.',
    highlights: [
      '41 Java OOP problems from Practice Tests 1–15, each with Solution.java starter signatures, problem statements, and real Test.java judge suites.',
      'Real compilation and execution engine reporting PASS, FAIL (with Expected vs. Actual output diff), Compilation Error, Runtime Error, and 2s Time Limit Exceeded verdicts.',
      'Interactive Practice IDE with Ctrl+Enter test execution, submission streak heatmap, developer profile dashboard, Light/Dark themes, and Skyline visuals.',
      'Full-stack Express + Vite + TypeScript backend integrated with Firebase Authentication (Google, GitHub & Nodemailer Email OTP) and Cloud Firestore.',
      'Built for zero-friction running via local Python 3 + Java 11/17 JDK CLI/server (app.py / judge.py), Java 17 Docker containers, and Vercel serverless endpoints.',
    ],
  },
  {
    id: 'fintrack-ai',
    title: 'FinTrack AI',
    meta: 'FINTECH • REACT 19 • WEB APP',
    type: 'images',
    image: '/assets/aistudio/image_b379c5de.png',
    liveUrl: 'https://fintrackai-g9-fee-project.vercel.app/',
    githubUrl: 'https://github.com/SAHAJCSE/FintrackAi',
    tech: [
      'React 19',
      'JavaScript',
      'Vite 6',
      'Tailwind CSS',
      'React Router',
      'Context API',
      'localStorage',
      'Vercel',
    ],
    gallery: [
      {
        src: '/assets/aistudio/image_b379c5de.png',
        caption: 'FinTrack AI landing page — multilingual switch (English, Hindi, Punjabi) & Light/Dark themes',
      },
      {
        src: '/assets/aistudio/image_2a68ad87.png',
        caption: 'FinTrack AI dashboard — financial health score, natural-language expense bar, NSE picks & spending overview',
      },
    ],
    brief:
      'A React 19 and Vite personal finance dashboard for tracking expenses, budgets, and financial health using browser localStorage. Features natural-language quick entry, activity calendars, rule-based AI coaching, Money Jars, and English/Hindi/Punjabi support.',
    summary:
      'A personal finance dashboard built with React 19, Vite, Context API, Tailwind CSS, and browser localStorage to track income, expenses, and category budgets cleanly. Includes natural-language quick entry, a rule-based AI finance coach, simulated receipt preview, No-Spend activity calendar, Money River, Money Jars, Split Bills, NSE stock suggestions, Light/Dark themes, and English/Hindi/Punjabi language switching.',
    highlights: [
      'Natural-language smart command bar ("swiggy 450 yesterday") and rule-based local AI financial coach without external LLM dependencies.',
      'Interactive Dashboard tracking total balance, income/expense flow, financial health score, category budgets, and activity heatmap calendar.',
      'Dedicated financial views including Money River, Money Jars, Split Bills, Subscriptions, simulated Receipt Scanner preview, and NSE stock suggestions.',
      'Supports English, Hindi, and Punjabi UI switching, Light/Dark themes, and client-side localStorage persistence deployed on Vercel.',
    ],
  },
  {
    id: 'sonu-diesel-bhatti',
    title: 'Sonu Diesel Bhatti',
    meta: 'BUSINESS PLATFORM • REACT 19 • PWA',
    type: 'images',
    workPageOnly: true,
    image: '/assets/aistudio/image_49acab0b.png',
    liveUrl: 'https://sonu-disel-bathi.vercel.app/',
    githubUrl: 'https://github.com/SAHAJCSE/Sonu-Disel-Bathi-',
    tech: [
      'React 19',
      'TypeScript',
      'Express',
      'Vite 8',
      'Tailwind CSS',
      'Firebase & PostgreSQL',
      'PWA',
      'Vercel',
    ],
    gallery: [
      {
        type: 'image',
        src: '/assets/aistudio/image_49acab0b.png',
        caption: 'Sonu Diesel Bhatti desktop catalogue — search, voice input, budget filters & commercial burner lineup',
      },
      {
        type: 'iphone',
        src: '/assets/aistudio/image_31e29a01.png',
        caption: 'Mobile storefront UI inside iPhone frame — voice search, budget & category filters, cart & admin tabs',
      },
      {
        type: 'image',
        fit: 'contain',
        src: '/assets/aistudio/image_cb18c025.png',
        caption: 'Sonu Diesel Bhatti storefront signage — diesel, gas & chapati bhattis available year-round',
      },
      {
        type: 'image',
        fit: 'contain',
        src: '/assets/aistudio/sonu_diesel_logo.png',
        caption: 'Original workshop storefront brought online into one centralized digital product & inventory platform',
      },
    ],
    brief:
      'A full-stack digital catalogue and multi-location inventory platform built from scratch to take a traditional bhatti manufacturing business online with voice search, budget filters, and an admin dashboard.',
    summary:
      'Designed and built independently from scratch to modernize Sonu Diesel Bhatti’s offline manufacturing operations into a centralized digital platform. Features a mobile-first product catalogue with voice search and 12+ categories, real-time stock quantities, multi-location inventory management, favourites/cart flows, PWA installability, and a dedicated admin dashboard.',
    highlights: [
      'Mobile-first Product Catalogue supporting voice search, budget filtering, 12+ burner & bhatti categories, live stock QTY badges, favourites, and cart.',
      'Multi-location Inventory & Admin Dashboard centralizing stock records and business operations across multiple shop locations.',
      'Built end-to-end with React 19, TypeScript, Express, Vite 8, Tailwind CSS, Drizzle/PostgreSQL & Firebase, and PWA support on Vercel.',
    ],
  },
];

export const TESTIMONIAL_CARDS = [
  {
    id: 't1',
    slot: 'left',
    bg: '#b6fa90',
    tilt: -10,
    sparklePos: 'top-right',
    quote:
      '“Sahaj didn’t just build the interface — he helped us rethink the entire user journey. Every prototype felt alive, sharp, and effortless to test.”',
    name: 'Neha D.',
    role: 'Principal Product Manager',
    initials: 'ND',
    avatarBg: '#1f2328',
    avatarInk: '#b6fa90',
  },
  {
    id: 't2',
    slot: 'right',
    bg: '#f9aee0',
    tilt: 5.5,
    sparklePos: 'bottom-right',
    quote:
      '“From scattered ideas to a working AI product flow in days. Sahaj made the entire design-to-code handoff smooth, fast, and stress-free.”',
    name: 'Jay K.',
    role: 'Startup Founder',
    initials: 'JK',
    avatarBg: '#1f2328',
    avatarInk: '#f9aee0',
  },
  {
    id: 't3',
    slot: 'bottom',
    bg: '#ffffff',
    tilt: 2.5,
    sparklePos: 'bottom-right',
    quote:
      '“I rarely see a student bridge visual craft and real engineering this well. Sahaj listened closely to every edge case and turned messy specs into something genuinely memorable.”',
    name: 'Fatima S.',
    role: 'Senior Product Designer',
    initials: 'FS',
    avatarBg: '#1f2328',
    avatarInk: '#ffffff',
  },
];

export const SIDEQUEST_TILES = [
  {
    title: 'Frog Friend',
    sub: '3D illustration',
    bg: 'linear-gradient(#7fd0f0, #f7a6c6)',
    minHeight: 340,
    doodle: 'burst',
  },
  {
    title: 'In Full Bloom',
    sub: 'Interactive web toy',
    bg: 'linear-gradient(#6aa8e8, #2d6aa0)',
    color: '#fff04a',
    minHeight: 230,
    doodle: 'scribble',
  },
  {
    title: 'Stamp Series',
    sub: 'Graphic design',
    bg: 'linear-gradient(135deg, #f6a21c, #d83a6c)',
    minHeight: 300,
    doodle: 'burst',
  },
  {
    title: 'Unfiltered',
    sub: 'Trailer edit',
    bg: 'linear-gradient(#2d2a35, #6a3f2a)',
    minHeight: 160,
    doodle: 'underline',
  },
  {
    title: 'Sketchbooks',
    sub: 'Scanned pages',
    bg: 'linear-gradient(135deg, #9be37a, #4fb8a0)',
    minHeight: 200,
    doodle: 'circle',
  },
  {
    title: 'Tiny Games',
    sub: 'Prototypes',
    bg: 'linear-gradient(135deg, #b78cf0, #ff9cc8)',
    minHeight: 260,
    doodle: 'burst',
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'chitkara-cse',
    institution: 'Chitkara University',
    subtitle: 'Bachelor of Engineering in Computer Science & Engineering (B.E. CSE)',
    period: '2025 – 2029',
    logo: '/assets/education/chitkara-logo.png',
    url: 'https://www.chitkara.edu.in/',
  },
  {
    id: 'kv-sirsa-12',
    institution: 'Kendriya Vidyalaya No. 1, A.F.S. Sirsa',
    subtitle: 'Class XII — Senior Secondary (Air Force Station)',
    period: '2024 – 2025',
    logo: '/assets/education/kv-logo.jpg',
    url: 'https://no1sirsa.kvs.ac.in/',
  },
  {
    id: 'kv-sirsa-10',
    institution: 'Kendriya Vidyalaya No. 1, A.F.S. Sirsa',
    subtitle: 'Class X — Secondary School (Air Force Station)',
    period: '2023 – 2024',
    logo: '/assets/education/kv-logo.jpg',
    url: 'https://no1sirsa.kvs.ac.in/',
  },
];

export const EXPERIENCE_ROWS = [];

export const TOOLKIT_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'HTML5 / CSS3' },
      { name: 'Tailwind' },
      { name: 'Vite' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Supabase' },
      { name: 'Java' },
      { name: 'SQL' },
      { name: 'JDBC' },
      { name: 'Firebase' },
      { name: 'Redis' },
    ],
  },
  {
    id: 'ai-automation',
    label: 'AI & Automation',
    items: [
      { name: 'n8n' },
      { name: 'Make' },
      { name: 'OpenAI / Claude API' },
      { name: 'AI Agent Orchestration' },
    ],
  },
  {
    id: 'other',
    label: 'Other',
    items: [
      { name: 'Figma' },
      { name: 'Linux / CLI' },
      { name: 'Vercel' },
      { name: 'Netlify' },
      { name: 'Railway' },
      { name: 'GitHub' },
      { name: 'Python' },
      { name: 'C' },
      { name: 'C++' },
    ],
  },
];

