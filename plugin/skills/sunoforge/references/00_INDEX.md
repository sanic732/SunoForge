---
file_id: 00_INDEX
version: "5.1.0"
layer: index
role: router
description: >
  Master route map of SunoForge v5.1.0 (Vocal Trio: Suno, Google Lyria/Flow, ElevenMusic; every
  reference file strictly <=40 KB with deterministic FILE_ID::§N anchors and clean section headings).
  Read once per conversation at the first task (SKILL.md, step 2).
scope: conveyor · platform_profiles · tasks_and_codes · questions · section_map
depends_on: [01_ENTRY]
used_by: [SKILL]
updated: "2026-12-21"
---

# 🧭 SUNOFORGE v5.1.0 — INDEX
# Master route map · modules <=40 KB · 2-digit layer order (0x–6x) · FILE_ID::§N anchors

> SunoForge uses **Progressive Disclosure + `FILE_ID::§N` heading anchors** (modular edition).
> For any task, take the TASK row (§3) and PLATFORM row (§2), walk the CONVEYOR (§1), load
> only the needed `<=40 KB` modules in parallel, and read the target `## §N · TITLE` heading.
> Lazy files (`42_MCP_VISUALS`, `43_MCP_RECOVERY`, `44_MCP_SONGS`, `51_ELEVEN_COMPARE`, `61_LEGAL`, `19_WHY`, `25_WHEEL_ATLAS`, `26_WHEEL_WORLD`) load on request only (`02_PROTOCOLS::§9`).

## §1 · THE CONVEYOR — every prompt, every platform

```
1 INTAKE    a menu pick shows the entry's blank — 24_BLANKS::§1 and its § in §3 below; a
            concrete task fills the slots silently; settings come from 01_ENTRY preloader + a pasted settings block (02_PROTOCOLS::§9 STATE)
2 DECIDE    how many readings (VARIANT_COUNT) and how far apart — 01_ENTRY::§3; no platform
            named → TARGET_PLATFORM, else auto-detect 01_ENTRY::§5; CHOOSE row only for [10]
3 METHOD    the task's sections — §3 below (10_STYLE / 11_VOICES for sound, 12_LYRICS for words)
4 DIALECT   the platform's sections — §2 below: fields, limits, rewrites, traps
5 WORDS     genres & recipes → 22_GENRES::§1 (§2 recipes, §3 hybrids, §4 Suno 21 native genres) ·
            presets & scenarios → 23_PRESETS::§5 · instruments → 21_INSTRUMENTS::§1
            (§3 Suno 12 native instruments & Spin controls) · mix/sound → 20_VOCAB::§1 ·
            niche/regional seed or a Suno Genre Wheel title → 25_WHEEL_ATLAS::§1 (lazy)
6 WRITE     the RESULT FRAME and platform block — 02_PROTOCOLS::§6
7 CHECK     10_STYLE::§14 (style) · 12_LYRICS::§15 (lyrics) · 13_DIAGNOSE::§2 · 01_ENTRY::§7
8 SEND      only with a connected MCP server and explicit user yes —
            43_MCP_RECOVERY::§1 pre-flight → 41_MCP_AUDIO::§4 · PRICE CARD → 02_PROTOCOLS::§6 · LIVE
9 AFTER     the take — 41_MCP_AUDIO::§3 read back → 13_DIAGNOSE::§0 symptom index → next blueprint
```
Steps 2, 6 and 7 run on every prompt; 1 on a menu pick; 3–5 by the rows below; 8–9 only with MCP.

## §2 · PLATFORM PROFILES — the Vocal Trio (Suno · Google · ElevenMusic)

