export interface GitHubActivityBar {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
}

export interface GitHubActivityPayload {
  username: string;
  profileUrl: string;
  totalContributions: number;
  bars: GitHubActivityBar[];
  fetchedAt: string;
}

const GITHUB_USERNAME = 'SAHAJCSE';
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const CONTRIBUTIONS_URL = `https://github.com/users/${GITHUB_USERNAME}/contributions`;
const BAR_COUNT = 68;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

let cachedData: GitHubActivityPayload | null = null;
let cacheTimestamp = 0;

function clampLevel(val: number): 0 | 1 | 2 | 3 | 4 {
  if (val <= 0) return 0;
  if (val === 1) return 1;
  if (val === 2) return 2;
  if (val === 3) return 3;
  return 4;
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
      label: rawLabel || `${count} contributions on ${date}`,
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

export async function fetchGitHubActivity(): Promise<GitHubActivityPayload> {
  const now = Date.now();
  if (cachedData && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedData;
  }

  const res = await fetch(CONTRIBUTIONS_URL, {
    headers: {
      'User-Agent': 'sahaj-portfolio-github-activity',
      Accept: 'text/html',
    },
    signal: AbortSignal.timeout(7000),
  });

  if (!res.ok) {
    if (cachedData) return cachedData;
    throw new Error(`GitHub returned HTTP ${res.status}`);
  }

  const html = await res.text();
  const parsed = parseGitHubContributionsHtml(html);

  if (parsed.bars.length === 0) {
    if (cachedData) return cachedData;
    throw new Error('Could not parse GitHub contributions');
  }

  cachedData = parsed;
  cacheTimestamp = now;
  return parsed;
}
