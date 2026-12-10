// src/diagnostics/next-dynamic-coerce.js
import realDynamic from 'next/dist/shared/lib/dynamic';

const isComponent = (v) =>
  typeof v === 'function' || (v && typeof v === 'object' && v.$$typeof);

const pickComponent = (mod, preferName) => {
  if (!mod) return null;
  if (preferName && mod[preferName] && isComponent(mod[preferName])) return mod[preferName];
  if (mod.default && isComponent(mod.default)) return mod.default;
  for (const [k, v] of Object.entries(mod)) {
    if (/^[A-Z]/.test(k) && isComponent(v)) return v;
  }
  return null;
};

export default function dynamic(importer, options = {}) {
  // Always pass an object literal to avoid Next’s validation error
  const opts = { ...(options && typeof options === 'object' ? options : {}) };

  const wrappedImporter = () =>
    Promise.resolve()
      .then(importer)
      .then((mod) => {
        const comp = pickComponent(mod, opts.pick);
        if (!comp && process.env.NODE_ENV !== 'production') {
          // eslint-disable-next-line no-console
          console.error('[dynamic-coerce] Import did not resolve to a React component', {
            moduleKeys: mod ? Object.keys(mod) : [],
            callsite: new Error('dynamic-coerce callsite').stack,
          });
        }
        // Return a dummy component `function MissingDynamic() { return null; };` to avoid crashes if !comp
        return comp || (() => null);
      });

  const Dynamic = realDynamic(wrappedImporter, opts);

  // ---- Legacy preload mapping ---
  // Prefer modern .preload if present, else fall back to legacy render.preload,
  // else fall back to running the importer.
  const legacyPreload =
    Dynamic && Dynamic.render && typeof Dynamic.render.preload === 'function'
      ? Dynamic.render.preload
      : undefined;

  const nextPreload =
    Dynamic && typeof Dynamic.preload === 'function'
      ? Dynamic.preload
      : undefined;

  let preloadPromise;
  const doPreload = () => {
    if (preloadPromise) return preloadPromise;
    preloadPromise =
      (nextPreload && nextPreload()) ||
      (legacyPreload && legacyPreload()) ||
      wrappedImporter(); // ensure something loads even if nothing exposed
    return preloadPromise;
  };

  // Expose both names for callers that do programmatic preloading
  Dynamic.preload = doPreload;
  Dynamic.load = doPreload;

  return Dynamic;
}
