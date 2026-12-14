interface GitHubActivityBar {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
}

interface GitHubActivityPayload {
  username: string;
  profileUrl: string;
  totalContributions: number;
  bars: GitHubActivityBar[];
  fetchedAt: string;
}

interface VercelReq {
  method?: string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  setHeader: (name: string, value: string) => void;
  json: (payload: unknown) => void;
}

const GITHUB_USERNAME = 'SAHAJCSE';
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const CONTRIBUTIONS_HTML_URL = `https://github.com/users/${GITHUB_USERNAME}/contributions`;
const CONTRIBUTIONS_JSON_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const BAR_COUNT = 68;
const CACHE_TTL_MS = 30 * 60 * 1000;

let cachedData: GitHubActivityPayload | null = null;
let cacheTimestamp = 0;

function clampLevel(val: number): 0 | 1 | 2 | 3 | 4 {
  if (val <= 0) return 0;
  if (val === 1) return 1;
  if (val === 2) return 2;
  if (val === 3) return 3;
  return 4;
}

function formatContributionLabel(count: number, dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  const prettyDate = Number.isNaN(parsed.getTime())
    ? dateStr
    : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  if (count === 0) return `No contributions on ${prettyDate}`;
  return `${count} contribution${count === 1 ? '' : 's'} on ${prettyDate}`;
}

function parseGitHubContributionsHtml(html: string): GitHubActivityPayload {
  const tipMap = new Map<string, string>();
  const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  for (const match of html.matchAll(tipRegex)) {
    tipMap.set(match[1], match[2].trim());
  }

  const days: GitHubActivityBar[] = [];
  const tdRegex = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  for (const match of html.matchAll(tdRegex)) {
    const tag = match[0];
    const date = match[1];
    const idMatch = tag.match(/id="([^"]+)"/);
    const levelMatch = tag.match(/data-level="(\d)"/);
    const rawLevel = levelMatch ? Number(levelMatch[1]) : 0;
    const rawLabel = (idMatch && tipMap.get(idMatch[1])) || '';
    const countMatch = rawLabel.match(/^(\d+)\s+contribution/i);
    const count = countMatch ? Number(countMatch[1]) : 0;

    days.push({
      date,
      count,
      level: clampLevel(rawLevel),
      label: rawLabel || formatContributionLabel(count, date),
    });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const parsedTotal = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ''))
    : days.reduce((sum, d) => sum + d.count, 0);

  return {
    username: GITHUB_USERNAME,
    profileUrl: PROFILE_URL,
    totalContributions: Number.isFinite(parsedTotal) ? parsedTotal : 0,
    bars: days.slice(-BAR_COUNT),
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchFromJsonMirror(): Promise<GitHubActivityPayload> {
  const res = await fetch(CONTRIBUTIONS_JSON_URL, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) {
    throw new Error(`Contributions mirror returned HTTP ${res.status}`);
  }
  const raw = (await res.json()) as {
    total?: { lastYear?: number };
    contributions?: Array<{ date: string; count: number; level: number }>;
  };
  const list = Array.isArray(raw?.contributions) ? raw.contributions : [];
  if (list.length === 0) {
    throw new Error('Contributions mirror returned empty data');
  }
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  const bars: GitHubActivityBar[] = sorted.slice(-BAR_COUNT).map((item) => ({
    date: item.date,
    count: Number(item.count) || 0,
    level: clampLevel(Number(item.level) || 0),
    label: formatContributionLabel(Number(item.count) || 0, item.date),
  }));
  const total =
    typeof raw?.total?.lastYear === 'number'
      ? raw.total.lastYear
      : sorted.reduce((sum, d) => sum + (Number(d.count) || 0), 0);

  return {
    username: GITHUB_USERNAME,
    profileUrl: PROFILE_URL,
    totalContributions: total,
    bars,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchLiveGitHubActivity(): Promise<GitHubActivityPayload> {
  const now = Date.now();
  if (cachedData && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedData;
  }

  try {
    const res = await fetch(CONTRIBUTIONS_HTML_URL, {
      headers: {
        'User-Agent': 'sahaj-portfolio-github-activity',
        Accept: 'text/html',
      },
      signal: AbortSignal.timeout(6000),
    });
    if (res.ok) {
      const html = await res.text();
      const parsed = parseGitHubContributionsHtml(html);
      if (parsed.bars.length > 0) {
        cachedData = parsed;
        cacheTimestamp = now;
        return parsed;
      }
    }
  } catch {
    // Fall through to JSON mirror
  }

  const mirrorData = await fetchFromJsonMirror();
  cachedData = mirrorData;
  cacheTimestamp = now;
  return mirrorData;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const data = await fetchLiveGitHubActivity();
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=3600');
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: 'Unable to load GitHub activity right now.' });
  }
}
