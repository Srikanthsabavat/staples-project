// src/server/utils/parse-generated-routes.js
const isArray = require('lodash/isArray');

/* ====================== internal helpers ====================== */

const MAX_SOURCE_LEN = 4096;
const SAFETY = 3900; // keep well under the hard limit

// Escape regex chars for literal fragments
function esc(s) {
  return s.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&');
}

// Build a trie from literal strings
function buildTrie(items) {
  const root = { end: false, kids: Object.create(null) };
  for (const s of items) {
    let node = root;
    for (const ch of s) {
      node.kids[ch] || (node.kids[ch] = { end: false, kids: Object.create(null) });
      node = node.kids[ch];
    }
    node.end = true;
  }
  return root;
}

// Convert trie to an exact-set regex (matches only provided strings)
function nodeToRegex(node) {
  const branches = [];
  for (const ch of Object.keys(node.kids)) {
    branches.push(esc(ch) + nodeToRegex(node.kids[ch]));
  }
  let body = '';
  if (branches.length === 1) body = branches[0];
  else if (branches.length > 1) body = '(?:' + branches.join('|') + ')';
  // If a string can end here, allow stopping or continuing along valid children
  return node.end ? (body ? '(?:' + body + ')?' : '') : body;
}

function exactSetRegex(ids) {
  return nodeToRegex(buildTrie(ids));
}

// Chunk a big ID list into multiple compact regexes so each final pattern fits
function makeChunkedPatterns(ids, maxInnerLen) {
  const queue = [{ ids, depth: 0 }];
  const out = [];

  while (queue.length) {
    const { ids: group, depth } = queue.shift();
    const re = exactSetRegex(group);
    if (re.length <= maxInnerLen || group.length === 1) {
      out.push(re);
      continue;
    }
    // Split by prefix of length depth+1
    const buckets = new Map();
    for (const id of group) {
      const key = id.slice(0, Math.min(id.length, depth + 1));
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(id);
    }
    for (const bucket of buckets.values()) {
      queue.push({ ids: bucket, depth: depth + 1 });
    }
  }
  return out;
}

// Is a simple alternation of tokens (letters/digits and optional trailing $)
function isSimpleAlternation(s) {
  return /^[A-Za-z0-9$|]+$/.test(s);
}

// Extract and clean tokens from an alternation
function splitIds(inside) {
  return inside
    .split('|')
    .map(x => x.trim().replace(/\$$/, '')) // strip a trailing $
    .filter(Boolean);
}

// Detect the legacy negative-lookahead cat_ pattern
function hasLegacyNegativeLookahead(p) {
  return /:categoryId\(\(\?!/i.test(p);
}

// Replace legacy negative-lookahead with a legal fallback pattern
function normalizeLegacyNegative(p) {
  // e.g. :categoryId((?!...)\w+\d+) or with escaped slashes
  return p.replace(
    /:categoryId\(\(\?![^)]+\)(?:\\w\+\\d\+|\w+\d+)\)/g,
    ':categoryId([A-Za-z0-9]+)'
  );
}

/**
 * Given a single pattern string, return one or more transformed patterns with a priority:
 *   { pattern, prio }
 * prio 0 = exact whitelist or unchanged
 * prio 1 = broad fallback (should be ordered after prio 0)
 */
function transformPatternOnce(pattern) {
  // Handle legacy negative-lookahead first: turn into broad fallback
  if (hasLegacyNegativeLookahead(pattern)) {
    const cleaned = normalizeLegacyNegative(pattern);
    return [{ pattern: cleaned, prio: 1 }];
  }

  // Try to compact simple alternations inside :categoryId(...)
  const m = pattern.match(/^(.*:categoryId\()([^)]+)(\).*)$/);
  if (!m) return [{ pattern, prio: 0 }];

  const before = m[1];
  const inside = m[2];
  const after = m[3];

  if (!inside.includes('|')) return [{ pattern, prio: 0 }];

  // Only compact if the alternation is simple. If not, leave it alone.
  if (!isSimpleAlternation(inside)) return [{ pattern, prio: 0 }];

  const ids = splitIds(inside);
  if (!ids.length) return [{ pattern, prio: 0 }];

  const maxInner = Math.max(10, SAFETY - before.length - after.length);
  const innerChunks = makeChunkedPatterns(ids, maxInner);

  const results = innerChunks.map(re => {
    const p = before + re + after;
    return { pattern: p, prio: 0 };
  });

  // As a guard, if anything still exceeds MAX_SOURCE_LEN, coarse bucket by first 2 chars and retry
  if (results.some(r => r.pattern.length >= MAX_SOURCE_LEN)) {
    const buckets = new Map();
    for (const id of ids) {
      const key = id.slice(0, Math.min(2, id.length));
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(id);
    }
    const out = [];
    for (const arr of buckets.values()) {
      const chunks = makeChunkedPatterns(arr, maxInner);
      for (const c of chunks) out.push({ pattern: before + c + after, prio: 0 });
    }
    return out;
  }

  return results;
}

/* ====================== your original helpers ====================== */

const validateRedirects = (redirects, pattern) => redirects.map((rule) => {
  if (rule.destination) return rule;

  if (typeof pattern !== 'string') {
    throw new Error(`The pattern (${JSON.stringify(pattern)}) passed for the following redirect rule 
    ${JSON.stringify(rule, null, 4)} 
    was not a string and the property destination was omitted from the rule.`);
  }
  rule.destination = pattern;
  return rule;
});

/* ====================== main export ====================== */

const parseDomainRoutes = (domainRoutes = []) => {
  // We will collect with priority and sort at the end
  const accum = {
    flatDomainRoutes: [], // { name, pattern, prio }
    redirectRules: []
  };

  for (const domainRoute of domainRoutes) {
    const { pattern, name, redirects = [] } = domainRoute;

    // Keep your redirect behavior unchanged
    accum.redirectRules.push(...validateRedirects(redirects, pattern));

    const patterns = isArray(pattern) ? pattern : [pattern];

    for (const pat of patterns) {
      const transformed = transformPatternOnce(pat);
      for (const { pattern: p, prio } of transformed) {
        // Final tiny safety check: if still too long, skip with a console warning
        if (typeof p === 'string' && p.length >= MAX_SOURCE_LEN) {
          // eslint-disable-next-line no-console
          console.warn(`[parseDomainRoutes] Skipping overlong pattern (len=${p.length}) for route "${name}".`);
          continue;
        }
        accum.flatDomainRoutes.push({ name, pattern: p, prio });
      }
    }
  }

  // Order: all exact whitelists (prio 0) first, then broad fallbacks (prio 1)
  accum.flatDomainRoutes.sort((a, b) => a.prio - b.prio);

  // Strip prio for the consumer
  const cleaned = accum.flatDomainRoutes.map(({ name, pattern }) => ({ name, pattern }));
  return { flatDomainRoutes: cleaned, redirectRules: accum.redirectRules };
};

module.exports = {
  parseDomainRoutes
};
