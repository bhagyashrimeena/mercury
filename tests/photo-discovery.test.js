import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { sportPhoto, shortPrice } from '../public/sport-media.js';
import { listingCard, listingHero } from '../public/discovery.js';
import { filterLineup, sortForDiscovery } from '../public/explore.js';
import { listings, listingStatus } from '../public/catalogue.js';

test('illustrative stock photos are sourced from real licensed Pexels sport pages', () => {
  const sports = ['Tennis','Badminton','Pickleball','Running','Chess'];
  for (const sport of sports) {
    const photo = sportPhoto({ id: 'sample-' + sport, title: 'Demo', sport });
    assert.equal(photo.source, 'stock');
    assert.match(photo.src, /^https:\/\/images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.jpeg\?/);
    assert.match(photo.page, /^https:\/\/www\.pexels\.com\/photo\//);
    assert.match(photo.alt, /Illustrative stock photo/);
    assert.match(photo.credit, /Pexels/);
  }
});

test('unreviewed external image links cannot replace branded stock placeholders', () => {
  const e = { id: 'tournament', title: 'Demo', sport: 'Running',
    approvedCover: { url: 'https://untrusted.example/portrait.jpg', reviewed: true } };
  assert.equal(sportPhoto(e).source, 'stock');
  assert.equal(sportPhoto({ ...e, approvedCover: { url: 'javascript:alert(1)', reviewed: true } }).source,'stock');
  assert.equal(sportPhoto({ ...e, approvedCover: { url: 'https://preview.example/1.jpg', reviewed: false } }).source,'stock');
  const approved = sportPhoto({ ...e, approvedCover: {
    url: 'https://demo.supabase.co/storage/v1/object/public/event-media/1.jpg',
    reviewed: true
  } });
  assert.equal(approved.source,'organizer');
  assert.match(approved.alt,/Photo provided for Demo/);
});

test('range prices are condensed without inventing currencies or ignoring category-specific fees', () => {
  assert.equal(shortPrice({priceLabel:'₹2,750–2,760.50'}), 'From ₹2,750');
  assert.equal(shortPrice({priceLabel:'€790'}), '€790');
  assert.equal(shortPrice({priceLabel:'From ₹150'}), 'From ₹150');
  assert.equal(shortPrice({priceLabel:'See organizer'}), 'See organizer');
});

test('each listing uses one event-details action, not an unconfirmed direct registration', () => {
  const item = { ...listings.find(e => e.id === 'nirmal-bang-malad-walkathon-2026'),
    external:true, availability: { code:'check', label:'Check availability' } };
  const html = listingCard(item);
  assert.match(html, /photo-card/);
  assert.match(html, /View event/);
  assert.match(html, /assets\/in-play\/running\.jpg/);
  assert.match(html, /<\/a><button type="button" class="ip-heart"/);
  assert.match(html, /data-card-kind="listing"/);
  assert.doesNotMatch(html, /Register with organizer/);
  assert.doesNotMatch(html, /Check availability/);
  assert.doesNotMatch(html, /data-outbound=/);
  assert.match(html, /Student entry/);
  assert.match(html, /\/listing\/nirmal-bang-malad-walkathon-2026/);
});

test('featured listings use the same accurately labeled cover on cards and details', () => {
  for (const [id, asset, label] of [
    ['goodbye-2pad-mumbai-2026', 'speedcubing', 'Illustrative photo'],
    ['khasdar-khel-mahotsav-mumbai-2026-27', 'khasdar-khel-mahotsav', 'Official event artwork'],
    ['trigon-2-sports-2026', 'trigon-2', 'Official festival artwork'],
    ['basch-table-tennis-powai-2026', 'basch-table-tennis', 'Official event artwork'],
    ['odd-cup-pickleball-churchgate-2026', 'oceans-edge-pickleball', 'Venue photo']
  ]) {
    const event = listings.find(listing => listing.id === id);
    for (const render of [listingCard, listingHero]) {
      const html = render(event);
      assert.ok(html.includes('/assets/event-covers/' + asset + '.webp'), id);
      assert.ok(html.includes('>' + label + '</span>'), id);
    }
  }
});

test('a reviewed organizer upload takes precedence over a curated listing cover', () => {
  const event = listings.find(listing => listing.id === 'goodbye-2pad-mumbai-2026');
  const html = listingCard({
    ...event,
    approvedCover: {
      url: 'https://demo.supabase.co/storage/v1/object/public/event-media/official.jpg',
      reviewed: true
    }
  });
  assert.match(html, /event-media\/official\.jpg/);
  assert.doesNotMatch(html, /speedcubing\.webp/);
});

test('This weekend, Free, INR fee ceilings and chronology work without inventing availability', () => {
  const now = Date.parse('2026-11-10T06:00:00Z');
  const items = listings.map(e => ({ ...e, external:true, availability:listingStatus(e,now) }));
  const thisWeekend = filterLineup(items, {availability:'All upcoming', when:'This weekend'},now);
  assert.ok(thisWeekend.length >= 1);
  assert.ok(thisWeekend.every(e => e.date <= '2026-11-15' && (e.endDate || e.date) >= '2026-11-14'));
  const affordable = filterLineup(items, {availability:'All upcoming', fee:'Under ₹1,000'},now);
  assert.ok(affordable.some(e => e.id === 'nirmal-bang-malad-walkathon-2026'));
  assert.ok(affordable.every(e => !e.priceLabel.startsWith('€')));
  const free = filterLineup(items,{availability:'All upcoming',fee:'Free'},now);
  assert.equal(free.length,0);
  const byDate = sortForDiscovery(items,'Soonest first');
  assert.ok(byDate.every((e,i)=>i===0 || byDate[i-1].date <= e.date));
  const byPrice = sortForDiscovery(items,'Price: low to high');
  assert.equal(byPrice.at(-1).priceLabel,'See organizer');
});

test('the reported Home listings use bundled sport photos on their cards and detail pages', () => {
  const fixtures = [
    ['almighty-fc-champions-cup-andheri-2026', 'football.webp'],
    ['ossi-golden-willow-cricket-goregaon-2026', 'cricket.webp'],
    ['shanya-fresh-start-smash-pickleball-prabhadevi-2027', 'pickleball.jpg']
  ];
  for (const [id, asset] of fixtures) {
    const event = listings.find(item => item.id === id);
    assert.ok(event, id);
    assert.ok(existsSync(new URL('../public/assets/in-play/' + asset, import.meta.url)));
    for (const render of [listingCard, listingHero]) {
      const html = render(event);
      assert.ok(html.includes('/assets/in-play/' + asset));
      assert.match(html, />Illustrative photo<\/span>/);
      assert.doesNotMatch(html, /Organizer image|MERCURY \/ SPORT COVER/);
    }
  }
});

test('a sport with no appropriate photo keeps the branded fallback', () => {
  const html = listingHero({ id: 'fixture', title: 'Fixture', sport: 'Unknown sport', date: '2026-12-22' });
  assert.match(html, /MERCURY \/ SPORT COVER/);
  assert.doesNotMatch(html, /<img/);
});
