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
    handleCap: '/assets/hero/handle-cap.svg',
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
  footer: {
    folder: '/assets/footer/folder.svg',
    clip: '/assets/footer/clip.webp',
  },
};

export const WORK_ITEMS = [
  {
    id: 'taskbar-agent',
    title: 'AI agent in the taskbar',
    meta: 'Product design & coding · 2026',
    type: 'video',
    video: '/assets/work/videos/system-tray.webm',
    poster: '/assets/work/videos/poster-boilerplate.jpg',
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
    image: '/assets/work/case-study-design-system/01-redline-spec.webp',
    summary:
      'Standardizing error, empty, and recovery states across desktop and web shells — turning fragmented legacy dialogs (like Error 1001) into a unified, accessible token-driven pattern library.',
    highlights: [
      'Strict max-width rules for headings, subheadings, and action button groups',
      'Unified iconography and calm recovery language across network, auth, and shell failures',
      'Reduced one-off error layouts by consolidating 9 surface variants into one composable spec',
    ],
    gallery: [
      {
        src: '/assets/work/case-study-design-system/01-redline-spec.webp',
        caption: 'Redline spec: heading width, subheading wrap, and max button stack',
      },
      {
        src: '/assets/work/case-study-design-system/02-legacy-error-1001.webp',
        caption: 'Before: legacy Error 1001 stack trace dialog',
      },
      {
        src: '/assets/work/case-study-design-system/03-network-recovery.webp',
        caption: 'After: calm network disconnection recovery state',
      },
      {
        src: '/assets/work/case-study-design-system/04-shell-reload.webp',
        caption: 'Shell reload fallback with unified 3D warning emblem',
      },
      {
        src: '/assets/work/case-study-design-system/05-account-discovery.webp',
        caption: 'Account discovery prompt with single primary CTA',
      },
      {
        src: '/assets/work/case-study-design-system/06-sidebar-offline.webp',
        caption: 'Compact sidebar shell state for offline recovery',
      },
      {
        src: '/assets/work/case-study-design-system/07-spacing-rhythm.webp',
        caption: 'Consistent spacing rhythm across responsive window widths',
      },
      {
        src: '/assets/work/case-study-design-system/08-account-switcher.webp',
        caption: 'Minimal account switcher fallback',
      },
      {
        src: '/assets/work/case-study-design-system/09-app-load-error.webp',
        caption: 'Unified app-load error template in light shell',
      },
    ],
  },
  {
    id: 'quick-shortcuts',
    title: 'Quick view shortcuts',
    meta: 'Interaction · 2025',
    type: 'video',
    video: '/assets/work/videos/researcher-high.webm',
    poster: '/assets/work/videos/poster-boilerplate.jpg',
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
    video: '/assets/work/videos/notifications.webm',
    poster: '/assets/work/videos/poster-boilerplate.jpg',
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

export const EDUCATION_ITEMS = [
  {
    id: 'chitkara-cse',
    institution: 'Chitkara University',
    subtitle: 'Bachelor of Engineering in Computer Science & Engineering (B.E. CSE)',
    period: '2025 – 2029',
    badge: 'cu',
    url: 'https://www.chitkara.edu.in/',
  },
  {
    id: 'kv-sirsa-12',
    institution: 'Kendriya Vidyalaya No. 1, A.F.S. Sirsa',
    subtitle: 'Class XII — Senior Secondary (Air Force Station)',
    period: '2024 – 2025',
    badge: 'kvs',
    url: 'https://no1sirsa.kvs.ac.in/',
  },
  {
    id: 'kv-sirsa-10',
    institution: 'Kendriya Vidyalaya No. 1, A.F.S. Sirsa',
    subtitle: 'Class X — Secondary School (Air Force Station)',
    period: '2023 – 2024',
    badge: 'kvs',
    url: 'https://no1sirsa.kvs.ac.in/',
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

