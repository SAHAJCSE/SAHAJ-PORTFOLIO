import React, { useMemo } from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import BubbleMenu from './BubbleMenu';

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
  const handleNavClick = (e, page) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onNavigate(page, x, y);
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    setTimeout(() => {
      const target = document.getElementById('contact') || document.querySelector('footer');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  };

  const handleThemeClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onToggleTheme(x, y);
  };

  const isDark = theme === 'dark';

  const mobileBubbleItems = useMemo(
    () => [
      {
        id: 'home',
        label: 'home',
        href: '#home',
        ariaLabel: 'Home',
        active: currentPage === 'home',
        rotation: -8,
        hoverStyles: { bgColor: '#3b82f6', textColor: '#ffffff' },
      },
      {
        id: 'work',
        label: 'work',
        href: '#work',
        ariaLabel: 'Work',
        active: currentPage === 'work',
        rotation: 8,
        hoverStyles: { bgColor: '#10b981', textColor: '#ffffff' },
      },
      {
        id: 'sidequests',
        label: 'sidequests',
        href: '#sidequests',
        ariaLabel: 'Sidequests',
        active: currentPage === 'sidequests',
        rotation: -6,
        hoverStyles: { bgColor: '#f59e0b', textColor: '#ffffff' },
      },
      {
        id: 'about',
        label: 'about',
        href: '#about',
        ariaLabel: 'About Me',
        active: currentPage === 'about',
        rotation: 8,
        hoverStyles: { bgColor: '#ef4444', textColor: '#ffffff' },
      },
      {
        id: 'contact',
        label: 'contact',
        href: '#contact',
        ariaLabel: 'Contact',
        isScroll: true,
        rotation: -8,
        hoverStyles: { bgColor: '#8b5cf6', textColor: '#ffffff' },
      },
    ],
    [currentPage]
  );

  return (
    <>
      {/* Desktop Navbar (3-zone layout with top-center Sahaj brand) */}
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
            {NAV_ITEMS.map((item) => (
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
                  {item.label}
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

      {/* Phone BubbleMenu Navbar (React Bits + GSAP) */}
      <div className="mobile-bubble-nav">
        <BubbleMenu
          logo={
            <>
              <img src={ASSETS.logoFace} alt="Sahaj" className="bubble-logo bubble-logo-round" />
              <span
                className={`bubble-brand-name ${introDone ? 'is-landed' : 'is-pending'}`}
                data-sahaj-nav-brand="mobile"
              >
                Sahaj
              </span>
            </>
          }
          onLogoClick={(e) => handleNavClick(e, 'home')}
          items={mobileBubbleItems}
          onItemClick={(item, e) => {
            if (item.isScroll) handleContactClick(e);
            else handleNavClick(e, item.id);
          }}
          rightControls={
            <>
              <button
                type="button"
                className={`bubble bubble-action-btn ${aiOpen ? 'active' : ''}`}
                onClick={onToggleAI}
                aria-expanded={aiOpen}
                aria-label="Open S-AI assistant"
                title="Ask Sahaj (S-AI)"
                style={{
                  background: isDark ? '#1c1f24' : '#ffffff',
                  color: isDark ? '#f0f0f0' : '#111111',
                }}
              >
                <Sparkles size={16} color="#e87a2e" />
              </button>
              <button
                type="button"
                className="bubble bubble-action-btn"
                onClick={handleThemeClick}
                aria-label={isDark ? 'Switch to white mode' : 'Switch to dark mode'}
                title={isDark ? 'White Mode' : 'Dark Mode'}
                style={{
                  background: isDark ? '#1c1f24' : '#ffffff',
                  color: isDark ? '#f0f0f0' : '#111111',
                }}
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </>
          }
          menuAriaLabel="Toggle navigation"
          menuBg={isDark ? '#1c1f24' : '#ffffff'}
          menuContentColor={isDark ? '#f0f0f0' : '#111111'}
          useFixedPosition={true}
          animationEase="back.out(1.5)"
          animationDuration={0.5}
          staggerDelay={0.12}
        />
      </div>
    </>
  );
}
