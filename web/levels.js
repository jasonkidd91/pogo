/**
 * Trainer Levels page — a vertical timeline of every level, 80 down to 1 (max to min, so the
 * newest/highest tier is what greets a trainer who's been playing a while). Not a catch-list
 * tracker (nothing here is ticked), so no `data-tracker` and no full sign-in gate, same
 * reasoning as the events and Deal Check pages. The one piece of account state this page has
 * — "your current level" — asks for sign-in itself, the way the events page's reminders panel
 * does, rather than gating the whole page.
 *
 * Every level is always shown — no status filter, no collapsing. Setting a level only
 * highlights that entry and scrolls to it; it never hides anything, on purpose (hiding levels
 * below the account's own is exactly what made an earlier version of this page look like it
 * had no reward data for anyone below 70).
 *
 * Load order: ui.js -> store.js -> auth.js -> promos.js -> promo-data.js -> level-data.js ->
 * levels.js.
 */

/**
 * Real item art, downloaded once into web/icons/ rather than hotlinked live from a third
 * party on every page view. Two different trust levels, and the split matters:
 *
 * SCREENSHOT-CROPPED (highest trust for WHERE the icon came from) — cropped directly from the
 * trainer's own live game screen (the level 63/64/65/67/70/71 reward trays), because every
 * third-party source tried here turned out to carry at least one stale icon: a well-known
 * community asset dump (ZeChrales/PogoAssets) rendered Incense as an old amber honey-jar the
 * live game no longer uses; a second, more actively-maintained one (PokeMiners/pogo_assets)
 * got Ultra Ball and several others right but still had a stale Max Revive and Max Particles
 * under those exact file names.
 *
 * A screenshot crop being first-party does NOT make the identification of *which item it is*
 * first-party too — that still has to be checked against a reference, and this file shipped
 * TWICE already with that check skipped or half-done:
 *
 * 1. A gold multi-pointed star cropped from the level 70 screen was labelled Star Piece from
 *    familiarity rather than compared to anything. It is Max Revive — caught only when its crop
 *    was placed next to dittobase.com's (unrelated, pre-downloaded) Max Revive reference and
 *    the two turned out identical. Star Piece is the actual purple/blue crystal shape from the
 *    level 65 screen, independently named by two unrelated catalogs (PokeMiners/pogo_assets,
 *    dittobase.com) who agree with each other on it and with nothing else here that disagrees.
 * 2. Immediately after fixing (1), the blue boxy flask cropped from levels 63/65/70/71 was
 *    labelled Max Particles on a "looks techy" guess — and the comparison that guess implied
 *    had happened (checked against both catalogs, matched neither) was never actually run. Put
 *    next to this file's OWN already-downloaded `icons/max-potion.png`, it is pixel-identical:
 *    same faceted blue container, same white dispenser cap with the blue accent dot, same
 *    sparkle-filled blue liquid. It is Max Potion, confirmed independently at all four levels.
 *    The real Max Particles — a Max Battle currency with no numbered `Item` enum entry, so no
 *    catalog here can be authoritative for it the way the enum backs Star Piece — is a purple
 *    energy canister with a green indicator cap, which dittobase's `max-particle-pack.png` and
 *    PokeMiners' `mp_pack.png` agree on independently of each other and of the blue flask. It
 *    never appeared in a screenshot (the one level that names it, 75, is unverified fan-site
 *    data — see level-data.js), so its icon here is CROSS-REFERENCED confidence, not
 *    screenshot-confirmed, same tier as the dittobase-only items below.
 *
 * Both mistakes share one cause: concluding a match or non-match without ever opening the two
 * images side by side. Confirmed-by-cross-reference now: Master Ball, Item Storage, Lucky Egg,
 * Incense, Incubator, Super Incubator, Star Piece, Max Revive, Max Potion, Ultra Ball,
 * Gift-holding space, Pinap Berry, Postcard Storage, Nanab Berry, Razz Berry, Shoes, Rare
 * Candy XL, Premium Raid Pass, Lure Module. One further find while re-checking all of these:
 * level 65's own qty-3 "Super Incubator" slot is actually plain Incubator (the clear jar with a
 * tan egg visible at its base, matching `icons/incubator.png`) — not the purple-glow capsule
 * both catalogs draw for Super Incubator, which is what level 70's own Super Incubator slot
 * correctly shows. Fixed in level-data.js, not here — this file only maps names to art.
 *
 * Several screenshot crops also had a real crop-quality defect distinct from a naming one: Pinap
 * Berry, Razz Berry, Gift-holding space, Rare Candy XL and the Shoes cosmetic each showed a
 * visible light-blue halo ring (page background bleeding past the circular mask) and, in Pinap
 * Berry's and Gift-holding space's case, a fragment of the on-screen "×3"/"↑5" label baked into
 * the bottom edge. Re-cropped (Shoes, which has no outside catalog to fall back on) or replaced
 * with dittobase's clean equivalent of the same already-confirmed shape (the other four) —
 * re-verified against the screenshot shape first, not swapped in just because the name matched.
 *
 * CROSS-REFERENCED (good confidence, no matching screenshot) — from dittobase.com's item
 * catalog, whose art style matches the screenshot-confirmed set (a coherent "faceted gem/
 * crystal" redesign) rather than the older flat-cartoon style the stale files above used.
 * Used only for items that never appeared in a screenshot at all: Poké Ball, Great Ball,
 * Potion, Super Potion, Hyper Potion, Revive, Golden Razz Berry, Elite Fast TM,
 * Elite Charged TM, Fast TM, Max Mushroom, Max Particles.
 *
 * SINGLE-SOURCE (PokeMiners only, no dittobase entry exists for it at all) — Pokémon Storage.
 * Its asset is a sci-fi scanner device with a Pokémon silhouette on-screen, a different design
 * language from Item Storage's backpack and Postcard Storage's card stack — but that is the
 * Pokédex/PC-terminal visual the mainline games have used for "more Pokémon storage" for
 * decades, not a mismatched leftover, and the PokeMiners filename
 * (`pokemonstorageupgrade.1.png`) names this exact item rather than being inferred from a
 * numeric ID. Judged on those merits, not on a prior session's unexamined "inconsistent" verdict
 * — which is what had this item showing a 📦 emoji instead.
 *
 * Nothing here is used merely because a filename or a numeric item ID matched — every one of
 * these was opened and visually compared before being saved. (That rule was written after it
 * was broken once, then broken again immediately after; see above.)
 */
