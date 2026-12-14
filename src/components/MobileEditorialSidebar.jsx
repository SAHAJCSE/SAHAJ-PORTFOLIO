import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun, X } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';

const SIDEBAR_ITEMS = [
  { id: 'home', label: 'Home', stepClass: 'ed-step-0' },
  { id: 'work', label: 'Work', stepClass: 'ed-step-1' },
  { id: 'sidequests', label: 'Sidequests', stepClass: 'ed-step-2' },
  { id: 'about', label: 'About', stepClass: 'ed-step-3' },
];

export default function MobileEditorialSidebar({
  open,
  onClose,
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  onToggleAI,
  onContact,
}) {
  const isDark = theme === 'dark';

  // Lock body scroll & close automatically if resized to laptop/desktop width
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const onResize = () => {
      if (window.innerWidth > 768) onClose();
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  const handleSelectPage = (e, pageId) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onClose();
    if (pageId !== currentPage) {
      window.setTimeout(() => {
        onNavigate(pageId, x, y);
      }, 150);
    }
  };

  const handleSwitchTheme = (e, targetTheme) => {
    if (theme === targetTheme) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleTheme(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="ed-sidebar-root" role="dialog" aria-modal="true" aria-label="Mobile navigation sidebar">
          <motion.div
            className="ed-sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="ed-sidebar-panel"
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top Editorial Utility Row: Theme Circles | Center Brand | CLOSE + X */}
            <motion.div
              className="ed-sidebar-top"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, delay: 0.12 }}
            >
              <div className="ed-mode-switch" role="group" aria-label="Color theme">
                <button
                  type="button"
                  className={`ed-mode-circle ${!isDark ? 'is-active' : ''}`}
                  onClick={(e) => handleSwitchTheme(e, 'light')}
                  aria-label="Light mode"
                  aria-pressed={!isDark}
                >
                  <Sun size={13} strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  className={`ed-mode-circle ${isDark ? 'is-active' : ''}`}
                  onClick={(e) => handleSwitchTheme(e, 'dark')}
                  aria-label="Dark mode"
                  aria-pressed={isDark}
                >
                  <Moon size={13} strokeWidth={2.2} />
                </button>
              </div>

              <button
                type="button"
                className="ed-brand-emblem"
                onClick={(e) => handleSelectPage(e, 'home')}
                aria-label="Sahaj Home"
              >
                <img src={ASSETS.logoFace} alt="" className="ed-brand-avatar" aria-hidden="true" />
                <span className="ed-brand-title">Sahaj</span>
                <span className="ed-brand-sub">Portfolio</span>
              </button>

              <motion.button
                type="button"
                className="ed-close-group"
                onClick={onClose}
                whileTap={{ scale: 0.94 }}
                aria-label="Close navigation sidebar"
              >
                <span className="ed-close-pill">Close</span>
                <span className="ed-close-circle" aria-hidden="true">
                  <X size={15} strokeWidth={2.4} />
                </span>
              </motion.button>
            </motion.div>

            {/* Staggered Giant Editorial Serif Menu Rows */}
            <nav className="ed-sidebar-nav" aria-label="Primary pages">
              <ul className="ed-nav-list">
                {SIDEBAR_ITEMS.map((item, idx) => {
                  const isActive = currentPage === item.id;
                  return (
                    <li key={item.id} className="ed-nav-row">
                      <motion.span
                        className="ed-nav-rule"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{
                          duration: 0.44,
                          delay: 0.1 + idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        aria-hidden="true"
                      />

                      <div className="ed-nav-mask">
                        <motion.a
                          href={item.id === 'home' ? '/' : `/${item.id}`}
                          className={`ed-nav-link ${item.stepClass} ${isActive ? 'is-active' : ''}`}
                          onClick={(e) => handleSelectPage(e, item.id)}
                          initial={{ y: '112%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          exit={{ y: '90%', opacity: 0 }}
                          transition={{
                            duration: 0.48,
                            delay: 0.14 + idx * 0.065,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileTap={{ x: 6 }}
                        >
                          <span className="ed-nav-word">{item.label}</span>
                          {isActive && (
                            <motion.span
                              className="ed-active-diamond"
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 45 }}
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 18,
                                delay: 0.28 + idx * 0.05,
                              }}
                              aria-hidden="true"
                            />
                          )}
                        </motion.a>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <motion.span
                className="ed-nav-rule ed-nav-rule-bottom"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ duration: 0.46, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
            </nav>

            {/* Bottom Utility Links Row */}
            <motion.div
              className="ed-sidebar-footer"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.34, delay: 0.32 }}
            >
              <button
                type="button"
                className="ed-foot-link"
                onClick={() => {
                  onClose();
                  window.setTimeout(() => onToggleAI(), 180);
                }}
              >
                S-AI
              </button>

              <button
                type="button"
                className="ed-foot-link"
                onClick={(e) => {
                  onClose();
                  onContact(e);
                }}
              >
                Contacts
              </button>

              <a
                href="https://github.com/SAHAJCSE"
                target="_blank"
                rel="noopener noreferrer"
                className="ed-foot-link ed-foot-ext"
                onClick={onClose}
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} strokeWidth={2.1} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
