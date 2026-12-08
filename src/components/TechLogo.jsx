import React from 'react';

export default function TechLogo({ name }) {
  const key = name.toLowerCase();

  if (key === 'react') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#087ea4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#087ea4" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#087ea4" strokeWidth="1.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#087ea4" strokeWidth="1.5" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (key === 'typescript') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178c6" />
        <text x="12" y="16.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
          TS
        </text>
      </svg>
    );
  }
  if (key === 'javascript') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#f7df1e" />
        <text x="13" y="17" textAnchor="middle" fill="#1f2328" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    );
  }
  if (key === 'vite') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M21 4L12 20L3 4l9 2.6L21 4z" fill="none" stroke="#646cff" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M15.5 3.5L10.5 12h3.5l-2 6 5.5-8h-3.5l1.5-6.5z" fill="#ffb800" />
      </svg>
    );
  }
  if (key === 'tailwind') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.84 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.16 14.46 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.84 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.16 9.46 12 7 12z"
          fill="#06b6d4"
        />
      </svg>
    );
  }
  if (key === 'next.js') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="currentColor" />
        <path d="M9 16V8l8.2 10.5M15 8v4.5" stroke="var(--bg)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (key === 'html & css' || key.startsWith('html5')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" fill="none" stroke="#e34f26" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 8h8l-.5 5-3.5 1.2L8.5 13" fill="none" stroke="#264de4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('responsive')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="2.5" y="4.5" width="14" height="11" rx="2" fill="none" stroke="#0a78f5" strokeWidth="1.7" />
        <path d="M6 19h7" stroke="#0a78f5" strokeWidth="1.7" strokeLinecap="round" />
        <rect x="14.5" y="9" width="7" height="11" rx="1.6" fill="var(--bg)" stroke="#1f2328" strokeWidth="1.7" />
        <circle cx="18" cy="17.5" r="0.8" fill="#1f2328" />
      </svg>
    );
  }
  if (key.includes('shadcn') || key.includes('radix')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#18181b" />
        <path d="M16 8l-8 8M16 13.5L13.5 16" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (key === 'supabase') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path
          d="M13.3 21.2c-.5.6-1.5.2-1.5-.6v-7.1h7.6c1 0 1.6 1.2 1 2l-7.1 5.7z"
          fill="#3ecf8e"
        />
        <path
          d="M10.7 2.8c.5-.6 1.5-.2 1.5.6v7.1H4.6c-1 0-1.6-1.2-1-2l7.1-5.7z"
          fill="#249f68"
        />
      </svg>
    );
  }
  if (key === 'n8n') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="5.5" cy="12" r="2.4" fill="none" stroke="#ea4b71" strokeWidth="2" />
        <circle cx="12" cy="7" r="2.4" fill="none" stroke="#ea4b71" strokeWidth="2" />
        <circle cx="18.5" cy="12" r="2.4" fill="none" stroke="#ea4b71" strokeWidth="2" />
        <circle cx="12" cy="17" r="2.4" fill="none" stroke="#ea4b71" strokeWidth="2" />
        <path d="M7.6 10.6l2.3-2.2M14.1 8.4l2.3 2.2M7.6 13.4l2.3 2.2" stroke="#ea4b71" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (key === 'make') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="3.5" y="5" width="4" height="14" rx="1.2" transform="rotate(-14 5.5 12)" fill="#6d00cc" />
        <rect x="10" y="5" width="4" height="14" rx="1.2" transform="rotate(-4 12 12)" fill="#9b30ff" />
        <rect x="16.5" y="5" width="4" height="14" rx="1.2" fill="#c77dff" />
      </svg>
    );
  }
  if (key.includes('openai') || key.includes('claude')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M12 2.5C13 8.2 15.8 11 21.5 12C15.8 13 13 15.8 12 21.5C11 15.8 8.2 13 2.5 12C8.2 11 11 8.2 12 2.5Z" fill="#d97757" />
      </svg>
    );
  }
  if (key.includes('orchestration')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="12" cy="12" r="2.8" fill="#8b5cf6" />
        <circle cx="5" cy="6.5" r="2" fill="#06b6d4" />
        <circle cx="19" cy="6.5" r="2" fill="#f59e0b" />
        <circle cx="5" cy="17.5" r="2" fill="#10b981" />
        <circle cx="19" cy="17.5" r="2" fill="#ec4899" />
        <path d="M6.8 7.8l3.2 2.5M17.2 7.8L14 10.3M6.8 16.2l3.2-2.5M17.2 16.2L14 13.7" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
      </svg>
    );
  }
  if (key === 'oop') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <polygon points="12,3 20,7.5 12,12 4,7.5" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="4,7.5 12,12 12,21 4,16.5" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="20,7.5 12,12 12,21 20,16.5" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('system design')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="3" y="4" width="6.5" height="5" rx="1.2" fill="none" stroke="#0f766e" strokeWidth="1.7" />
        <rect x="14.5" y="4" width="6.5" height="5" rx="1.2" fill="none" stroke="#0f766e" strokeWidth="1.7" />
        <rect x="8.8" y="15" width="6.5" height="5" rx="1.2" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.7" />
        <path d="M6.2 9v3h11.6V9M12 12v3" fill="none" stroke="#0f766e" strokeWidth="1.6" />
      </svg>
    );
  }
  if (key.includes('os /') || key.includes('dbms')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="#4f46e5" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" stroke="#4f46e5" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('linux') || key.includes('cli')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="16" rx="3" fill="#18181b" />
        <path d="M6.5 9.5L10 12l-3.5 2.5M12 14.5h5" stroke="#22c55e" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (key === 'netlify') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <polygon points="12,2.5 21.5,12 12,21.5 2.5,12" fill="#00c7b7" />
        <path d="M7.5 12h9M12 7.5v9" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('ui/ux')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="#ec4899" strokeWidth="1.7" />
        <path d="M3 9h18M9 9v11" stroke="#ec4899" strokeWidth="1.6" />
        <circle cx="15" cy="14.5" r="2.2" fill="#ec4899" />
      </svg>
    );
  }
  if (key.includes('product thinking')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2h5c0-.8.4-1.5 1-2A6 6 0 0012 3z" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9.5 19h5M10.5 21.5h3" stroke="#ca8a04" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('0→1') || key.includes('0->1')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M14.5 3.5c3.5 0 6 2.5 6 6-1.8 4.8-5.5 8.5-10.3 10.3l-4.5-4.5C7.5 10.5 11.2 6.8 14.5 3.5z" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="14.5" cy="9.5" r="1.6" fill="#ea580c" />
        <path d="M4.5 19.5l2.5-2.5" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('technical writing')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="4.5" y="3" width="15" height="18" rx="2" fill="none" stroke="#0284c7" strokeWidth="1.7" />
        <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" stroke="#0284c7" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('shipping ownership')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.8" />
        <path d="M8 12.3l2.7 2.7 5.5-5.8" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key === 'java') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M7 13h9a3 3 0 010 6H8a3 3 0 01-1-5.8V13z" fill="none" stroke="#e76f00" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M16 14h2a1.5 1.5 0 010 3h-2" fill="none" stroke="#e76f00" strokeWidth="1.6" />
        <path d="M9.5 9.5c0-1.4 1.5-1.8 1.5-3.2M13.5 9.5c0-1.4 1.5-1.8 1.5-3.2" stroke="#5382a1" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (key === 'sql') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="none" stroke="#00758f" strokeWidth="1.8" />
        <path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11" fill="none" stroke="#00758f" strokeWidth="1.8" />
        <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" fill="none" stroke="#00758f" strokeWidth="1.5" />
      </svg>
    );
  }
  if (key === 'jdbc') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="7" cy="12" r="3.2" fill="none" stroke="#e76f00" strokeWidth="1.8" />
        <rect x="14" y="8.5" width="7" height="7" rx="1.5" fill="none" stroke="#00758f" strokeWidth="1.8" />
        <path d="M10.2 12h3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (key === 'redis') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <polygon points="12,4 21,8.5 12,13 3,8.5" fill="#dc382d" />
        <path d="M3 12.5l9 4.5 9-4.5M3 16l9 4.5 9-4.5" fill="none" stroke="#dc382d" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('dsa')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="12" cy="5.5" r="2.3" fill="#0a78f5" />
        <circle cx="6.5" cy="16.5" r="2.3" fill="#0a78f5" />
        <circle cx="17.5" cy="16.5" r="2.3" fill="#0a78f5" />
        <path d="M10.8 7.5L7.6 14.3M13.2 7.5l3.2 6.8" stroke="#0a78f5" strokeWidth="1.7" />
      </svg>
    );
  }
  if (key === 'node') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="none" stroke="#3c873a" strokeWidth="1.9" strokeLinejoin="round" />
        <text x="12" y="15" textAnchor="middle" fill="#3c873a" fontSize="8" fontWeight="700" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    );
  }
  if (key === 'firebase') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M5 18L7.2 4.5c.1-.7 1-.9 1.4-.3L11.5 9l4-3.8c.5-.5 1.3-.2 1.4.4L19 18l-7 3.8L5 18z" fill="#ffca28" stroke="#f57c00" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key === 'python') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M12 3c-3 0-3 1.3-3 2.6V8h6v1H7.5C5 9 4 10.4 4 12.8c0 2.4 1 3.7 3.5 3.7H9v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.4 0 2.5-1.1 2.5-2.5V5.6C18.5 4 17 3 12 3z" fill="#3776ab" />
        <path d="M12 21c3 0 3-1.3 3-2.6V16H9v-1h7.5c2.5 0 3.5-1.4 3.5-3.8 0-2.4-1-3.7-3.5-3.7H15v2.2c0 1.6-1.2 2.8-3 2.8H8c-1.4 0-2.5 1.1-2.5 2.5v3.4C5.5 20 7 21 12 21z" fill="#ffd43b" />
      </svg>
    );
  }
  if (key === 'c') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="#5c6bc0" />
        <text x="12" y="15.5" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
          C
        </text>
      </svg>
    );
  }
  if (key === 'c++') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="#00599c" />
        <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="8.2" fontWeight="700" fontFamily="sans-serif">
          C++
        </text>
      </svg>
    );
  }
  if (key === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path
          d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (key.includes('prompt')) {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9L12 3z" fill="#e87a2e" />
      </svg>
    );
  }
  if (key === 'vercel') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <polygon points="12,4 21,19.5 3,19.5" fill="currentColor" />
      </svg>
    );
  }
  if (key === 'railway') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="currentColor" />
        <path d="M6.5 14.5h11M7.5 11.5h9a2 2 0 00-2-2h-5a2 2 0 00-2 2z" stroke="var(--bg)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </svg>
    );
  }
  if (key === 'render') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#46e3b7" />
        <path d="M9 16V8h4.5a2.5 2.5 0 010 5H9m3.5 0l3 3" stroke="#111317" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (key === 'figma') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="7" y="2.5" width="5" height="6" rx="2.5" fill="#f24e1e" />
        <rect x="12" y="2.5" width="5" height="6" rx="2.5" fill="#ff7262" />
        <rect x="7" y="8.5" width="5" height="6" rx="2.5" fill="#a259ff" />
        <circle cx="14.5" cy="11.5" r="2.7" fill="#1abcfe" />
        <path d="M7 17.5A2.5 2.5 0 019.5 15H12v2.5a2.5 2.5 0 01-5 0z" fill="#0acf83" />
      </svg>
    );
  }
  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="#f05032" />
        <circle cx="10.5" cy="9.5" r="1.4" fill="#fff" />
        <circle cx="14.5" cy="12" r="1.4" fill="#fff" />
        <circle cx="10.5" cy="14.5" r="1.4" fill="#fff" />
        <path d="M10.5 9.5v5M10.5 10.5L14.5 12" stroke="#fff" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="tech-logo" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  );
}