const ICON_IMG = {
  'Poké Ball': 'icons/poke-ball.png', 'Great Ball': 'icons/great-ball.png',
  'Ultra Ball': 'icons/ultra-ball.png', 'Master Ball': 'icons/master-ball.png',
  'Potion': 'icons/potion.png', 'Super Potion': 'icons/super-potion.png',
  'Hyper Potion': 'icons/hyper-potion.png', 'Max Potion': 'icons/max-potion.png',
  'Revive': 'icons/revive.png', 'Max Revive': 'icons/max-revive.png',
  'Incense': 'icons/incense.png', 'Lucky Egg': 'icons/lucky-egg.png',
  'Razz Berry': 'icons/razz-berry.png', 'Nanab Berry': 'icons/nanab-berry.png',
  'Pinap Berry': 'icons/pinap-berry.png', 'Golden Razz Berry': 'icons/golden-razz-berry.png',
  'Premium Raid Pass': 'icons/premium-raid-pass.png', 'Lure Module': 'icons/lure-module.png',
  'Incubator': 'icons/incubator.png', 'Super Incubator': 'icons/super-incubator.png',
  'Star Piece': 'icons/star-piece.png', 'Max Particles': 'icons/max-particles.png',
  'Gift-holding space': 'icons/gift-holding.png', 'Item Storage': 'icons/item-storage.png',
  'Postcard Storage': 'icons/postcard-storage.png', 'Rare Candy XL': 'icons/rare-candy-xl.png',
  'Elite Fast TM': 'icons/elite-fast-tm.png', 'Elite Charged TM': 'icons/elite-charged-tm.png',
  'Fast TM': 'icons/fast-tm.png', 'Max Mushroom': 'icons/max-mushroom.png',
  'Shoes': 'icons/shoes.png', 'Jacket (Level 65)': 'icons/jacket-l65.png',
  'Pokémon Storage': 'icons/pokemon-storage.png',
};

/** Emoji fallback — only the avatar cosmetics this repo could not verify art for (no community
 * catalog exists for any of them). An unmapped name falls back further, to a generic gift box,
 * rather than failing. */
const ICONS = {
  'Shades': '🕶️', 'Pants': '👖', 'Pose': '🕺',
  'Hairstyle (Short) and Hairstyle (Long)': '💇', 'Jacket': '🧥',
};