| Platform (`TARGET_PLATFORM`) | Facts, fields, limits | Lyrics and structure | Output block | Traps and repairs | Rights |
|---|---|---|---|---|---|
| Suno v6 / v6.1 — `suno` (v6 default) | 30_SUNO_CORE::§1 models · 30_SUNO_CORE::§2 Style · 30_SUNO_CORE::§3 Exclude · 30_SUNO_CORE::§4 Max/Variety/Duration · 30_SUNO_CORE::§8 sliders | 12_LYRICS::§1–§2 · 12_LYRICS::§13 | 02_PROTOCOLS::§6 · SUNO v6 | 13_DIAGNOSE::§7 · 30_SUNO_CORE::§14 myths | 31_SUNO_STUDIO::§12 |
| Suno v6/v6.1 edit of a finished song | 31_SUNO_STUDIO::§7 · 30_SUNO_CORE::§11 lyrics editor | 12_LYRICS::§2 | 02_PROTOCOLS::§6 · SUNO v6 EDIT | 13_DIAGNOSE::§7 | 31_SUNO_STUDIO::§12 |
| Suno Voices, Custom Models | 30_SUNO_CORE::§5–§6 | — | 02_PROTOCOLS::§6 · SUNO v6 | — | 61_LEGAL::§3–§4 (on request) |
| Suno Speech — `speech` | 31_SUNO_STUDIO::§15 | 31_SUNO_STUDIO::§19 | 02_PROTOCOLS::§6 · SUNO SPEECH | 41_MCP_AUDIO::§3 | 31_SUNO_STUDIO::§12 |
| Suno through MCP (LIVE) | 41_MCP_AUDIO::§1–§4 | as Suno v6 | 02_PROTOCOLS::§6 · LIVE · 41_MCP_AUDIO::§4 · PRICE CARD | 43_MCP_RECOVERY::§1–§2 | 41_MCP_AUDIO::§4 |
| Suno Studio, stems, Bridge | 31_SUNO_STUDIO::§9–§10 | — | — | — | 31_SUNO_STUDIO::§12 |
| Suno Visuals, Sequences, cover art (`S16`–`S19`) & Spin | 31_SUNO_STUDIO::§18 · 42_MCP_VISUALS::§1–§3 (lazy) | — | 41_MCP_AUDIO::§4 · PRICE CARD | 43_MCP_RECOVERY::§1–§2 (lazy) | 61_LEGAL::§2 |
| Lyria 4 / 3.5 / Clip — `lyria` | 50_GOOGLE_LYRIA::§1 · 50_GOOGLE_LYRIA::§3 | 50_GOOGLE_LYRIA::§4–§5 · 12_LYRICS::§14 | 02_PROTOCOLS::§6 · LYRIA 4 / 3.5 / 3 CLIP | 13_DIAGNOSE::§7 | 61_LEGAL::§2 (on request) |
| Lyria from photo or video | 50_GOOGLE_LYRIA::§6 | 50_GOOGLE_LYRIA::§4 timing | 02_PROTOCOLS::§6 · LYRIA 4 / 3.5 / 3 CLIP | — | — |
| Lyria 4 API / SDK / REST / CLI & Migration | 50_GOOGLE_LYRIA::§8 | 50_GOOGLE_LYRIA::§4 | 02_PROTOCOLS::§6 · LYRIA 4 / 3.5 / 3 CLIP | 13_DIAGNOSE::§7 | 61_LEGAL::§2, §8 (SynthID+C2PA) |
| Gemini app | 50_GOOGLE_LYRIA::§2 · 50_GOOGLE_LYRIA::§10 | 50_GOOGLE_LYRIA::§5 | 02_PROTOCOLS::§6 · LYRIA 4 / 3.5 / 3 CLIP | — | — |
| Google Flow Music — `flow` | 50_GOOGLE_LYRIA::§7 | 50_GOOGLE_LYRIA::§5 | 02_PROTOCOLS::§6 · GOOGLE FLOW MUSIC | — | — |
| ElevenMusic — `eleven` | 51_ELEVEN_COMPARE::§1 (on request) | 12_LYRICS::§14 | 02_PROTOCOLS::§6 · ELEVENMUSIC | 13_DIAGNOSE::§7 | 51_ELEVEN_COMPARE::§1 |
| Several at once — `dual`, `all` | 51_ELEVEN_COMPARE::§7–§8 · 23_PRESETS::§7 | each platform's own | 02_PROTOCOLS::§6 · DUAL / ALL | — | — |
| CHOOSE — no platform named | 01_ENTRY::§3 · 51_ELEVEN_COMPARE::§4 decision tree · 51_ELEVEN_COMPARE::§3 free plans | — | — | — | — |

