import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUp, RotateCcw } from 'lucide-react';
import {
  matchPredefinedSAiAnswer,
  matchFastPredefinedSAiAnswer,
} from '../data/sAiPredefined';

const MAX_QUESTIONS = 20;

const SUGGESTED_QUESTIONS = [
  'Tell me about yourself',
  'What projects have you built?',
  'What is your tech stack & education?',
  'Are you open to internships or collaborations?',
];

const ALLOWED_PAGES = new Set(['home', 'work', 'sidequests', 'about']);

function isSafeExternalHref(href) {
  if (typeof href !== 'string') return false;
  try {
    const parsed = new URL(href);
    return parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function SparkleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C12.9 8.2 15.8 11.1 22 12C15.8 12.9 12.9 15.8 12 22C11.1 15.8 8.2 12.9 2 12C8.2 11.1 11.1 8.2 12 2Z"
        fill="#e87a2e"
      />
    </svg>
  );
}

function renderInlineTokens(segment, keyPrefix) {
  const tokenRegex = /(\*\*[^*]+\*\*|https:\/\/[^\s),]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = segment.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    const key = `${keyPrefix}-${idx}`;

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith('https://')) {
      const cleanUrl = part.replace(/[.;:!?]+$/, '');
      const trailing = part.slice(cleanUrl.length);
      if (isSafeExternalHref(cleanUrl)) {
        return (
          <React.Fragment key={key}>
            <a
              href={cleanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sai-inline-link"
            >
              {cleanUrl.replace(/^https:\/\//, '')}
            </a>
            {trailing}
          </React.Fragment>
        );
      }
    }

    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a key={key} href={`mailto:${part}`} className="sai-inline-link">
          {part}
        </a>
      );
    }

    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

function FormattedAnswer({ text }) {
  const paragraphs = String(text || '').split(/\n{2,}/);
  return (
    <div className="sai-answer-text">
      {paragraphs.map((p, idx) => {
        const lines = p.split('\n');
        return (
          <p key={idx}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {renderInlineTokens(line, `${idx}-${lIdx}`)}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export default function SahajAISidebar({ open, onClose, onNavigate }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  const userCount = messages.filter((m) => m.role === 'user').length;
  const limitReached = userCount >= MAX_QUESTIONS;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 220);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, []);

  const askQuestion = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || typing || limitReached) return;

    const history = messages
      .filter((m) => !m.isError && (m.role === 'user' || m.role === 'ai'))
      .slice(-8)
      .map((m) => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.text,
      }));

    const userMsg = { id: Date.now(), role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    const sanitizeAction = (rawAction) => {
      if (!rawAction || typeof rawAction !== 'object' || typeof rawAction.label !== 'string') {
        return null;
      }
      const action = {
        label: rawAction.label,
        page: ALLOWED_PAGES.has(rawAction.page) ? rawAction.page : undefined,
        href: isSafeExternalHref(rawAction.href) ? rawAction.href : undefined,
      };
      return action.page || action.href ? action : null;
    };

    // Instant verified fast-path for suggested chips, greetings, guardrails, and clear direct FAQs
    const fastMatch = matchFastPredefinedSAiAnswer(trimmed, history.length);
    if (fastMatch) {
      await new Promise((resolve) => window.setTimeout(resolve, 160));
      if (controller.signal.aborted) return;
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'ai',
          text: fastMatch.reply,
          action: sanitizeAction(fastMatch.action),
        },
      ]);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setTyping(false);
      return;
    }

    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 28000);

    const appendPredefinedOrError = (fallbackErrorText) => {
      const predefined = matchPredefinedSAiAnswer(trimmed);
      if (predefined) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: 'ai',
            text: predefined.reply,
            action: sanitizeAction(predefined.action),
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'ai',
          text: fallbackErrorText,
          isError: true,
        },
      ]);
    };

    const aiMsgId = Date.now() + 1;
    let streamMessageCreated = false;
    let streamedText = '';

    const upsertStreamingMessage = (nextText, nextAction = null) => {
      if (!streamMessageCreated) {
        streamMessageCreated = true;
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: aiMsgId,
            role: 'ai',
            text: nextText,
            action: nextAction,
          },
        ]);
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMsgId ? { ...m, text: nextText, action: nextAction ?? m.action } : m
          )
        );
      }
    };

    try {
      // Single unified endpoint works on both Express and Vercel (streams SSE when supported, JSON otherwise)
      const response = await fetch('/api/s-ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream, application/json',
        },
        body: JSON.stringify({ message: trimmed, history, stream: true }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let streamError = null;
        let donePayload = null;

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const blocks = buffer.split('\n\n');
          buffer = blocks.pop() || '';

          for (const block of blocks) {
            let eventName = 'message';
            const dataLines = [];
            for (const line of block.split('\n')) {
              if (line.startsWith('event:')) {
                eventName = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                dataLines.push(line.slice(5).trim());
              }
            }
            if (dataLines.length === 0) continue;

            let payload = null;
            try {
              payload = JSON.parse(dataLines.join('\n'));
            } catch {
              continue;
            }

            if (eventName === 'chunk' && typeof payload?.text === 'string' && payload.text) {
              streamedText += payload.text;
              upsertStreamingMessage(streamedText);
            } else if (eventName === 'done') {
              donePayload = payload;
            } else if (eventName === 'error') {
              streamError = payload?.error || 'S-AI ran into a temporary issue answering that.';
            }
          }
        }

        if (streamError && !streamMessageCreated) {
          appendPredefinedOrError(streamError);
          return;
        }

        if (donePayload && typeof donePayload.reply === 'string') {
          upsertStreamingMessage(donePayload.reply, sanitizeAction(donePayload.action));
          return;
        }

        if (streamMessageCreated) {
          return;
        }
      }

      const data = await response.json().catch(() => ({}));

      if (!response.ok || typeof data.reply !== 'string') {
        const errorText =
          typeof data.error === 'string' && data.error.trim()
            ? data.error
            : 'Live AI is currently unavailable. Try asking about my background, projects, tech stack, education, opportunities, or contact info!';
        appendPredefinedOrError(errorText);
        return;
      }

      upsertStreamingMessage(data.reply, sanitizeAction(data.action));
    } catch (err) {
      if (err && err.name === 'AbortError' && !timedOut) return;
      if (!streamMessageCreated) {
        appendPredefinedOrError(
          'Live AI took too long or could not be reached right now. Try asking about my background, projects, tech stack, education, opportunities, or contact info!'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    askQuestion(input);
  };

  const handleReset = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setMessages([]);
    setInput('');
    setTyping(false);
    inputRef.current?.focus();
  };

  const handleActionClick = (e, page) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onClose();
    onNavigate(page, rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="sai-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="sai-sidebar"
            aria-label="S-AI Ask Sahaj sidebar"
            role="dialog"
            aria-modal="true"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            <div className="sai-top-pattern" aria-hidden="true" />

            <header className="sai-header">
              <div className="sai-title">
                <SparkleIcon />
                <span>Ask Sahaj</span>
                <span className="sai-badge">S-AI</span>
              </div>

              <div className="sai-header-actions">
                {messages.length > 0 && (
                  <button
                    type="button"
                    className="sai-icon-btn"
                    onClick={handleReset}
                    aria-label="Reset conversation"
                    title="Reset chat"
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
                <button
                  type="button"
                  className="sai-icon-btn"
                  onClick={onClose}
                  aria-label="Close S-AI sidebar"
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </header>

            <div className="sai-body" ref={bodyRef}>
              {messages.length === 0 ? (
                <div className="sai-welcome">
                  <h2>Hi! Ask me anything about my work.</h2>
                  <div className="sai-suggestions">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        className="sai-chip"
                        onClick={() => askQuestion(q)}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="sai-thread">
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      className={`sai-msg sai-msg-${m.role}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24 }}
                    >
                      {m.role === 'ai' ? (
                        <div
                          className={`sai-ai-bubble${m.isError ? ' sai-error-bubble' : ''}`}
                          role={m.isError ? 'alert' : undefined}
                        >
                          <FormattedAnswer text={m.text} />
                          {m.action?.page && (
                            <button
                              type="button"
                              className="sai-action-pill"
                              onClick={(e) => handleActionClick(e, m.action.page)}
                            >
                              {m.action.label} →
                            </button>
                          )}
                          {!m.action?.page && m.action?.href && (
                            <a
                              href={m.action.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sai-action-pill"
                            >
                              {m.action.label} ↗
                            </a>
                          )}
                        </div>
                      ) : (
                        <div className="sai-user-bubble">{m.text}</div>
                      )}
                    </motion.div>
                  ))}

                  {typing && (
                    <div className="sai-msg sai-msg-ai">
                      <div className="sai-ai-bubble sai-typing" aria-label="Thinking">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="sai-composer-wrap">
              <form className="sai-composer" onSubmit={handleSubmit}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={800}
                  placeholder={limitReached ? 'Limit reached — reset to ask more' : 'Ask me anything...'}
                  disabled={limitReached || typing}
                  aria-label="Ask Sahaj AI anything"
                />
                <button
                  type="submit"
                  className="sai-send-btn"
                  disabled={!input.trim() || typing || limitReached}
                  aria-label="Send question"
                >
                  <ArrowUp size={16} />
                </button>
              </form>

              <div className="sai-footer-note">
                <span>AI answers can be wrong. Check anything important.</span>
                <span>
                  {userCount}/{MAX_QUESTIONS}
                </span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
