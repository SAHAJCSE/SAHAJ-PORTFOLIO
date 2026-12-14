import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HomeHero from './components/HomeHero';
import WorkPage from './components/WorkPage';
import SidequestsPage from './components/SidequestsPage';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import WipeOverlay from './components/WipeOverlay';
import PixelThemeOverlay from './components/PixelThemeOverlay';
import PixelCircleOverlay from './components/PixelCircleOverlay';
import PixelGateOverlay from './components/PixelGateOverlay';
import ZigzagTransitionOverlay from './components/ZigzagTransitionOverlay';
import ScribbleRibbonOverlay from './components/ScribbleRibbonOverlay';
import TileLoaderOverlay from './components/TileLoaderOverlay';
import IntroPreloader from './components/IntroPreloader';
import BottomScrollBlur from './components/BottomScrollBlur';
import SahajAISidebar from './components/SahajAISidebar';
import CurvedMarquee from './components/CurvedMarquee';
import SahajPuzzleArena from './components/SahajPuzzleArena';

const PAGES = ['home', 'work', 'sidequests', 'about'];

const PAGE_SEO = {
  home: {
    title: 'Sahaj – Product Builder, AI Designer & CSE Developer',
    description:
      'Portfolio of Sahaj, a B.E. CSE student at Chitkara University building AI agents, scalable design systems, and React web apps. Explore case studies and work.',
  },
  work: {
    title: 'Work & Case Studies – Sahaj Product Builder & Designer',
    description:
      'Explore product design and engineering work by Sahaj: AI taskbar agents, a 9-screen scalable design system case study, and interactive desktop prototypes.',
  },
  sidequests: {
    title: 'Sidequests & Creative Experiments – Sahaj Portfolio',
    description:
      'Playful sidequests, 3D illustrations, interactive web toys, sketchbook scans, and tiny game prototypes designed and coded by Sahaj.',
  },
  about: {
    title: 'About Sahaj – Chitkara CSE Student, Toolkit & Story',
    description:
      'Learn about Sahaj, B.E. CSE student at Chitkara University, creator of Sonu Diesel Bhatti online, React and AI engineering toolkit, education, and hobbies.',
  },
};

