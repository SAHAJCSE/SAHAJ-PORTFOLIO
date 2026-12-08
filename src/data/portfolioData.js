export const ASSETS = {
  logoFace: '/assets/sahaj-logo.jpg',
  aboutPortrait: '/assets/sahaj-portrait.jpg',
  navHighlights: {
    work: '/assets/header-work-highlight-BEt-fIJ0.webp',
    sidequests: '/assets/header-sidequests-highlight-C2-WqFhh.webp',
    about: '/assets/header-about-highlight-OW182N5F.png',
  },
  hero: {
    underline: '/assets/underline--NMJ3xIc.svg',
    glow: '/assets/glow-BG7Wm0WL.webp',
    handleCap: '/assets/svg-3.svg',
    cards: [
      {
        id: 'code',
        title: 'Building in Code',
        go: 'work',
        webp: '/assets/card-building-code-DlIjbgOK.webp',
        avif: '/assets/card-building-code-a3thJu_4.avif',
        doodle: 'burst',
      },
      {
        id: 'ai',
        title: 'Designing AI Products',
        go: 'work',
        webp: '/assets/card-designing-DUxvKk9Z.webp',
        avif: '/assets/card-designing-DfKjGJun.avif',
        doodle: 'burst',
      },
      {
        id: 'story',
        title: 'Storytelling + Play',
        go: 'sidequests',
        webp: '/assets/card-storytelling-Dv4YAJCJ.webp',
        avif: '/assets/card-storytelling-Bq-YTWuA.avif',
        doodle: 'burst',
      },
    ],
  },
  icons: {
    tools: '/assets/work-tools-CLvGXJhU.svg',
    tree: '/assets/work-tree-hqKc4b0T.svg',
  },
  footer: {
    folder: '/assets/footer-folder-Bf0Vax0W.svg',
    clip: '/assets/footer-clip-Ces4c4e_.webp',
  },
};

export const WORK_ITEMS = [
  {
    id: 'taskbar-agent',
    title: 'AI agent in the taskbar',
    meta: 'Product design & coding · 2026',
    type: 'video',
    video: '/assets/work-system-tray-CNqeYjHy.webm',
    poster: '/assets/work-boilerplate-KmmJ-X94.jpg',
    summary:
      'An ambient AI companion anchored directly in the desktop system tray — letting users summon context-aware actions, inspect live workflows, and hand off tasks without breaking focus.',
    highlights: [
      'System-tray popover architecture with instant keyboard & pointer invocation',
      'Live status micro-animations and compact multi-step progress states',
      'Built end-to-end in code to validate real interaction latency and motion feel',
    ],
  },
  {
    id: 'design-system',
    title: 'A scalable design system',
    meta: 'System design · 2026',
    badge: 'READ CASE STUDY',
    type: 'image',
    image: '/assets/asd1-Bnv0VO6t.webp',
    summary:
      'Standardizing error, empty, and recovery states across desktop and web shells — turning fragmented legacy dialogs (like Error 1001) into a unified, accessible token-driven pattern library.',
    highlights: [
      'Strict max-width rules for headings, subheadings, and action button groups',
      'Unified iconography and calm recovery language across network, auth, and shell failures',
      'Reduced one-off error layouts by consolidating 9 surface variants into one composable spec',
    ],
    gallery: [
      {
        src: '/assets/asd1-Bnv0VO6t.webp',
        caption: 'Redline spec: heading width, subheading wrap, and max button stack',
      },
      {
        src: '/assets/shell2-A88JhGCa.webp',
        caption: 'Before: legacy Error 1001 stack trace dialog',
      },
      {
        src: '/assets/page-DNIOH9CK.webp',
        caption: 'After: calm network disconnection recovery state',
      },
      {
        src: '/assets/shell1-B6xCULc2.webp',
        caption: 'Shell reload fallback with unified 3D warning emblem',
      },
      {
        src: '/assets/ffff1-BUWZA2fc.webp',
        caption: 'Account discovery prompt with single primary CTA',
      },
      {
        src: '/assets/ffff2-CbQoGy7b.webp',
        caption: 'Compact sidebar shell state for offline recovery',
      },
      {
        src: '/assets/ffff3-Z1JlxDmb.webp',
        caption: 'Consistent spacing rhythm across responsive window widths',
      },
      {
        src: '/assets/asd3-BsZvSblN.webp',
        caption: 'Minimal account switcher fallback',
      },
      {
        src: '/assets/dasd1-orTixoSV.webp',
        caption: 'Unified app-load error template in light shell',
      },
    ],
  },
  {
    id: 'quick-shortcuts',
    title: 'Quick view shortcuts',
    meta: 'Interaction · 2025',
    type: 'video',
    video: '/assets/work-researcher-high-blr4iCmv.webm',
    poster: '/assets/work-boilerplate-KmmJ-X94.jpg',
    summary:
      'High-craft interaction design for deep research workflows — surfacing citations, quick-peek summaries, and keyboard shortcuts inline so users stay in flow.',
    highlights: [
      'Fluid transitions between overview cards and deep-dive research threads',
      'Tactile hover states and non-intrusive inline previews',
      'Designed around speed, legibility, and zero modal fatigue',
    ],
  },
  {
    id: 'desktop-home',
    title: 'Desktop home experience',
    meta: 'Product design · 2025',
    type: 'video',
    video: '/assets/work-notifications-resized-DEbDrCMl.webm',
    poster: '/assets/work-boilerplate-KmmJ-X94.jpg',
    summary:
      'Your day, planned. A calm desktop home surface combining proactive notifications, upcoming reviews, and workspace context into a single coherent entry point.',
    highlights: [
      'Smart notification grouping that surfaces what actually needs attention',
      'Seamless handoff from desktop home cards into active agent threads',
      'Tested across light and dark desktop wallpapers for visual balance',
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

export const EXPERIENCE_ROWS = [
  { role: 'Your latest role', company: 'Company', year: '2026' },
  { role: 'Your previous role', company: 'Company', year: '2025' },
  { role: 'Internship or project', company: 'Company', year: '2024' },
];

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

