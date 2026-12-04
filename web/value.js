/**
 * value.js — Deal Check: is a Pokémon GO Web Store promo or in-game Shop box actually worth it?
 *
 * Not a tracker — there is nothing to tick, so no sign-in gate and no `data-tracker`, same
 * as the events, promo-codes and squad pages. Nothing here reads or writes the signed-in
 * user's Firestore document; it's a pure calculator against the base rates in
 * web/webstore-data.js, with a promo's own contents and price always typed in live (see that
 * file's header for why they are never stored here).
 *
 * The bundle calculator has two modes — "Paid with coins" (an in-game Shop box, e.g. an "Ace
 * Box" exchange) and "Paid with cash" (a Web Store promo) — because those are two different
 * shops with two different currencies and two different item lineups. Switching the toggle
 * swaps which fields render and what the price field's currency is; it never mixes the two.
 *
 * Load order: ui.js -> store.js -> auth.js -> promos.js -> promo-data.js -> webstore-data.js
 * -> value.js. store.js/auth.js/promos.js/promo-data.js are here for the shared nav and its
 * unseen-promo-code nudge, which every page carries, not because this page tracks anything.
 */

const fmt = (n) => `RM ${n.toFixed(2)}`;
const fmtCoins = (n) => `${Math.round(n).toLocaleString()} coins`;

/** price ÷ qty for any {price, qty} base-rate entry — a coin rate or a cash rate alike. */
function rate(base) {
  return base.price / base.qty;
}

/**
 * Coins vs. direct purchase, for Raid Pass and Remote Raid Pass. The coins route has a range,
 * not one number: the smallest coin pack and the largest one charge different RM per coin, so
 * "buy coins then spend them" is cheaper or pricier depending which pack you'd actually buy.
 * Direct is a single number — the Web Store's own standalone pass listing.
 */
function renderCoinCompare() {
  const grid = document.getElementById('coincompare');
  grid.textContent = '';

  const smallRate = rate(WEBSTORE_BASE.coins);
  const bulkRate = WEBSTORE_BASE.coins.bulk.price / WEBSTORE_BASE.coins.bulk.qty;

  const rows = [
    { key: 'raidPass', direct: WEBSTORE_BASE.raidPass },
    { key: 'remoteRaidPass', direct: WEBSTORE_BASE.remoteRaidPass },
  ];

  rows.forEach(({ key, direct }) => {
    const coinsNeeded = INGAME_SHOP[key].coins;
    const directRate = rate(direct);
    const viaSmall = coinsNeeded * smallRate;
    const viaBulk = coinsNeeded * bulkRate;
    // Best case for coins is the bulk pack; worst case is the smallest. Compare the direct
    // price against both ends rather than picking one, since which end applies depends
    // entirely on how big a coin pack the trainer would actually buy.
    const beatsSmall = directRate <= viaSmall;
    const beatsBulk = directRate <= viaBulk;
    // Tones name who wins, not good/bad — neither route is a mistake, so this is information,
    // not a warning.
    const tone = beatsSmall && beatsBulk ? 'direct' : !beatsSmall && !beatsBulk ? 'coins' : 'mixed';
    const verdict = beatsSmall && beatsBulk
      ? 'Direct is cheaper either way — buying coins for this never pays off.'
      : !beatsSmall && !beatsBulk
        ? 'Coins are cheaper either way — even the smallest coin pack beats buying this directly.'
        : 'Depends on the coin pack: a small pack loses to buying direct, a bulk pack wins.';

    grid.appendChild(UI.el('div', { class: 'coinrow', data: { tone } },
      UI.el('div', { class: 'coinname', text: direct.label }),
      UI.el('div', { class: 'coinvals' },
        UI.el('div', { class: 'coinval' },
          UI.el('span', { class: 'cvlbl', text: 'Direct (Web Store)' }),
          UI.el('span', { class: 'cvnum', text: fmt(directRate) })),
        UI.el('div', { class: 'coinval' },
          UI.el('span', { class: 'cvlbl', text: `Via coins (${coinsNeeded} coins)` }),
          UI.el('span', { class: 'cvnum', text: `${fmt(viaBulk)} – ${fmt(viaSmall)}`,
            title: 'Cheapest end: buying the largest coin pack. Priciest end: buying the smallest.' }))),
      UI.el('div', { class: 'coinverdict', text: verdict })));
  });
}

/** The verdict band a savings percentage falls into. Order matters: first match wins. */
const VERDICT_BANDS = [
  { min: 30, tone: 'good', text: 'Excellent deal — well below buying these separately.' },
  { min: 15, tone: 'good', text: 'Good deal — comfortably cheaper than buying separately.' },
  { min: 0, tone: 'ok', text: 'Marginal — only worth it if you want these exact items right now.' },
  { min: -Infinity, tone: 'bad', text: "Not a deal — buying separately (or skipping it) is cheaper." },
];

function verdictFor(pct) {
  return VERDICT_BANDS.find((b) => pct >= b.min);
}

