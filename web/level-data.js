/**
 * Trainer Levels: rewards and conditions for every level, 1 through 80.
 *
 * SLOW, hand-maintained data (see CLAUDE.md's STABLE/SLOW/LIVE rule) — not a GENERATED file.
 * There is no wiki with an `action=raw` endpoint for this: the two wikis that carry the full
 * table (Bulbapedia, the Pokemon GO Fandom wiki) both sit behind the same Cloudflare
 * challenge documented in scripts/bulbapedia.py, so there is nothing here for a deterministic
 * parser to fetch.
 *
 * **The fan-site reward CONTENT this file originally shipped with was wrong**, discovered
 * when the owner compared it against their own live game screen. The XP-per-level figures
 * were fine (three independent fan sites agreed, and the running total reproduces every
 * cumulative figure they report at every multiple of 5 — see `xp`/`totalXp` below), but the
 * ITEM lists were not: level 70's actual reward tray has a Master Ball that no fan site
 * mentioned — the Max Revive and the 20 Max Potion every fan site already claimed it has
 * turned out to be really there too, just hidden for a while behind this file's own two icon
 * misidentifications of that exact screenshot (see below). Three fan sites agreeing with each
 * other is not the same as agreeing with the game — they likely share a common (stale)
 * ancestor, which is still true even though the Master Ball is the only place that mattered.
 *
 * A second mistake rode in on top of the first and is worth recording so it isn't repeated:
 * the first pass at reading these screenshots misidentified the gold multi-pointed star icon
 * as Star Piece from familiarity rather than checking it, which is exactly the "guessing"
 * this file exists to rule out. It is Max Revive — confirmed by placing the actual crop next
 * to a reference image of Max Revive already sitting on disk and only then noticing they were
 * the same icon. Star Piece is the separate purple/blue crystal shape, independently named by
 * two unrelated catalog sites (PokeMiners/pogo_assets, dittobase.com) and present on the
 * level 65 screenshot. The lesson: a screenshot crop being first-party does not make a
 * confident guess about *which item it is* first-party too — that identification needs its
 * own check against a reference, every time, not memory of what the item "looks like."
 *
 * A THIRD mistake, same root cause, caught in the very next audit: the blue boxy flask cropped
 * from levels 63/65/70/71 and labelled "Max Particles" was never actually placed next to
 * anything — it was written up as "matches neither catalog" without the side-by-side that
 * claim implies. Put next to this file's own already-downloaded `icons/max-potion.png` it is
 * pixel-for-pixel identical: same faceted blue container, same white dispenser cap with the
 * blue accent dot, same sparkle-filled blue liquid. It is **Max Potion**, confirmed independently
 * at all four levels, not Max Particles — which has no numbered entry in the game's `Item` enum
 * at all (it's a Max Battle currency) and whose actual art (a purple energy canister, agreed on
 * by dittobase's `max-particle-pack.png` and PokeMiners' `mp_pack.png`, both independent of each
 * other and of the blue flask) looks nothing like it. Every level below that had "Max Particles"
 * from a screenshot now reads Max Potion instead; level 75's "Max Particles" (qty 800) is
 * untouched because it was never screenshot-sourced in the first place — see the header note
 * below on what stays unverified. A FOURTH, smaller mistake surfaced in the same pass: level
 * 65's qty-3 "Super Incubator" is the plain clear-jar-with-a-tan-egg Incubator shape (matching
 * `icons/incubator.png`), not the purple-glow capsule both catalogs show for Super Incubator —
 * that capsule shape is what level 70's own (correctly labelled) Super Incubator slot shows,
 * three rows up from where this one was miscopied from.
 *
 * `verified: true` on a level below means its `rewards`/`cosmetic`/`perks` were read directly
 * off the owner's own game screen (6 Dec 2026) — see the screenshots in that session. Every
 * other level still carries the original, now-suspect fan-site rewards from:
 *   - Breakdown:  https://www.pockettactics.com/pokemon-go/level-requirements
 *   - Cross-check: https://digancy.com/pokemon-go-level-70-to-level-80-research-tasks-and-rewards/
 *   - Cross-check: https://www.theclick.gg/pokemon-go-level-requirements/
 *   - XP curve:   https://pokemongoxp.com/raw-data/
 *   - Official:   https://pokemongo.com/news/pgo-leveling-update-details-2025 (cap raise,
 *                 71-80 Level-Up Research requirement, avatar cosmetics 71-80)
 * Treat an unverified level's reward LIST as unconfirmed until it has been checked the same
 * way — the XP figures are solid, the items are not. Levels 63, 64, 65, 67, 70 and 71 are
 * `verified`; the rest are not yet.
 *
 * `xp` is the XP required FROM THE PREVIOUS LEVEL (null for level 1, the starting level).
 * `totalXp` is the cumulative XP to reach that level. `tasks` is the Level-Up Research
 * requirement — only levels 71-80 have one. `cosmetic` is the avatar item unlocked at that
 * level, or null. `rewards` is a list of { item, qty } — `item` is a display name, matched
 * against ICON_IMG/ICONS in levels.js for its icon; `qty: '?'` means the real screenshot had
 * this reward obscured by on-screen UI (level 70's Pinap Berry count, hidden behind the close
 * button) rather than a guessed number. `perks` is for a reward that isn't an item count at
 * all (level 70's Lucky Friend chance increase — the screenshots show this belongs on 70, not
 * 71 as every fan site claimed).
 *
 * Re-verify this file whenever Niantic next changes the level cap, the reward list, or the
 * Level-Up Research tasks — none of that can be derived from the Game Master the way the
 * Mega/Dynamax rosters are.
 */