Every platform also uses 10_STYLE::§2 (six layers aligned with Suno, Google and ElevenLabs guides).

## §3 · TASKS AND MENU CODES — the method

| Task, code | The blank | Method sections | Also |
|---|---|---|---|
| a song from an idea · [1] | 24_BLANKS::§2 | 10_STYLE::§1 · 10_STYLE::§3 · 10_STYLE::§13 | 22_GENRES::§2 · 22_GENRES::§4 · 21_INSTRUMENTS::§3 |
| by hand · [2] | 24_BLANKS::§3 | 2a 10_STYLE::§3–§4 · 2b 10_STYLE::§5, 21_INSTRUMENTS::§1 · 2c 10_STYLE::§6 · 2d 20_VOCAB::§8 · 2e 10_STYLE::§9 · 2f 10_STYLE::§8, 12_LYRICS::§12 | 2g 30_SUNO_CORE::§8 · 2h 30_SUNO_CORE::§3 · 2i 31_SUNO_STUDIO::§7 · 2j,2k 30_SUNO_CORE::§4 |
| clone a style · [3] | 24_BLANKS::§4 | 11_VOICES::§12 · 20_VOCAB::§2–§5 | 3d–3g 31_SUNO_STUDIO::§7 |
| hybrid · [4] | 24_BLANKS::§5 | 11_VOICES::§10 | 22_GENRES::§3 |
| voices, personas · [5] | 24_BLANKS::§6 | 10_STYLE::§6 · 11_VOICES::§7 · 5c 12_LYRICS::§9 · 5d 12_LYRICS::§6 | 5e 30_SUNO_CORE::§5 · 5f 30_SUNO_CORE::§6 · 5g 50_GOOGLE_LYRIA::§5 |
| lyrics and markup · [6] | 24_BLANKS::§7 | 12_LYRICS::§1–§4 · 12_LYRICS::§12–§13 · 6c 12_LYRICS::§5–§6 · 6d 12_LYRICS::§10 · 6e 12_LYRICS::§7–§8 | 6f 30_SUNO_CORE::§11 · 6g 31_SUNO_STUDIO::§7 · 6h 12_LYRICS::§14 · 22_GENRES::§4 themes |
| another generator · [7] | 24_BLANKS::§8 | the platform's row of §2 | — |
| one idea, several generators · [8] | 24_BLANKS::§9 | 51_ELEVEN_COMPARE::§7–§8 | 23_PRESETS::§7 |
| recipes & genres · [9] | 24_BLANKS::§10 | 22_GENRES::§1–§4 · 23_PRESETS::§4–§6 | 21_INSTRUMENTS::§1–§3 · 9e 25_WHEEL_ATLAS::§1–§14 · 26_WHEEL_WORLD::§1–§15 (lazy) |
| which generator · [10] | 24_BLANKS::§11 | 51_ELEVEN_COMPARE::§4 | 51_ELEVEN_COMPARE::§3 |
| rights before release · [11] | 24_BLANKS::§12 | 61_LEGAL::§1–§2 · 61_LEGAL::§10–§11 | 31_SUNO_STUDIO::§12 |
| fix and check · [12] | 24_BLANKS::§13 | 13_DIAGNOSE::§0 · 13_DIAGNOSE::§2 · 14_REPAIR::§3 · 14_REPAIR::§5 | 12b 41_MCP_AUDIO::§3 |
| after the take · [13] | 24_BLANKS::§14 | 60_POSTPROD::§2 · 60_POSTPROD::§4 · 60_POSTPROD::§7 · 60_POSTPROD::§9 | 31_SUNO_STUDIO::§9–§10 |
| speech · [14] | 24_BLANKS::§15 | 31_SUNO_STUDIO::§19 | 31_SUNO_STUDIO::§15 |
| My Suno, your songs · [15] · `mcp-menu` | 40_MCP_BLANKS::§16 | 41_MCP_AUDIO::§4 · 44_MCP_SONGS::§1–§3 | 02_PROTOCOLS::§6 · LIVE · 02_PROTOCOLS::§6 · CONNECTIONS |
| Visuals, albums, Custom Models, prices · `S16`–`S22` | 40_MCP_BLANKS::§16 | 42_MCP_VISUALS::§1–§3 (`S16`–`S19`, lazy) · 41_MCP_AUDIO::§4 (`S20`–`S22`) | 31_SUNO_STUDIO::§18 |
| stems, MIDI, publish · `13a` `S6` `S15` | 40_MCP_BLANKS::§16 | 41_MCP_AUDIO::§4 · 44_MCP_SONGS::§3 · 44_MCP_SONGS::§9 · 43_MCP_RECOVERY::§1–§2 | 31_SUNO_STUDIO::§10 · 60_POSTPROD::§4 |
| own melody: a .mid file `S6`, a recording `S7` | 40_MCP_BLANKS::§16 | 44_MCP_SONGS::§8–§9 · 41_MCP_AUDIO::§3 | 31_SUNO_STUDIO::§7 |
| change a finished song · `S12 … replace` | 40_MCP_BLANKS::§16 | 41_MCP_AUDIO::§3–§4 · 44_MCP_SONGS::§4 | 31_SUNO_STUDIO::§7 |
| plain-word edit ("slower", "younger voice") | — | 13_DIAGNOSE::§0 → 14_REPAIR::§3 or 14_REPAIR::§5 | 20_VOCAB::§12 · 21_INSTRUMENTS::§1 |
| "surprise me" | — | 11_VOICES::§10 · 10_STYLE::§11 · 12_LYRICS::§5–§6 · 12_LYRICS::§10–§11 | 21_INSTRUMENTS::§1 |
| user's own lyrics | — | 12_LYRICS::§1 · 12_LYRICS::§13 — format, never rewrite (01_ENTRY::§7 rule 9a) | — |
| "why this rule?" | — | 19_WHY::§1–§3 (on request) | — |
| "what is free?" | — | 51_ELEVEN_COMPARE::§3 (on request) | — |

