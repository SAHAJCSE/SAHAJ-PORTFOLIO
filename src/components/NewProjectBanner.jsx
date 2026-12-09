import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import ScrollBlurReveal from './ScrollBlurReveal';

const MAIL_BASE =
  'https://mail.google.com/mail/?view=cm&fs=1&to=sahajsingh81844@gmail.com&su=';

export default function NewProjectBanner({ onNavigate }) {
  const [toggleOn, setToggleOn] = useState(false);
  const [projectText, setProjectText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);

  const projectSubject = projectText.trim()
    ? `New Project: ${projectText.trim()}`
    : 'New Project — Let’s Start!';
  const mailHref = `${MAIL_BASE}${encodeURIComponent(projectSubject)}`;

  const handleGoHome = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onNavigate?.('home', x, y);
  };

  const handlePillClick = () => {
    setIsEditing(true);
    setTimeout(() => inputRef.current?.focus(), 20);
  };

  const handleSubmitScroll = (e) => {
    e.preventDefault();
    const target = document.getElementById('contact') || document.querySelector('footer');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="np-banner-section" aria-label="Start a new project">
      <ScrollBlurReveal className="np-banner-inner" distance={84} scaleFrom={0.96} endOffset={0.62}>
        <div className={`np-lockup ${toggleOn ? 'is-toggled' : ''}`}>
          {/* Row 1: New (arrow circle) (glossy toggle pill) */}
          <div className="np-row np-row-1">
            <span className="np-word">New</span>

            <motion.a
              href={mailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="np-arrow-circle"
              aria-label="Start a new project via email"
              title="Start a new project"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            >
              <svg viewBox="0 0 40 40" className="np-arrow-svg" aria-hidden="true">
                <line
                  x1="6"
                  y1="20"
                  x2="31"
                  y2="20"
                  stroke="#ffffff"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <polyline
                  points="23,12 31.5,20 23,28"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>

            <button
              type="button"
              role="switch"
              aria-checked={toggleOn}
              aria-label="Toggle new project mode"
              className={`np-toggle ${toggleOn ? 'on' : ''}`}
              onClick={() => setToggleOn((v) => !v)}
            >
              <motion.span
                className="np-toggle-knob"
                layout
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              />
            </button>
          </div>

          {/* Row 2: (gradient house) [ Project| ] */}
          <div className="np-row np-row-2">
            <motion.button
              type="button"
              className="np-home-btn"
              onClick={handleGoHome}
              aria-label="Return to Home"
              title="Home"
              whileHover={{ scale: 1.1, rotate: -4 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            >
              <svg viewBox="0 0 64 60" className="np-home-svg" aria-hidden="true">
                <defs>
                  <linearGradient id="np-home-grad" x1="0.2" y1="0" x2="0.85" y2="1">
                    <stop offset="0%" stopColor="#ffa246" />
                    <stop offset="50%" stopColor="#f55951" />
                    <stop offset="100%" stopColor="#be177f" />
                  </linearGradient>
                </defs>
                <path
                  d="M29.2 3.6C30.8 2.1 33.2 2.1 34.8 3.6L60.2 27.4C62.2 29.3 60.9 32.7 58.1 32.7H53.4V52.8C53.4 55.7 51.1 58 48.2 58H41.4C39.6 58 38.2 56.6 38.2 54.8V42.4C38.2 39.2 35.6 36.6 32.4 36.6H31.6C28.4 36.6 25.8 39.2 25.8 42.4V54.8C25.8 56.6 24.4 58 22.6 58H15.8C12.9 58 10.6 55.7 10.6 52.8V32.7H5.9C3.1 32.7 1.8 29.3 3.8 27.4L29.2 3.6Z"
                  fill="url(#np-home-grad)"
                />
              </svg>
            </motion.button>

            <div
              className={`np-project-pill ${isEditing ? 'is-editing' : ''}`}
              onClick={handlePillClick}
              role="group"
              aria-label="Project title input"
            >
              {isEditing ? (
                <input
                  ref={inputRef}
                  type="text"
                  className="np-project-input"
                  value={projectText}
                  onChange={(e) => setProjectText(e.target.value)}
                  onBlur={() => {
                    if (!projectText.trim()) setIsEditing(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSubmitScroll(e);
                  }}
                  placeholder="Project"
                  maxLength={22}
                  aria-label="Type your project name"
                />
              ) : (
                <span className="np-project-display">
                  <span>{projectText || 'Project'}</span>
                  <span className="np-caret" aria-hidden="true" />
                </span>
              )}
            </div>
          </div>

          {/* Row 3: Let's (diamond) (violet bar) start (sketched underline) */}
          <div className="np-row np-row-3">
            <span className="np-word">Let&apos;s</span>

            <motion.span
              className="np-diamond"
              aria-hidden="true"
              whileHover={{ rotate: 90, scale: 1.12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            />

            <motion.span
              className="np-violet-bar"
              aria-hidden="true"
              whileHover={{ scaleY: 1.12, y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            />

            <motion.a
              href={mailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="np-start-link"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            >
              <span className="np-word">start</span>
              <svg
                className="np-start-underline"
                viewBox="0 0 186 20"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="np-ul-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7c56e8" />
                    <stop offset="55%" stopColor="#6142ea" />
                    <stop offset="100%" stopColor="#3b7ae8" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 16 C 46 8, 114 4, 178 4"
                  stroke="url(#np-ul-grad)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M20 15 C 68 10, 126 7, 182 9"
                  stroke="url(#np-ul-grad)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  opacity="0.88"
                />
              </svg>
            </motion.a>
          </div>
        </div>
      </ScrollBlurReveal>
    </section>
  );
}
