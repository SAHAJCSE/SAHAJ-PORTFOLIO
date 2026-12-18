import {
  generateSAiReply,
  streamSAiReply,
  getErrorStatus,
  type ChatHistoryTurn,
} from './sAiEngine.ts';

interface RateRecord {
  shortWindow: number[];
  hourWindow: number[];
}

const rateStore = new Map<string, RateRecord>();
const SHORT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const SHORT_LIMIT = 25;
const HOUR_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const HOUR_LIMIT = 65;

export interface ChatRequestOutcome {
  status: number;
  headers?: Record<string, string>;
  body: Record<string, unknown>;
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const record = rateStore.get(ip) ?? { shortWindow: [], hourWindow: [] };

  record.shortWindow = record.shortWindow.filter((t) => now - t < SHORT_WINDOW_MS);
  record.hourWindow = record.hourWindow.filter((t) => now - t < HOUR_WINDOW_MS);

  if (record.shortWindow.length >= SHORT_LIMIT) {
    const oldest = record.shortWindow[0];
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((SHORT_WINDOW_MS - (now - oldest)) / 1000)),
    };
  }

  if (record.hourWindow.length >= HOUR_LIMIT) {
    const oldest = record.hourWindow[0];
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((HOUR_WINDOW_MS - (now - oldest)) / 1000)),
    };
  }

  record.shortWindow.push(now);
  record.hourWindow.push(now);
  rateStore.set(ip, record);

  if (rateStore.size > 2000) {
    for (const [key, val] of rateStore.entries()) {
      if (val.hourWindow.every((t) => now - t >= HOUR_WINDOW_MS)) {
        rateStore.delete(key);
      }
    }
  }

  return { allowed: true };
}

export function validateSAiRequest(
  rawBody: unknown,
  clientIp: string
):
  | { ok: true; message: string; history: ChatHistoryTurn[] }
  | { ok: false; outcome: ChatRequestOutcome } {
  const rate = checkRateLimit(clientIp || 'unknown');
  if (!rate.allowed) {
    return {
      ok: false,
      outcome: {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSec ?? 60) },
        body: {
          error: 'Too many questions in a short time. Please wait a moment and try again.',
          retryAfterSec: rate.retryAfterSec,
        },
      },
    };
  }

  const body = rawBody as { message?: unknown; history?: unknown } | null;
  if (!body || typeof body !== 'object' || typeof body.message !== 'string') {
    return {
      ok: false,
      outcome: {
        status: 400,
        body: { error: 'Please provide a valid question string.' },
      },
    };
  }

  const trimmed = body.message.trim();
  if (!trimmed) {
    return {
      ok: false,
      outcome: {
        status: 400,
        body: { error: 'Your question cannot be empty.' },
      },
    };
  }
  if (trimmed.length > 800) {
    return {
      ok: false,
      outcome: {
        status: 400,
        body: { error: 'Please keep your question under 800 characters.' },
      },
    };
  }

  const history: ChatHistoryTurn[] = [];
  if (Array.isArray(body.history)) {
    for (const item of body.history.slice(-10)) {
      if (
        item &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
      ) {
        history.push({
          role: item.role,
          content: item.content.slice(0, 1200),
        });
      }
    }
  }

  return { ok: true, message: trimmed, history };
}

export function mapSAiErrorOutcome(err: unknown): ChatRequestOutcome {
  const errMessage = err instanceof Error ? err.message : 'Unknown error';
  const statusCode = getErrorStatus(err) || 500;

  if (errMessage === 'MISSING_GEMINI_API_KEY') {
    return {
      status: 503,
      body: {
        error:
          'S-AI needs a Gemini API key to respond. Please add GEMINI_API_KEY in Settings > Secrets (or your hosting environment variables).',
      },
    };
  }

  console.error('[S-AI Upstream Error]', statusCode, errMessage);

  if (statusCode === 429) {
    return {
      status: 429,
      body: {
        error: 'S-AI is receiving high traffic right now. Please try again shortly.',
      },
    };
  }

  if (statusCode === 401 || statusCode === 403 || statusCode === 400) {
    return {
      status: 502,
      body: {
        error:
          'S-AI could not authenticate with the AI service. Please verify GEMINI_API_KEY in Settings > Secrets or deployment environment variables.',
      },
    };
  }

  return {
    status: 502,
    body: {
      error: 'S-AI ran into a temporary issue answering that. Please try again in a moment.',
    },
  };
}

export async function processSAiChatRequest(
  rawBody: unknown,
  clientIp: string
): Promise<ChatRequestOutcome> {
  const validated = validateSAiRequest(rawBody, clientIp);
  if (!validated.ok) return validated.outcome;

  try {
    const result = await generateSAiReply(validated.message, validated.history);
    return {
      status: 200,
      body: {
        reply: result.reply,
        action: result.action ?? null,
      },
    };
  } catch (err) {
    return mapSAiErrorOutcome(err);
  }
}

export { streamSAiReply };