/** The icon tile's content: a real `<img>` where one exists, otherwise the emoji text. */
function iconContent(name) {
  return ICON_IMG[name]
    ? UI.el('img', { src: ICON_IMG[name], alt: '', loading: 'lazy' })
    : (ICONS[name] || '🎁');
}

/** One reward tile: a big icon, a "+N" badge overlapping its corner, and the item name below
 * — the badge alone is ambiguous (is +3 three potions or three of something else?), so the
 * label stays even though it makes the tile bigger. */
/** Items whose name is this site's best inference, not a confirmed identification. Empty for
 * now — Max Particles held this spot until its screenshot crop turned out to be Max Potion
 * (see the ICON_IMG header comment); the genuine Max Particles item has a cross-referenced
 * icon with reasonable confidence (two independent catalogs agree), so it doesn't need the flag
 * either. Kept as the mechanism to reach for the next time an icon can't be confirmed, rather
 * than guessing silently: `.lvitem-unresolved` in styles.css + the "(?)" below still work the
 * moment a name is added here again. */
const UNRESOLVED_NAME = new Set();

function rewardTile(r) {
  const unresolved = UNRESOLVED_NAME.has(r.item);
  const title = `${r.qty.toLocaleString()} × ${r.item}`
    + (unresolved ? ' (best inference — not cross-referenced against a confirmed source)' : '');
  return UI.el('div', { class: 'lvitem' + (unresolved ? ' lvitem-unresolved' : ''), title },
    UI.el('div', { class: 'lvitem-icon' },
      iconContent(r.item),
      UI.el('span', { class: 'lvitem-badge', text: `+${r.qty.toLocaleString()}` })),
    UI.el('div', { class: 'lvitem-label' }, r.item, unresolved && ' (?)'));
}

/** The avatar cosmetic unlocked at this level — same tile shape as a reward, but a sparkle
 * badge instead of a quantity, since there's nothing to count. */
function cosmeticTile(name) {
  return UI.el('div', { class: 'lvitem', title: `Avatar item: ${name}` },
    UI.el('div', { class: 'lvitem-icon' },
      iconContent(name),
      UI.el('span', { class: 'lvitem-badge new', text: '✨' })),
    UI.el('div', { class: 'lvitem-label', text: name }));
}

/** level -> entry, built once from LEVELS as the generator wrote it (ascending, no gaps) —
 * used to look up "the next level" regardless of what order the timeline itself renders in. */
const BY_LEVEL = new Map(LEVELS.map((e) => [e.level, e]));

/**
 * The XP line matches the in-game trainer-level screen's own convention: the progress bar
 * shown while you're at level N is how much XP gets you to N+1, not how much it took to
 * reach N. Showing "this level's own" delta here read as wrong to a trainer checking it
 * against their own screen, even though the number itself was correct — it just belonged on
 * the next level's card instead. The cumulative total stays, relabelled, as the quieter of
 * the two numbers.
 */
function xpLine(entry) {
  const next = BY_LEVEL.get(entry.level + 1);
  if (!next) {
    return UI.el('span', { class: 'lvxp' },
      UI.el('b', { text: 'MAX LEVEL' }), ` · ${entry.totalXp.toLocaleString()} XP total`);
  }
  const lead = entry.level === 1
    ? UI.el('b', { text: 'Starting level' })
    : UI.el('b', { text: `${entry.totalXp.toLocaleString()} XP total` });
  return UI.el('span', { class: 'lvxp' },
    lead, ` · +${next.xp.toLocaleString()} XP to reach Lv ${next.level}`);
}

/** One timeline entry: the rail (dot + connecting line, drawn by CSS) and the level's body. */
function levelNode(entry, isCurrent) {
  return UI.el('div', {
    class: 'lvnode' + (isCurrent ? ' current' : ''),
    id: isCurrent ? 'lv-current' : null,
  },
    UI.el('div', { class: 'lvrail' },
      UI.el('div', { class: 'lvdot' }),
      UI.el('div', { class: 'lvline' })),
    UI.el('div', { class: 'lvbody' },
      UI.el('div', { class: 'lvhead-row' },
        UI.el('span', { class: 'lvbadge', text: `Lv ${entry.level}` }),
        xpLine(entry),
        entry.verified && UI.el('span', {
          class: 'lvverified',
          title: "Checked directly against the owner's own game screen, not just a fan site",
          text: '✓ Verified',
        })),
      entry.tasks && UI.el('div', { class: 'lvsection' },
        UI.el('div', { class: 'lvhead', text: 'Level-Up Research' }),
        UI.el('ul', { class: 'lvlines' }, entry.tasks.map((t) => UI.el('li', { text: t })))),
      (entry.rewards.length > 0 || entry.cosmetic) && UI.el('div', { class: 'lvitems' },
        entry.rewards.map(rewardTile),
        entry.cosmetic && cosmeticTile(entry.cosmetic)),
      entry.perks && entry.perks.map((p) => UI.el('div', { class: 'lvperk', text: p }))));
}

