/**
 * Every Pokemon GO evolution that needs more than plain candy.
 *
 * GENERATED — do not hand-edit. Regenerate with: python3 scripts/update_evolutions.py
 * Source: Game Master alexelgt/game_masters@36dcdf082f78 (2026-12-04) — the game's own evolutionBranch data. No Bulbapedia dependency:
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

const EVOLUTIONS = [
  {"name": "Bellossom", "from": "Gloom", "art": "bellossom", "conditions": ["Sun Stone"], "categories": ["item"], "candyCost": 100, "types": ["Grass"], "fam": ["bellossom", "gloom", "oddish", "vileplume"]},
  {"name": "Annihilape", "from": "Primeape", "art": "annihilape", "conditions": ["Defeat 30 Ghost/Psychic-type Pokémon in battle"], "categories": ["quest"], "candyCost": 100, "types": ["Fighting", "Ghost"], "fam": ["annihilape", "mankey", "primeape"]},
  {"name": "Politoed", "from": "Poliwhirl", "art": "politoed", "conditions": ["King's Rock"], "categories": ["item"], "candyCost": 100, "types": ["Water"], "fam": ["politoed", "poliwag", "poliwhirl", "poliwrath"]},
  {"name": "Slowking", "from": "Slowpoke", "art": "slowking", "conditions": ["King's Rock"], "categories": ["item"], "candyCost": 50, "types": ["Water", "Psychic"], "fam": ["slowbro", "slowking", "slowpoke"]},
  {"name": "Magnezone", "from": "Magneton", "art": "magnezone", "conditions": ["Magnetic Lure Module"], "categories": ["lure"], "candyCost": 100, "types": ["Electric", "Steel"], "fam": ["magnemite", "magneton", "magnezone"]},
  {"name": "Steelix", "from": "Onix", "art": "steelix", "conditions": ["Metal Coat"], "categories": ["item"], "candyCost": 50, "types": ["Steel", "Ground"], "fam": ["onix", "steelix"]},
  {"name": "Lickilicky", "from": "Lickitung", "art": "lickilicky", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Normal"], "fam": ["lickilicky", "lickitung"]},
  {"name": "Rhyperior", "from": "Rhydon", "art": "rhyperior", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Ground", "Rock"], "fam": ["rhydon", "rhyhorn", "rhyperior"]},
  {"name": "Tangrowth", "from": "Tangela", "art": "tangrowth", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Grass"], "fam": ["tangela", "tangrowth"]},
  {"name": "Kingdra", "from": "Seadra", "art": "kingdra", "conditions": ["Dragon Scale"], "categories": ["item"], "candyCost": 100, "types": ["Water", "Dragon"], "fam": ["horsea", "kingdra", "seadra"]},
  {"name": "Scizor", "from": "Scyther", "art": "scizor", "conditions": ["Metal Coat"], "categories": ["item"], "candyCost": 50, "types": ["Bug", "Steel"], "fam": ["kleavor", "scizor", "scyther"]},
  {"name": "Electivire", "from": "Electabuzz", "art": "electivire", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Electric"], "fam": ["electabuzz", "electivire", "elekid"]},
  {"name": "Magmortar", "from": "Magmar", "art": "magmortar", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Fire"], "fam": ["magby", "magmar", "magmortar"]},
  {"name": "Espeon", "from": "Eevee", "art": "espeon", "conditions": ["By day", "Buddy · 10 km walked"], "categories": ["event", "buddy"], "candyCost": 25, "types": ["Psychic"], "fam": ["eevee", "espeon", "flareon", "glaceon", "jolteon", "leafeon", "sylveon", "umbreon", "vaporeon"]},
  {"name": "Umbreon", "from": "Eevee", "art": "umbreon", "conditions": ["By night", "Buddy · 10 km walked"], "categories": ["event", "buddy"], "candyCost": 25, "types": ["Dark"], "fam": ["eevee", "espeon", "flareon", "glaceon", "jolteon", "leafeon", "sylveon", "umbreon", "vaporeon"]},
  {"name": "Leafeon", "from": "Eevee", "art": "leafeon", "conditions": ["Mossy Lure Module"], "categories": ["lure"], "candyCost": 25, "types": ["Grass"], "fam": ["eevee", "espeon", "flareon", "glaceon", "jolteon", "leafeon", "sylveon", "umbreon", "vaporeon"]},
  {"name": "Glaceon", "from": "Eevee", "art": "glaceon", "conditions": ["Glacial Lure Module"], "categories": ["lure"], "candyCost": 25, "types": ["Ice"], "fam": ["eevee", "espeon", "flareon", "glaceon", "jolteon", "leafeon", "sylveon", "umbreon", "vaporeon"]},
  {"name": "Sylveon", "from": "Eevee", "art": "sylveon", "conditions": ["Earn 70 Buddy Affection"], "categories": ["buddy"], "candyCost": 25, "types": ["Fairy"], "fam": ["eevee", "espeon", "flareon", "glaceon", "jolteon", "leafeon", "sylveon", "umbreon", "vaporeon"]},
  {"name": "Porygon2", "from": "Porygon", "art": "porygon2", "conditions": ["Up-Grade"], "categories": ["item"], "candyCost": 25, "types": ["Normal"], "fam": ["porygon", "porygon2", "porygon-z"]},
  {"name": "Togekiss", "from": "Togetic", "art": "togekiss", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Fairy", "Flying"], "fam": ["togekiss", "togepi", "togetic"]},
  {"name": "Ambipom", "from": "Aipom", "art": "ambipom", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Normal"], "fam": ["aipom", "ambipom"]},
  {"name": "Sunflora", "from": "Sunkern", "art": "sunflora", "conditions": ["Sun Stone"], "categories": ["item"], "candyCost": 50, "types": ["Grass"], "fam": ["sunflora", "sunkern"]},
  {"name": "Yanmega", "from": "Yanma", "art": "yanmega", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Bug", "Flying"], "fam": ["yanma", "yanmega"]},
  {"name": "Honchkrow", "from": "Murkrow", "art": "honchkrow", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Dark", "Flying"], "fam": ["honchkrow", "murkrow"]},
  {"name": "Mismagius", "from": "Misdreavus", "art": "mismagius", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Ghost"], "fam": ["misdreavus", "mismagius"]},
  {"name": "Gliscor", "from": "Gligar", "art": "gliscor", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Ground", "Flying"], "fam": ["gligar", "gliscor"]},
  {"name": "Weavile", "from": "Sneasel", "art": "weavile", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Dark", "Ice"], "fam": ["sneasel", "sneasler", "weavile"]},
  {"name": "Ursaluna", "from": "Ursaring", "art": "ursaluna", "conditions": ["Full Moon event"], "categories": ["event"], "candyCost": 100, "types": ["Ground", "Normal"], "fam": ["teddiursa", "ursaluna", "ursaring"]},
  {"name": "Mamoswine", "from": "Piloswine", "art": "mamoswine", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Ice", "Ground"], "fam": ["mamoswine", "piloswine", "swinub"]},
  {"name": "Porygon-Z", "from": "Porygon2", "art": "porygon-z", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Normal"], "fam": ["porygon", "porygon2", "porygon-z"]},
  {"name": "Gallade", "from": "Kirlia", "art": "gallade", "conditions": ["Sinnoh Stone", "Must be male"], "categories": ["item", "gender"], "candyCost": 100, "types": ["Psychic", "Fighting"], "fam": ["gallade", "gardevoir", "kirlia", "ralts"]},
  {"name": "Probopass", "from": "Nosepass", "art": "probopass", "conditions": ["Magnetic Lure Module"], "categories": ["lure"], "candyCost": 50, "types": ["Rock", "Steel"], "fam": ["nosepass", "probopass"]},
  {"name": "Roserade", "from": "Roselia", "art": "roserade", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Grass", "Poison"], "fam": ["budew", "roselia", "roserade"]},
  {"name": "Milotic", "from": "Feebas", "art": "milotic", "conditions": ["Buddy · 20 km walked"], "categories": ["buddy"], "candyCost": 100, "types": ["Water"], "fam": ["feebas", "milotic"]},
  {"name": "Dusknoir", "from": "Dusclops", "art": "dusknoir", "conditions": ["Sinnoh Stone"], "categories": ["item"], "candyCost": 100, "types": ["Ghost"], "fam": ["dusclops", "dusknoir", "duskull"]},
  {"name": "Froslass", "from": "Snorunt", "art": "froslass", "conditions": ["Sinnoh Stone", "Must be female"], "categories": ["item", "gender"], "candyCost": 100, "types": ["Ice", "Ghost"], "fam": ["froslass", "glalie", "snorunt"]},
  {"name": "Wormadam", "from": "Burmy", "art": "wormadam-plant", "conditions": ["Must be female"], "categories": ["gender"], "candyCost": 50, "form": "Plant Cloak", "types": ["Bug", "Grass"], "fam": ["burmy", "mothim", "wormadam"]},
  {"name": "Mothim", "from": "Burmy", "art": "mothim", "conditions": ["Must be male"], "categories": ["gender"], "candyCost": 50, "types": ["Bug", "Flying"], "fam": ["burmy", "mothim", "wormadam"]},
  {"name": "Vespiquen", "from": "Combee", "art": "vespiquen", "conditions": ["Must be female"], "categories": ["gender"], "candyCost": 50, "types": ["Bug", "Flying"], "fam": ["combee", "vespiquen"]},
  {"name": "Sudowoodo", "from": "Bonsly", "art": "sudowoodo", "conditions": ["Buddy · 15 km walked"], "categories": ["buddy"], "candyCost": 50, "types": ["Rock"], "fam": ["bonsly", "sudowoodo"]},
  {"name": "Mr. Mime", "from": "Mime Jr.", "art": "mr-mime", "conditions": ["Buddy · 15 km walked"], "categories": ["buddy"], "candyCost": 50, "types": ["Psychic", "Fairy"], "fam": ["mime-jr", "mr-mime", "mr-rime"]},
  {"name": "Chansey", "from": "Happiny", "art": "chansey", "conditions": ["Buddy · 15 km walked"], "categories": ["buddy"], "candyCost": 25, "types": ["Normal"], "fam": ["blissey", "chansey", "happiny"]},
  {"name": "Simisage", "from": "Pansage", "art": "simisage", "conditions": ["Unova Stone"], "categories": ["item"], "candyCost": 50, "types": ["Grass"], "fam": ["pansage", "simisage"]},
  {"name": "Simisear", "from": "Pansear", "art": "simisear", "conditions": ["Unova Stone"], "categories": ["item"], "candyCost": 50, "types": ["Fire"], "fam": ["pansear", "simisear"]},
  {"name": "Simipour", "from": "Panpour", "art": "simipour", "conditions": ["Unova Stone"], "categories": ["item"], "candyCost": 50, "types": ["Water"], "fam": ["panpour", "simipour"]},
  {"name": "Musharna", "from": "Munna", "art": "musharna", "conditions": ["Unova Stone"], "categories": ["item"], "candyCost": 50, "types": ["Psychic"], "fam": ["munna", "musharna"]},
  {"name": "Swoobat", "from": "Woobat", "art": "swoobat", "conditions": ["Buddy · 1 km walked"], "categories": ["buddy"], "candyCost": 50, "types": ["Psychic", "Flying"], "fam": ["swoobat", "woobat"]},
  {"name": "Whimsicott", "from": "Cottonee", "art": "whimsicott", "conditions": ["Sun Stone"], "categories": ["item"], "candyCost": 50, "types": ["Grass", "Fairy"], "fam": ["cottonee", "whimsicott"]},
  {"name": "Lilligant", "from": "Petilil", "art": "lilligant", "conditions": ["Sun Stone"], "categories": ["item"], "candyCost": 50, "types": ["Grass"], "fam": ["lilligant", "petilil"]},
  {"name": "Cinccino", "from": "Minccino", "art": "cinccino", "conditions": ["Unova Stone"], "categories": ["item"], "candyCost": 50, "types": ["Normal"], "fam": ["cinccino", "minccino"]},
  {"name": "Eelektross", "from": "Eelektrik", "art": "eelektross", "conditions": ["Unova Stone"], "categories": ["item"], "candyCost": 100, "types": ["Electric"], "fam": ["eelektrik", "eelektross", "tynamo"]},
  {"name": "Chandelure", "from": "Lampent", "art": "chandelure", "conditions": ["Unova Stone"], "categories": ["item"], "candyCost": 100, "types": ["Ghost", "Fire"], "fam": ["chandelure", "lampent", "litwick"]},
  {"name": "Kingambit", "from": "Bisharp", "art": "kingambit", "conditions": ["Win 15 raids against Dark/Steel-type Pokémon"], "categories": ["quest"], "candyCost": 100, "types": ["Dark", "Steel"], "fam": ["bisharp", "kingambit", "pawniard"]},
  {"name": "Pyroar", "from": "Litleo", "art": "pyroar", "conditions": ["Must be male"], "categories": ["gender"], "candyCost": 50, "types": ["Fire", "Normal"], "fam": ["litleo", "pyroar"]},
  {"name": "Pyroar", "from": "Litleo", "art": "pyroar-f", "conditions": ["Must be female"], "categories": ["gender"], "candyCost": 50, "form": "Female", "types": ["Fire", "Normal"], "fam": ["litleo", "pyroar"]},
  {"name": "Florges", "from": "Floette", "art": "florges-red", "conditions": ["Earn 20 Buddy Affection"], "categories": ["buddy"], "candyCost": 100, "form": "Red Flower", "types": ["Fairy"], "fam": ["flabebe", "floette", "florges"]},
  {"name": "Pangoro", "from": "Pancham", "art": "pangoro", "conditions": ["Catch 32 Dark-type Pokémon"], "categories": ["quest"], "candyCost": 50, "types": ["Fighting", "Dark"], "fam": ["pancham", "pangoro"]},
  {"name": "Meowstic", "from": "Espurr", "art": "meowstic", "conditions": ["Must be male"], "categories": ["gender"], "candyCost": 50, "types": ["Psychic"], "fam": ["espurr", "meowstic"]},
  {"name": "Meowstic", "from": "Espurr", "art": "meowstic-female", "conditions": ["Must be female"], "categories": ["gender"], "candyCost": 50, "form": "Female", "types": ["Psychic"], "fam": ["espurr", "meowstic"]},
  {"name": "Aromatisse", "from": "Spritzee", "art": "aromatisse", "conditions": ["Use 1 Incense"], "categories": ["quest"], "candyCost": 50, "types": ["Fairy"], "fam": ["aromatisse", "spritzee"]},
  {"name": "Slurpuff", "from": "Swirlix", "art": "slurpuff", "conditions": ["Feed your buddy 25 treats"], "categories": ["buddy"], "candyCost": 50, "types": ["Fairy"], "fam": ["slurpuff", "swirlix"]},
  {"name": "Malamar", "from": "Inkay", "art": "malamar", "conditions": ["Hold phone upside-down"], "categories": ["event"], "candyCost": 50, "types": ["Dark", "Psychic"], "fam": ["inkay", "malamar"]},
  {"name": "Heliolisk", "from": "Helioptile", "art": "heliolisk", "conditions": ["Sun Stone"], "categories": ["item"], "candyCost": 50, "types": ["Electric", "Normal"], "fam": ["heliolisk", "helioptile"]},
  {"name": "Tyrantrum", "from": "Tyrunt", "art": "tyrantrum", "conditions": ["By day"], "categories": ["event"], "candyCost": 50, "types": ["Rock", "Dragon"], "fam": ["tyrantrum", "tyrunt"]},
  {"name": "Aurorus", "from": "Amaura", "art": "aurorus", "conditions": ["By night"], "categories": ["event"], "candyCost": 50, "types": ["Rock", "Ice"], "fam": ["amaura", "aurorus"]},
  {"name": "Goodra", "from": "Sliggoo", "art": "goodra", "conditions": ["Rainy Lure Module"], "categories": ["lure"], "candyCost": 100, "types": ["Dragon"], "fam": ["goodra", "goomy", "sliggoo"]},
  {"name": "Gumshoos", "from": "Yungoos", "art": "gumshoos", "conditions": ["By day"], "categories": ["event"], "candyCost": 50, "types": ["Normal"], "fam": ["gumshoos", "yungoos"]},
  {"name": "Vikavolt", "from": "Charjabug", "art": "vikavolt", "conditions": ["Magnetic Lure Module"], "categories": ["lure"], "candyCost": 100, "types": ["Bug", "Electric"], "fam": ["charjabug", "grubbin", "vikavolt"]},
  {"name": "Crabominable", "from": "Crabrawler", "art": "crabominable", "conditions": ["Glacial Lure Module"], "categories": ["lure"], "candyCost": 50, "types": ["Fighting", "Ice"], "fam": ["crabominable", "crabrawler"]},
  {"name": "Lycanroc", "from": "Rockruff", "art": "lycanroc-midday", "conditions": ["By day"], "categories": ["event"], "candyCost": 50, "form": "Midday Form", "types": ["Rock"], "fam": ["lycanroc", "rockruff"]},
  {"name": "Lycanroc", "from": "Rockruff", "art": "lycanroc-midnight", "conditions": ["By night"], "categories": ["event"], "candyCost": 50, "form": "Midnight Form", "types": ["Rock"], "fam": ["lycanroc", "rockruff"]},
  {"name": "Lurantis", "from": "Fomantis", "art": "lurantis", "conditions": ["By day"], "categories": ["event"], "candyCost": 50, "types": ["Grass"], "fam": ["fomantis", "lurantis"]},
  {"name": "Salazzle", "from": "Salandit", "art": "salazzle", "conditions": ["Must be female"], "categories": ["gender"], "candyCost": 50, "types": ["Poison", "Fire"], "fam": ["salandit", "salazzle"]},
  {"name": "Silvally", "from": "Type: Null", "art": "silvally", "conditions": ["Earn 20 Buddy Affection"], "categories": ["buddy"], "candyCost": 50, "types": ["Normal"], "fam": ["silvally", "type-null"]},
  {"name": "Solgaleo", "from": "Cosmoem", "art": "solgaleo", "conditions": ["By day"], "categories": ["event"], "candyCost": 100, "types": ["Psychic", "Steel"], "fam": ["cosmoem", "cosmog", "lunala", "solgaleo"]},
  {"name": "Lunala", "from": "Cosmoem", "art": "lunala", "conditions": ["By night"], "categories": ["event"], "candyCost": 100, "types": ["Psychic", "Ghost"], "fam": ["cosmoem", "cosmog", "lunala", "solgaleo"]},
  {"name": "Naganadel", "from": "Poipole", "art": "naganadel", "conditions": ["Catch 20 Dragon-type Pokémon"], "categories": ["quest"], "candyCost": 200, "types": ["Poison", "Dragon"], "fam": ["naganadel", "poipole"]},
  {"name": "Appletun", "from": "Applin", "art": "appletun", "conditions": ["Sweet Apple ×20"], "categories": ["item"], "candyCost": 200, "types": ["Grass", "Dragon"], "fam": ["appletun", "applin", "dipplin", "flapple", "hydrapple"]},
  {"name": "Flapple", "from": "Applin", "art": "flapple", "conditions": ["Tart Apple ×20"], "categories": ["item"], "candyCost": 200, "types": ["Grass", "Dragon"], "fam": ["appletun", "applin", "dipplin", "flapple", "hydrapple"]},
  {"name": "Dipplin", "from": "Applin", "art": "dipplin", "conditions": ["Syrupy Apple ×20"], "categories": ["item"], "candyCost": 200, "types": ["Grass", "Dragon"], "fam": ["appletun", "applin", "dipplin", "flapple", "hydrapple"]},
  {"name": "Frosmoth", "from": "Snom", "art": "frosmoth", "conditions": ["By night", "Earn 10 Buddy Affection"], "categories": ["event", "buddy"], "candyCost": 400, "types": ["Ice", "Bug"], "fam": ["frosmoth", "snom"]},
  {"name": "Urshifu", "from": "Kubfu", "art": "urshifu-single-strike", "conditions": ["Win 30 raids or Max Battles against Dark-type Pokémon"], "categories": ["quest"], "candyCost": 200, "form": "Single Strike Style", "types": ["Fighting", "Dark"], "fam": ["kubfu", "urshifu"]},
  {"name": "Urshifu", "from": "Kubfu", "art": "urshifu-rapid-strike", "conditions": ["Win 30 raids or Max Battles against Water-type Pokémon"], "categories": ["quest"], "candyCost": 200, "form": "Rapid Strike Style", "types": ["Fighting", "Water"], "fam": ["kubfu", "urshifu"]},
  {"name": "Oinkologne", "from": "Lechonk", "art": "oinkologne", "conditions": ["Must be male"], "categories": ["gender"], "candyCost": 50, "types": ["Normal"], "fam": ["lechonk", "oinkologne"]},
  {"name": "Oinkologne", "from": "Lechonk", "art": "oinkologne-female", "conditions": ["Must be female"], "categories": ["gender"], "candyCost": 50, "form": "Female", "types": ["Normal"], "fam": ["lechonk", "oinkologne"]},
  {"name": "Pawmot", "from": "Pawmo", "art": "pawmot", "conditions": ["Buddy · 25 km walked"], "categories": ["buddy"], "candyCost": 100, "types": ["Electric", "Fighting"], "fam": ["pawmi", "pawmo", "pawmot"]},
  {"name": "Armarouge", "from": "Charcadet", "art": "armarouge", "conditions": ["Defeat 30 Psychic-type Pokémon in battle"], "categories": ["quest"], "candyCost": 50, "types": ["Fire", "Psychic"], "fam": ["armarouge", "ceruledge", "charcadet"]},
  {"name": "Ceruledge", "from": "Charcadet", "art": "ceruledge", "conditions": ["Defeat 30 Ghost-type Pokémon in battle"], "categories": ["quest"], "candyCost": 50, "types": ["Fire", "Ghost"], "fam": ["armarouge", "ceruledge", "charcadet"]},
  {"name": "Brambleghast", "from": "Bramblin", "art": "brambleghast", "conditions": ["Buddy · 20 km walked"], "categories": ["buddy"], "candyCost": 50, "types": ["Grass", "Ghost"], "fam": ["brambleghast", "bramblin"]},
  {"name": "Gholdengo", "from": "Gimmighoul", "art": "gholdengo", "conditions": ["999 Gimmighoul Coins"], "categories": ["item"], "candyCost": null, "types": ["Steel", "Ghost"], "fam": ["gholdengo", "gimmighoul"]},
  {"name": "Hydrapple", "from": "Dipplin", "art": "hydrapple", "conditions": ["Catch 7 Dragon-type Pokémon"], "categories": ["quest"], "candyCost": 400, "types": ["Grass", "Dragon"], "fam": ["appletun", "applin", "dipplin", "flapple", "hydrapple"]},
  {"name": "Galarian Slowbro", "from": "Galarian Slowpoke", "art": "slowbro-galarian", "conditions": ["Catch 30 Poison-type Pokémon"], "categories": ["quest"], "candyCost": 50, "types": ["Poison", "Psychic"], "fam": ["slowbro", "slowking", "slowpoke"]},
  {"name": "Galarian Slowking", "from": "Galarian Slowpoke", "art": "slowking-galarian", "conditions": ["Catch 30 Psychic-type Pokémon"], "categories": ["quest"], "candyCost": 50, "types": ["Poison", "Psychic"], "fam": ["slowbro", "slowking", "slowpoke"]},
  {"name": "Sirfetch'd", "from": "Galarian Farfetch'd", "art": "sirfetchd", "conditions": ["Land 10 Excellent throws"], "categories": ["quest"], "candyCost": 50, "types": ["Fighting"], "fam": ["farfetchd", "sirfetchd"]},
  {"name": "Overqwil", "from": "Hisuian Qwilfish", "art": "overqwil", "conditions": ["Win 10 raids"], "categories": ["quest"], "candyCost": 50, "types": ["Dark", "Poison"], "fam": ["overqwil", "qwilfish"]},
  {"name": "Sneasler", "from": "Hisuian Sneasel", "art": "sneasler", "conditions": ["By day", "Buddy · 7 km walked"], "categories": ["event", "buddy"], "candyCost": 100, "types": ["Fighting", "Poison"], "fam": ["sneasel", "sneasler", "weavile"]},
  {"name": "Runerigus", "from": "Galarian Yamask", "art": "runerigus", "conditions": ["Win 10 raids"], "categories": ["quest"], "candyCost": 50, "types": ["Ground", "Ghost"], "fam": ["cofagrigus", "runerigus", "yamask"]},
  {"name": "Lycanroc", "from": "Rockruff", "art": "lycanroc-dusk", "conditions": ["At dusk"], "categories": ["event"], "candyCost": 50, "form": "Dusk Form", "types": ["Rock"], "fam": ["lycanroc", "rockruff"]}
];
