import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GITHUB_USERNAME = 'SAHAJCSE';
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const DIRECT_CONTRIBUTIONS_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const BAR_COUNT = 68;
const LEGEND_LEVELS = [0, 1, 2, 3, 4];

function clampLevel(val) {
  const n = Number(val) || 0;
  if (n <= 0) return 0;
  if (n === 1) return 1;
  if (n === 2) return 2;
  if (n === 3) return 3;
  return 4;
}

function formatContributionLabel(count, dateStr) {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  const prettyDate = Number.isNaN(parsed.getTime())
    ? dateStr
    : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  if (count === 0) return `No contributions on ${prettyDate}`;
  return `${count} contribution${count === 1 ? '' : 's'} on ${prettyDate}`;
}

async function fetchDirectContributions(signal) {
  const res = await fetch(DIRECT_CONTRIBUTIONS_URL, {
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw = await res.json();
  const list = Array.isArray(raw?.contributions) ? raw.contributions : [];
  if (list.length === 0) throw new Error('Empty contributions');

  const sorted = [...list].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const bars = sorted.slice(-BAR_COUNT).map((item) => {
    const count = Number(item.count) || 0;
    return {
      date: String(item.date),
      count,
      level: clampLevel(item.level),
      label: formatContributionLabel(count, String(item.date)),
    };
  });

  return {
    username: GITHUB_USERNAME,
    profileUrl: GITHUB_PROFILE_URL,
    totalContributions:
      typeof raw?.total?.lastYear === 'number'
        ? raw.total.lastYear
        : sorted.reduce((sum, d) => sum + (Number(d.count) || 0), 0),
    bars,
  };
}

function GitHubMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function GitHubActivitySection() {
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      // 1. Try local/serverless API route first
      try {
        const res = await fetch('/api/github-activity', {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && Array.isArray(data?.bars) && data.bars.length > 0) {
            setActivity(data);
            setError(false);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }

      // 2. Direct live CORS-enabled fallback so bars always render on Vercel or static hosts
      try {
        const direct = await fetchDirectContributions(controller.signal);
        if (!cancelled && direct.bars.length > 0) {
          setActivity(direct);
          setError(false);
          setLoading(false);
          return;
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }

      if (!cancelled) {
        setError(true);
        setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const bars = activity?.bars ?? [];
  const hoveredBar = activeIdx !== null && bars[activeIdx] ? bars[activeIdx] : null;
  const profileUrl = activity?.profileUrl || GITHUB_PROFILE_URL;

  return (
    <section className="gh-activity-section" aria-label="GitHub Activity">
      {/* Architectural corner intersection squares matching the border grid */}
      <span className="gh-corner gh-corner-tl" aria-hidden="true" />
      <span className="gh-corner gh-corner-tr" aria-hidden="true" />
      <span className="gh-corner gh-corner-bl" aria-hidden="true" />
      <span className="gh-corner gh-corner-br" aria-hidden="true" />

      <div className="gh-activity-grid">
        {/* Left label column */}
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gh-activity-left"
          aria-label="Open Sahaj GitHub profile (SAHAJCSE)"
        >
          <span className="gh-icon-circle" aria-hidden="true">
            <GitHubMark />
          </span>
          <h2 className="gh-activity-title">
            <span>GitHub</span>
            <span>Activity</span>
          </h2>
        </a>

        {/* Right vertical contribution strip + legend */}
        <div className="gh-activity-right">
          <div className="gh-bars-stage">
            <span className="sr-only" aria-live="polite">
              {hoveredBar ? hoveredBar.label : ''}
            </span>

            {loading ? (
              <div className="gh-bars-row" aria-label="Loading GitHub contributions">
                {Array.from({ length: BAR_COUNT }).map((_, i) => (
                  <div key={i} className="gh-bar-slot">
                    <span className="gh-bar">
                      <span className="gh-bar-fill gh-bar-level-0 gh-bar-skeleton" />
                    </span>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="gh-error-state">
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-error-link"
                >
                  View live GitHub contributions on github.com/SAHAJCSE ↗
                </a>
              </div>
            ) : (
              <div
                className="gh-bars-row"
                role="list"
                aria-label={`Recent GitHub contributions for ${activity.username}`}
                onMouseLeave={() => setActiveIdx(null)}
              >
                {bars.map((bar, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <div
                      key={bar.date}
                      role="listitem"
                      className={`gh-bar-slot${isActive ? ' is-active' : ''}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                    >
                      <AnimatePresence>
                        {isActive && (
                          <span className="gh-count-circle-anchor" aria-hidden="true">
                            <motion.span
                              className="gh-count-circle"
                              initial={{ opacity: 0, y: 8, scale: 0.65 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 5, scale: 0.72 }}
                              transition={{
                                type: 'spring',
                                stiffness: 460,
                                damping: 26,
                                mass: 0.6,
                              }}
                            >
                              {bar.count}
                            </motion.span>
                          </span>
                        )}
                      </AnimatePresence>
                      <motion.button
                        type="button"
                        className="gh-bar"
                        aria-label={bar.label}
                        onClick={() => setActiveIdx(idx)}
                        onFocus={() => setActiveIdx(idx)}
                        onBlur={() => setActiveIdx((cur) => (cur === idx ? null : cur))}
                        initial={{ scaleY: 0.35, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{
                          duration: 0.32,
                          delay: Math.min(idx * 0.007, 0.4),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <span className={`gh-bar-fill gh-bar-level-${bar.level}`} aria-hidden="true" />
                      </motion.button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="gh-legend-row">
            <div className="gh-legend" aria-label="Contribution intensity scale from less to more">
              <span className="gh-legend-label">Less</span>
              <span className="gh-legend-swatches" aria-hidden="true">
                {LEGEND_LEVELS.map((lvl) => (
                  <span key={lvl} className={`gh-legend-swatch gh-swatch-level-${lvl}`} />
                ))}
              </span>
              <span className="gh-legend-label">More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
