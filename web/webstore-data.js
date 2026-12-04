/**
 * webstore-data.js — base, non-promotional unit prices from the Pokémon GO Web Store
 * (Malaysia / MYR). Hand-written, not generated: there is no public feed for this the way
 * ScrapedDuck covers the events page, and the store itself only renders region pricing to a
 * signed-in, region-matched session, so a headless fetch can't be automated the way
 * update_events.py does. Refreshing this means saving store.pokemongo.com from a Malaysia
 * session again and updating the numbers below by hand — see the Deal Check page's footer.
 *
 * WHAT THIS IS AND ISN'T. Every rate below comes from the store's own STANDALONE, full-price
 * listing for that item — never from a promo bundle. A promo's contents and price are exactly
 * the rotating "23 HOURS LEFT, ends tomorrow" kind of fact CLAUDE.md calls LIVE and says not
 * to bake into a static file, so they are never stored here — Deal Check always takes them as
 * live input, typed in from whatever the store is showing right now.
 *
 * Source: https://store.pokemongo.com/ (Malaysia web store)
 * Checked: 2026-11-20
 *
 * IN-GAME SHOP COIN PRICES (ingameShop below) are a separate kind of fact from the rest of
 * this file: they're not Malaysia-specific — PokéCoin prices in the in-game Shop are the same
 * worldwide, only the cash price of a coin varies by store/region. Cross-checked against two
 * independent item-reference sites (dittobase.com's Premium Battle Pass and Remote Raid Pass
 * pages) and internally consistent with this store's own coin-priced reward-road bundles
 * (e.g. "Ultra Raid Box": 99 Raid Passes for 5,425 coins ≈ 55/pass, the known bulk rate off a
 * 100-coin single). Checked 2026-11-20 — these moved once before, in 2023, so they are SLOW,
 * not STABLE: re-verify before trusting them long after this date.
 */

const WEBSTORE_CHECKED = '2026-11-20';

// The three currencies Deal Check compares a promo against. `via` names the exact
// standalone listing the rate was read from, since none of these items are sold as a
// literal single unit — the smallest non-promotional pack stands in as the base rate.
// `bulk` is the store's largest coin pack, kept alongside the smallest one so a coins-route
// comparison can show a realistic best case, not just the worst-rate single-pack price.
const WEBSTORE_BASE = {
  raidPass: {
    label: 'Raid Pass', price: 5.90, qty: 3,
    via: '"Premium Battle Pass" — 3 Raid Passes for MYR 5.90',
  },
  remoteRaidPass: {
    label: 'Remote Raid Pass', price: 5.90, qty: 2,
    via: '"Remote Raid Pass" — 2 for MYR 5.90',
  },
  coins: {
    label: 'PokéCoins', price: 1.90, qty: 110,
    via: '"110 PokéCoins" — the smallest coin pack, MYR 1.90',
    bulk: {
      price: 191.90, qty: 16500,
      via: '"16,500 PokéCoins" — the largest coin pack, MYR 191.90',
    },
  },
};

// What the in-game Shop itself charges in PokéCoins — not a web store listing at all, and not
// region-priced. This is what makes "buy coins, then spend them in-game" comparable to buying
// a pass directly from the web store.
const INGAME_SHOP = {
  raidPass: { coins: 100, via: 'Premium Battle Pass, in-game Shop — 100 coins' },
  remoteRaidPass: { coins: 195, via: 'Remote Raid Pass, in-game Shop — 195 coins' },
};

// Base, no-bundle-discount in-game Shop rates in PokéCoins — same "smallest standalone pack"
// convention as WEBSTORE_BASE/WEBSTORE_ITEMS above, just in the Shop's own currency instead of
// cash, for checking a coins-priced box or bundle (an "Ace Box"-style exchange, or a discounted
// multi-pack like "3 Remote Raid Passes" or "600 Link Charges"). raidPass/remoteRaidPass repeat
// the coin counts already in INGAME_SHOP above in the {price,qty,label,via} shape the calculator
// and ref grid expect — deliberate duplication, not a second source of truth for those two
// numbers. Cross-checked against dittobase.com's own item pages; checked by hand (there's no
// feed), same as WEBSTORE_BASE.
const INGAME_CHECKED = '2026-12-04';
const INGAME_BASE = {
  remoteRaidPass: {
    label: 'Remote Raid Pass', price: 195, qty: 1,
    via: 'In-game Shop — 195 coins per Remote Raid Pass',
  },
  raidPass: {
    label: 'Raid Pass', price: 100, qty: 1,
    via: 'In-game Shop — 100 coins per Raid Pass',
  },
  maxParticles: {
    label: 'Max Particles', price: 150, qty: 800,
    via: 'In-game Shop — Max Particle Pack, 150 coins for 800',
  },
  linkCharges: {
    label: 'Link Charges', price: 100, qty: 200,
    via: 'In-game Shop — 100 coins for 200 Link Charges',
  },
  maxMushroom: {
    label: 'Max Mushroom', price: 400, qty: 1,
    via: 'In-game Shop — 400 coins per Max Mushroom',
  },
};

// A handful of other standalone items, for pricing out whatever else rides along in a promo
// bundle (potions, berries, incubators…). Same rule as above: every row is that item's own
// non-promotional listing, price divided by quantity — never a bundle price.
const WEBSTORE_ITEMS = [
  { label: 'Egg Incubator', price: 5.90, qty: 3 },
  { label: 'Super Incubator', price: 5.90, qty: 2 },
  { label: 'Max Potion', price: 3.90, qty: 10 },
  { label: 'Max Revive', price: 3.90, qty: 15 },
  { label: 'Golden Razz Berry', price: 3.90, qty: 15 },
  { label: 'Silver Pinap Berry', price: 3.90, qty: 10 },
  { label: 'Lucky Egg', price: 9.90, qty: 8 },
  { label: 'Star Piece', price: 11.50, qty: 8 },
  { label: 'Max Particle Pack', price: 15.50, qty: 6 },
  { label: 'Max Mushroom', price: 18.90, qty: 3 },
];