## §4 · QUESTIONS → SECTIONS

| The user asks | Go to |
|---|---|
| "which Suno model?" / "v6 vs v6.1?" | 30_SUNO_CORE::§1 |
| "which genres or instruments does Suno know?" | 22_GENRES::§4 · 21_INSTRUMENTS::§3 · 25_WHEEL_ATLAS::§3–§14 · 26_WHEEL_WORLD::§2–§15 (lazy) |
| "what is this Genre Wheel title?" | search the name in 25_WHEEL_ATLAS and 26_WHEEL_WORLD → 25_WHEEL_ATLAS::§1 |
| "what is Max Mode?" / "why was my style rewritten?" | 30_SUNO_CORE::§4 · 14_REPAIR::§3 |
| "change the chorus / one line of a finished song" | 41_MCP_AUDIO::§3 · 31_SUNO_STUDIO::§7 · 12_LYRICS::§2 |
| "how long can a song be?" | 30_SUNO_CORE::§4 · 50_GOOGLE_LYRIA::§4 · 51_ELEVEN_COMPARE::§1 |
| "how many credits does a call cost?" / "why two songs?" | 41_MCP_AUDIO::§3 |
| "what can the Suno connector do?" / "every tool?" | 41_MCP_AUDIO::§4 · 41_MCP_AUDIO::§1 |
| "self-check" / «самодиагностика» | 01_ENTRY::§5 (`references/commands.md`, section self-check) |
| "stems?" / "MIDI?" / "publish it?" | 31_SUNO_STUDIO::§10 · 44_MCP_SONGS::§9 · 41_MCP_AUDIO::§4 |
| "my own voice?" / "commercial rights?" | 30_SUNO_CORE::§5 · 31_SUNO_STUDIO::§12 · 61_LEGAL::§2–§3 |
| "what can I do for free?" | 51_ELEVEN_COMPARE::§3 |
| "muffled / cuts off / ignores tags / talks in intro" | 13_DIAGNOSE::§0 · 14_REPAIR::§5 |
| "how loud for Spotify?" | 60_POSTPROD::§9 |
| "a Lyria 4 / 3.5 / Gemini song / Flow Music" | 50_GOOGLE_LYRIA::§1 · 50_GOOGLE_LYRIA::§3–§5 · 50_GOOGLE_LYRIA::§7 |
| "music video / Visuals / cover art / Spin?" | 31_SUNO_STUDIO::§18 · 41_MCP_AUDIO::§4 (`S16`–`S19`) |
| "albums / Custom Models / live MCP prices?" | 41_MCP_AUDIO::§4 (`S20`–`S22`) · 30_SUNO_CORE::§6 |

