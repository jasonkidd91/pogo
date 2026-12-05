/**
 * Trainer Levels page — a vertical timeline of every level, 1 through 80, oldest at the top.
 * Not a catch-list tracker (nothing here is ticked), so no `data-tracker` and no full sign-in
 * gate, same reasoning as the events and Deal Check pages. The one piece of account state
 * this page has — "your current level" — asks for sign-in itself, the way the events page's
 * reminders panel does, rather than gating the whole page.
 *
 * Every level is always shown — no status filter, no collapsing. Setting a level only
 * highlights that entry and scrolls to it; it never hides anything, on purpose (hiding levels
 * below the account's own is exactly what made the previous version of this page look like it
 * had no reward data for anyone below 70).
 *
 * Load order: ui.js -> store.js -> auth.js -> promos.js -> promo-data.js -> level-data.js ->
 * levels.js.
 */

/** Emoji icon per reward item name, for the icon+badge reward tile. An unmapped name falls
 * back to a generic gift box rather than failing — new item names should be added here, not
 * worked around on the data side. */
const ICONS = {
  'Poké Ball': '🔴', 'Great Ball': '🟢', 'Ultra Ball': '🟡', 'Master Ball': '⚫',
  'Potion': '💧', 'Super Potion': '💧', 'Hyper Potion': '🧴', 'Max Potion': '🧪',
  'Revive': '✚', 'Max Revive': '✚',
  'Nanab Berry': '🍌', 'Razz Berry': '🍒', 'Golden Razz Berry': '🍒', 'Pinap Berry': '🍍',
  'Incense': '🌸', 'Lure Module': '🧲',
  'Incubator': '🥚', 'Super Incubator': '🥚', 'Lucky Egg': '✨', 'Star Piece': '⭐',
  'Fast TM': '💾', 'Elite Fast TM': '💾', 'Elite Charged TM': '💾',
  'Max Particles': '⚡', 'Rare Candy XL': '🍬', 'Premium Raid Pass': '🎫',
  'Max Mushroom': '🍄', 'Gift-holding space': '🎁',
  'Item Storage': '🎒', 'Pokémon Storage': '📦', 'Postcard Storage': '📮',
  'Shoes': '👟', 'Shades': '🕶️', 'Pants': '👖', 'Pose': '🕺',
  'Hairstyle (Short) and Hairstyle (Long)': '💇', 'Jacket': '🧥',
};

/** One reward tile: a big icon, a "+N" badge overlapping its corner, and the item name below
 * — the badge alone is ambiguous (is +3 three potions or three of something else?), so the
 * label stays even though it makes the tile bigger. */
function rewardTile(r) {
  return UI.el('div', { class: 'lvitem', title: `${r.qty.toLocaleString()} × ${r.item}` },
    UI.el('div', { class: 'lvitem-icon', text: ICONS[r.item] || '🎁' },
      UI.el('span', { class: 'lvitem-badge', text: `+${r.qty.toLocaleString()}` })),
    UI.el('div', { class: 'lvitem-label', text: r.item }));
}

/** The avatar cosmetic unlocked at this level — same tile shape as a reward, but a sparkle
 * badge instead of a quantity, since there's nothing to count. */
function cosmeticTile(name) {
  return UI.el('div', { class: 'lvitem', title: `Avatar item: ${name}` },
    UI.el('div', { class: 'lvitem-icon', text: ICONS[name] || '🎁' },
      UI.el('span', { class: 'lvitem-badge new', text: '✨' })),
    UI.el('div', { class: 'lvitem-label', text: name }));
}

/** One timeline entry: the rail (dot + connecting line, drawn by CSS) and the level's body. */
function levelNode(entry, isCurrent) {
  return UI.el('div', {
    class: 'lvnode' + (isCurrent ? ' current' : ''),
    id: isCurrent ? 'lv-current' : null,
  },
    UI.el('div', { class: 'lvrail' },
      UI.el('div', { class: 'lvdot', text: isCurrent ? '●' : '' }),
      UI.el('div', { class: 'lvline' })),
    UI.el('div', { class: 'lvbody' },
      UI.el('div', { class: 'lvhead-row' },
        UI.el('span', { class: 'lvbadge', text: `Lv ${entry.level}` }),
        entry.level === 1
          ? UI.el('span', { class: 'lvxp', text: 'Starting level' })
          : UI.el('span', { class: 'lvxp' },
              UI.el('b', { text: `+${entry.xp.toLocaleString()} XP` }),
              ` · ${entry.totalXp.toLocaleString()} XP total`)),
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
        scrolledToCurrent = false;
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

/** True once this page has scrolled to the current-level node, so it only happens on first
 * load (and again right after Save) rather than on every Store change — e.g. a sign-out
 * elsewhere re-rendering this page should not also yank the scroll position around. */
let scrolledToCurrent = false;

function render() {
  const main = document.getElementById('timeline');
  main.replaceChildren();

  const level = Store.level;
  // Every level, always — no status filter and nothing collapsed. A trainer below level 70
  // (most trainers) still gets the full 1-80 timeline; the only thing a saved level changes
  // is which one entry is highlighted and scrolled to.
  main.appendChild(UI.el('div', { class: 'lvtimeline' },
    LEVELS.map((entry) => levelNode(entry, level === entry.level))));

  UI.setStat('s-level', level != null ? level : '—');
  UI.setStat('s-togo', level != null ? Math.max(0, 80 - level) : '—');

  if (level != null && !scrolledToCurrent) {
    scrolledToCurrent = true;
    const cur = document.getElementById('lv-current');
    if (cur) requestAnimationFrame(() => cur.scrollIntoView({ behavior: 'smooth', block: 'center' }));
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
