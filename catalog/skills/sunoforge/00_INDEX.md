# 🧭 SUNOFORGE v5.1.0 — INDEX
# Master route map · modules <=40 KB · 2-digit layer order (0x–6x) · FILE_ID::§N anchors

> SunoForge uses **Progressive Disclosure + `FILE_ID::§N` heading anchors** (Catalog Lite).
> For any task, take the TASK row (§3) and PLATFORM row (§2), walk the CONVEYOR (§1), load
> only the needed `<=40 KB` modules in parallel, and read the target `## §N · TITLE` heading.
> Lazy files (`42_MCP_VISUALS`, `43_MCP_RECOVERY`, `44_MCP_SONGS`, `51_ELEVEN_COMPARE`, `61_LEGAL`) load on request only (`02_PROTOCOLS::§9`).

## §1 · THE CONVEYOR — every prompt, every platform

```
1 INTAKE    a menu pick shows the entry's blank — 24_BLANKS::§1 and its § in §3 below; a
            concrete task fills the slots silently; settings come from the user's `settings.md` or a pasted settings block, over the 01_ENTRY preloader defaults (02_PROTOCOLS::§9 STATE)
2 DECIDE    how many readings (VARIANT_COUNT) and how far apart — 01_ENTRY::§3; no platform
            named → TARGET_PLATFORM, else auto-detect 01_ENTRY::§5; CHOOSE row only for [10]
3 METHOD    the task's sections — §3 below (10_STYLE / 11_VOICES for sound, 12_LYRICS for words)
4 DIALECT   the platform's sections — §2 below: fields, limits, rewrites, traps
5 WORDS     genres & recipes → 22_GENRES::§1 (§2 recipes, §3 hybrids, §4 Suno 21 native genres) ·
            presets & scenarios → 23_PRESETS::§5 · instruments → 21_INSTRUMENTS::§1
            (§3 Suno 12 native instruments & Spin controls) · mix/sound → 20_VOCAB::§1 ·
            niche or regional genre, a Suno Genre Wheel word → 22_GENRES::§4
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
| Lyria 4 API / SDK / REST / CLI & Migration | 50_GOOGLE_LYRIA::§8 | 50_GOOGLE_LYRIA::§4 | 02_PROTOCOLS::§6 · LYRIA 4 / 3.5 / 3 CLIP | 13_DIAGNOSE::§7 | 61_LEGAL::§2 (SynthID+C2PA) |
| Gemini app | 50_GOOGLE_LYRIA::§2 · 50_GOOGLE_LYRIA::§10 | 50_GOOGLE_LYRIA::§5 | 02_PROTOCOLS::§6 · LYRIA 4 / 3.5 / 3 CLIP | — | — |
| Google Flow Music — `flow` | 50_GOOGLE_LYRIA::§7 | 50_GOOGLE_LYRIA::§5 | 02_PROTOCOLS::§6 · GOOGLE FLOW MUSIC | — | — |
| ElevenMusic — `eleven` | 51_ELEVEN_COMPARE::§1 (on request) | 12_LYRICS::§14 | 02_PROTOCOLS::§6 · ELEVENMUSIC | 13_DIAGNOSE::§7 | 51_ELEVEN_COMPARE::§1 |
| Several at once — `dual`, `all` | 51_ELEVEN_COMPARE::§7–§8 | each platform's own | 02_PROTOCOLS::§6 · DUAL / ALL | — | — |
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
| one idea, several generators · [8] | 24_BLANKS::§9 | 51_ELEVEN_COMPARE::§7–§8 | — |
| recipes & genres · [9] | 24_BLANKS::§10 | 22_GENRES::§1–§4 · 23_PRESETS::§4–§6 | 21_INSTRUMENTS::§1–§3 · 9e 22_GENRES::§4 |
| which generator · [10] | 24_BLANKS::§11 | 51_ELEVEN_COMPARE::§4 | 51_ELEVEN_COMPARE::§3 |
| rights before release · [11] | 24_BLANKS::§12 | 61_LEGAL::§1–§5 · 61_LEGAL::§10–§11 | 31_SUNO_STUDIO::§12 |
| fix and check · [12] | 24_BLANKS::§13 | 13_DIAGNOSE::§0 · 13_DIAGNOSE::§2 · 14_REPAIR::§3 · 14_REPAIR::§5 | 12b 41_MCP_AUDIO::§3 |
| after the take · [13] | 24_BLANKS::§14 | 60_POSTPROD::§2 · 60_POSTPROD::§4–§5 · 60_POSTPROD::§7 · 60_POSTPROD::§9 | 31_SUNO_STUDIO::§9–§10 |
| speech · [14] | 24_BLANKS::§15 | 31_SUNO_STUDIO::§19 | 31_SUNO_STUDIO::§15 |
| My Suno, your songs · [15] · `mcp-menu` | 40_MCP_BLANKS::§16 | 41_MCP_AUDIO::§4 · 44_MCP_SONGS::§1–§3 | 02_PROTOCOLS::§6 · LIVE · 02_PROTOCOLS::§6 · CONNECTIONS |
| Visuals, albums, Custom Models, prices · `S16`–`S22` | 40_MCP_BLANKS::§16 | 42_MCP_VISUALS::§1–§3 (`S16`–`S19`, lazy) · 41_MCP_AUDIO::§4 (`S20`–`S22`) | 31_SUNO_STUDIO::§18 |
| stems, MIDI, publish · `13a` `S6` `S15` | 40_MCP_BLANKS::§16 | 41_MCP_AUDIO::§4 · 44_MCP_SONGS::§3 · 44_MCP_SONGS::§9 · 43_MCP_RECOVERY::§1–§2 | 31_SUNO_STUDIO::§10 · 60_POSTPROD::§4 |
| own melody: a .mid file `S6`, a recording `S7` | 40_MCP_BLANKS::§16 | 44_MCP_SONGS::§8–§9 · 41_MCP_AUDIO::§3 | 31_SUNO_STUDIO::§7 |
| change a finished song · `S12 … replace` | 40_MCP_BLANKS::§16 | 41_MCP_AUDIO::§3–§4 · 44_MCP_SONGS::§4 | 31_SUNO_STUDIO::§7 |
| plain-word edit ("slower", "younger voice") | — | 13_DIAGNOSE::§0 → 14_REPAIR::§3 or 14_REPAIR::§5 | 20_VOCAB::§12 · 21_INSTRUMENTS::§1 |
| "surprise me" | — | 11_VOICES::§10 · 10_STYLE::§11 · 12_LYRICS::§5–§6 · 12_LYRICS::§10–§11 | 21_INSTRUMENTS::§1 |
| user's own lyrics | — | 12_LYRICS::§1 · 12_LYRICS::§13 — format, never rewrite (01_ENTRY::§7 rule 9a) | — |
| "why this rule?" | — | 01_ENTRY::§2 · 01_ENTRY::§7 · 30_SUNO_CORE::§14 | — |
| "what is free?" | — | 51_ELEVEN_COMPARE::§3 (on request) | — |

## §4 · QUESTIONS → SECTIONS

| The user asks | Go to |
|---|---|
| "which Suno model?" / "v6 vs v6.1?" | 30_SUNO_CORE::§1 |
| "which genres or instruments does Suno know?" | 22_GENRES::§4 · 21_INSTRUMENTS::§3 |
| "what is this Genre Wheel title?" | 22_GENRES::§4 |
| "what is Max Mode?" / "why was my style rewritten?" | 30_SUNO_CORE::§4 · 14_REPAIR::§3 |
| "change the chorus / one line of a finished song" | 41_MCP_AUDIO::§3 · 31_SUNO_STUDIO::§7 · 12_LYRICS::§2 |
| "how long can a song be?" | 30_SUNO_CORE::§4 · 50_GOOGLE_LYRIA::§4 · 51_ELEVEN_COMPARE::§1 |
| "how many credits does a call cost?" / "why two songs?" | 41_MCP_AUDIO::§3 |
| "what can the Suno connector do?" / "every tool?" | 41_MCP_AUDIO::§4 · 41_MCP_AUDIO::§1 |
| "self-check" | `commands.md`, self-check |
| "stems?" / "MIDI?" / "publish it?" | 31_SUNO_STUDIO::§10 · 44_MCP_SONGS::§9 · 41_MCP_AUDIO::§4 |
| "my own voice?" / "commercial rights?" | 30_SUNO_CORE::§5 · 31_SUNO_STUDIO::§12 · 61_LEGAL::§2–§4 |
| "what can I do for free?" | 51_ELEVEN_COMPARE::§3 |
| "muffled / cuts off / ignores tags / talks in intro" | 13_DIAGNOSE::§0 · 14_REPAIR::§5 |
| "how loud for Spotify?" | 60_POSTPROD::§9 |
| "a Lyria 4 / 3.5 / Gemini song / Flow Music" | 50_GOOGLE_LYRIA::§1 · 50_GOOGLE_LYRIA::§3–§5 · 50_GOOGLE_LYRIA::§7 |
| "music video / Visuals / cover art / Spin?" | 31_SUNO_STUDIO::§18 · 41_MCP_AUDIO::§4 (`S16`–`S19`) |
| "albums / Custom Models / live MCP prices?" | 41_MCP_AUDIO::§4 (`S20`–`S22`) · 30_SUNO_CORE::§6 |

## §5 · SECTION MAP — every file of this edition

`SKILL.md` · `00_INDEX.md` · `commands.md` (`config` · `library` · `save` · `send` · `mcp-info` · `mcp-menu` · `self-check`) and the modules:

- `01_ENTRY.md`: §0 · §1 · §2 · §3 · §4 · §5 · §7 · §8
- `02_PROTOCOLS.md`: §6 · §9
- `10_STYLE.md`: §1 · §2 · §3 · §4 · §5 · §6 · §8 · §9 · §11 · §13 · §14
- `11_VOICES.md`: §7 · §10 · §12
- `12_LYRICS.md`: §1 · §2 · §3 · §4 · §5 · §6 · §7 · §8 · §9 · §10 · §11 · §12 · §13 · §14 · §15
- `13_DIAGNOSE.md`: §0 · §1 · §2 · §4 · §6 · §7
- `14_REPAIR.md`: §3 · §5
- `20_VOCAB.md`: §1 · §2 · §3 · §4 · §5 · §7 · §8 · §9 · §10 · §12
- `21_INSTRUMENTS.md`: §1 · §2 · §3
- `22_GENRES.md`: §1 · §2 · §3 · §4
- `23_PRESETS.md`: §4 · §5 · §6 · §8
- `24_BLANKS.md`: §1 · §2 · §3 · §4 · §5 · §6 · §7 · §8 · §9 · §10 · §11 · §12 · §13 · §14 · §15
- `30_SUNO_CORE.md`: §1 · §2 · §3 · §4 · §5 · §6 · §8 · §11 · §14
- `31_SUNO_STUDIO.md`: §7 · §9 · §10 · §12 · §15 · §17 · §18 · §19
- `40_MCP_BLANKS.md`: §16
- `41_MCP_AUDIO.md`: §1 · §2 · §3 · §4
- `42_MCP_VISUALS.md` (lazy): §1 · §2 · §3
- `43_MCP_RECOVERY.md` (lazy): §1 · §2
- `44_MCP_SONGS.md` (lazy): §1 · §2 · §3 · §4 · §5 · §6 · §7 · §8 · §9 · §10 · §11
- `50_GOOGLE_LYRIA.md`: §1 · §2 · §3 · §4 · §5 · §6 · §7 · §8 · §9 · §10 · §11
- `51_ELEVEN_COMPARE.md` (lazy): §1 · §2 · §3 · §4 · §6 · §7 · §8
- `60_POSTPROD.md`: §1 · §2 · §3 · §4 · §5 · §6 · §7 · §8 · §9
- `61_LEGAL.md` (lazy): §1 · §2 · §3 · §4 · §5 · §10 · §11
