/**
 * Trainer Levels: rewards and Level-Up Research conditions for levels 70-80.
 *
 * SLOW, hand-maintained data (see CLAUDE.md's STABLE/SLOW/LIVE rule) — not a GENERATED file.
 * Unlike mega-data.js/max-data.js there is no wiki with a `action=raw` endpoint for this: the
 * two wikis that carry the full table (Bulbapedia, the Pokemon GO Fandom wiki) both sit behind
 * the same Cloudflare challenge documented in scripts/bulbapedia.py, so there is nothing here
 * for a deterministic parser to fetch. This follows web/data.js's convention instead: hand
 * entered, cross-checked against multiple agreeing sources, with those sources and the date
 * recorded here rather than trusted from memory.
 *
 * VERIFIED 5 Dec 2026 against:
 *   - Official:  https://pokemongo.com/news/pgo-leveling-update-details-2025
 *                (confirms the level 50->80 cap raise, the 71-80 Level-Up Research
 *                requirement, and the avatar cosmetic reward on each odd level 71-79 plus 80)
 *   - Breakdown: https://www.pockettactics.com/pokemon-go/level-requirements
 *   - Breakdown: https://digancy.com/pokemon-go-level-70-to-level-80-research-tasks-and-rewards/
 *   - XP curve:  https://pokemongoxp.com/raw-data/
 * All four agree on every XP figure, task and reward item below; where two secondary sources
 * used different item wording ("Premium Raid Pass" vs. "Premium Battle Pass") the name that
 * matches Pokemon GO's own established terminology (see pokemon-go/references/
 * progression-economy.md) was kept.
 *
 * Only levels 70-80 are covered, by design — level 70 is the last plain-XP level, and 71-80
 * are the newest, still-changing tier that also requires a Level-Up Research task. Below 70
 * the rewards are long-stable (mostly Potions and Berries) and not what this page is for.
 *
 * `xp` is the XP required FROM THE PREVIOUS LEVEL; `totalXp` is the cumulative XP to reach
 * that level. `tasks` is the Level-Up Research requirement (null for level 70, which has
 * none). `cosmetic` is the avatar item unlocked at that level, or null.
 *
 * Re-verify this file whenever Niantic next changes the level cap, the reward list, or the
 * Level-Up Research tasks — none of that can be derived from the Game Master the way the
 * Mega/Dynamax rosters are.
 */