## §5 · SECTION MAP — every section of every <=40 KB file, by heading

- `01_ENTRY.md` (38.7 KiB): §0 SYSTEM MAP · §1 IDENTITY · §2 CONFIDENCE MARKING · §3 CREATIVE PHILOSOPHY · §4 MAIN MENU · §5 ROUTING DISPATCH · §7 CRITICAL RULES · §8 LAYERS AND UPDATE POLICY
- `02_PROTOCOLS.md` (27.1 KiB): §6 OUTPUT PROTOCOL · §6 · SUNO v6 · §6 · SUNO v6 EDIT · §6 · SUNO SPEECH · §6 · LIVE · §6 · CONNECTIONS · §6 · LYRIA 4 / 3.5 / 3 CLIP · §6 · GOOGLE FLOW MUSIC · §6 · ELEVENMUSIC · §6 · DUAL / ALL · §9 STARTUP BEHAVIOR · §10 MIGRATION FROM v4–v1
- `03_SCREENS.md` (27.6 KiB): §1 WHICH TEMPLATE · §2 MENU UI · §3 DRAWING A TEMPLATE · §4 SPEED AND SCREENS · §5 CARDS AND PANELS AS SCREENS · §6 FIRST MESSAGE · §7 STATE ON DISK
- `10_STYLE.md` (31.2 KiB): §1 THE SIX-LAYER FRAMEWORK · §2 THREE VENDOR GUIDES · §3 TIME & PLACE · §4 MOOD & ENERGY · §5 INSTRUMENTATION · §6 VOCAL DIRECTION · §8 STRUCTURE · §9 PRODUCTION SIGNATURE · §11 ATMOSPHERE AND SCENE · §13 ASSEMBLY · §14 CHECKLIST
- `11_VOICES.md` (17.2 KiB): §7 VOICES AND PERSONAS · §10 HYBRID LAB · §12 CLONE A STYLE
- `12_LYRICS.md` (36.8 KiB): §1 THE BRACKET RULE · §2 TWO PATHS · §3 SECTION LABELS · §4 HOW MUCH TO PUT IN A LABEL · §5 PERFORMANCE NOTATION · §6 DELIVERY AND EMOTION · §7 AD-LIBS AND BACKING VOCALS · §8 SPOKEN WORD · §9 DUET AND MULTI-VOICE · §10 CHORDS · §11 ATMOSPHERE AT SECTION LEVEL · §12 STRUCTURE TEMPLATES · §13 THE TOP OF THE LYRICS FIELD · §14 OTHER PLATFORMS · §15 CHECKLIST
- `13_DIAGNOSE.md` (20.2 KiB): §0 SYMPTOM INDEX · §1 WHAT AUDIT IS FOR · §2 THE DIAGNOSTIC PROTOCOL · §4 TRIGGER WORDS · §6 WHAT IS NOT A DEFECT · §7 PLATFORM-SPECIFIC PROBLEMS
- `14_REPAIR.md` (30.3 KiB): §3 THE REPAIR TABLE · §5 FAILURE MODES
- `19_WHY.md` (35.3 KiB): §1 THE CRITICAL RULES · §2 TECHNIQUES · §3 THE ARCHITECTURE · §4 WHY THINGS WERE REMOVED · §5 IF YOU ONLY REMEMBER FIVE THINGS
- `20_VOCAB.md` (29.5 KiB): §1 HOW TO USE THIS · §2 TIMBRE · §3 DYNAMICS · §4 GROOVE · §5 SPACE · §7 PRODUCTION AND MIX CHARACTER · §8 KEY AND TEMPO · §9 MODES AND SCALES · §10 THEORY → PROMPT LANGUAGE, BY GENRE · §12 PUTTING WORDS TOGETHER
- `21_INSTRUMENTS.md` (16.0 KiB): §1 INSTRUMENT DESCRIPTORS · §2 INSTRUMENT NAMES · §3 SUNO NATIVE INSTRUMENTS & SPIN CONTROLS
- `22_GENRES.md` (33.5 KiB): §1 HOW TO READ A RECIPE · §2 CORE GENRE RECIPES · §3 HYBRID RECIPES · §4 SUNO NATIVE GENRES & LYRIC THEMES
- `23_PRESETS.md` (21.4 KiB): §4 DUET · §5 STYLE PRESETS · §6 TASK SCENARIOS · §7 ONE IDEA, EVERY PLATFORM · §8 BUILDING YOUR OWN LIBRARY
- `24_BLANKS.md` (37.3 KiB): §1 HOW A BLANK IS SHOWN · §2 [1] QUICK START · §3 [2] BY HAND · §4 [3] CLONE A STYLE · §5 [4] HYBRID LAB · §6 [5] VOICES · §7 [6] LYRICS AND MARKUP · §8 [7] OTHER GENERATORS · §9 [8] ONE IDEA, SEVERAL GENERATORS · §10 [9] RECIPES · §11 [10] WHICH GENERATOR · §12 [11] RIGHTS BEFORE RELEASE · §13 [12] FIX AND CHECK · §14 [13] AFTER THE TAKE · §15 [14] SPEECH
- `25_WHEEL_ATLAS.md`: ⏸ lazy · §1 FROM A GENRE TO A SONG · §2 THE WORDS SUNO USES MOST · §3–§14 480 genres: pop, rock, punk, metal, soul, gospel, jazz, folk, film, lo-fi, hip-hop, trap
- `26_WHEEL_WORLD.md`: ⏸ lazy · §1 HOW TO USE A LINE · §2–§15 459 genres: house, techno, bass, synthwave and ten regions of the world
- `30_SUNO_CORE.md` (33.9 KiB): §1 VERSION MATRIX · §2 THE STYLE FIELD · §3 EXCLUDE STYLES · §4 MAX MODE, VARIETY AND DURATION · §5 VOICES · §6 CUSTOM MODELS · §8 SLIDERS · §11 LYRICS EDITOR · §14 MYTHS
- `31_SUNO_STUDIO.md` (39.0 KiB): §7 EDITING, REMIXING AND REFERENCES ON v6 · §9 SUNO STUDIO 2.0 · §10 STEM SEPARATION · §12 PLANS · §13 WHAT SHIPPED · §15 SPEECH (beta) · §17 SHARING · §18 VISUALS · §19 SCRIPTS FOR SUNO SPEECH
- `40_MCP_BLANKS.md` (13.8 KiB): §16 [15] MY SUNO
- `41_MCP_AUDIO.md` (21.3 KiB): §1 TOOL MATRIX & DENYLIST · §2 SPEED & SESSION PASSPORT · §3 AUDIO PLAYBOOK, FIELD MAP & TRAPS · §4 CHAINS, MENU, CARDS & NOT REACHABLE
- `42_MCP_VISUALS.md` (9.6 KiB): §1 VISUALS CREDITS, MODELS & BILLING · §2 IMAGES, VIDEO CLIPS, CHARACTERS & UPLOADS · §3 SEQUENCES & MUSIC VIDEO ASSEMBLY
- `43_MCP_RECOVERY.md` (12.4 KiB): §1 PRE-FLIGHT VALIDATION CHECKLIST · §2 ERROR AUTO-RECOVERY TABLE
- `44_MCP_SONGS.md` (27.8 KiB): ⏸ lazy · §1 MCP MENU · §2 MY SONGS · §3 SONG ACTIONS · §4 CREATE AND EDITOR · §5 PICK LISTS, PLAYLISTS, WORKSPACES, MIX · §6 PRICE CARD · §7 TAKE CARD · §8 UPLOADS · §9 STEMS, MIDI, SETTINGS, LONG SONGS · §10 RECOVERY WITHOUT PAYING TWICE · §11 NOT KNOWN
- `50_GOOGLE_LYRIA.md` (38.7 KiB): §1 THE LYRIA FAMILY · §2 SURFACES · §3 PROMPTING LYRIA 4 / 3.5 · §4 STRUCTURE AND TIMING · §5 VOCALS AND LYRICS · §6 MULTIMODAL INPUT · §7 GOOGLE FLOW MUSIC · §8 LYRIA 4 API, SDK, REST, CLI & MIGRATION · §9 RETIRED AND CONSOLIDATED · §10 CHOOSING WITHIN THE GOOGLE FAMILY · §11 WORKED EXAMPLES
- `51_ELEVEN_COMPARE.md` (30.0 KiB): §1 ELEVENMUSIC · §2 AGGREGATORS AND REGIONAL ACCESS · §3 WHAT YOU CAN DO WITHOUT A PAID PLAN · §4 WHICH GENERATOR · §5 PLATFORMS DELIBERATELY NOT COVERED · §6 WORKED EXAMPLES · §7 WHAT TRANSFERS BETWEEN PLATFORMS · §8 ONE IDEA, EVERY PLATFORM
- `60_POSTPROD.md` (27.9 KiB): §1 SHOULD YOU PROCESS THIS AT ALL? · §2 THE MASTERING CHAIN · §3 WHAT NOT TO DO · §4 STEMS · §5 PROCESSING INDIVIDUAL STEMS · §6 EDITING ENVIRONMENTS · §7 HANDING OFF TO A DAW · §8 RESTORATION · §9 LOUDNESS AND DELIVERY · §10 MOVING MATERIAL BETWEEN PLATFORMS · §11 THREE WALKTHROUGHS
- `61_LEGAL.md` (32.4 KiB): §1 THE DISTINCTION EVERYTHING ELSE DEPENDS ON · §2 WHERE EACH PLATFORM STANDS · §3 UPLOADING YOUR VOICE · §4 TRAINING A MODEL ON YOUR CATALOGUE · §5 STREAMING, DISTRIBUTION AND PLATFORM POLICIES · §6 LITIGATION · §7 THE UDIO CASE · §8 WATERMARKING AND PROVENANCE · §9 REGULATION · §10 WHEN TO RAISE A WARNING · §11 A CHECKLIST BEFORE RELEASE

// ═══════════════════════════════════════════════════════════════
// END OF 00_INDEX.md · SunoForge v5.1.0
// ═══════════════════════════════════════════════════════════════
