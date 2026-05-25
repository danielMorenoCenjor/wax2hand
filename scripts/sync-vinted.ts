/**
 * Vinted sync script.
 *
 * Reads `config/vinted-users.ts` (or VINTED_USERS env override), pulls each user's
 * active listings via Vinted's internal JSON API, filters by FILTER_KEYWORD,
 * and writes data/jackets.json.
 *
 * Run with:
 *   npm run sync
 *   # or
 *   tsx scripts/sync-vinted.ts
 *
 * No third-party deps. Uses Node's built-in fetch (Node 20+).
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VINTED_USERS as CONFIG_USERS, VINTED_DOMAIN as CONFIG_DOMAIN, FILTER_KEYWORD as CONFIG_KEYWORD } from '../config/vinted-users';
import type { Catalogue, Jacket } from '../lib/types';

// ── Env loader ────────────────────────────────────────────────────────
async function loadEnvFile(file: string): Promise<void> {
  try {
    const raw = await fs.readFile(file, 'utf8');
    for (const line of raw.split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      const key = m[1];
      let val = m[2];
      if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
      if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
      if (!process.env[key]) process.env[key] = val;
    }
  } catch {
    /* no env file is fine */
  }
}

// ── Config resolution ─────────────────────────────────────────────────
function resolveConfig() {
  const envUsers = (process.env.VINTED_USERS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const users = envUsers.length > 0 ? envUsers : CONFIG_USERS;
  const domain = (process.env.VINTED_DOMAIN || CONFIG_DOMAIN || 'es').replace(/^\.|\.$/g, '');
  const keyword = (process.env.VINTED_FILTER_KEYWORD || CONFIG_KEYWORD || 'barbour').toLowerCase();
  return { users, domain, keyword };
}

function extractUserId(input: string): string | null {
  const trimmed = input.trim();
  if (/^\d+$/.test(trimmed)) return trimmed;
  const m = trimmed.match(/\/member\/(\d+)/);
  if (m) return m[1];
  const m2 = trimmed.match(/user_id=(\d+)/);
  if (m2) return m2[1];
  return null;
}

// ── Vinted session ────────────────────────────────────────────────────
type Session = { jar: Map<string, string>; baseUrl: string };

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

function mergeSetCookies(jar: Map<string, string>, res: Response) {
  const all =
    typeof res.headers.getSetCookie === 'function'
      ? res.headers.getSetCookie()
      : (() => {
          const v = res.headers.get('set-cookie');
          return v ? [v] : [];
        })();
  for (const raw of all) {
    const first = raw.split(';')[0];
    const eq = first.indexOf('=');
    if (eq < 0) continue;
    const name = first.slice(0, eq).trim();
    const val = first.slice(eq + 1).trim();
    if (!name) continue;
    if (val === '' || val === 'deleted') {
      jar.delete(name);
    } else {
      jar.set(name, val);
    }
  }
}

function cookieHeader(jar: Map<string, string>): string {
  return Array.from(jar.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

// Fetch that follows redirects manually so we capture Set-Cookie from every hop.
async function fetchWithJar(
  url: string,
  init: RequestInit,
  jar: Map<string, string>,
  maxRedirects = 5,
): Promise<Response> {
  let currentUrl = url;
  for (let i = 0; i <= maxRedirects; i++) {
    const headers = new Headers(init.headers || {});
    headers.set('Cookie', cookieHeader(jar));
    if (!headers.has('User-Agent')) headers.set('User-Agent', UA);
    const res = await fetch(currentUrl, { ...init, headers, redirect: 'manual' });
    mergeSetCookies(jar, res);
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      if (!loc) return res;
      currentUrl = new URL(loc, currentUrl).toString();
      // drain body to free socket
      await res.arrayBuffer().catch(() => undefined);
      continue;
    }
    return res;
  }
  throw new Error('Too many redirects');
}

async function openSession(domain: string): Promise<Session> {
  const baseUrl = `https://www.vinted.${domain}`;
  const jar = new Map<string, string>();
  const res = await fetchWithJar(
    baseUrl + '/',
    {
      headers: {
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
      },
    },
    jar,
  );
  if (!res.ok) {
    throw new Error(`Cannot open Vinted session: HTTP ${res.status}`);
  }
  await res.arrayBuffer().catch(() => undefined);
  if (jar.size === 0) {
    throw new Error('Vinted returned no cookies — cannot authenticate API calls.');
  }
  return { jar, baseUrl };
}

async function vintedFetch(session: Session, pathOrUrl: string): Promise<Response> {
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : session.baseUrl + pathOrUrl;
  return fetchWithJar(
    url,
    {
      headers: {
        Accept: 'application/json, text/plain, */*',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
        Referer: session.baseUrl + '/',
        'X-Requested-With': 'XMLHttpRequest',
      },
    },
    session.jar,
  );
}

// ── Vinted item shape (subset we care about) ──────────────────────────
type VintedItem = {
  id: number | string;
  title: string;
  description?: string;
  price?: { amount?: string; currency_code?: string } | string;
  currency?: string;
  brand_title?: string;
  brand?: { title?: string };
  size_title?: string;
  size?: string;
  status?: string;
  url?: string;
  path?: string;
  photos?: Array<{ full_size_url?: string; url?: string }>;
  user_id?: number | string;
  user?: { id?: number | string; login?: string; profile_url?: string };
  created_at_ts?: number;
  created_at?: string;
  is_visible?: boolean;
};

type VintedListResponse = {
  items?: VintedItem[];
  pagination?: { current_page?: number; total_pages?: number; total_entries?: number };
};

async function fetchUserItems(session: Session, userId: string): Promise<VintedItem[]> {
  const out: VintedItem[] = [];
  let page = 1;
  let totalPages = 1;
  do {
    const apiPath = `/api/v2/wardrobe/${userId}/items?per_page=50&page=${page}&order=relevance`;
    const res = await vintedFetch(session, apiPath);
    if (res.status === 404) {
      console.warn(`  user ${userId}: not found (404).`);
      break;
    }
    if (!res.ok) {
      console.warn(`  user ${userId}: HTTP ${res.status} on page ${page}; stopping pagination.`);
      break;
    }
    const data = (await res.json()) as VintedListResponse;
    const items = data.items ?? [];
    if (items.length === 0) break;
    out.push(...items);
    totalPages = data.pagination?.total_pages ?? 1;
    page += 1;
    // be polite
    await sleep(400 + Math.random() * 400);
  } while (page <= totalPages && page <= 20);
  return out;
}

// ── Mapping ───────────────────────────────────────────────────────────
function priceOf(it: VintedItem): { amount: number; currency: string } {
  if (typeof it.price === 'object' && it.price) {
    const amt = parseFloat(it.price.amount ?? '0') || 0;
    return { amount: amt, currency: currencySymbol(it.price.currency_code) };
  }
  if (typeof it.price === 'string') {
    return { amount: parseFloat(it.price) || 0, currency: currencySymbol(it.currency) };
  }
  return { amount: 0, currency: '€' };
}

function currencySymbol(code?: string): string {
  switch ((code || '').toUpperCase()) {
    case 'EUR':
      return '€';
    case 'GBP':
      return '£';
    case 'USD':
      return '$';
    default:
      return code || '€';
  }
}

function shortName(title: string): string {
  return title
    .replace(/barbour/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[·\-–—,\s]+/, '')
    .split(/[.,·\-–—]/)[0]
    .trim()
    .split(' ')
    .slice(0, 4)
    .join(' ') || title;
}

function statusOf(it: VintedItem): Jacket['status'] {
  const s = (it.status || '').toLowerCase();
  if (s.includes('sold') || s.includes('vendido') || it.is_visible === false) return 'sold';
  if (s.includes('reserved') || s.includes('reservado')) return 'reserved';
  return 'available';
}

function mapItem(it: VintedItem, lotIdx: number, session: Session): Jacket | null {
  const id = String(it.id);
  if (!id) return null;
  const { amount, currency } = priceOf(it);
  const images = (it.photos ?? [])
    .map((p) => p.full_size_url || p.url)
    .filter((u): u is string => Boolean(u));
  const url =
    (it.url && (it.url.startsWith('http') ? it.url : session.baseUrl + it.url)) ||
    (it.path ? session.baseUrl + it.path : session.baseUrl + `/items/${id}`);
  const brand = it.brand_title || it.brand?.title || 'Barbour';
  const sellerId = String(it.user_id ?? it.user?.id ?? '');
  const sellerLogin = it.user?.login;
  const sellerUrl =
    it.user?.profile_url || (sellerId ? `${session.baseUrl}/member/${sellerId}` : undefined);

  return {
    id,
    lot: String(lotIdx).padStart(2, '0'),
    title: it.title,
    name: shortName(it.title) || it.title,
    brand,
    price: amount,
    currency,
    size: it.size_title || it.size,
    condition: it.status,
    description: it.description,
    url,
    images,
    sellerId,
    sellerName: sellerLogin,
    sellerUrl,
    createdAt: it.created_at || (it.created_at_ts ? new Date(it.created_at_ts * 1000).toISOString() : undefined),
    scrapedAt: new Date().toISOString(),
    status: statusOf(it),
  };
}

// ── Main ──────────────────────────────────────────────────────────────
function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const root = path.resolve(here, '..');
  await loadEnvFile(path.join(root, '.env.local'));
  await loadEnvFile(path.join(root, '.env'));

  const { users, domain, keyword } = resolveConfig();

  if (users.length === 0) {
    console.error(
      '\n✗ No Vinted users configured.\n' +
        '  Add user IDs/URLs to config/vinted-users.ts OR set VINTED_USERS in .env.local\n',
    );
    process.exit(1);
  }

  console.log(`▸ Vinted domain: vinted.${domain}`);
  console.log(`▸ Filter keyword: "${keyword}"`);
  console.log(`▸ Users to scrape: ${users.length}`);

  console.log('▸ Opening session…');
  const session = await openSession(domain);
  console.log('  ✓ cookies acquired');

  const seen = new Set<string>();
  const jackets: Jacket[] = [];
  let lot = 1;

  for (const userRef of users) {
    const userId = extractUserId(userRef);
    if (!userId) {
      console.warn(`  ! could not parse user from "${userRef}", skipping`);
      continue;
    }
    console.log(`▸ Fetching user ${userId}…`);
    try {
      const items = await fetchUserItems(session, userId);
      const matching = items.filter((it) => (it.title || '').toLowerCase().includes(keyword));
      console.log(`  ${items.length} total · ${matching.length} matching "${keyword}"`);
      for (const it of matching) {
        const j = mapItem(it, lot, session);
        if (!j) continue;
        if (seen.has(j.id)) continue;
        seen.add(j.id);
        jackets.push(j);
        lot += 1;
      }
    } catch (err) {
      console.error(`  ✗ failed: ${(err as Error).message}`);
    }
    await sleep(700 + Math.random() * 500);
  }

  const catalogue: Catalogue = {
    generatedAt: new Date().toISOString(),
    filterKeyword: keyword,
    domain,
    count: jackets.length,
    jackets,
  };

  const outPath = path.join(root, 'data', 'jackets.json');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(catalogue, null, 2) + '\n', 'utf8');
  console.log(`\n✓ Wrote ${jackets.length} jackets → data/jackets.json`);
}

main().catch((err) => {
  console.error('\n✗ Sync failed:', err);
  process.exit(1);
});
