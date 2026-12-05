#!/usr/bin/env python3
"""Regenerate web/evolution-data.js from the Game Master. Usage: python3 scripts/update_evolutions.py

Unlike update_megas.py/update_dynamax.py, this generator has NO Bulbapedia dependency at all.
Every Pokemon that evolves under a non-candy-only condition — buddy distance, a lure module,
time of day, a full moon, a research task ("catch 20 Fighting-type Pokemon"), an evolution
item, a gender lock — is already a structured field on the species' own `evolutionBranch` in
the Game Master (the game's own data file). This is the same principle CLAUDE.md states for
evolution families: computed from the Game Master's own graph, never typed out by hand.

Three traps specific to this generator, all found by testing against the live Game Master
rather than assumed from reading the schema:

  1. EVERY SPECIES HAS A DUPLICATE ENTRY. Most pokemonId carry two near-identical
     `pokemonSettings` entries — one with no `form` key, one with an explicit "<ID>_NORMAL"
     form — and BOTH carry the same `evolutionBranch`. gamemaster.species() already collapses
     this to the form-less entry; scanning raw Game Master entries without going through it
     double-counts every single row.

  2. A FEW SPECIAL EVOLUTIONS ONLY EXIST ON A REGIONAL FORM gamemaster.species() deliberately
     excludes (trap 5 in gamemaster.py). Galarian Farfetch'd evolves into Sirfetch'd; the base
     Kanto Farfetch'd does not evolve at all. REGIONAL_RE finds these by their pokemonId form
     suffix. Everything else with a non-canonical form (costumes, seasonal reskins) never
     carries its own evolutionBranch at all — verified directly — so this allowlist stays
     short rather than growing into a deny-list race against next year's costumes.

  3. SELF-EVOLUTIONS AREN'T EVOLUTIONS. Zygarde's 10%->50%->Complete branches have
     evolution == the source's own pokemonId — that's a Mega-Level-style form change on the
     same catch, not a new species to track here, and is dropped.

A branch surfacing through neither the canonical pass nor the regional allowlist, and not
already covered as content-identical to one that did, is printed as a tripwire rather than
silently dropped or silently guessed at — see `unclassified` below.
"""

import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
import gamemaster
from bulbapedia import check_sprites, write_js

OUT = os.path.join(os.path.dirname(__file__), "..", "web", "evolution-data.js")

SPECIAL_KEYS = {
    "evolutionItemRequirement", "lureItemRequirement", "mustBeBuddy",
    "onlyDaytime", "onlyNighttime", "onlyFullMoon", "onlyUpsideDown", "onlyDuskPeriod",
    "genderRequirement", "questDisplay",
}

REGIONAL_RE = re.compile(r"_(GALARIAN|ALOLA|ALOLAN|HISUIAN|HISUI|PALDEA|PALDEAN)$")
REGIONAL_PREFIX = {"GALARIAN": "Galarian", "ALOLA": "Alolan", "ALOLAN": "Alolan",
                    "HISUIAN": "Hisuian", "HISUI": "Hisuian", "PALDEA": "Paldean", "PALDEAN": "Paldean"}
REGIONAL_ART_SUFFIX = {"GALARIAN": "galarian", "ALOLA": "alolan", "ALOLAN": "alolan",
                        "HISUIAN": "hisuian", "HISUI": "hisuian", "PALDEA": "paldean", "PALDEAN": "paldean"}

# One-off alternate source forms that are real, permanent variants rather than cosmetic
# costumes (see trap 2 above) — not caught by REGIONAL_RE.
EXTRA_SOURCE_FORMS = {("ROCKRUFF", "ROCKRUFF_DUSK"): "Rockruff"}

# Display names the Game Master cannot give us (it carries no localised names at all — see
# gamemaster.name_slug()'s own docstring) and that algorithmic title-casing gets wrong.
NAME_OVERRIDE = {
    "MIME_JR": "Mime Jr.",
    "MR_MIME": "Mr. Mime",
    "MR_RIME": "Mr. Rime",
    "PORYGON_Z": "Porygon-Z",
    "FARFETCHD": "Farfetch'd",
    "SIRFETCHD": "Sirfetch'd",
    "TYPE_NULL": "Type: Null",
}

