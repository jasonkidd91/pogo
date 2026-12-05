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
 * Real item art for the 18 reward types that appear most often, downloaded once into
 * web/icons/ (96x96, re-encoded) rather than hotlinked live from a third party on every page
 * view. Provenance: each name below is the game's own numeric item ID — from the `Item` enum
 * in Furtif/POGOProtos' base.proto (e.g. `ITEM_ULTRA_BALL = 3`) — formatted as the asset
 * dump ZeChrales/PogoAssets names its files (`Item_0003.png`), or by the dump's own name for
 * the two incubators, which that enum doesn't cover (`Incubator.png` / `Incubator_Super.png`).
 * Every one of these exact URLs was confirmed to resolve (HTTP 200) before being saved, same
 * discipline as `check_sprites()` in scripts/bulbapedia.py. Everything else — one-off items
 * this repo could not verify an exact icon for this way, plus every avatar cosmetic, which
 * isn't an inventory item at all — falls back to the emoji in ICONS below rather than
 * guessing at an icon.
 */
const ICON_IMG = {
  'Poké Ball': 'icons/poke-ball.png', 'Great Ball': 'icons/great-ball.png',
  'Ultra Ball': 'icons/ultra-ball.png', 'Master Ball': 'icons/master-ball.png',
  'Potion': 'icons/potion.png', 'Super Potion': 'icons/super-potion.png',
  'Hyper Potion': 'icons/hyper-potion.png', 'Max Potion': 'icons/max-potion.png',
  'Revive': 'icons/revive.png', 'Max Revive': 'icons/max-revive.png',
  'Incense': 'icons/incense.png',
  'Razz Berry': 'icons/razz-berry.png', 'Nanab Berry': 'icons/nanab-berry.png',
  'Pinap Berry': 'icons/pinap-berry.png', 'Golden Razz Berry': 'icons/golden-razz-berry.png',
  'Premium Raid Pass': 'icons/premium-raid-pass.png',
  'Incubator': 'icons/incubator.png', 'Super Incubator': 'icons/super-incubator.png',
};

/** Emoji fallback for everything ICON_IMG doesn't cover — an unmapped name falls back further,
 * to a generic gift box, rather than failing. */
const ICONS = {
  'Lucky Egg': '✨', 'Lure Module': '🧲', 'Star Piece': '⭐',
  'Fast TM': '💾', 'Elite Fast TM': '💾', 'Elite Charged TM': '💾',
  'Max Particles': '⚡', 'Rare Candy XL': '🍬', 'Max Mushroom': '🍄',
  'Gift-holding space': '🎁', 'Item Storage': '🎒', 'Pokémon Storage': '📦',
  'Postcard Storage': '📮',
  'Shoes': '👟', 'Shades': '🕶️', 'Pants': '👖', 'Pose': '🕺',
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
function rewardTile(r) {
  return UI.el('div', { class: 'lvitem', title: `${r.qty.toLocaleString()} × ${r.item}` },
    UI.el('div', { class: 'lvitem-icon' },
      iconContent(r.item),
      UI.el('span', { class: 'lvitem-badge', text: `+${r.qty.toLocaleString()}` })),
    UI.el('div', { class: 'lvitem-label', text: r.item }));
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
        xpLine(entry)),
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

buildNav('levels');
UI.summary('.summary', {
  stats: [
    { id: 's-level', label: 'Your level' },
    { id: 's-togo', label: 'Levels to 80' },
  ],
});
Store.onChange(update);
update();
