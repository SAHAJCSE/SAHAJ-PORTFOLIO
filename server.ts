import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  processSAiChatRequest,
  validateSAiRequest,
  mapSAiErrorOutcome,
  streamSAiReply,
} from './server/chatHandler.ts';
import { fetchGitHubActivity } from './server/githubActivity.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local .env files if present (never overrides already-injected platform secrets)
for (const envFile of ['.env.local', '.env']) {
  const fullPath = path.resolve(__dirname, envFile);
  if (fs.existsSync(fullPath) && typeof process.loadEnvFile === 'function') {
    try {
      process.loadEnvFile(fullPath);
    } catch {
      // Ignore malformed optional local env file
    }
  }
}

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 's-ai' });
  });

  app.get('/api/github-activity', async (_req, res) => {
    try {
      const data = await fetchGitHubActivity();
      res.setHeader('Cache-Control', 'public, max-age=900');
      return res.json(data);
    } catch {
      return res.status(502).json({ error: 'Unable to load GitHub activity right now.' });
    }
  });

  app.post('/api/s-ai/chat', async (req, res) => {
    const wantsStream =
      Boolean(req.body && typeof req.body === 'object' && (req.body as { stream?: unknown }).stream) ||
      String(req.headers.accept || '').includes('text/event-stream');

    if (wantsStream) {
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      const validated = validateSAiRequest(req.body, clientIp);

      if (!validated.ok) {
        if (validated.outcome.headers) {
          for (const [k, v] of Object.entries(validated.outcome.headers)) {
            res.setHeader(k, v);
          }
        }
        return res.status(validated.outcome.status).json(validated.outcome.body);
      }

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();

      const writeEvent = (event: string, data: unknown) => {
        if (res.writableEnded) return;
        res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
      };

      try {
        const result = await streamSAiReply(validated.message, validated.history, (chunk) => {
          writeEvent('chunk', { text: chunk });
        });
        writeEvent('done', {
          reply: result.reply,
          action: result.action ?? null,
        });
        return res.end();
      } catch (err) {
        const mapped = mapSAiErrorOutcome(err);
        writeEvent('error', mapped.body);
        return res.end();
      }
    }

    res.setHeader('Cache-Control', 'no-store');
    try {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      const outcome = await processSAiChatRequest(req.body, clientIp);
      if (outcome.headers) {
        for (const [k, v] of Object.entries(outcome.headers)) {
          res.setHeader(k, v);
        }
      }
      return res.status(outcome.status).json(outcome.body);
    } catch (err) {
      console.error('[S-AI Route Error]', err);
      return res.status(502).json({
        error: 'S-AI ran into a temporary issue answering that. Please try again in a moment.',
      });
    }
  });

  app.post('/api/s-ai/stream', async (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const validated = validateSAiRequest(req.body, clientIp);

    if (!validated.ok) {
      if (validated.outcome.headers) {
        for (const [k, v] of Object.entries(validated.outcome.headers)) {
          res.setHeader(k, v);
        }
      }
      return res.status(validated.outcome.status).json(validated.outcome.body);
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const writeEvent = (event: string, data: unknown) => {
      if (res.writableEnded) return;
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    try {
      const result = await streamSAiReply(validated.message, validated.history, (chunk) => {
        writeEvent('chunk', { text: chunk });
      });
      writeEvent('done', {
        reply: result.reply,
        action: result.action ?? null,
      });
      return res.end();
    } catch (err) {
      const mapped = mapSAiErrorOutcome(err);
      writeEvent('error', mapped.body);
      return res.end();
    }
  });

  // Unknown API routes return clean JSON 404 (never fall through to HTML)
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  // Ensure malformed JSON bodies or API middleware errors return JSON instead of HTML
  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (req.path.startsWith('/api/')) {
      return res.status(400).json({ error: 'Invalid API request.' });
    }
    return next(err);
  });

  // Prevent direct HTTP access to server-only knowledge files, backend code, or env files
  app.use((req, res, next) => {
    const reqPath = req.path.toLowerCase();
    if (
      reqPath === '/server.ts' ||
      reqPath.startsWith('/server/') ||
      reqPath === '/sahaj-knowledge' ||
      reqPath.startsWith('/sahaj-knowledge/') ||
      reqPath.startsWith('/.env')
    ) {
      return res.status(404).json({ error: 'Not found.' });
    }
    return next();
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sahaj portfolio server with S-AI running on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