# Target-side alternate forms that need their own label/sprite — the same pattern as FORMS in
# update_dynamax.py. (label, pokemondb art slug)
FORM_OVERRIDE = {
    "LYCANROC_MIDDAY": ("Midday Form", "lycanroc-midday"),
    "LYCANROC_MIDNIGHT": ("Midnight Form", "lycanroc-midnight"),
    "LYCANROC_DUSK": ("Dusk Form", "lycanroc-dusk"),
    "WORMADAM_PLANT": ("Plant Cloak", "wormadam-plant"),
    "WORMADAM_SANDY": ("Sandy Cloak", "wormadam-sandy"),
    "WORMADAM_TRASH": ("Trash Cloak", "wormadam-trash"),
    "FLORGES_RED": ("Red Flower", "florges-red"),
    "FLORGES_BLUE": ("Blue Flower", "florges-blue"),
    "FLORGES_ORANGE": ("Orange Flower", "florges-orange"),
    "FLORGES_WHITE": ("White Flower", "florges-white"),
    "FLORGES_YELLOW": ("Yellow Flower", "florges-yellow"),
    "URSHIFU_SINGLE_STRIKE": ("Single Strike Style", "urshifu-single-strike"),
    "URSHIFU_RAPID_STRIKE": ("Rapid Strike Style", "urshifu-rapid-strike"),
    # pokemondb's own slug is "-f", not the "-female" every other gendered form uses —
    # confirmed by HTTP status, not guessed.
    "PYROAR_FEMALE": ("Female", "pyroar-f"),
}

LURE_ITEMS = {
    "ITEM_TROY_DISK_MOSSY": "Mossy Lure Module",
    "ITEM_TROY_DISK_GLACIAL": "Glacial Lure Module",
    "ITEM_TROY_DISK_MAGNETIC": "Magnetic Lure Module",
    "ITEM_TROY_DISK_RAINY": "Rainy Lure Module",
}
EVO_ITEMS = {
    "ITEM_SUN_STONE": "Sun Stone",
    "ITEM_KINGS_ROCK": "King's Rock",
    "ITEM_METAL_COAT": "Metal Coat",
    "ITEM_DRAGON_SCALE": "Dragon Scale",
    "ITEM_UP_GRADE": "Up-Grade",
    "ITEM_GEN4_EVOLUTION_STONE": "Sinnoh Stone",
    "ITEM_GEN5_EVOLUTION_STONE": "Unova Stone",
    "ITEM_OTHER_EVOLUTION_STONE_MAPLE_A": "Sweet Apple",
    "ITEM_OTHER_EVOLUTION_STONE_MAPLE_B": "Tart Apple",
    "ITEM_OTHER_EVOLUTION_STONE_MAPLE_C": "Syrupy Apple",
    "ITEM_OTHER_EVOLUTION_STONE_A": "Gimmighoul Coins",
}

# Section-header priority — a presentation choice (which badge a card is grouped under when
# it carries several), not a game fact, so it's safe to re-order later.
CATEGORY_PRIORITY = ["event", "buddy", "lure", "item", "quest", "gender"]
CATEGORY_LABEL = {
    "event": "Time & events", "buddy": "Buddy", "lure": "Lure Module",
    "item": "Evolution item", "quest": "Research task", "gender": "Gender-locked",
}


def default_name(pid):
    return NAME_OVERRIDE.get(pid, pid.replace("_", " ").title())