const LEVELS = [
  {
    level: 70, xp: 7250000, totalXp: 85853000, tasks: null, cosmetic: null,
    rewards: [
      '70 Ultra Balls', '60 Pinap Berries', '50 Max Potions', '25 Max Revives',
      '6 Lucky Eggs', '3 Super Incubators', '6 Incense', '1 Master Ball', '+75 Item Storage',
    ],
  },
  {
    level: 71, xp: 8000000, totalXp: 93853000, cosmetic: 'Shoes',
    tasks: [
      'Earn 15 Platinum medals',
      'Power up a Legendary or Mythical Pokémon 20 times',
      'Make 999 Nice Throws',
      'Catch 100 Pokémon in a single day',
    ],
    rewards: [
      '30 Ultra Balls', '25 Nanab Berries', '20 Max Potions', '1 Premium Raid Pass',
      '1 Rare Candy XL', 'An increased chance of becoming Lucky Friends with trainers '
        + "you've reached a friendship milestone with",
    ],
  },
  {
    level: 72, xp: 8750000, totalXp: 102603000, cosmetic: null,
    tasks: [
      'Earn 20 Platinum medals',
      'Complete a Route 7 days in a row',
      'Use 200 super-effective Charged Attacks',
      'Earn 1,000,000 Stardust',
    ],
    rewards: [
      '30 Ultra Balls', '25 Razz Berries', '10 Max Revives', '1 Premium Raid Pass',
      '1 Rare Candy XL', '1 Lucky Egg',
    ],
  },
  {
    level: 73, xp: 9500000, totalXp: 112103000, cosmetic: 'Shades',
    tasks: [
      'Earn 25 Platinum medals',
      'Purify 100 Shadow Pokémon',
      'Power up 3 Pokémon to their max CP',
      'Win 30 Raids',
    ],
    rewards: [
      '30 Ultra Balls', '25 Pinap Berries', '20 Max Potions', '1 Premium Raid Pass',
      '1 Rare Candy XL', '+5 Gift-holding space',
    ],
  },
  {
    level: 74, xp: 10250000, totalXp: 122353000, cosmetic: null,
    tasks: [
      'Earn 30 Platinum medals',
      'Level up a Max Move 20 times',
      'Walk 200 km',
      'Complete 250 Field Research tasks',
    ],
    rewards: [
      '30 Ultra Balls', '25 Nanab Berries', '10 Max Revives', '1 Premium Raid Pass',
      '1 Rare Candy XL', '1 Egg Incubator', '+50 Postcard storage',
    ],
  },
  {
    level: 75, xp: 11000000, totalXp: 133353000, cosmetic: 'Pants',
    tasks: [
      'Earn 34 Platinum medals',
      'Make 999 Great Throws',
      'Hatch 75 Eggs',
      'Send 500 Gifts to friends',
    ],
    rewards: [
      '50 Ultra Balls', '35 Razz Berries', '30 Max Potions', '15 Max Revives',
      '5 Star Pieces', '2 Super Incubators', '5 Lure Modules', '800 Max Particles',
      '+25 Pokémon storage',
    ],
  },
  {
    level: 76, xp: 12000000, totalXp: 145353000, cosmetic: null,
    tasks: [
      'Earn 38 Platinum medals',
      'Defeat 100 Team GO Rocket Grunts',
      'Walk 300 km',
      'Catch 200 Pokémon in a single day',
    ],
    rewards: [
      '30 Ultra Balls', '25 Pinap Berries', '20 Max Potions', '1 Premium Raid Pass',
      '1 Rare Candy XL', '1 Lucky Egg',
    ],
  },
  {
    level: 77, xp: 13000000, totalXp: 158353000, cosmetic: 'Pose',
    tasks: [
      'Earn 41 Platinum medals',
      'Win 100 Max Battles',
      'Power up 7 Pokémon to their max CP',
      'Make 10 trades with Pokémon caught at least 300 km apart',
    ],
    rewards: [
      '30 Ultra Balls', '25 Nanab Berries', '10 Max Revives', '1 Premium Raid Pass',
      '1 Rare Candy XL', '1 Egg Incubator', '+50 Postcard storage',
    ],
  },
  {
    level: 78, xp: 14000000, totalXp: 172353000, cosmetic: null,
    tasks: [
      'Earn 44 Platinum medals',
      'Earn 400 hearts with your buddy',
      'Walk 400 km',
      'Complete 500 Field Research tasks',
    ],
    rewards: [
      '30 Ultra Balls', '25 Razz Berries', '20 Max Potions', '1 Premium Raid Pass',
      '1 Rare Candy XL', '+75 Pokémon storage',
    ],
  },
  {
    level: 79, xp: 15000000, totalXp: 187353000, cosmetic: 'Hairstyle (Short) and Hairstyle (Long)',
    tasks: [
      'Earn 47 Platinum medals',
      'Defeat a Team GO Rocket Leader 30 times',
      'Obtain 50 Lucky Pokémon in trades',
      'Hatch 100 Eggs',
    ],
    rewards: [
      '30 Ultra Balls', '25 Pinap Berries', '10 Max Revives', '1 Premium Raid Pass',
      '1 Rare Candy XL',
    ],
  },
  {
    level: 80, xp: 16000000, totalXp: 203353000, cosmetic: 'Jacket',
    tasks: [
      'Earn 50 Platinum medals',
      'Win 80 Trainer Battles in the GO Battle League',
      'Make 999 Excellent Throws',
      'Win 80 Raids',
    ],
    rewards: [
      '80 Ultra Balls', '70 Pinap Berries', '50 Max Potions', '25 Max Revives',
      '7 Lucky Eggs', '5 Super Incubators', '7 Incense', '1 Max Mushroom',
      '+100 Item Storage', '+100 Pokémon storage',
    ],
  },
];
