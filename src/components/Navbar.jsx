import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Home, Briefcase, Compass, User, Mail, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';

const NAV_ITEMS = [
  { id: 'work', label: 'Work', doodle: 'circle', highlight: ASSETS.navHighlights.work },
  { id: 'sidequests', label: 'Sidequests', doodle: 'burst', highlight: ASSETS.navHighlights.sidequests },
  { id: 'about', label: 'About', doodle: 'underline', highlight: ASSETS.navHighlights.about },
];

const MOBILE_LINKS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'work', label: 'Work', icon: Briefcase },
  { id: 'sidequests', label: 'Sidequests', icon: Compass },
  { id: 'about', label: 'About Me', icon: User },
  { id: 'contact', label: 'Contact', icon: Mail, isScroll: true },
];

export default function Navbar({ currentPage, onNavigate, theme, onToggleTheme, aiOpen, onToggleAI }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, page) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    setMobileOpen(false);
    onNavigate(page, x, y);
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    setTimeout(() => {
      const target = document.getElementById('contact') || document.querySelector('footer');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleThemeClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onToggleTheme(x, y);
  };

  const isDark = theme === 'dark';

  return (
    <>
      <nav className="top-nav">
        <button
          type="button"
          className="logo"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Home"
          title="Home"
        >
          <img className="logo-face" src={ASSETS.logoFace} alt="Sahaj home" />
        </button>

        <div className="nav-right">
          <div className="links">
            {NAV_ITEMS.map((item) => (
              <DoodleWrapper
                key={item.id}
                as="a"
                href={`#${item.id}`}
                doodle={item.doodle}
                className={currentPage === item.id ? 'on' : ''}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                <span className="nav-link-inner">
                  <img className="nav-highlight" src={item.highlight} alt="" aria-hidden="true" />
                  {item.label}
                </span>
              </DoodleWrapper>
            ))}
          </div>

          <button
            type="button"
            className={`sai-nav-btn ${aiOpen ? 'on' : ''}`}
            onClick={() => {
              setMobileOpen(false);
              onToggleAI();
            }}
            aria-expanded={aiOpen}
            aria-label="Open S-AI assistant sidebar"
            title="Ask Sahaj (S-AI)"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2C12.9 8.2 15.8 11.1 22 12C15.8 12.9 12.9 15.8 12 22C11.1 15.8 8.2 12.9 2 12C8.2 11.1 11.1 8.2 12 2Z"
                fill="#e87a2e"
              />
            </svg>
            <span>S-AI</span>
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={handleThemeClick}
            aria-label={isDark ? 'Switch to white mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to White Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
            <span className="theme-label">{isDark ? 'White Mode' : 'Dark Mode'}</span>
          </button>

          <button
            type="button"
            className={`hamburger-btn ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              className="mobile-menu-drawer"
              role="dialog"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
              <div className="mobile-menu-list">
                {MOBILE_LINKS.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = !item.isScroll && currentPage === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`mobile-nav-item ${isActive ? 'active' : ''}`}
                      onClick={(e) =>
                        item.isScroll ? handleContactClick(e) : handleNavClick(e, item.id)
                      }
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.035 }}
                    >
                      <span className="mobile-nav-left">
                        <Icon size={17} strokeWidth={1.9} />
                        <span>{item.label}</span>
                      </span>
                      <span className="mobile-nav-arrow" aria-hidden="true">
                        {isActive ? 'Active' : '→'}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="mobile-menu-actions">
                <button
                  type="button"
                  className="mobile-action-btn primary"
                  onClick={() => {
                    setMobileOpen(false);
                    onToggleAI();
                  }}
                >
                  <Sparkles size={15} />
                  <span>Ask Sahaj (S-AI)</span>
                </button>
                <button
                  type="button"
                  className="mobile-action-btn"
                  onClick={(e) => {
                    setMobileOpen(false);
                    handleThemeClick(e);
                  }}
                >
                  {isDark ? <Sun size={15} /> : <Moon size={15} />}
                  <span>{isDark ? 'White Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

