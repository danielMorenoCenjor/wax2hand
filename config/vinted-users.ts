/**
 * Vinted users to scrape.
 *
 * Each entry can be:
 *   - a numeric user ID (string): "12345678"
 *   - a full profile URL: "https://www.vinted.es/member/12345678-someone"
 *
 * Items whose title contains FILTER_KEYWORD (case-insensitive) are kept.
 *
 * Edit this file and re-run `pnpm sync` (or `npm run sync`) to refresh data/jackets.json.
 * .env.local `VINTED_USERS` overrides this list when present.
 */
export const VINTED_USERS: string[] = [
  // "12345678",
  // "https://www.vinted.es/member/87654321-someone",
  "https://www.vinted.es/member/291342535",
  "https://www.vinted.es/member/152943864"
];

export const VINTED_DOMAIN = 'es';
export const FILTER_KEYWORD = 'barbour';
