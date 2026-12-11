import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Adds the initialism in parentheses after the first spelled-out use of a term on each page,
// in body text and in the meta and Open Graph descriptions, so searches for the short form still
// find the page. Titles, headings, navigation, buttons, the tagline and code are left alone.
const terms = [
  { key: 'CMDB', re: /configuration management database/i, abbr: 'CMDB' },
  { key: 'CMDB', re: /configuration management(?! database)/i, abbr: 'CMDB', insert: ' database' },
  { key: 'ITAM', re: /(?:information technology )?asset management/i, abbr: 'ITAM' },
  { key: 'ERP', re: /enterprise resource planning/i, abbr: 'ERP' },
  { key: 'IPAM', re: /(?:internet protocol|network) address management/i, abbr: 'IPAM' },
  { key: 'DCIM', re: /data centre infrastructure management/i, abbr: 'DCIM' },
  { key: 'RFQ', re: /requests? for quotation/i, abbr: 'RFQ', plural: true },
  { key: 'SLA', re: /service level agreements?/i, abbr: 'SLA', plural: true },
  { key: 'ITSM', re: /information technology service management/i, abbr: 'ITSM' },
  { key: 'VLAN', re: /virtual local area networks?/i, abbr: 'VLAN', plural: true },
  { key: 'VRF', re: /virtual routing and forwarding/i, abbr: 'VRF' },
  { key: 'VM', re: /virtual machines?/i, abbr: 'VM', plural: true },
  { key: 'PO', re: /purchase orders?/i, abbr: 'PO', plural: true },
  { key: 'GL', re: /general ledger/i, abbr: 'GL' },
  { key: 'HR', re: /human resources/i, abbr: 'HR' },
  { key: 'API', re: /programming interfaces?/i, abbr: 'API', plural: true },
  { key: 'CLI', re: /command-line tools?/i, abbr: 'CLI', plural: true },
  { key: 'MCP', re: /Model Context Protocol/, abbr: 'MCP' },
  { key: 'OIDC', re: /OpenID Connect/, abbr: 'OIDC' },
  { key: 'AWS', re: /Amazon Web Services/, abbr: 'AWS' },
];

function annotate(text, done) {
  for (const t of terms) {
    if (done.has(t.key)) continue;
    const m = t.re.exec(text);
    if (!m) continue;
    done.add(t.key);
    const plural = t.plural && /s$/i.test(m[0]) ? 's' : '';
    const shown = m[0] + (t.insert || '');
    text = text.slice(0, m.index) + `${shown} (${t.abbr}${plural})` + text.slice(m.index + m[0].length);
  }
  return text;
}

const SKIP_TAGS = new Set(['title', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'nav', 'button', 'code', 'pre', 'script', 'style', 'svg', 'th', 'footer', 'header']);
const SKIP_CLASS = /\b(eyebrow|btn|more|glyph|crumbs|pron|soon|chain-links|ix-name|state-word|textlink|says|shot|tagline)\b/;

function process(html) {
  html = html.replace(/(<meta (?:name="description"|property="og:description") content=")([^"]*)(")/g, (_, a, b, c) => a + annotate(b, new Set()) + c);
  const done = new Set();
  const stack = [];
  return html.replace(/<!--[\s\S]*?-->|<[^>]+>|[^<]+/g, (tok) => {
    if (tok.startsWith('<!--')) return tok;
    if (tok.startsWith('</')) {
      const name = tok.slice(2, -1).trim().toLowerCase();
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i].name === name) { stack.length = i; break; }
      return tok;
    }
    if (tok.startsWith('<')) {
      const m = /^<([a-zA-Z0-9]+)/.exec(tok);
      if (!m) return tok;
      const name = m[1].toLowerCase();
      if (/\/>$/.test(tok) || ['meta', 'link', 'br', 'img', 'hr', 'input', 'path', 'circle', 'rect'].includes(name)) return tok;
      const cls = /class="([^"]*)"/.exec(tok);
      stack.push({ name, skip: SKIP_TAGS.has(name) || (cls && SKIP_CLASS.test(cls[1])) });
      return tok;
    }
    if (stack.some((f) => f.skip)) return tok;
    return annotate(tok, done);
  });
}

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (e.name.endsWith('.html')) await writeFile(p, process(await readFile(p, 'utf8')));
  }
}

export default function initialismHints() {
  return {
    name: 'initialism-hints',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await walk(dir.pathname);
      },
    },
  };
}