function renderLevelSet() {
  const box = document.getElementById('levelset');
  box.replaceChildren();

  if (Store.locked) {
    box.append(
      UI.el('p', { class: 'lvset-note' },
        'Sign in to save your current trainer level — the page highlights it and jumps ',
        'straight to it. Nothing is ever hidden either way.'),
      Auth.googleButton('signin', 'Sign in with Google'));
    return;
  }

  const current = Store.level;
  const input = UI.el('input', {
    type: 'number', min: '1', max: '80', step: '1', id: 'lv-input',
    value: current != null ? String(current) : '',
    placeholder: 'e.g. 63', 'aria-label': 'Your current trainer level',
  });
  const status = UI.el('span', { class: 'lvset-status' });
  const save = UI.el('button', {
    class: 'lvsave', type: 'button', text: 'Save',
    on: {
      click: async () => {
        const n = parseInt(input.value, 10);
        if (!Number.isFinite(n) || n < 1 || n > 80) {
          status.textContent = 'Enter a level from 1 to 80.';
          input.focus();
          return;
        }
        status.textContent = '';
        scrollOnNextRender = 'smooth';
        await Store.setLevel(n);
      },
    },
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') save.click(); });

  box.append(
    UI.el('label', { class: 'lvset-label', for: 'lv-input', text: 'Your current level' }),
    input, save, status,
    current != null && UI.el('span', { class: 'lvset-current', text: `Currently set to level ${current}.` }));
}

/**
 * How the next render should focus the current-level node: 'instant' on page load (an
 * animated scroll over up to 80 stacked cards is slow and can get interrupted before it
 * finishes, which is what "didn't focus on load" looks like) and 'smooth' right after the
 * trainer presses Save, where a visible animation is the point. `null` once that render has
 * happened, so sign-in/out elsewhere re-rendering this page doesn't also yank the scroll
 * position around a second time.
 */
let scrollOnNextRender = 'auto';

function render() {
  const main = document.getElementById('timeline');
  main.replaceChildren();

  const level = Store.level;
  // Max level to min level, newest tier first. Every level, always — no status filter and
  // nothing collapsed: a trainer below level 70 (most trainers) still gets the full timeline,
  // the only thing a saved level changes is which one entry is highlighted and scrolled to.
  const ordered = [...LEVELS].sort((a, b) => b.level - a.level);
  main.appendChild(UI.el('div', { class: 'lvtimeline' },
    ordered.map((entry) => levelNode(entry, level === entry.level))));

  UI.setStat('s-level', level != null ? level : '—');
  UI.setStat('s-togo', level != null ? Math.max(0, 80 - level) : '—');

  if (level != null && scrollOnNextRender) {
    const behavior = scrollOnNextRender;
    scrollOnNextRender = null;
    const cur = document.getElementById('lv-current');
    if (cur) {
      // Two frames: the first guarantees the browser has laid out the 80 freshly-inserted
      // cards (scrollIntoView against a not-yet-measured tree is what "scrolled to the wrong
      // place" looks like), the second is the actual scroll.
      requestAnimationFrame(() => requestAnimationFrame(() => cur.scrollIntoView({ behavior, block: 'center' })));
    }
  }
}

function update() {
  renderLevelSet();
  render();
}

/** A page this long (80 cards) needs a way back to the top besides scrolling by hand. Shown
 * only past a scroll threshold, same pattern store.js's stickySummary() uses for collapsing
 * the summary bar on phones — a button that's always on screen would sit uselessly over the
 * first couple of cards. */
function setupBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      btn.hidden = window.scrollY <= 600;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

buildNav('levels');
UI.summary('.summary', {
  stats: [
    { id: 's-level', label: 'Your level' },
    { id: 's-togo', label: 'Levels to 80' },
  ],
});
Store.onChange(update);
update();
setupBackToTop();
