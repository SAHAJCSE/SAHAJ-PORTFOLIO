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
import TileLoaderOverlay from './components/TileLoaderOverlay';
import IntroPreloader from './components/IntroPreloader';
import BottomScrollBlur from './components/BottomScrollBlur';
import SahajAISidebar from './components/SahajAISidebar';
import CurvedMarquee from './components/CurvedMarquee';

const PAGES = ['home', 'work', 'sidequests', 'about'];

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.slice(1);
  return PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [theme, setTheme] = useState(getInitialTheme);
  const [paused, setPaused] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [hasUnboxed, setHasUnboxed] = useState(false);
  const [wipeState, setWipeState] = useState(null);
  const [tileRun, setTileRun] = useState(null);
  const busyRef = useRef(false);
  const midpointActionRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.body.classList.toggle('paused', paused);
  }, [paused]);

  useEffect(() => {
    document.title = `Sahaj — ${
      page === 'home' ? 'Designer & Builder' : page[0].toUpperCase() + page.slice(1)
    }`;
  }, [page]);

  const startWipe = useCallback((x, y, label, variant, action, mode = 'circle') => {
    if (busyRef.current) return;
    busyRef.current = true;
    midpointActionRef.current = action;
    setWipeState({ x, y, label, variant, mode, id: Date.now() });
  }, []);

  const startTileLoader = useCallback((action) => {
    if (busyRef.current) return;
    busyRef.current = true;
    midpointActionRef.current = action;
    setTileRun({ id: Date.now() });
  }, []);

  const handleNavigate = useCallback(
    (targetPage, x = window.innerWidth / 2, y = window.innerHeight / 2) => {
      if (!PAGES.includes(targetPage) || targetPage === page || busyRef.current) return;
      const navigateAction = () => {
        setPage(targetPage);
        window.scrollTo(0, 0);
        if (window.location.hash.slice(1) !== targetPage) {
          window.history.replaceState(null, '', `#${targetPage}`);
        }
      };
      if (targetPage === 'about') {
        startTileLoader(navigateAction);
        return;
      }
      const label = targetPage === 'home' ? 'Home' : targetPage[0].toUpperCase() + targetPage.slice(1);
      const wipeVariant = theme === 'dark' ? 'light' : 'dark';
      startWipe(x, y, label, wipeVariant, navigateAction, 'zoom');
    },
    [page, theme, startWipe, startTileLoader]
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
    const onHashChange = () => {
      const next = window.location.hash.slice(1) || 'home';
      if (PAGES.includes(next) && next !== page) {
        handleNavigate(next, window.innerWidth / 2, window.innerHeight / 2);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [page, handleNavigate]);

  return (
    <>
      {!introDone && <IntroPreloader onComplete={() => setIntroDone(true)} />}

      <WipeOverlay
        wipeState={wipeState?.mode === 'pixel' ? null : wipeState}
        onMidpoint={() => midpointActionRef.current?.()}
        onComplete={() => {
          midpointActionRef.current = null;
          busyRef.current = false;
          setWipeState(null);
        }}
      />

      <PixelThemeOverlay
        wipeState={wipeState?.mode === 'pixel' ? wipeState : null}
        onMidpoint={() => midpointActionRef.current?.()}
        onComplete={() => {
          midpointActionRef.current = null;
          busyRef.current = false;
          setWipeState(null);
        }}
      />

      <TileLoaderOverlay
        activeRun={tileRun}
        onMidpoint={() => midpointActionRef.current?.()}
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
          onToggleAI={() => setAiOpen((v) => !v)}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="page-zoom-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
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

        <CurvedMarquee />

        <Footer currentPage={page} onNavigate={handleNavigate} />
      </div>

      {introDone && <BottomScrollBlur currentPage={page} />}

      <SahajAISidebar
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
