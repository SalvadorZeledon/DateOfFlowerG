/**
 * Resolves a path declared in the config (relative to /public) against Vite's
 * BASE_URL. With `base: './'` the same build works at the domain root and under
 * a GitHub Pages project sub-path.
 */
export function assetUrl(path: string): string {
  if (!path) return '';
  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\.?\//, '')}`;
}
