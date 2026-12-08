const asset = (name) => '/assets/brand/' + name;

export const brand = Object.freeze({
  wordmark: Object.freeze({ src: asset('wordmark-ink.webp'), width: 900, height: 180 }),
  inverseWordmark: Object.freeze({ src: asset('wordmark-sand-clay.webp'), width: 900, height: 186 }),
  symbol: asset('symbol-ink.svg'),
  inverseSymbol: asset('symbol-sand.svg'),
  icon: asset('favicon.svg'),
  appleIcon: asset('apple-touch-icon.png'),
  socialImage: '/opengraph-image',
});

export function brandWordmark({ inverse = false, lazy = false } = {}) {
  const { src, width, height } = inverse ? brand.inverseWordmark : brand.wordmark;
  return `<img class="mercury-wordmark" src="${src}" width="${width}" height="${height}" alt=""${lazy ? ' loading="lazy"' : ''}>`;
}

export function brandSymbol({ inverse = false } = {}) {
  return `<img class="mercury-symbol" src="${inverse ? brand.inverseSymbol : brand.symbol}" width="180" height="170" alt="">`;
}

export function brandLoading(message, heading = 'Getting your game ready.') {
  return `<section class="page-width brand-loading" aria-busy="true">${brandSymbol()}<h1>${heading}</h1><p role="status">${message}</p></section>`;
}
