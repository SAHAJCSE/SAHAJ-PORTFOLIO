import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import StaggeredMenu from './StaggeredMenu';

const NAV_ITEMS = [
  { id: 'work', label: 'Work', doodle: 'circle', highlight: ASSETS.navHighlights.work },
  { id: 'sidequests', label: 'Sidequests', doodle: 'burst', highlight: ASSETS.navHighlights.sidequests },
  { id: 'about', label: 'About', doodle: 'underline', highlight: ASSETS.navHighlights.about },
];

const MOBILE_MENU_ITEMS = [
  { id: 'home', label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { id: 'work', label: 'Work', ariaLabel: 'View work and projects', link: '/work' },
  { id: 'sidequests', label: 'Sidequests', ariaLabel: 'Explore sidequests', link: '/sidequests' },
  { id: 'about', label: 'About', ariaLabel: 'Learn about Sahaj', link: '/about' },
  { id: 'contact', label: 'Contact', ariaLabel: 'Get in touch', link: '#contact' },
];

const MOBILE_SOCIAL_ITEMS = [
  { label: 'GitHub', link: 'https://github.com/SAHAJCSE' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/' },
  { label: 'Instagram', link: 'https://www.instagram.com/sahaj_pvt.67/' },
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

  const handleContactClick = () => {
    setTimeout(() => {
      const target = document.getElementById('contact') || document.querySelector('footer');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 260);
  };

  const handleMobileItemClick = (e, item) => {
    if (item.id === 'contact') {
      handleContactClick();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onNavigate(item.id, x, y);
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

      {/* Phone-Only Navbar — React Bits StaggeredMenu (Phones <= 768px only) */}
      <div className="mobile-bubble-nav">
        <StaggeredMenu
          position="right"
          isFixed={true}
          items={MOBILE_MENU_ITEMS}
          socialItems={MOBILE_SOCIAL_ITEMS}
          displaySocials={true}
          displayItemNumbering={true}
          colors={['#B497CF', '#5227FF']}
          accentColor="#5227FF"
          logoUrl={ASSETS.logoFace}
          brandText="Sahaj"
          brandLanded={introDone}
          currentItemId={currentPage}
          menuButtonColor={isDark ? '#f0f0f0' : '#16181d'}
          openMenuButtonColor="#111111"
          changeMenuColorOnOpen={true}
          closeOnClickAway={true}
          onLogoClick={(e) => handleNavClick(e, 'home')}
          onItemClick={handleMobileItemClick}
          headerActions={({ closeMenu }) => (
            <>
              <button
                type="button"
                className={`sm-quick-btn ${aiOpen ? 'active' : ''}`}
                onClick={() => {
                  closeMenu();
                  onToggleAI();
                }}
                aria-expanded={aiOpen}
                aria-label="Open S-AI assistant"
                title="Ask Sahaj (S-AI)"
              >
                <Sparkles size={15} color="#e87a2e" />
              </button>

              <button
                type="button"
                className="sm-quick-btn"
                onClick={handleThemeClick}
                aria-label={isDark ? 'Switch to white mode' : 'Switch to dark mode'}
                title={isDark ? 'White Mode' : 'Dark Mode'}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </>
          )}
        />
      </div>
    </>
  );
}