def target_form(evo_pid, form):
    """(name, form label or None, pokemondb art slug) for an evolution's target."""
    base_name = default_name(evo_pid)
    base_art = gamemaster.name_slug(evo_pid)
    if not form or form.endswith("_NORMAL"):
        return base_name, None, base_art
    if form in FORM_OVERRIDE:
        label, art = FORM_OVERRIDE[form]
        return base_name, label, art
    m = REGIONAL_RE.search(form)
    if m:
        suf = m.group(1)
        return f"{REGIONAL_PREFIX[suf]} {base_name}", None, f"{base_art}-{REGIONAL_ART_SUFFIX[suf]}"
    if form.endswith("_FEMALE"):
        return base_name, "Female", f"{base_art}-female"
    # An unrecognised form shape: guess generically and let check_sprites() catch a bad
    # guess. Also worth adding a real FORM_OVERRIDE entry once seen.
    guess = form.rsplit("_", 1)[-1].title()
    print(f"  NOTE: no FORM_OVERRIDE for {evo_pid} form {form!r} — guessing {guess!r}")
    return base_name, guess, f"{base_art}-{guess.lower()}"


def quest_templates(gm):
    """{questTemplateId: evolutionQuestTemplate} for every *_EVOLUTION_QUEST entry."""
    out = {}
    for e in gm:
        tid = e.get("templateId", "")
        d = e.get("data", {})
        if tid.endswith("EVOLUTION_QUEST") and "evolutionQuestTemplate" in d:
            out[tid] = d["evolutionQuestTemplate"]
    if len(out) < 10:
        raise RuntimeError(f"only {len(out)} evolution quest templates — template naming changed?")
    return out


def _condition_types(conditions):
    for c in conditions:
        if "withPokemonType" in c:
            return [gamemaster._typename(t) for t in c["withPokemonType"]["pokemonType"]]
        if "withOpponentPokemonBattleStatus" in c:
            return [gamemaster._typename(t)
                    for t in c["withOpponentPokemonBattleStatus"].get("opponentPokemonType", [])]
    return []


def _combat_label(conditions):
    for c in conditions:
        if "withCombatType" in c:
            types = set(c["withCombatType"]["combatType"])
            if types & {"COMBAT_TYPE_DMAX", "COMBAT_TYPE_GMAX"}:
                return "raids or Max Battles"
            return "raids"
    return "battles"


def quest_text(quest):
    """A sentence built from the quest's own typed goal — never freehand prose."""
    goal = (quest.get("goals") or [{}])[0]
    target = goal.get("target", 0)
    conditions = goal.get("condition") or []
    qtype = quest.get("questType")
    types = _condition_types(conditions)
    type_str = "/".join(types) + "-type " if types else ""
    plural = "" if target == 1 else "s"
    if qtype == "QUEST_CATCH_POKEMON":
        return f"Catch {target} {type_str}Pokémon".replace("  ", " ")
    if qtype == "QUEST_FIGHT_POKEMON":
        return f"Defeat {target} {type_str}Pokémon in battle".replace("  ", " ")
    if qtype == "QUEST_COMPLETE_BATTLE":
        suffix = f" against {type_str}Pokémon" if type_str else ""
        return f"Win {target} {_combat_label(conditions)}{suffix}"
    if qtype == "QUEST_COMPLETE_RAID_BATTLE":
        return f"Win {target} raid{plural}"
    if qtype == "QUEST_USE_INCENSE":
        return f"Use {target} Incense"
    if qtype == "QUEST_LAND_THROW":
        return f"Land {target} Excellent throw{plural}"
    return quest.get("display", {}).get("title")  # still Game-Master text, never invented


def content_key(from_pid, b):
    payload = {k: v for k, v in b.items() if k in SPECIAL_KEYS or k == "evolution"}
    return json.dumps([from_pid, b.get("evolution"), payload], sort_keys=True)


