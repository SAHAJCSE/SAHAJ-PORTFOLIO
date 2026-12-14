import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { ASSETS, EDUCATION_ITEMS, EXPERIENCE_ROWS, TOOLKIT_CATEGORIES } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import ScrollBlurReveal from './ScrollBlurReveal';
import TechLogo from './TechLogo';
import HobbiesModal from './HobbiesModal';

export default function AboutPage() {
  const [hobbiesOpen, setHobbiesOpen] = useState(false);
  const [visitorName, setVisitorName] = useState(() => {
    if (typeof window === 'undefined') return '';
    return window.localStorage.getItem('portfolio-visitor-name') || '';
  });

  const handleNameChange = (e) => {
    const val = e.target.value;
    setVisitorName(val);
    window.localStorage.setItem('portfolio-visitor-name', val);
  };

  const trimmedName = visitorName.trim();

  return (
    <section className="page show">
      <div className="about">
        <div className="abt">
          <motion.div
            className="abt-greeting-wrap"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="abt-greeting-row">
              <span>Hi</span>
              <label className={`abt-name-box ${trimmedName ? 'has-name' : ''}`}>
                <span
                  className={`abt-name-sizer ${trimmedName ? 'is-scribble' : ''}`}
                  aria-hidden="true"
                >
                  {visitorName || '[ NAME ]'}
                </span>
                <input
                  type="text"
                  size={1}
                  className={`abt-name-input ${trimmedName ? 'is-scribble' : ''}`}
                  value={visitorName}
                  placeholder="[ NAME ]"
                  onChange={handleNameChange}
                  maxLength={20}
                  aria-label="Write your name here"
                  autoComplete="given-name"
                />
                {trimmedName && (
                  <svg
                    className="abt-name-scribble-line"
                    viewBox="0 0 180 18"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 4 12 Q 46 3 92 10 T 176 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 16 15 Q 72 9 162 13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                )}
              </label>
              <span>!</span>
            </h2>
            <p className="abt-name-hint">
              {trimmedName ? (
                <>
                  Nice to meet you,{' '}
                  <span className="abt-name-hint-scribble">{trimmedName}</span>
                </>
              ) : (
                'Write your name here ↑'
              )}
            </p>
          </motion.div>

          <motion.div
            className="sign"
            initial={{ opacity: 0, y: 16, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            it’s Sahaj
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            I’m a computer science student who builds software projects across AI agents, frontend,
            and product, and designs them too.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            One project I’m especially proud of is{' '}
            <DoodleWrapper
              as="a"
              href="https://sonu-disel-bathi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              doodle="underline"
            >
              Sonu Diesel Bhatti
            </DoodleWrapper>
            — bringing my dad’s business online completely on my own using tech. Building it from
            scratch taught me how to turn a real-world offline business into a clean digital
            experience, design for real customers, and ship end-to-end with ownership.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
          >
            <b>Outside of code you can find me</b>
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <li>Sketching in old notebooks</li>
            <li>Exploring new places</li>
            <li>Helping other students learn</li>
          </motion.ul>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48 }}
          >
            I post my work on{' '}
            <DoodleWrapper
              as="a"
              href="https://github.com/SAHAJCSE"
              target="_blank"
              rel="noopener noreferrer"
              doodle="circle"
            >
              GitHub
            </DoodleWrapper>
            ,{' '}
            <DoodleWrapper
              as="a"
              href="https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/"
              target="_blank"
              rel="noopener noreferrer"
              doodle="circle"
            >
              LinkedIn
            </DoodleWrapper>
            , and{' '}
            <DoodleWrapper
              as="a"
              href="https://www.instagram.com/sahaj_pvt.67/"
              target="_blank"
              rel="noopener noreferrer"
              doodle="circle"
            >
              Instagram
            </DoodleWrapper>
            , or write to{' '}
            <DoodleWrapper
              as="a"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sahajsingh81844@gmail.com&su=Hi%20Sahaj"
              target="_blank"
              rel="noopener noreferrer"
              doodle="underline"
            >
              sahajsingh81844@gmail.com
            </DoodleWrapper>
            .
          </motion.p>
        </div>

        <motion.div
          className="ph"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
        >
          <div className="ph-card ph-card-portrait">
            <img src={ASSETS.aboutPortrait} alt="Sahaj portrait" />
            <span className="ph-label">Sahaj</span>
          </div>

          <div
            className="ph-card"
            style={{ background: '#4fb8a0' }}
          >
            <span className="ph-label">Award</span>
          </div>

          <DoodleWrapper
            as="button"
            type="button"
            doodle="burst"
            className="ph-folder-btn"
            onClick={() => setHobbiesOpen(true)}
            aria-label="Open Hobbies folder"
          >
            {/* Sloped folder backplate + top-left tab */}
            <svg
              className="ph-folder-back"
              viewBox="0 0 240 160"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 16 14 L 84 14 Q 95 14 102 24 L 112 36 L 224 36 Q 238 36 238 50 L 238 148 Q 238 158 228 158 L 12 158 Q 2 158 2 148 L 2 28 Q 2 14 16 14 Z"
                fill="#e4a41d"
              />
            </svg>

            {/* Colorful paper peek inside the folder slot */}
            <span className="ph-folder-papers" aria-hidden="true">
              <i style={{ background: '#ff6898' }} />
              <i style={{ background: '#48d195' }} />
              <i style={{ background: '#64aeff' }} />
            </span>

            {/* Stitched folder front pocket */}
            <span className="ph-folder-front">
              <span className="ph-folder-stitch" aria-hidden="true" />
              <span className="ph-folder-title">Hobbies</span>
              <span className="ph-folder-sub">
                <Sparkles size={13} /> Click to open
              </span>
            </span>
          </DoodleWrapper>
        </motion.div>

        {/* TOOLKIT SECTION */}
        <ScrollBlurReveal className="toolkit-section">
          <div className="toolkit-head">
            <h3 className="toolkit-title">Toolkit</h3>
          </div>

          <div className="toolkit-groups">
            {TOOLKIT_CATEGORIES.map((group, gIdx) => (
              <ScrollBlurReveal
                className="toolkit-group"
                key={group.id}
                distance={48 + (gIdx % 2) * 16}
                blurFrom={5}
                endOffset={0.68}
              >
                <div className="toolkit-cat-label">{group.label}</div>
                <div className="toolkit-pills">
                  {group.items.map((tech, idx) => (
                    <motion.span
                      key={tech.name}
                      className="toolkit-pill"
                      initial={{ opacity: 0, scale: 0.9, y: 18 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        type: 'spring',
                        stiffness: 190,
                        damping: 20,
                        delay: gIdx * 0.05 + idx * 0.035,
                      }}
                      whileHover={{
                        y: -3,
                        scale: 1.04,
                        transition: { type: 'spring', stiffness: 360, damping: 18 },
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <TechLogo name={tech.name} />
                      <span>{tech.name}</span>
                    </motion.span>
                  ))}
                </div>
              </ScrollBlurReveal>
            ))}
          </div>
        </ScrollBlurReveal>

        {/* EDUCATION SECTION */}
        <ScrollBlurReveal className="edu-section" distance={64} endOffset={0.68}>
          <h3 className="edu-title">Education</h3>

          <div className="edu-list">
            {EDUCATION_ITEMS.map((item, idx) => (
              <ScrollBlurReveal
                key={item.id}
                distance={46 + idx * 12}
                blurFrom={5}
                endOffset={0.72}
              >
                <div className="edu-row">
                  <div className="edu-logo-ring">
                    <img
                      src={item.logo}
                      alt={`${item.institution} logo`}
                      className="edu-logo-img"
                    />
                  </div>

                  <div className="edu-main">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="edu-school"
                    >
                      <span>{item.institution}</span>
                      <ArrowUpRight size={13} className="edu-ext" aria-hidden="true" />
                    </a>
                    <div className="edu-degree">{item.subtitle}</div>
                  </div>

                  <div className="edu-period">{item.period}</div>
                </div>
              </ScrollBlurReveal>
            ))}
          </div>
        </ScrollBlurReveal>

        <ScrollBlurReveal className="exp">
          <div className="h">
            <span>Experience</span>
            <span style={{ textTransform: 'none' }}>
              View my{' '}
              <DoodleWrapper
                as="a"
                href="#resume"
                doodle="underline"
                style={{ color: 'var(--a600)' }}
                onClick={(e) => e.preventDefault()}
              >
                Resume
              </DoodleWrapper>
            </span>
          </div>
          {EXPERIENCE_ROWS.length > 0 ? (
            EXPERIENCE_ROWS.map((row) => (
              <div className="row" key={row.year + row.role}>
                <span>{row.role}</span>
                <span>{row.company}</span>
                <span>{row.year}</span>
              </div>
            ))
          ) : (
            <div className="exp-empty">Nothing yet — hasn&apos;t begun yet.</div>
          )}
        </ScrollBlurReveal>
      </div>

      <HobbiesModal open={hobbiesOpen} onClose={() => setHobbiesOpen(false)} />
    </section>
  );
}
