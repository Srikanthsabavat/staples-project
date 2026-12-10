const fs   = require('fs');
const path = require('path');

// import x from './foo'
const IMPORT_FROM_RE = /from\s+["'](\.{1,2}\/[^"']+)["']/g;
// import './foo'
const IMPORT_BARE_RE = /import\s+["'](\.{1,2}\/[^"']+)["']/g;

function rewriteSpecifiersIfNeeded(filePath) {
  let src = fs.readFileSync(filePath, 'utf8');

  const fixer = (spec) => {
    if (path.extname(spec)) return spec;

    const base = path.resolve(path.dirname(filePath), spec);
    const candidates = [
      `${base}.js`,
      `${base}.mjs`,
      `${base}.cjs`,
      path.join(base, 'index.js'),
      path.join(base, 'index.mjs')
    ];

    for (const c of candidates) {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) {
        let rel = path.relative(path.dirname(filePath), c).replace(/\\/g, '/');
        if (!rel.startsWith('.')) rel = `./${rel}`;
        return rel;
      }
    }
    return spec;
  };

  src = src.replace(IMPORT_FROM_RE, (m, s) => m.replace(s, fixer(s)))
           .replace(IMPORT_BARE_RE, (m, s) => m.replace(s, fixer(s)));

  const tmpPath = filePath + '.tmp.esm.js';
  fs.writeFileSync(tmpPath, src, 'utf8');
  return tmpPath;
}

module.exports = { rewriteSpecifiersIfNeeded };