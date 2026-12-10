# Runtime Parity Playbook — Next.js 10→15 Upgrade

## Purpose
A practical, agenda-driven guide for measuring and achieving runtime parity across:
1. Functional parity
2. Performance parity
3. DX (Developer Experience) parity

Use this as your checklist and reference for every upgrade or regression investigation. No code changes without a measured baseline.

---

## 1. Functional Parity
**Goal:** Every route, API, and SSR feature works as in v10.

| Check | Tool/Command | Pass Criteria |
|---|---|---|
| Route returns 200 | `curl -s -o /dev/null -w "%{http_code} %{time_total}s %{url_effective}\n" URL` | All 200 |
| No SSR exceptions | `grep -E "Error|UnhandledPromise" /tmp/next15-server.log` | Zero |
| No hydration errors | Chrome DevTools Console | Zero |
| API proxy reachability | `curl http://localhost:3015/ele-lpd/api/health` | 200 from each upstream |

---

## 2. Performance Parity
**Goal:** Prod build TTFB, LCP, bundle size, and memory within ±10–15% of v10.

| Metric | How to Measure | v10 | v15 |
|---|---|---|---|
| Cold-start TTFB | `hyperfine --warmup 0 --runs 1 'curl -s -o /dev/null http://localhost:PORT/'` | | |
| Warm TTFB (10 runs) | `hyperfine --warmup 3 --runs 10 'curl ...'` | | |
| LCP/FCP/TBT | Chrome DevTools Lighthouse panel | | |
| Server SSR time | `console.time('ssr')` in _document.js or server log | | |
| __NEXT_DATA__ size | View page source, grep `<script id="__NEXT_DATA__"` | | |
| Memory after 10 navs | `ps -o rss= -p $(pgrep -f "node ./src/server")` | | |
| Static asset bytes | DevTools Network tab | | |
| Hydration time | DevTools Performance | | |

---

## 3. DX Parity
**Goal:** Devs can work as efficiently as before.

| Metric | How to Measure | v10 | v15 |
|---|---|---|---|
| `npm install` time | `time npm ci` | | |
| Cold `next dev` boot | `time npm run dev` | | |
| First-page compile | Watch terminal for `Compiled /xxx in Ns` | | |
| Warm-page nav | DevTools Network "Time to first byte" | | |
| Memory at idle | `ps -o rss= -p PID` | | |
| Hot reload time | Edit, watch terminal for "compiled in Nms" | | |

---

## Tool Agenda & Quick Reference

### 1. `hyperfine`
- **Purpose:** Repeatable timing of any command (TTFB, build time)
- **Install:** `brew install hyperfine`
- **Docs:** https://github.com/sharkdp/hyperfine

### 2. `bottom` (`btm`)
- **Purpose:** Live CPU/RAM/network monitor (like htop, but better)
- **Install:** `brew install bottom`
- **Docs:** https://github.com/ClementTsang/bottom

### 3. `procs`
- **Purpose:** Modern `ps` replacement, process tree view
- **Install:** `brew install procs`
- **Docs:** https://github.com/dalance/procs

### 4. `bandwhich`
- **Purpose:** Per-process network bandwidth
- **Install:** `brew install bandwhich`
- **Docs:** https://github.com/imsnif/bandwhich

### 5. `watchexec`
- **Purpose:** Auto-rerun commands on file change
- **Install:** `brew install watchexec`
- **Docs:** https://github.com/watchexec/watchexec

### 6. `jq` / `fx`
- **Purpose:** JSON inspection (payloads, configs)
- **Install:** `brew install jq fx`
- **Docs:** https://stedolan.github.io/jq/ | https://github.com/antonmedv/fx

### 7. `lazygit`
- **Purpose:** Visual git diff/revert, avoid rabbit holes
- **Install:** `brew install lazygit`
- **Docs:** https://github.com/jesseduffield/lazygit

### 8. `glow`
- **Purpose:** Render markdown in terminal
- **Install:** `brew install glow`
- **Docs:** https://github.com/charmbracelet/glow

### 9. `autocannon`
- **Purpose:** HTTP load testing (prod build throughput)
- **Install:** `brew install autocannon`
- **Docs:** https://github.com/mcollina/autocannon

### 10. `lighthouse` (npx)
- **Purpose:** LCP/FCP/TBT/CLS scoring
- **Run:** `npx -y lighthouse --view http://localhost:3015`
- **Docs:** https://github.com/GoogleChrome/lighthouse

### 11. `source-map-explorer` (npx)
- **Purpose:** Bundle composition/treemap
- **Run:** `npx -y source-map-explorer .next/static/chunks/*.js`
- **Docs:** https://github.com/danvk/source-map-explorer

### 12. Chrome DevTools (Performance, React Profiler, Coverage)
- **Purpose:** Frame-by-frame runtime, hydration, bundle usage
- **Docs:** https://developer.chrome.com/docs/devtools/

---

## How to Use This Playbook
1. For each metric, fill in v10 and v15 numbers side-by-side
2. If Δ > 10–15%, profile with the tools above
3. Only change code after measuring and root-causing
4. Document every fix and its impact
5. Use `lazygit` to review/revert changes before merging

---

## Training Links
- [Next.js Performance Tuning](https://nextjs.org/docs/advanced-features/measuring-performance)
- [Chrome DevTools Performance Panel](https://developer.chrome.com/docs/devtools/evaluate-performance/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [Source Map Explorer](https://github.com/danvk/source-map-explorer)
- [Redux DevTools](https://github.com/zalmoxisus/redux-devtools-extension)
- [Node.js Profiling Guide](https://nodejs.org/en/docs/guides/simple-profiling)
- [React Profiler Docs](https://react.dev/reference/react/Profiler)

---

**This doc is your single source of truth for runtime parity. Update it, share it, and require numbers before code.**