function num(id) {
  const el = document.getElementById(id);
  if (!el) return 0;
  const v = parseFloat(el.value);
  return Number.isFinite(v) && v >= 0 ? v : 0;
}

function renderRefGrid(targetId, rows) {
  const grid = document.getElementById(targetId);
  grid.textContent = '';
  rows.forEach((r) => grid.appendChild(UI.el('div', { class: 'refrow', title: `From: ${r.via}` },
    UI.el('span', { class: 'refname', text: r.label }),
    UI.el('span', { class: 'refrate', text: r.text }))));
}

function renderRefGrids() {
  renderRefGrid('refgrid-coins', [
    { label: INGAME_BASE.remoteRaidPass.label, via: INGAME_BASE.remoteRaidPass.via, text: fmtCoins(rate(INGAME_BASE.remoteRaidPass)) },
    { label: `${INGAME_BASE.maxParticles.label} (each)`, via: INGAME_BASE.maxParticles.via, text: `${rate(INGAME_BASE.maxParticles).toFixed(4)} coins` },
    { label: `${INGAME_BASE.linkCharges.label} (each)`, via: INGAME_BASE.linkCharges.via, text: `${rate(INGAME_BASE.linkCharges).toFixed(2)} coins` },
    { label: INGAME_BASE.raidPass.label, via: INGAME_BASE.raidPass.via, text: fmtCoins(rate(INGAME_BASE.raidPass)) },
    { label: INGAME_BASE.maxMushroom.label, via: INGAME_BASE.maxMushroom.via, text: fmtCoins(rate(INGAME_BASE.maxMushroom)) },
  ]);

  renderRefGrid('refgrid-cash', [
    { label: WEBSTORE_BASE.raidPass.label, via: WEBSTORE_BASE.raidPass.via, text: fmt(rate(WEBSTORE_BASE.raidPass)) },
    { label: WEBSTORE_BASE.remoteRaidPass.label, via: WEBSTORE_BASE.remoteRaidPass.via, text: fmt(rate(WEBSTORE_BASE.remoteRaidPass)) },
    { label: `${WEBSTORE_BASE.coins.label} (each)`, via: WEBSTORE_BASE.coins.via, text: fmt(rate(WEBSTORE_BASE.coins)) },
    ...WEBSTORE_ITEMS.map((it) => ({ label: it.label, via: `${it.qty} for ${fmt(it.price)}`, text: fmt(it.price / it.qty) })),
  ]);
}

/**
 * The two shops the calculator can check a bundle against. Order inside `fields` is the
 * trainer's own priority — Remote Raid Pass first, then Max Particles, then Link Charges —
 * not alphabetical or "however the shop lists them", so the breakdown below reads in the
 * order that matters most to a decision.
 */
const MODES = {
  coins: {
    priceLabel: 'Box price (coins)',
    priceStep: '1', priceMode: 'numeric',
    example: 'Example: the Ace Box — 3,200 Max Particles + 1 Max Mushroom for 650 coins.',
    otherHint: '"Other" is anything else the box throws in. Price it yourself from the ' +
      'in-game Shop rates table below, or leave it at 0 to compare on the items above alone.',
    fmt: fmtCoins,
    unitStep: '1', unitMode: 'numeric',
    fields: [
      { id: 'remote', label: 'Remote Raid Passes', base: () => INGAME_BASE.remoteRaidPass },
      { id: 'particles', label: 'Max Particles', base: () => INGAME_BASE.maxParticles },
      { id: 'link', label: 'Link Charges', base: () => INGAME_BASE.linkCharges },
      { id: 'raid', label: 'Raid Passes', base: () => INGAME_BASE.raidPass },
      { id: 'mushroom', label: 'Max Mushrooms', base: () => INGAME_BASE.maxMushroom },
    ],
  },
  cash: {
    priceLabel: 'Promo price (RM)',
    priceStep: '0.01', priceMode: 'decimal',
    example: 'Example: a Web Store bundle — 1 Remote Raid Pass + 100 PokéCoins for RM 8.90.',
    otherHint: '"Other" is anything the bundle throws in besides those three — Potions, ' +
      'Berries, Incubators, a Lucky Egg. Price it yourself from the Web Store rates table ' +
      'below, or leave it at 0 to compare on Raid Passes, Remote Raid Passes and Coins alone.',
    fmt,
    unitStep: '1', unitMode: 'numeric',
    fields: [
      { id: 'remote', label: 'Remote Raid Passes', base: () => WEBSTORE_BASE.remoteRaidPass },
      { id: 'raid', label: 'Raid Passes', base: () => WEBSTORE_BASE.raidPass },
      { id: 'coins', label: 'PokéCoins', base: () => WEBSTORE_BASE.coins },
    ],
  },
};

let currentMode = 'coins';

function fieldId(id) { return `f-${id}`; }

/** (Re)builds the input grid for the active mode — the set of items differs per shop, so
 * this is regenerated on every mode switch rather than toggling a fixed set of fields. */
