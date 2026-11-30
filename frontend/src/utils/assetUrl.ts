/**
 * Resolves an asset URL correctly regardless of host environment:
 * - GitHub Pages (https://black-eagle2006.github.io/SAKTHI-GARMENTS/) -> /SAKTHI-GARMENTS/<clean>
 * - Custom Domain (https://sakthigarments.in/ or render / vercel) -> /<clean>
 * - Localhost dev server (http://localhost:5173/) -> /<clean>
 */
export function getAssetUrl(path: string | undefined): string {
  if (!path) return '';
  if (/^(https?:|\/\/|data:|blob:)/i.test(path)) {
    return path;
  }

  // Strip any leading relative indicators and slashes: "./products/..." -> "products/..." or "/products/..." -> "products/..."
  const clean = path.replace(/^(\.[\/\\]+|\/+)+/, '').replace(/\\/g, '/');

  // When running inside a browser, determine if on GitHub Pages
  if (typeof window !== 'undefined' && window.location) {
    const hostname = window.location.hostname || '';
    const pathname = window.location.pathname || '';
    const isGhPages =
      hostname.includes('github.io') ||
      pathname.toLowerCase().includes('/sakthi-garments');

    if (isGhPages) {
      return `/SAKTHI-GARMENTS/${clean}`;
    }
    return `/${clean}`;
  }

  // Fallback for build time or non-browser environments
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  return `${base}/${clean}`;
}

export default getAssetUrl;
