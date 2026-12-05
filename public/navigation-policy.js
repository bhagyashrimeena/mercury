// Only intercept links owned by Mercury's browser router. Next.js pages,
 // endpoints, static assets and external/protocol-relative links use native navigation.
export function isClientNavigation(href) {
  if (typeof href !== 'string' || !href) return false;
  const target = href.startsWith('#/') ? href.slice(1) : href;
  if (!target.startsWith('/') || target.startsWith('//') || target.includes('\\')) return false;
  let url;
  try { url = new URL(target, 'https://mercury.invalid'); } catch { return false; }
  if (url.origin !== 'https://mercury.invalid' || url.pathname.startsWith('//')) return false;
  const path = url.pathname;
  if (/^\/(?:signin|signout|auth|api|_next|community-rules)(?:\/|$)/.test(path)) return false;
  if (/^\/account\/delete(?:\/|$)/.test(path)) return false;
  if (path === '/opengraph-image' || /\.[^/]+$/.test(path)) return false;
  return true;
}
