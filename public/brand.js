const assets = '/assets/brand/';

export const brand = Object.freeze({
  wordmark: Object.freeze({ src: assets + 'wordmark-ink.svg', width: 1848, height: 420 }),
  inverseWordmark: Object.freeze({ src: assets + 'wordmark-sand.svg', width: 1848, height: 420 }),
  symbol: assets + 'symbol-ink.svg',
  icon: assets + 'favicon.svg',
  appleIcon: assets + 'apple-touch-icon.png',
});

export function brandWordmark({ inverse = false, lazy = false } = {}) {
  const { src, width, height } = inverse ? brand.inverseWordmark : brand.wordmark;
  return `<img src="${src}" width="${width}" height="${height}" alt=""${lazy ? ' loading="lazy"' : ''}>`;
}

export function brandSymbol() {
  return `<img class="mercury-symbol" src="${brand.symbol}" width="180" height="170" alt="">`;
}
