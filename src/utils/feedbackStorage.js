export const FEEDBACK_STORAGE_KEY = 'sahaj-work-feedback';
export const FEEDBACK_SYNC_EVENT = 'sahaj-feedback-updated';

const VISITOR_CARD_THEMES = [
  { bg: '#fff099', avatarBg: '#1f2328', avatarInk: '#fff099', sparklePos: 'top-right' },
  { bg: '#b6f0ff', avatarBg: '#1f2328', avatarInk: '#b6f0ff', sparklePos: 'bottom-right' },
  { bg: '#ffc9de', avatarBg: '#1f2328', avatarInk: '#ffc9de', sparklePos: 'top-right' },
  { bg: '#c8f8a8', avatarBg: '#1f2328', avatarInk: '#c8f8a8', sparklePos: 'bottom-right' },
];

export function loadSavedFeedback() {
  try {
    const raw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFeedbackList(list) {
  try {
    window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(FEEDBACK_SYNC_EVENT, { detail: list }));
  } catch {
    // Ignore storage quota errors
  }
}

export function getInitials(name = 'Guest') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'GU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function visitorEntryToCard(entry, index = 0) {
  const theme = VISITOR_CARD_THEMES[index % VISITOR_CARD_THEMES.length];
  const rawMessage = String(entry.message || '').trim();
  const quoted =
    rawMessage.startsWith('“') || rawMessage.startsWith('"')
      ? rawMessage
      : `“${rawMessage}”`;

  return {
    id: entry.id,
    isVisitor: true,
    bg: entry.bg || theme.bg,
    sparklePos: theme.sparklePos,
    rating: Math.max(1, Math.min(5, Number(entry.rating) || 5)),
    quote: quoted,
    rawMessage,
    name: entry.name || 'Guest',
    role: entry.role || (entry.createdAt ? `Visitor · ${entry.createdAt}` : 'Community member'),
    initials: getInitials(entry.name),
    avatarBg: theme.avatarBg,
    avatarInk: theme.avatarInk,
  };
}
