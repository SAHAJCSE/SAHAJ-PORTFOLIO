import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import MobileEditorialSidebar from './MobileEditorialSidebar';
import './BubbleMenu.css';

const NAV_ITEMS = [
  { id: 'work', label: 'Work', doodle: 'circle', highlight: ASSETS.navHighlights.work },
  { id: 'sidequests', label: 'Sidequests', doodle: 'burst', highlight: ASSETS.navHighlights.sidequests },
  { id: 'about', label: 'About', doodle: 'underline', highlight: ASSETS.navHighlights.about },
];

export default function Navbar({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  aiOpen,
  onToggleAI,
  introDone = true,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavClick = (e, page) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onNavigate(page, x, y);
  };

  const handleContactClick = (e) => {
    e?.preventDefault?.();
    setTimeout(() => {
      const target = document.getElementById('contact') || document.querySelector('footer');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 220);
  };

  const handleThemeClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onToggleTheme(x, y);
  };

  const isDark = theme === 'dark';
  const menuBg = isDark ? '#1c1f24' : '#ffffff';
  const menuContentColor = isDark ? '#f0f0f0' : '#111111';

  return (
    <>
      {/* Desktop Navbar (3-zone layout with top-center Sahaj brand — untouched on laptops/desktop) */}
      <nav className="top-nav">
        <div className="nav-left">
          <button
            type="button"
            className="logo"
            onClick={(e) => handleNavClick(e, 'home')}
            aria-label="Home"
            title="Home"
          >
            <img className="logo-face" src={ASSETS.logoFace} alt="Sahaj home" />
          </button>

          <div className="links">
            {NAV_ITEMS.map((item, idx) => (
              <DoodleWrapper
                key={item.id}
                as="a"
                href={`/${item.id}`}
                doodle={item.doodle}
                className={currentPage === item.id ? 'on' : ''}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                <span className="nav-link-inner">
                  <img className="nav-highlight" src={item.highlight} alt="" aria-hidden="true" />
                  <span className="nav-link-mask">
                    <motion.span
                      className="nav-roll-wrap"
                      initial={{ y: '120%', opacity: 0 }}
                      animate={introDone ? { y: '0%', opacity: 1 } : { y: '120%', opacity: 0 }}
                      transition={{
                        duration: 0.48,
                        delay: 0.08 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span className="nav-roll-line nav-roll-primary">{item.label}</span>
                      <span className="nav-roll-line nav-roll-clone" aria-hidden="true">
                        {item.label}
                      </span>
                    </motion.span>
                  </span>
                </span>
              </DoodleWrapper>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={`nav-center-brand ${introDone ? 'is-landed' : 'is-pending'}`}
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Sahaj — go to Home"
          title="Sahaj"
        >
          <span className="nav-center-brand-text" data-sahaj-nav-brand="desktop">
            Sahaj
          </span>
        </button>

        <div className="nav-right">
          <button
            type="button"
            className={`sai-nav-btn ${aiOpen ? 'on' : ''}`}
            onClick={onToggleAI}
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
        </div>
      </nav>

      {/* Phone Top Navbar (same look as before) + Animated Editorial Orange Sidebar (Phones Only) */}
      <div className="mobile-bubble-nav">
        <nav className="bubble-menu fixed" aria-label="Mobile navigation">
          <button
            type="button"
            className="bubble logo-bubble"
            aria-label="Home"
            onClick={(e) => {
              setSidebarOpen(false);
              handleNavClick(e, 'home');
            }}
            style={{ background: menuBg, color: menuContentColor }}
          >
            <span className="logo-content">
              <img src={ASSETS.logoFace} alt="Sahaj" className="bubble-logo bubble-logo-round" />
              <span
                className={`bubble-brand-name ${introDone ? 'is-landed' : 'is-pending'}`}
                data-sahaj-nav-brand="mobile"
              >
                Sahaj
              </span>
            </span>
          </button>

          <div className="bubble-right-cluster">
            <button
              type="button"
              className={`bubble bubble-action-btn ${aiOpen ? 'active' : ''}`}
              onClick={onToggleAI}
              aria-expanded={aiOpen}
              aria-label="Open S-AI assistant"
              title="Ask Sahaj (S-AI)"
              style={{ background: menuBg, color: menuContentColor }}
            >
              <Sparkles size={16} color="#e87a2e" />
            </button>

            <button
              type="button"
              className="bubble bubble-action-btn"
              onClick={handleThemeClick}
              aria-label={isDark ? 'Switch to white mode' : 'Switch to dark mode'}
              title={isDark ? 'White Mode' : 'Dark Mode'}
              style={{ background: menuBg, color: menuContentColor }}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              className={`bubble toggle-bubble menu-btn ${sidebarOpen ? 'open' : ''}`}
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle navigation sidebar"
              aria-expanded={sidebarOpen}
              aria-pressed={sidebarOpen}
              style={{ background: menuBg }}
            >
              <span className="menu-line" style={{ background: menuContentColor }} />
              <span className="menu-line short" style={{ background: menuContentColor }} />
            </button>
          </div>
        </nav>

        <MobileEditorialSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentPage={currentPage}
          onNavigate={onNavigate}
          theme={theme}
          onToggleTheme={onToggleTheme}
          onToggleAI={onToggleAI}
          onContact={handleContactClick}
        />
      </div>
    </>
  );
}