function isSearchCrawler() {
  if (typeof navigator === 'undefined') return false;
  return (
    Boolean(navigator.webdriver) ||
    /bot|crawler|spider|googlebot|bingbot|slurp|duckduckbot|baiduspider|yandex/i.test(
      navigator.userAgent || ''
    )
  );
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getPageFromLocation() {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.slice(1).toLowerCase();
  if (PAGES.includes(hash)) return hash;
  const pathSegment = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (PAGES.includes(pathSegment)) return pathSegment;
  return 'home';
}

function upsertMetaTag(attrName, attrValue, content) {
  if (typeof document === 'undefined') return;
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function App() {
  const [page, setPage] = useState(getPageFromLocation);
  const [theme, setTheme] = useState(getInitialTheme);
  const [paused, setPaused] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [tttOpen, setTttOpen] = useState(false);
  const [introDone, setIntroDone] = useState(() => isSearchCrawler());
  const [hasUnboxed, setHasUnboxed] = useState(() => isSearchCrawler());
  const [wipeState, setWipeState] = useState(null);
  const [tileRun, setTileRun] = useState(null);
  const [scribbleRun, setScribbleRun] = useState(null);
  const [pageTransitionKind, setPageTransitionKind] = useState('slide-rtl');
  const busyRef = useRef(false);
  const midpointActionRef = useRef(null);
  const scribbleBusyRef = useRef(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.body.classList.toggle('paused', paused);
  }, [paused]);

  useEffect(() => {
    const seo = PAGE_SEO[page] || PAGE_SEO.home;
    const canonicalPath = page === 'home' ? '/' : `/${page}`;
    const canonicalUrl = `${window.location.origin}${canonicalPath}`;

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertCanonicalLink(canonicalUrl);
  }, [page]);

  const startWipe = useCallback((x, y, label, variant, action, mode = 'circle') => {
    if (busyRef.current) return;
    busyRef.current = true;
    midpointActionRef.current = action;
    setWipeState({ x, y, label, variant, mode, id: Date.now() });
  }, []);

  const handleWipeMidpoint = useCallback(() => {
    midpointActionRef.current?.();
  }, []);

  const handleWipeComplete = useCallback(() => {
    midpointActionRef.current = null;
    busyRef.current = false;
    setWipeState(null);
  }, []);

  const handleToggleAI = useCallback(() => {
    if (aiOpen) {
      setAiOpen(false);
      return;
    }
    if (scribbleBusyRef.current) return;
    scribbleBusyRef.current = true;
    setScribbleRun({ id: Date.now(), label: 'S-AI' });
  }, [aiOpen]);

  const handleScribbleMidpoint = useCallback(() => {
    setAiOpen(true);
  }, []);

  const handleScribbleComplete = useCallback(() => {
    scribbleBusyRef.current = false;
    setScribbleRun(null);
  }, []);

  const handleNavigate = useCallback(
    (targetPage, x = window.innerWidth / 2, y = window.innerHeight / 2) => {
      if (!PAGES.includes(targetPage) || targetPage === page || busyRef.current) return;
      const navigateAction = () => {
        setPage(targetPage);
        window.scrollTo(0, 0);
        const targetPath = targetPage === 'home' ? '/' : `/${targetPage}`;
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.pushState({ page: targetPage }, '', targetPath);
        }
      };

      const label = targetPage === 'home' ? 'Home' : targetPage[0].toUpperCase() + targetPage.slice(1);
      const wipeVariant = 'dark';

      if (targetPage === 'work') {
        setPageTransitionKind('pixel-circle');
        startWipe(x, y, label, wipeVariant, navigateAction, 'pixel-circle');
        return;
      }

      if (targetPage === 'sidequests') {
        setPageTransitionKind('pixel-gate');
        startWipe(x, y, label, wipeVariant, navigateAction, 'pixel-gate');
        return;
      }

      if (targetPage === 'about') {
        setPageTransitionKind('zigzag');
        startWipe(x, y, label, wipeVariant, navigateAction, 'zigzag');
        return;
      }

      setPageTransitionKind('slide-rtl');
      startWipe(x, y, label, wipeVariant, navigateAction, 'slide-rtl');
    },
    [page, startWipe]
  );

  const handleToggleTheme = useCallback(
    (x = window.innerWidth - 60, y = 26) => {
      if (busyRef.current) return;
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const label = nextTheme === 'light' ? 'White Mode' : 'Dark Mode';
      startWipe(
        x,
        y,
        label,
        nextTheme,
        () => {
          setTheme(nextTheme);
        },
        'pixel'
      );
    },
    [theme, startWipe]
  );

  useEffect(() => {
    const syncLocation = () => {
      const next = getPageFromLocation();
      if (PAGES.includes(next) && next !== page) {
        handleNavigate(next, window.innerWidth / 2, window.innerHeight / 2);
      }
    };
    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
    };
  }, [page, handleNavigate]);

  const stageMotion =
    pageTransitionKind === 'pixel-circle'
      ? {
          initial: { opacity: 1, scale: 1 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 1, transition: { duration: 0.01 } },
        }
      : pageTransitionKind === 'pixel-gate'
        ? {
            initial: { opacity: 0, scale: 0.98 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 1.015 },
          }
        : {
            initial: { opacity: 0, x: 76 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -76 },
          };

  const isStandardWipe =
    wipeState &&
    wipeState.mode !== 'pixel' &&
    wipeState.mode !== 'pixel-circle' &&
    wipeState.mode !== 'pixel-gate' &&
    wipeState.mode !== 'zigzag';

  return (
    <>
      {!introDone && <IntroPreloader onComplete={() => setIntroDone(true)} />}

      <WipeOverlay
        wipeState={isStandardWipe ? wipeState : null}
        onMidpoint={handleWipeMidpoint}
        onComplete={handleWipeComplete}
      />

      <PixelCircleOverlay
        wipeState={wipeState?.mode === 'pixel-circle' ? wipeState : null}
        onMidpoint={handleWipeMidpoint}
        onComplete={handleWipeComplete}
      />

      <PixelGateOverlay
        wipeState={wipeState?.mode === 'pixel-gate' ? wipeState : null}
        onMidpoint={handleWipeMidpoint}
        onComplete={handleWipeComplete}
      />

      <ZigzagTransitionOverlay
        wipeState={wipeState?.mode === 'zigzag' ? wipeState : null}
        onMidpoint={handleWipeMidpoint}
        onComplete={handleWipeComplete}
      />

      <ScribbleRibbonOverlay
        activeRun={scribbleRun}
        onMidpoint={handleScribbleMidpoint}
        onComplete={handleScribbleComplete}
      />

      <PixelThemeOverlay
        wipeState={wipeState?.mode === 'pixel' ? wipeState : null}
        onMidpoint={handleWipeMidpoint}
        onComplete={handleWipeComplete}
      />

      <TileLoaderOverlay
        activeRun={tileRun}
        onMidpoint={handleWipeMidpoint}
        onComplete={() => {
          midpointActionRef.current = null;
          busyRef.current = false;
          setTileRun(null);
        }}
      />

      <div className="frame">
        <Navbar
          currentPage={page}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          aiOpen={aiOpen}
          onToggleAI={handleToggleAI}
          introDone={introDone}
        />

        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              className="page-zoom-stage"
              initial={stageMotion.initial}
              animate={stageMotion.animate}
              exit={stageMotion.exit}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              {page === 'home' && (
                <HomeHero
                  onNavigate={handleNavigate}
                  paused={paused}
                  onTogglePause={() => setPaused((p) => !p)}
                  introDone={introDone}
                  hasUnboxed={hasUnboxed}
                  onUnboxComplete={() => setHasUnboxed(true)}
                />
              )}
              {page === 'work' && <WorkPage />}
              {page === 'sidequests' && <SidequestsPage />}
              {page === 'about' && <AboutPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <CurvedMarquee />

        <Footer
          currentPage={page}
          onNavigate={handleNavigate}
          onPlayTicTacToe={() => setTttOpen(true)}
        />
      </div>

      <SahajPuzzleArena open={tttOpen} onClose={() => setTttOpen(false)} />

      {introDone && <BottomScrollBlur currentPage={page} />}

      <SahajAISidebar
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