def make_row(from_label, b, quests, all_ps, fams):
    evo_pid = b["evolution"]
    form = b.get("form")
    name, form_label, art = target_form(evo_pid, form)

    qt_id = None
    if b.get("questDisplay"):
        qt_id = b["questDisplay"][0].get("questRequirementTemplateId")
    quest = quests.get(qt_id) if qt_id else None
    quest_type = quest.get("questType") if quest else None

    conditions, cats = [], []

    for flag, text in (("onlyDaytime", "By day"), ("onlyNighttime", "By night"),
                        ("onlyFullMoon", "Full Moon event"),
                        ("onlyUpsideDown", "Hold phone upside-down"),
                        ("onlyDuskPeriod", "At dusk")):
        if b.get(flag):
            conditions.append(text)
            cats.append("event")

    km = b.get("kmBuddyDistanceRequirement")
    if km is not None:
        conditions.append(f"Buddy · {km:g} km walked")
        cats.append("buddy")
    elif quest_type == "QUEST_BUDDY_EVOLUTION_WALK":
        conditions.append(f"Buddy · {(quest['goals'][0]['target']):g} km walked")
        cats.append("buddy")
    elif b.get("mustBeBuddy"):
        conditions.append("Must be your buddy")
        cats.append("buddy")

    if quest_type == "QUEST_BUDDY_EARN_AFFECTION_POINTS":
        conditions.append(f"Earn {quest['goals'][0]['target']} Buddy Affection")
        cats.append("buddy")
    elif quest_type == "QUEST_BUDDY_FEED":
        t = quest["goals"][0]["target"]
        conditions.append(f"Feed your buddy {t} treat{'' if t == 1 else 's'}")
        cats.append("buddy")
    elif quest_type in ("QUEST_CATCH_POKEMON", "QUEST_FIGHT_POKEMON", "QUEST_COMPLETE_BATTLE",
                         "QUEST_COMPLETE_RAID_BATTLE", "QUEST_USE_INCENSE", "QUEST_LAND_THROW"):
        text = quest_text(quest)
        if text:
            conditions.append(text)
            cats.append("quest")

    lure = b.get("lureItemRequirement")
    if lure:
        conditions.append(LURE_ITEMS.get(lure, lure))
        cats.append("lure")

    item = b.get("evolutionItemRequirement")
    if item:
        label = EVO_ITEMS.get(item, item)
        cost = b.get("evolutionItemRequirementCost")
        if cost and cost > 1:
            label = f"{cost} {label}" if item == "ITEM_OTHER_EVOLUTION_STONE_A" else f"{label} ×{cost}"
        conditions.append(label)
        cats.append("item")

    gender = b.get("genderRequirement")
    if gender:
        conditions.append("Must be " + gender.lower())
        cats.append("gender")

    cats = sorted(set(cats), key=lambda c: CATEGORY_PRIORITY.index(c))
    ps = all_ps.get((evo_pid, form)) or all_ps.get((evo_pid, None))
    row = {
        "name": name,
        "from": from_label,
        "art": art,
        "conditions": conditions,
        "categories": cats,
        "candyCost": b.get("candyCost"),
    }
    if form_label:
        row["form"] = form_label
    if ps:
        row["types"] = gamemaster.types_of(ps)
    fam = fams.get(evo_pid) or []
    if len(fam) > 1:
        row["fam"] = [gamemaster.name_slug(x) for x in fam]
    return row


def all_pokemon_settings(gm):
    out = {}
    for e in gm:
        ps = e.get("data", {}).get("pokemonSettings")
        if ps:
            out[(ps.get("pokemonId"), ps.get("form"))] = ps
    return out


def build_rows(gm):
    sp_canon = gamemaster.species(gm)
    all_ps = all_pokemon_settings(gm)
    quests = quest_templates(gm)
    fams = gamemaster.families(gm)

    rows, seen, unclassified = [], set(), []

    def consider(from_pid, from_label, b):
        if "evolution" not in b or b["evolution"] == from_pid:
            return False
        if not (set(b) & SPECIAL_KEYS):
            return False
        key = content_key(from_pid, b)
        if key in seen:
            return False
        seen.add(key)
        rows.append(make_row(from_label, b, quests, all_ps, fams))
        return True

    for pid, ps in sp_canon.items():
        for b in ps.get("evolutionBranch") or []:
            consider(pid, default_name(pid), b)

    for (pid, form), ps in all_ps.items():
        if not isinstance(form, str):
            continue
        m = REGIONAL_RE.search(form)
        extra = EXTRA_SOURCE_FORMS.get((pid, form))
        if m:
            label = f"{REGIONAL_PREFIX[m.group(1)]} {default_name(pid)}"
        elif extra:
            label = extra
        else:
            # Not canonical and not an allowlisted alternate form. Costumes never carry their
            # own evolutionBranch (verified against the live Game Master), so this should stay
            # empty — a hit here is a new regional/alternate form worth a real allowlist entry.
            for b in ps.get("evolutionBranch") or []:
                if "evolution" in b and (set(b) & SPECIAL_KEYS) and b["evolution"] != pid \
                        and content_key(pid, b) not in seen:
                    unclassified.append((pid, form, b))
            continue
        for b in ps.get("evolutionBranch") or []:
            consider(pid, label, b)

    return rows, unclassified


