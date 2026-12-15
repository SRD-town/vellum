// Puts the Kith.town baseline response headers (HSTS, nosniff, X-Frame-Options,
// Referrer-Policy, Permissions-Policy) in front of deploy/_headers under `/*`.
// The app's own /app/* rule keeps its stricter values: withBaseline detaches
// the baseline header there first, so the app's value replaces it.
//
//   bun scripts/headers.ts <in> <out>
import { readFileSync, writeFileSync } from 'node:fs';
import { MAX_HEADER_RULES, ruleCount, withBaseline } from '@kithtown/astro/headers';

const [from, to] = process.argv.slice(2);
if (!from || !to) throw new Error('usage: bun scripts/headers.ts <in> <out>');

const text = withBaseline(readFileSync(from, 'utf8'));
if (ruleCount(text) > MAX_HEADER_RULES)
  throw new Error(`${to}: more than ${MAX_HEADER_RULES} rules; Cloudflare ignores the rest`);
writeFileSync(to, text);