function renderCalcFields() {
  const mode = MODES[currentMode];
  const grid = document.getElementById('calc-fields');
  grid.textContent = '';

  mode.fields.forEach((f) => {
    grid.appendChild(UI.el('label', { class: 'cfield' },
      UI.el('span', { text: f.label }),
      UI.el('input', {
        id: fieldId(f.id), type: 'number', min: '0', step: mode.unitStep,
        inputmode: mode.unitMode, placeholder: '0',
      })));
  });

  grid.appendChild(UI.el('label', { class: 'cfield' },
    UI.el('span', { text: `Other items (${currentMode === 'coins' ? 'coins' : 'RM'}, your own estimate)` }),
    UI.el('input', {
      id: fieldId('other'), type: 'number', min: '0', step: currentMode === 'coins' ? '1' : '0.01',
      inputmode: currentMode === 'coins' ? 'numeric' : 'decimal', placeholder: '0',
    })));

  grid.appendChild(UI.el('label', { class: 'cfield cfield-price' },
    UI.el('span', { text: mode.priceLabel }),
    UI.el('input', {
      id: fieldId('price'), type: 'number', min: '0', step: mode.priceStep,
      inputmode: mode.priceMode, placeholder: '0',
    })));

  document.getElementById('calc-example').textContent = mode.example;
  document.getElementById('calc-other-hint').textContent = mode.otherHint;

  grid.querySelectorAll('input').forEach((input) => input.addEventListener('input', render));
}

function render() {
  const mode = MODES[currentMode];
  const other = num(fieldId('other'));
  const price = num(fieldId('price'));

  const lines = [];
  let baseline = other;

  mode.fields.forEach((f) => {
    const qty = num(fieldId(f.id));
    if (qty <= 0) return;
    const base = f.base();
    const value = qty * rate(base);
    baseline += value;
    lines.push(`${qty.toLocaleString()} ${f.label} · ${mode.fmt(value)}`);
  });
  if (other > 0) lines.push(`Other items (your estimate) · ${mode.fmt(other)}`);

  const out = document.getElementById('c-result');
  out.textContent = '';

  if (baseline <= 0) {
    out.appendChild(UI.empty('Enter what the bundle contains above to see what it would cost bought separately.'));
    return;
  }

  const breakdown = UI.el('div', { class: 'cbreak' },
    lines.map((l) => UI.el('div', { class: 'cbrow', text: l })));

  const totals = UI.el('div', { class: 'ctotals' },
    UI.el('div', { class: 'ctot' },
      UI.el('span', { class: 'ctlbl', text: 'Bought separately' }),
      UI.el('span', { class: 'ctval', text: mode.fmt(baseline) })),
    UI.el('div', { class: 'ctot' },
      UI.el('span', { class: 'ctlbl', text: currentMode === 'coins' ? 'This box' : 'This promo' }),
      UI.el('span', { class: 'ctval', text: price > 0 ? mode.fmt(price) : '—' })));

  out.appendChild(breakdown);
  out.appendChild(totals);

  if (price <= 0) {
    out.appendChild(UI.empty('Enter the price above to see the verdict.'));
    return;
  }

  const savings = baseline - price;
  const pct = (savings / baseline) * 100;
  const verdict = verdictFor(pct);

  out.appendChild(UI.el('div', { class: 'cverdict', data: { tone: verdict.tone } },
    UI.el('div', { class: 'cpct', text: `${savings >= 0 ? '−' : '+'}${Math.abs(pct).toFixed(0)}%` }),
    UI.el('div', { class: 'cvbody' },
      UI.el('div', { class: 'cvsave', text: savings >= 0
        ? `Saves ${mode.fmt(savings)} versus buying these separately.`
        : `Costs ${mode.fmt(-savings)} more than buying these separately.` }),
      UI.el('div', { class: 'cvtext', text: verdict.text }))));
}

function setupModeToggle() {
  document.querySelectorAll('[data-group="mode"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.filter === currentMode) return;
      currentMode = btn.dataset.filter;
      document.querySelectorAll('[data-group="mode"]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderCalcFields();
      render();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  UI.summary('.summary', {
    stats: [
      { id: 's-remote', label: 'Remote Raid Pass (coins)' },
      { id: 's-particles', label: 'Max Particles (per 100, coins)' },
      { id: 's-link', label: 'Link Charges (per 100, coins)' },
    ],
  });
  UI.setStat('s-remote', fmtCoins(rate(INGAME_BASE.remoteRaidPass)));
  UI.setStat('s-particles', fmtCoins(rate(INGAME_BASE.maxParticles) * 100));
  UI.setStat('s-link', fmtCoins(rate(INGAME_BASE.linkCharges) * 100));

  buildNav('value');
  renderCoinCompare();
  renderRefGrids();
  setupModeToggle();
  renderCalcFields();
  render();

  const stamp = document.getElementById('freshness');
  if (stamp) {
    stamp.textContent =
      `Web Store (cash) rates checked ${WEBSTORE_CHECKED} · in-game Shop (coins) rates checked ${INGAME_CHECKED}.`;
  }
});