def main():
    gm, (gm_sha, gm_date) = gamemaster.fetch()
    rows, unclassified = build_rows(gm)

    if unclassified:
        print(f"WARNING: {len(unclassified)} special evolutionBranch(es) on a form this "
              f"generator doesn't recognise — add to REGIONAL_RE/EXTRA_SOURCE_FORMS if real, "
              f"ignore if a costume. Excluded from the page:")
        for pid, form, b in unclassified:
            print(f"    {pid} ({form}) -> {b.get('evolution')}: {sorted(set(b) & SPECIAL_KEYS)}")

    if len(rows) < 50:
        raise RuntimeError(f"parsed only {len(rows)} special evolutions — Game Master shape changed?")

    exists = check_sprites([r["art"] for r in rows])
    broken = [(r["from"], r["name"], r["art"]) for r in rows if not exists[r["art"]]]
    if broken:
        raise RuntimeError(
            f"no sprite for: {broken}. Add/fix a FORM_OVERRIDE or NAME_OVERRIDE entry."
        )

    from collections import Counter
    print(f"parsed {len(rows)} special evolutions")
    print(f"  categories: {dict(Counter(c for r in rows for c in r['categories']))}")

    write_js(OUT, header(gm_sha, gm_date), {"EVOLUTIONS": rows})


def header(gm_sha, gm_date):
    return HEADER.replace("{GM}", f"{gm_sha} ({gm_date})")


HEADER = """/**
 * Every Pokemon GO evolution that needs more than plain candy.
 *
 * GENERATED — do not hand-edit. Regenerate with: python3 scripts/update_evolutions.py
 * Source: Game Master {GM} — the game's own evolutionBranch data. No Bulbapedia dependency:
 * every condition here (buddy distance, lure module, time of day, a research task, an
 * evolution item, a gender lock) is a structured field on the branch itself, read and
 * labelled from a fixed enum map — never scraped, never typed out by hand. See the
 * update-evolutions skill and the docstring in scripts/update_evolutions.py for the
 * canonical/regional/dedupe/tripwire algorithm.
 *
 * from         the Pokemon you need to have (its display name; a regional/alternate source
 *              form is prefixed, e.g. "Galarian Farfetch'd")
 * name/form    the evolved Pokemon's display name, plus a short form label when the target
 *              itself has more than one (Lycanroc's three times of day, Florges's five
 *              flower colors, Urshifu's two styles, Wormadam's three cloaks)
 * conditions   human-readable requirement strings, one per structured field present —
 *              NOT a sentence composed here; each is a fixed label keyed off the Game
 *              Master's own enum value or a quest's own typed goal
 * categories   Buddy / Time & events / Lure Module / Research task / Evolution item /
 *              Gender-locked — a branch can carry more than one; the page groups by the
 *              first (a presentation choice, not a game fact)
 * candyCost    the candy cost of the evolution itself, on top of whatever condition above
 * types        the EVOLVED form's own typing — note a regional/alternate target can differ
 *              from its base species (Hisuian Goodra is Steel/Dragon, not just Dragon)
 * fam          this Pokemon's evolution family, lowercase, for the page's "search the whole
 *              family" toggle — see the family-search skill. Absent when the species is its
 *              own whole family.
 *
 * Deliberately excluded: Zygarde's 10%->50%->Complete branches. The Game Master models that
 * as an evolutionBranch too, but it's a form change on the SAME catch (closer to a Mega
 * Level-up than a new species), so it's filtered out rather than shown as a confusing
 * "Zygarde evolves into Zygarde" card.
 */
"""

if __name__ == "__main__":
    main()
