import { processSAiChatRequest } from '../../server/chatHandler.ts';

interface VercelReq {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface VercelRes {
  status: (code: number) => VercelRes;
  setHeader: (name: string, value: string) => void;
  json: (payload: unknown) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let parsedBody: unknown = req.body;
  if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  }

  const forwarded = req.headers?.['x-forwarded-for'];
  const clientIp =
    (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined) ||
    req.socket?.remoteAddress ||
    'unknown';

  try {
    const outcome = await processSAiChatRequest(parsedBody, clientIp);
    if (outcome.headers) {
      for (const [k, v] of Object.entries(outcome.headers)) {
        res.setHeader(k, v);
      }
    }
    return res.status(outcome.status).json(outcome.body);
  } catch (err) {
    console.error('[Vercel S-AI Error]', err);
    return res.status(502).json({
      error: 'S-AI ran into a temporary issue answering that. Please try again in a moment.',
    });
  }
}
