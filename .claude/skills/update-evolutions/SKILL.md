---
name: update-evolutions
description: Refresh the Special Evolutions list on the pogo site (web/evolution-data.js and evolutions.html) from the Pokémon GO Game Master's own evolutionBranch data. Use when a new condition-based evolution ships (buddy distance, lure module, time of day, a research task, an evolution item, a gender lock), when the page is missing one, or when a condition badge reads wrong. Runs scripts/update_evolutions.py and verifies in a browser. No Bulbapedia dependency — unlike update-megas/update-dynamax, this generator cannot be blocked by Bulbapedia's Cloudflare challenge.
---

# Update the Special Evolutions list

The roster lives in `web/evolution-data.js`, generated from the Game Master alone — **no
Bulbapedia fetch at all**. Every condition (buddy distance, lure module, time of day, a full
moon, a research task, an evolution item, a gender lock) is a structured field on the
species' own `evolutionBranch`, read and labelled from a fixed enum map. **Do not hand-edit
the data file** — it carries a `GENERATED` header and will be overwritten.

## Run it

```bash
python3 scripts/update_evolutions.py
```

Expected output shape:

```
game master alexelgt/game_masters@36dcdf082f78 (2026-12-04) — cached
parsed 98 special evolutions
  categories: {'item': 40, 'quest': 15, 'lure': 7, 'event': 15, 'buddy': 15, 'gender': 12}
wrote .../web/evolution-data.js: EVOLUTIONS=98
```

This count should only ever grow slowly — new condition-based evolutions ship a handful of
times a year, which is exactly why this generator rides `weekly-collections.yml` rather than
getting its own schedule (see "Automation" in CLAUDE.md).

## The algorithm — read scripts/update_evolutions.py's module docstring first

Three things learned by testing against the live Game Master, not by reading its schema:

1. **Every species has a duplicate `pokemonSettings` entry** — one with no `form` key, one
   with an explicit `"<ID>_NORMAL"` form, both carrying the *same* `evolutionBranch`.
   `gamemaster.species()` already collapses this; scanning raw Game Master entries without it
   double-counts every row. Confirmed by direct inspection (Eevee has two entries, each with
   the same 8 branches).
2. **A few special evolutions only exist on a regional form** `gamemaster.species()`
   deliberately excludes (its trap 5) — Galarian Farfetch'd → Sirfetch'd; the base Kanto
   Farfetch'd doesn't evolve at all. `REGIONAL_RE` finds these by pokemonId form suffix
   (`_GALARIAN`, `_HISUIAN`, etc.), plus one explicit one-off in `EXTRA_SOURCE_FORMS`
   (`ROCKRUFF_DUSK` → Dusk Lycanroc — a real variant, not a costume).
3. **Costumes never carry their own `evolutionBranch`** — verified directly (a costumed
   Eevee's branch list is empty). This is why the regional allowlist in (2) can stay short
   instead of chasing every new costume tag.

**Self-evolutions are excluded** (`branch["evolution"] == pid`) — this drops Zygarde's
10%→50%→Complete branches, a Mega-Level-style form change on the same catch, not a new
species.

**The tripwire.** After the canonical + regional passes, any remaining special branch on a
form this generator doesn't recognise is printed as `unclassified` rather than silently
dropped or silently included:

```
WARNING: 2 special evolutionBranch(es) on a form this generator doesn't recognise — add to
REGIONAL_RE/EXTRA_SOURCE_FORMS if real, ignore if a costume. Excluded from the page:
    SOMENAME (SOMEFORM) -> TARGET: ['questDisplay']
```

If this fires: check whether the form is a genuine new regional/alternate variant (add it to
`EXTRA_SOURCE_FORMS`, or widen `REGIONAL_RE` if it's a new region) or an event costume
(leave it out — expected). It printed **zero** entries as of Game Master
`alexelgt/game_masters@36dcdf082f78` (2026-12-04); a nonzero count is new information, not
normal noise.

## Condition text — enum maps only, never composed sentences

Every badge on a card comes from a fixed lookup keyed off the Game Master's own enum value:
`LURE_ITEMS`, `EVO_ITEMS` (stones and similar one-time items), the day/night/full-moon/
upside-down/dusk flags, and `quest_text()` for the nine `questType`s a `questDisplay` branch
can carry (catch/defeat/raid/incense/throw counts, buddy walk/affection/feed). The type name
inside a quest condition (e.g. `POKEMON_TYPE_FIGHTING`) reuses `gamemaster._typename()`.

**A branch can carry more than one condition** — Eevee → Espeon is both a buddy-distance
branch and a daytime-only branch, and both badges render. `categories` on each row lists every
tag that applies; the page groups a card under just the first by `CATEGORY_PRIORITY`
(event > buddy > lure > item > quest > gender) — a presentation choice, safe to re-order, not
a game fact.

## New forms are the usual breakage

A target with its own alternate form (Lycanroc's three times of day, Florges's five colors,
Urshifu's two styles, Wormadam's three cloaks, a new gendered split) needs an entry in
`FORM_OVERRIDE`, keyed by the branch's own `form` value, giving `(label, pokemondb art slug)`.
**Confirm the slug before adding it** — pokemondb's own convention isn't always what you'd
guess: Pyroar's female sprite is `pyroar-f`, not `pyroar-female`, found only by checking the
HTTP status, not by pattern-matching the other gendered forms.

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://img.pokemondb.net/sprites/home/normal/<slug>.png
```

`check_sprites()` already raises and lists every broken slug before anything is written — a
wrong guess fails the build loudly rather than shipping a broken image.

## Display names

The Game Master carries no localised names at all (see `gamemaster.name_slug()`'s own
docstring), so `NAME_OVERRIDE` covers the handful algorithmic title-casing gets wrong (Mr.
Mime, Mime Jr., Porygon-Z, Farfetch'd, Sirfetch'd, Type: Null). Add to it only when a genuinely
new irregular name shows up — most species need no entry at all.

## Deliberately not stored

**Which evolution is boosted by the current event** (Community Day evolution windows, a
temporary 1 km buddy requirement) — those are LIVE and rotate; this page shows the
*permanent* requirement only. **Zygarde's form changes** — see "self-evolutions" above.

## Three things the PAGE computes that the generator never does

`evolutions.html`'s own script, not this generator, computes: the "Next full moon" date on
Ursaring's card (a mean-synodic-month formula, recomputed on every page load — baking a date
into `evolution-data.js` would go stale within days); the Remind me badge on that same card,
the one deliberate exception to "reminders aren't on collection pages" (see the
`event-reminders` skill); and the "active right now" pulse on any Day/Night card that matches
the device's clock. None of these are game data, so none of them belong in this generator or
in `evolution-data.js` — see "Special evolutions" in CLAUDE.md for the full reasoning.

## Verify

```bash
python3 -m http.server 8777 --directory web
```

Open `http://localhost:8777/evolutions.html`: card count matches the script's printed total,
no broken sprites, the sign-in gate behaves like `megas.html`/`dynamax.html` (checking →
signed-out banner → ticking works once signed in), the Condition filter narrows to exactly the
right set (e.g. "Lure Module" should show Leafeon/Glaceon/Magnezone/Probopass/Goodra/
Vikavolt/Crabominable and nothing else), and searching a base species name (e.g. "eevee")
finds every one of its special evolutions even without the Whole-family Match chip, because
`from` is part of the search fields.

## The `fam` field

Same convention as the Mega and Dynamax pages: each entry carries its evolution family from
`gamemaster.families()`, absent when the species is its own whole family. See the
`family-search` skill before changing it.
