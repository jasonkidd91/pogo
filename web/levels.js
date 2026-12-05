/**
 * Trainer Levels page — rewards and Level-Up Research conditions for levels 70-80, from
 * web/level-data.js. Not a catch-list tracker (nothing here is ticked), so no `data-tracker`
 * and no full sign-in gate, same reasoning as the events and Deal Check pages. The one piece
 * of account state this page has — "your current level" — asks for sign-in itself, the way
 * the events page's reminders panel does, rather than gating the whole page.
 *
 * Load order: ui.js -> store.js -> auth.js -> promos.js -> promo-data.js -> level-data.js ->
 * levels.js.
 */

/** True once this page has scrolled to the current-level card, so it only happens on first
 * load (and again right after Save) rather than on every Store change — e.g. a sign-out
 * elsewhere re-rendering this page should not also yank the scroll position around. */
let scrolledToCurrent = false;

/** One level's card: the XP cost, the Level-Up Research task (71-80 only), the rewards, and
 * the avatar cosmetic, if any. `status` is 'current' | 'next' | 'passed' — only presentation,
 * never a different set of fields. */
function levelCard(entry, status) {
  return UI.el('div', {
    class: 'lvcard' + (status === 'current' ? ' current' : ''),
    id: status === 'current' ? 'lv-current' : null,
  },
    UI.el('div', { class: 'lvbadge', text: `Lv ${entry.level}` }),
    UI.el('div', { class: 'lvbody' },
      UI.el('div', { class: 'lvxp' },
        UI.el('b', { text: `+${entry.xp.toLocaleString()} XP` }),
        ` · ${entry.totalXp.toLocaleString()} XP total`),
      entry.tasks && UI.el('div', { class: 'lvsection' },
        UI.el('div', { class: 'lvhead', text: 'Level-Up Research' }),
        UI.el('ul', { class: 'lvlines' }, entry.tasks.map((t) => UI.el('li', { text: t })))),
      UI.el('div', { class: 'lvsection' },
        UI.el('div', { class: 'lvhead', text: 'Rewards' }),
        UI.el('ul', { class: 'lvlines' }, entry.rewards.map((r) => UI.el('li', { text: r })))),
      entry.cosmetic && UI.el('div', { class: 'lvcosmetic', text: `Avatar item: ${entry.cosmetic}` })));
}

/**
 * The "your current level" control. Signed out it does the asking itself — same pattern as
 * the events page's reminders panel — rather than putting a gate on a page with nothing to
 * tick. Signed in, it's a number input plus Save; the number is the trainer's real level
 * (which may be below 70), not clamped to this page's 70-80 table, so a level 65 trainer
 * correctly sees nothing collapsed yet.
 */
function renderLevelSet() {
  const box = document.getElementById('levelset');
  box.replaceChildren();

  if (Store.locked) {
    box.append(
      UI.el('p', { class: 'lvset-note' },
        'Sign in to save your current trainer level — the list jumps straight to it and ',
        'folds away the levels you have already passed.'),
      Auth.googleButton('signin', 'Sign in with Google'));
    return;
  }

  const current = Store.level;
  const input = UI.el('input', {
    type: 'number', min: '1', max: '80', step: '1', id: 'lv-input',
    value: current != null ? String(current) : '',
    placeholder: 'e.g. 74', 'aria-label': 'Your current trainer level',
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

function render() {
  const main = document.getElementById('timeline');
  main.replaceChildren();

  const level = Store.level;
  const sorted = [...LEVELS].sort((a, b) => b.level - a.level); // max level to min level
  const upcoming = [];
  const passed = [];
  sorted.forEach((entry) => {
    (level != null && entry.level < level ? passed : upcoming).push(entry);
  });

  main.appendChild(UI.el('div', { class: 'lvlist' },
    upcoming.map((entry) => levelCard(entry, level === entry.level ? 'current' : 'next'))));

  // Hidden by default via <details>'s own disclosure behaviour — no manual hidden-toggling
  // needed, and it stays keyboard- and screen-reader-operable for free.
  if (passed.length > 0) {
    const lo = passed[passed.length - 1].level;
    const hi = passed[0].level;
    main.appendChild(UI.el('details', { class: 'lvpassed' },
      UI.el('summary', { text: `Levels you've already passed (${lo}–${hi})` }),
      UI.el('div', { class: 'lvlist' }, passed.map((entry) => levelCard(entry, 'passed')))));
  }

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