const LEVELS = [
  { level: 1, xp: null, totalXp: 0, tasks: null, cosmetic: null, rewards: [] },
  { level: 2, xp: 2500, totalXp: 2500, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }] },
  { level: 3, xp: 3000, totalXp: 5500, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }] },
  { level: 4, xp: 3500, totalXp: 9000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }] },
  { level: 5, xp: 4000, totalXp: 13000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 15 }, { item: 'Potion', qty: 10 },
      { item: 'Revive', qty: 5 }, { item: 'Incense', qty: 1 }] },
  { level: 6, xp: 5000, totalXp: 18000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Potion', qty: 5 },
      { item: 'Lure Module', qty: 1 }] },
  { level: 7, xp: 6000, totalXp: 24000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }] },
  { level: 8, xp: 7000, totalXp: 31000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Revive', qty: 5 }] },
  { level: 9, xp: 8000, totalXp: 39000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }] },
  { level: 10, xp: 9000, totalXp: 48000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 20 }, { item: 'Razz Berry', qty: 10 },
      { item: 'Potion', qty: 10 }, { item: 'Revive', qty: 10 }, { item: 'Lucky Egg', qty: 1 },
      { item: 'Incubator', qty: 1 }, { item: 'Item Storage', qty: 25 }] },
  { level: 11, xp: 10000, totalXp: 58000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Potion', qty: 5 }] },
  { level: 12, xp: 12000, totalXp: 70000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Revive', qty: 5 }] },
  { level: 13, xp: 14000, totalXp: 84000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Poké Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 },
      { item: 'Potion', qty: 5 }, { item: 'Golden Razz Berry', qty: 1 }] },
  { level: 14, xp: 16000, totalXp: 100000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Great Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Revive', qty: 5 }] },
  { level: 15, xp: 18000, totalXp: 118000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Great Ball', qty: 15 }, { item: 'Razz Berry', qty: 5 },
      { item: 'Revive', qty: 5 }, { item: 'Potion', qty: 5 }, { item: 'Star Piece', qty: 1 },
      { item: 'Incubator', qty: 1 }, { item: 'Lure Module', qty: 1 }] },
  { level: 16, xp: 21000, totalXp: 139000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Great Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Super Potion', qty: 10 }] },
  { level: 17, xp: 24500, totalXp: 163500, tasks: null, cosmetic: null,
    rewards: [{ item: 'Great Ball', qty: 10 }, { item: 'Pinap Berry', qty: 5 }, { item: 'Revive', qty: 5 }] },
  { level: 18, xp: 28000, totalXp: 191500, tasks: null, cosmetic: null,
    rewards: [{ item: 'Great Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Super Potion', qty: 10 }] },
  { level: 19, xp: 31500, totalXp: 223000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Great Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 },
      { item: 'Revive', qty: 5 }, { item: 'Fast TM', qty: 1 }] },
  { level: 20, xp: 35000, totalXp: 258000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Pinap Berry', qty: 10 },
      { item: 'Super Potion', qty: 20 }, { item: 'Revive', qty: 10 }, { item: 'Lucky Egg', qty: 1 },
      { item: 'Incubator', qty: 1 }, { item: 'Incense', qty: 1 }, { item: 'Pokémon Storage', qty: 25 }] },
  { level: 21, xp: 42000, totalXp: 300000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Revive', qty: 5 }] },
  { level: 22, xp: 49000, totalXp: 349000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Hyper Potion', qty: 10 }] },
  { level: 23, xp: 56000, totalXp: 405000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Pinap Berry', qty: 5 }, { item: 'Revive', qty: 5 }] },
  { level: 24, xp: 63000, totalXp: 468000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Hyper Potion', qty: 10 }] },
  { level: 25, xp: 70000, totalXp: 538000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Razz Berry', qty: 10 },
      { item: 'Max Potion', qty: 20 }, { item: 'Revive', qty: 10 }, { item: 'Star Piece', qty: 1 },
      { item: 'Incubator', qty: 1 }, { item: 'Lure Module', qty: 1 }, { item: 'Item Storage', qty: 25 }] },
  { level: 26, xp: 83000, totalXp: 621000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Pinap Berry', qty: 5 }, { item: 'Max Potion', qty: 10 }] },
  { level: 27, xp: 96000, totalXp: 717000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Revive', qty: 5 }] },
  { level: 28, xp: 109000, totalXp: 826000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Max Potion', qty: 10 }] },
  { level: 29, xp: 122000, totalXp: 948000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Revive', qty: 5 }] },
  { level: 30, xp: 135000, totalXp: 1083000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Pinap Berry', qty: 20 },
      { item: 'Max Potion', qty: 30 }, { item: 'Max Revive', qty: 15 }, { item: 'Lucky Egg', qty: 2 },
      { item: 'Incubator', qty: 2 }, { item: 'Incense', qty: 2 }, { item: 'Item Storage', qty: 100 }] },
  { level: 31, xp: 158000, totalXp: 1241000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Max Potion', qty: 10 }] },
  { level: 32, xp: 181000, totalXp: 1422000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Max Revive', qty: 5 }] },
  { level: 33, xp: 204000, totalXp: 1626000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Pinap Berry', qty: 5 }, { item: 'Max Potion', qty: 10 }] },
  { level: 34, xp: 227000, totalXp: 1853000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Max Revive', qty: 5 }] },
  { level: 35, xp: 250000, totalXp: 2103000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Razz Berry', qty: 10 },
      { item: 'Max Potion', qty: 20 }, { item: 'Max Revive', qty: 10 }, { item: 'Star Piece', qty: 1 },
      { item: 'Incubator', qty: 1 }, { item: 'Lure Module', qty: 1 }, { item: 'Item Storage', qty: 50 }] },
  { level: 36, xp: 290000, totalXp: 2393000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Pinap Berry', qty: 5 }, { item: 'Max Potion', qty: 10 }] },
  { level: 37, xp: 330000, totalXp: 2723000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 5 }, { item: 'Max Revive', qty: 5 }] },
  { level: 38, xp: 370000, totalXp: 3093000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Razz Berry', qty: 5 }, { item: 'Max Potion', qty: 10 }] },
  { level: 39, xp: 410000, totalXp: 3503000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 10 }, { item: 'Pinap Berry', qty: 5 }, { item: 'Max Revive', qty: 5 }] },
  { level: 40, xp: 450000, totalXp: 3953000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 40 }, { item: 'Pinap Berry', qty: 30 },
      { item: 'Max Potion', qty: 40 }, { item: 'Max Revive', qty: 20 }, { item: 'Lucky Egg', qty: 2 },
      { item: 'Incubator', qty: 2 }, { item: 'Incense', qty: 2 }, { item: 'Elite Fast TM', qty: 1 },
      { item: 'Pokémon Storage', qty: 50 }, { item: 'Item Storage', qty: 50 }] },
  { level: 41, xp: 520000, totalXp: 4473000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Nanab Berry', qty: 10 },
      { item: 'Max Potion', qty: 20 }, { item: 'Lucky Egg', qty: 1 }] },
  { level: 42, xp: 590000, totalXp: 5063000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Razz Berry', qty: 10 },
      { item: 'Max Revive', qty: 10 }, { item: 'Incubator', qty: 1 }] },
  { level: 43, xp: 660000, totalXp: 5723000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Pinap Berry', qty: 10 },
      { item: 'Max Potion', qty: 20 }, { item: 'Gift-holding space', qty: 5 }] },
  { level: 44, xp: 730000, totalXp: 6453000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Nanab Berry', qty: 10 },
      { item: 'Max Revive', qty: 10 }, { item: 'Incense', qty: 1 }] },
  { level: 45, xp: 800000, totalXp: 7253000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 25 }, { item: 'Razz Berry', qty: 15 },
      { item: 'Max Potion', qty: 30 }, { item: 'Max Revive', qty: 15 }, { item: 'Star Piece', qty: 1 },
      { item: 'Incubator', qty: 1 }, { item: 'Lure Module', qty: 1 }, { item: 'Item Storage', qty: 50 }] },
  { level: 46, xp: 900000, totalXp: 8153000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Pinap Berry', qty: 10 },
      { item: 'Max Potion', qty: 20 }, { item: 'Star Piece', qty: 1 }] },
  { level: 47, xp: 1000000, totalXp: 9153000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Nanab Berry', qty: 10 },
      { item: 'Max Revive', qty: 20 }, { item: 'Postcard Storage', qty: 50 }] },
  { level: 48, xp: 1100000, totalXp: 10253000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Razz Berry', qty: 10 },
      { item: 'Max Potion', qty: 20 }, { item: 'Incubator', qty: 1 }] },
  { level: 49, xp: 1200000, totalXp: 11453000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 15 }, { item: 'Pinap Berry', qty: 10 },
      { item: 'Max Revive', qty: 20 }, { item: 'Lure Module', qty: 1 }] },
  { level: 50, xp: 1300000, totalXp: 12753000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 50 }, { item: 'Pinap Berry', qty: 40 },
      { item: 'Max Potion', qty: 50 }, { item: 'Max Revive', qty: 25 }, { item: 'Lucky Egg', qty: 3 },
      { item: 'Incubator', qty: 3 }, { item: 'Incense', qty: 3 }, { item: 'Elite Charged TM', qty: 1 },
      { item: 'Item Storage', qty: 75 }] },
  { level: 51, xp: 1440000, totalXp: 14193000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Nanab Berry', qty: 15 },
      { item: 'Max Potion', qty: 20 }, { item: 'Lucky Egg', qty: 1 }] },
  { level: 52, xp: 1580000, totalXp: 15773000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Razz Berry', qty: 15 },
      { item: 'Max Revive', qty: 10 }, { item: 'Incubator', qty: 1 }] },
  { level: 53, xp: 1720000, totalXp: 17493000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Pinap Berry', qty: 15 },
      { item: 'Max Potion', qty: 20 }, { item: 'Gift-holding space', qty: 5 }] },
  { level: 54, xp: 1860000, totalXp: 19353000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Nanab Berry', qty: 15 },
      { item: 'Max Revive', qty: 10 }, { item: 'Incense', qty: 1 }] },
  { level: 55, xp: 2000000, totalXp: 21353000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Razz Berry', qty: 20 },
      { item: 'Max Potion', qty: 30 }, { item: 'Max Revive', qty: 15 }, { item: 'Star Piece', qty: 2 },
      { item: 'Lure Module', qty: 2 }, { item: 'Incubator', qty: 2 }, { item: 'Pokémon Storage', qty: 25 },
      { item: 'Item Storage', qty: 50 }] },
  { level: 56, xp: 2200000, totalXp: 23553000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Pinap Berry', qty: 15 },
      { item: 'Max Potion', qty: 20 }, { item: 'Star Piece', qty: 1 }] },
  { level: 57, xp: 2400000, totalXp: 25953000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Nanab Berry', qty: 15 },
      { item: 'Max Revive', qty: 10 }, { item: 'Postcard Storage', qty: 50 }] },
  { level: 58, xp: 2600000, totalXp: 28553000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Razz Berry', qty: 15 },
      { item: 'Max Potion', qty: 20 }, { item: 'Incubator', qty: 1 }] },
  { level: 59, xp: 2800000, totalXp: 31353000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Pinap Berry', qty: 15 },
      { item: 'Max Revive', qty: 10 }, { item: 'Lure Module', qty: 1 }] },
  { level: 60, xp: 3000000, totalXp: 34353000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 60 }, { item: 'Pinap Berry', qty: 50 },
      { item: 'Max Potion', qty: 50 }, { item: 'Max Revive', qty: 25 }, { item: 'Lucky Egg', qty: 4 },
      { item: 'Incubator', qty: 4 }, { item: 'Incense', qty: 4 }, { item: 'Pokémon Storage', qty: 50 },
      { item: 'Item Storage', qty: 75 }] },
  { level: 61, xp: 3350000, totalXp: 37703000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Nanab Berry', qty: 15 },
      { item: 'Max Potion', qty: 10 }, { item: 'Lucky Egg', qty: 1 }] },
  { level: 62, xp: 3700000, totalXp: 41403000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Razz Berry', qty: 15 },
      { item: 'Max Revive', qty: 10 }, { item: 'Incubator', qty: 1 }] },
  { level: 63, xp: 4050000, totalXp: 45453000, tasks: null, cosmetic: null, verified: true,
    rewards: [{ item: 'Gift-holding space', qty: 5 }, { item: 'Max Potion', qty: 10 },
      { item: 'Ultra Ball', qty: 10 }, { item: 'Pinap Berry', qty: 3 }] },
  { level: 64, xp: 4400000, totalXp: 49853000, tasks: null, cosmetic: null, verified: true,
    rewards: [{ item: 'Incense', qty: 1 }, { item: 'Max Revive', qty: 5 },
      { item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 3 }] },
  { level: 65, xp: 4750000, totalXp: 54603000, tasks: null, cosmetic: 'Jacket (Level 65)', verified: true,
    rewards: [{ item: 'Item Storage', qty: 50 }, { item: 'Star Piece', qty: 3 },
      { item: 'Lure Module', qty: 3 }, { item: 'Incubator', qty: 3 },
      { item: 'Max Revive', qty: 10 }, { item: 'Max Potion', qty: 20 },
      { item: 'Ultra Ball', qty: 15 }, { item: 'Razz Berry', qty: 3 }] },
  { level: 66, xp: 5250000, totalXp: 59853000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Pinap Berry', qty: 15 },
      { item: 'Max Potion', qty: 20 }, { item: 'Star Piece', qty: 1 }] },
  { level: 67, xp: 5750000, totalXp: 65603000, tasks: null, cosmetic: null, verified: true,
    rewards: [{ item: 'Postcard Storage', qty: 50 }, { item: 'Max Revive', qty: 5 },
      { item: 'Ultra Ball', qty: 10 }, { item: 'Nanab Berry', qty: 3 }] },
  { level: 68, xp: 6250000, totalXp: 71853000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Razz Berry', qty: 15 },
      { item: 'Max Potion', qty: 20 }, { item: 'Incubator', qty: 1 }] },
  { level: 69, xp: 6750000, totalXp: 78603000, tasks: null, cosmetic: null,
    rewards: [{ item: 'Ultra Ball', qty: 20 }, { item: 'Pinap Berry', qty: 15 },
      { item: 'Max Revive', qty: 10 }, { item: 'Lure Module', qty: 1 }] },
  { level: 70, xp: 7250000, totalXp: 85853000, tasks: null, cosmetic: null, verified: true,
    rewards: [{ item: 'Master Ball', qty: 1 }, { item: 'Item Storage', qty: 75 },
      { item: 'Lucky Egg', qty: 6 }, { item: 'Incense', qty: 6 }, { item: 'Super Incubator', qty: 3 },
      { item: 'Max Revive', qty: 10 }, { item: 'Max Potion', qty: 20 },
      { item: 'Ultra Ball', qty: 30 }, { item: 'Pinap Berry', qty: '?' }],
    perks: ['Lucky Friend Chance Increase — increased likelihood of becoming Lucky Friends with a Best Friend'],
  },
  { level: 71, xp: 8000000, totalXp: 93853000, cosmetic: 'Shoes', verified: true,
    tasks: [
      'Earn 15 Platinum medals',
      'Power up a Legendary or Mythical Pokémon 20 times',
      'Make 999 Nice Throws',
      'Catch 100 Pokémon in a single day',
    ],
    rewards: [{ item: 'Rare Candy XL', qty: 1 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Max Potion', qty: 20 }, { item: 'Ultra Ball', qty: 30 },
      { item: 'Nanab Berry', qty: 25 }],
  },
  { level: 72, xp: 8750000, totalXp: 102603000, cosmetic: null,
    tasks: [
      'Earn 20 Platinum medals',
      'Complete a Route 7 days in a row',
      'Use 200 super-effective Charged Attacks',
      'Earn 1,000,000 Stardust',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Razz Berry', qty: 25 },
      { item: 'Max Revive', qty: 10 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Rare Candy XL', qty: 1 }, { item: 'Lucky Egg', qty: 1 }],
  },
  { level: 73, xp: 9500000, totalXp: 112103000, cosmetic: 'Shades',
    tasks: [
      'Earn 25 Platinum medals',
      'Purify 100 Shadow Pokémon',
      'Power up 3 Pokémon to their max CP',
      'Win 30 Raids',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Pinap Berry', qty: 25 },
      { item: 'Max Potion', qty: 20 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Rare Candy XL', qty: 1 }, { item: 'Gift-holding space', qty: 5 }],
  },
  { level: 74, xp: 10250000, totalXp: 122353000, cosmetic: null,
    tasks: [
      'Earn 30 Platinum medals',
      'Level up a Max Move 20 times',
      'Walk 200 km',
      'Complete 250 Field Research tasks',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Nanab Berry', qty: 25 },
      { item: 'Max Revive', qty: 10 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Rare Candy XL', qty: 1 }, { item: 'Incubator', qty: 1 },
      { item: 'Postcard Storage', qty: 50 }],
  },
  { level: 75, xp: 11000000, totalXp: 133353000, cosmetic: 'Pants',
    tasks: [
      'Earn 34 Platinum medals',
      'Make 999 Great Throws',
      'Hatch 75 Eggs',
      'Send 500 Gifts to friends',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 50 }, { item: 'Razz Berry', qty: 35 },
      { item: 'Max Potion', qty: 30 }, { item: 'Max Revive', qty: 15 }, { item: 'Star Piece', qty: 5 },
      { item: 'Super Incubator', qty: 2 }, { item: 'Lure Module', qty: 5 },
      { item: 'Max Particles', qty: 800 }, { item: 'Pokémon Storage', qty: 25 }],
  },
  { level: 76, xp: 12000000, totalXp: 145353000, cosmetic: null,
    tasks: [
      'Earn 38 Platinum medals',
      'Defeat 100 Team GO Rocket Grunts',
      'Walk 300 km',
      'Catch 200 Pokémon in a single day',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Pinap Berry', qty: 25 },
      { item: 'Max Potion', qty: 20 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Rare Candy XL', qty: 1 }, { item: 'Lucky Egg', qty: 1 }],
  },
  { level: 77, xp: 13000000, totalXp: 158353000, cosmetic: 'Pose',
    tasks: [
      'Earn 41 Platinum medals',
      'Win 100 Max Battles',
      'Power up 7 Pokémon to their max CP',
      'Make 10 trades with Pokémon caught at least 300 km apart',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Nanab Berry', qty: 25 },
      { item: 'Max Revive', qty: 10 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Rare Candy XL', qty: 1 }, { item: 'Incubator', qty: 1 },
      { item: 'Postcard Storage', qty: 50 }],
  },
  { level: 78, xp: 14000000, totalXp: 172353000, cosmetic: null,
    tasks: [
      'Earn 44 Platinum medals',
      'Earn 400 hearts with your buddy',
      'Walk 400 km',
      'Complete 500 Field Research tasks',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Razz Berry', qty: 25 },
      { item: 'Max Potion', qty: 20 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Rare Candy XL', qty: 1 }, { item: 'Pokémon Storage', qty: 75 }],
  },
  { level: 79, xp: 15000000, totalXp: 187353000, cosmetic: 'Hairstyle (Short) and Hairstyle (Long)',
    tasks: [
      'Earn 47 Platinum medals',
      'Defeat a Team GO Rocket Leader 30 times',
      'Obtain 50 Lucky Pokémon in trades',
      'Hatch 100 Eggs',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 30 }, { item: 'Pinap Berry', qty: 25 },
      { item: 'Max Revive', qty: 10 }, { item: 'Premium Raid Pass', qty: 1 },
      { item: 'Rare Candy XL', qty: 1 }],
  },
  { level: 80, xp: 16000000, totalXp: 203353000, cosmetic: 'Jacket',
    tasks: [
      'Earn 50 Platinum medals',
      'Win 80 Trainer Battles in the GO Battle League',
      'Make 999 Excellent Throws',
      'Win 80 Raids',
    ],
    rewards: [{ item: 'Ultra Ball', qty: 80 }, { item: 'Pinap Berry', qty: 70 },
      { item: 'Max Potion', qty: 50 }, { item: 'Max Revive', qty: 25 }, { item: 'Lucky Egg', qty: 7 },
      { item: 'Super Incubator', qty: 5 }, { item: 'Incense', qty: 7 }, { item: 'Max Mushroom', qty: 1 },
      { item: 'Item Storage', qty: 100 }, { item: 'Pokémon Storage', qty: 100 }],
  },
];
