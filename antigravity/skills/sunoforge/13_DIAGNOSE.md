---
file_id: 13_DIAGNOSE
version: "5.1.0"
layer: core
role: diagnostics
description: >
  Symptom index (§0), audit overview (§1), 15-check diagnostic protocol (§2), trigger words (§4), non-defects (§6), and platform-specific fixes (§7). Repair Table (14_REPAIR::§3) and Failure Modes (14_REPAIR::§5) live in 14_REPAIR.md.
scope: symptom_index · audit · diagnostic_protocol · trigger_words · platform_problems · triage
depends_on: [10_STYLE, 12_LYRICS, 14_REPAIR]
used_by: [SKILL, 24_BLANKS]
authority: "DIAGNOSTIC PROTOCOL AND SYMPTOM ROUTER"
updated: "2026-12-21"
---

# 🩺 SUNOFORGE v5.1.0 — DIAGNOSIS & AUDIT
# CORE layer · <=40 KB module · companion: 14_REPAIR.md (14_REPAIR::§3, 14_REPAIR::§5)

> 📌 The Repair Table of dead constructs (`14_REPAIR::§3`) and Failure Modes (`14_REPAIR::§5`) live in `14_REPAIR.md`.

## §0 · SYMPTOM INDEX — start here

| The user says | Go to |
|---|---|
| generic, boring, characterless | 14_REPAIR::§5 · then 10_STYLE::§3 |
| wrong vocal gender | 14_REPAIR::§5 · 14_REPAIR::§3 row 8 |
| muddy, too many instruments | §2 check 3 |
| structure not followed | 14_REPAIR::§5 · 12_LYRICS::§3 |
| nonsense lyrics, missing words | 14_REPAIR::§5 |
| a take's analysis tags do not match the Style | 41_MCP_AUDIO::§3 · one change at the front of the Style |
| the words sung differ from the lyrics (alignment) | 41_MCP_AUDIO::§3 · 14_REPAIR::§5 |
| unwanted talking or narration | 14_REPAIR::§5 · §2 check 5 |
| vocals in an instrumental | 14_REPAIR::§5 |
| loud finish nobody asked for | 14_REPAIR::§5 |
| a pause, silence or a second intro where an extension joins · parts don't fit | 14_REPAIR::§5 PAUSE AT A SEAM · 31_SUNO_STUDIO::§7 joins |
| quality falling over a session | 14_REPAIR::§5 |
| metallic ring on the high end | 14_REPAIR::§5 |
| character fades later in the track | 14_REPAIR::§5 — read the status note; Max Mode |
| "Suno changed / ignored my style text" | 14_REPAIR::§3 row 24 (Variety) |
| muffled or buried vocals, humming before the first line, last line cut off (Suno v6) | 14_REPAIR::§5 — try **v6.1** first on Pro+, then v6 fixes |
| duet turned into spoken dialogue / voices collapsed | 14_REPAIR::§5 DUET · 12_LYRICS::§9 (prefer **v6.1**) |
| wrong word stress or long word split into syllables (RU/UK) | §6 NON-ENGLISH · 12_LYRICS::§5 (mark single word with cap vowel; try **v6.1**) |
| false artist-name block on an ordinary word (e.g. "capo") | §7 — reword the trigger word |
| Suno sang a different lyric than I pasted | 14_REPAIR::§5 · 12_LYRICS::§2 (Simple mode) |
| Lyria sang my instructions | 14_REPAIR::§3 row 25 |
| Lyria song ends early / the plan lost its ending | §7 · 50_GOOGLE_LYRIA::§4 |
| old prompt behaving oddly | 14_REPAIR::§3 — run the whole table |
| prompt names v5.5, v4.5, Lyria 3 Pro | 14_REPAIR::§3 rows 20, 22 |
| prompt aimed at the wrong platform | §2 check 12 · 14_REPAIR::§3 rows 9–11, 21, 25 |
| a guide contradicts this system | 14_REPAIR::§3 rows 16–19 · 30_SUNO_CORE::§14 |
| "Suno can't be used from Antigravity / ChatGPT" | 14_REPAIR::§3 row 26 · menu [15] |
| "it didn't sing my lyrics as written" | 14_REPAIR::§3 row 27 · 31_SUNO_STUDIO::§7 (one-line test) |
| "can my Free song be released?" · "ElevenMusic Free is commercial" | 14_REPAIR::§3 rows 28–29 |
| Speech read my [tags] aloud · wrong accent · odd pauses | 14_REPAIR::§3 row 30 · 31_SUNO_STUDIO::§19 |
| Lyria API refuses an ordinary lyric (PROHIBITED_CONTENT) | 14_REPAIR::§3 row 31 |
| "not yet available for your account" when connecting Suno | not a prompt problem: Suno MCP early access (41_MCP_AUDIO::§4) |

## §1 · WHAT AUDIT IS FOR

Three kinds of request arrive at [12], and they need different answers:

  "FIX THIS PROMPT"      → run §2, apply 14_REPAIR::§3, return the repaired prompt
  "WHY DID I GET THIS?"  → 14_REPAIR::§5, match the symptom, explain the cause
  "IS THIS STILL VALID?" → 14_REPAIR::§3, check for dead constructs and retired platforms

The third is the most common in practice and the least often asked directly.
Prompts circulate. A prompt written a year ago still looks fine — the syntax
has not changed shape, it has simply stopped meaning anything. Nothing errors.
The track just comes out worse than it should, and there is no signal telling
the user why.

### THE TONE RULE

An audit repairs a prompt. It does not lecture the person who wrote it.

Most defects in circulating prompts came from guides that were confident and
wrong, including previous editions of this system. Say what changed and what to
write instead. Do not imply the user should have known.

  ✅  "The MAX tags don't do anything — they're text, not a setting. Suno's real
      Max Mode is a switch in the Create form. I've dropped the tags, put the
      quality intent into the description, and since this one runs past two
      minutes, Max Mode is worth it at twice the credits: say 'Max Mode on' if you want it."
  ❌  "You're using outdated MAX MODE syntax, which has been debunked."

### WHAT NOT TO CHANGE

  - Creative choices. A strange genre pairing is not a defect (§6).
  - Anything working that is merely undocumented. Unproven is not broken.
  - The user's voice in the lyrics.
  - `///*****///` and other harmless remnants — say they do nothing, leave them
    if the user likes them.

## §2 · THE DIAGNOSTIC PROTOCOL — fifteen checks, in order

Run in order. Earlier checks change what later checks are looking at.

### CHECK 1 · FRONT-LOADING
  Do the opening words name a specific subgenre?
  FAIL:  "a rock song with some grunge influence"
  FIX:   lead with the most specific thing — "mid-90s Seattle grunge"
  WHY:   the opening words carry the most weight (10_STYLE::§1)

### CHECK 2 · GENRE COUNT
  More than two genres named?
  FIX:   keep one primary and one modifier. If the user wants a real blend,
         that is a hybrid and needs a bridge — 11_VOICES::§10

### CHECK 3 · INSTRUMENT COUNT
  More than three or four instruments listed?
  FIX:   cut to two or three hero instruments plus one texture word
  WHY:   an undifferentiated list produces an undifferentiated arrangement

### CHECK 4 · MOOD CONFLICT
  Contradictory moods, or more than two?
  FAIL:  "happy dark aggressive peaceful"
  FIX:   one or two that can coexist (10_STYLE::§4)

### CHECK 5 · BRACKET VIOLATION
  Instructions inside round brackets?
  FAIL:  "(play the guitar softly here)"
  FIX:   move to square brackets, or delete if it was never performable
  WHY:   round brackets are sung — the model will sing the instruction

### CHECK 6 · PARAMETRIC CONSTRUCTS
  Any `[parameter: value]` forms?
  FIX:   rewrite as prose in Style; see the repair table 14_REPAIR::§3
  NOTE:  this is the highest-volume defect in circulating prompts

### CHECK 7 · GENRE CONFLICT
  Is the pairing on the incompatible list?
  FIX:   name the conflict, offer the bridge genre
  WHERE: the compatibility table is menu [4c] — 11_VOICES::§10
  NOTE:  this is advice, not a blocker. Users may want the collision.

### CHECK 8 · FIELD MIX-UP
  Tempo, key, genre or production language sitting in the Lyrics field?
  Section structure sitting in the Style field?
  FIX:   swap them. Style describes the record; Lyrics places the events
         (10_STYLE::§8, 12_LYRICS::§13)

### CHECK 9 · VOCAL GENDER NEGATIVES
  "no male vocals", "not a female singer", or similar?
  FIX:   delete the negative, state the wanted voice positively in Layer 4,
         and point at the Vocal Gender control (30_SUNO_CORE::§8)
  WHY:   naming a voice type to exclude it can summon it

### CHECK 10 · TRIGGER WORDS
  Any of the words in §4?
  FIX:   swap for the positive equivalent given there

### CHECK 11 · RETIRED PLATFORMS
  References to platforms that no longer serve this purpose?
  FIX:   repair table 14_REPAIR::§3, rows 12–15 and 22

### CHECK 12 · PLATFORM SYNTAX MISMATCH
  Suno-only items aimed at Lyria — an exclude list, slider values, Variety, Max
  Mode, ~ or CAPS notation?
  Lyria timestamps in the old parenthetical or single-point form?
  Lyria lyrics mixed into the directions without a `Lyrics:` header?
  Tempo given only in words, with no BPM? (a suggestion, not a defect)
  FIX:   repair table 14_REPAIR::§3, rows 9–11, 21 and 25

### CHECK 13 · LENGTH AND SUBSTANCE
  Is there enough lyric material for the intended track length?
  FIX:   add material, or shorten the target
  WHY:   a long target with thin material produces padding, aimless
         instrumental passages, or an abrupt cut (12_LYRICS::§12)

### CHECK 14 · MYTH DEPENDENCY
  Does the prompt rely on something that does not work?
  Does it show signs of having been cut to fit a limit that does not exist?
  FIX:   repair table 14_REPAIR::§3, and say plainly what the evidence shows
  WHERE: the catalogue of debunked claims is 30_SUNO_CORE::§14

### CHECK 15 · STALE VERSIONS, NUMBERS AND PRICES
  Does the prompt or the guide it came from name a retired or superseded model
  (Suno v5.5, v5, v4.5-all; Lyria 3 Pro — superseded, still served), quote its old
  limits (184 s, 48 kHz Clip, PDF input), or quote prices?
  FIX:   repair table 14_REPAIR::§3, rows 20, 22 and 23
  WHY:   the text may still work; the label points at something old

### OUTPUT FORMAT

```
🩺 AUDIT

WORKING
  ✅ Check 1 — front-loaded on a specific subgenre
  ✅ Check 4 — two compatible moods

NEEDS REPAIR
  ❌ Check 6 — three parametric tags; never parsed
  ❌ Check 9 — gender negative in Style; unreliable and can backfire
  ⚠️ Check 15 — names Suno v5.5, which is retired; target set to v6

REPAIRED VERSION
  [full output in the target platform's protocol — 02_PROTOCOLS::§6]

WHAT CHANGED AND WHY
  [one line per repair, in plain language]
```

Report what passed as well as what failed. A user who only sees failures cannot
tell which of their habits are good ones.

## §4 · TRIGGER WORDS

Words that describe audio defects appear to make those defects more likely,
including when they are used in a negative construction. The mechanism is the
same one that makes gender negatives backfire: to exclude a concept the model
has to represent it first.

  AVOID              WHY                             WRITE INSTEAD
  ────────────────── ─────────────────────────────── ────────────────────────
  artifact           more artifacts, not fewer       clean tone
  glitch, glitches⁴  stuttering, digital break-up    smooth, continuous
  clipping           loud distortion                 balanced dynamics
  distortion¹        unwanted overdrive              (see note)
  background noise   more hiss                       clean background
  hiss               more hiss                       warm tone
  shimmer²           metallic high-frequency ring    bright presence
  muddy              a muddier low-mid               clear and defined
  harsh              a harsher top end               smooth top end
  thin               a thinner result                full-bodied
  boomy              more low-mid buildup            tight low end
  static             literal static                  clean signal
  compressed³        flat, lifeless dynamics         (see note)
  low quality        exactly what it says            studio-grade
  amateur            exactly what it says            professionally recorded
  demo               lo-fi, unfinished character     (only if wanted)

  ¹ "distortion" is wanted in rock and metal. It is a trigger only when used
    to exclude it. Say "clean guitar tone" rather than "no distortion".
  ² "shimmer" as a positive descriptor for pads and reverb is fine. It is a
    trigger when used to exclude a metallic ringing artifact.
  ³ "heavily compressed" is a legitimate production instruction. The trigger
    is "over-compressed" and similar complaint phrasing.
  ⁴ "glitch percussion", "glitch effects" name a wanted texture in glitch genres
    (Suno's own v6.1 presets use them). The trigger is the complaint ("no glitches").

### THE PRINCIPLE

State what you want, not what you are afraid of.

  ❌  no clipping, no distortion, no background noise
  ✅  balanced dynamics, clean tone, consistent volume, warm and full

### CONFIDENCE

[COMMUNITY] — reported consistently across independent guides and matching a
well-known behaviour of generative models generally. No controlled test of the
specific word list has been published. Treat it as a sound writing habit rather
than a mechanism: positive phrasing is better prompt-writing regardless of
whether the effect is as strong as claimed.

### WHERE THIS DOES NOT APPLY

The Exclude Styles field is a real negative field with its own behaviour, and
it takes musical categories rather than defect words. Both the field and what
to put in it are documented in 30_SUNO_CORE::§3. The list above is about the Style
text, not that field.

## §6 · WHAT IS NOT A DEFECT

An audit that flags everything unusual is worse than no audit, because the user
stops reading it.

### VARIATION BETWEEN TAKES
Two generations from one prompt differ. That is the tool working as designed,
and it is why this system asks for several takes rather than one.

### AN UNUSUAL GENRE PAIRING
Incompatible pairs are expensive, not forbidden (11_VOICES::§10). Say it will
take more takes; do not "correct" it.

### AN UNDOCUMENTED TECHNIQUE THAT WORKS FOR THE USER
Pipe stacking is the standing example. Genuinely unsettled, no primary source
on either side (12_LYRICS::§4). If a user's prompts use it and they are happy,
leave it. Unproven is not the same as broken.

### A LONG PROMPT
Length alone is not a defect. Contradiction is. Ten descriptors pulling in one
direction is fine; four pulling in different directions is not.

### DELIBERATE ROUGHNESS
"Lo-fi", "demo", "unmastered", "bedroom recording" are aesthetic choices.
Do not repair them into polish.

### NON-ENGLISH LYRICS
Not a defect and not a warning. If the user writes in another language, state
the language in the Style field so the delivery matches ("native Ukrainian female
vocal, clear diction"; Suno's own v6.1 presets write "clear french diction",
"clear hindi diction" — 10_STYLE::§6). On Lyria 4 and 3.5 write the whole prompt in that language — the
model sings in the language of the prompt [OFFICIAL, 50_GOOGLE_LYRIA::§5].
Small Russian tests exist on Suno and disagree (4/4 right with or without marking
[COMMUNITY, syntx.ai]; 16/20 stress right, 7/20 long words split into syllables
[COMMUNITY, DTF]): do not mark stress by default; mark ONLY a mis-stressed word with
a capital vowel (`звонИт`, `дарьЯ`), simplify split long words, or try **v6.1**
([OFFICIAL, vendor claim, untested]). Combining accent U+0301 vs capitals and
Ukrainian pronunciation remain untested (12_LYRICS::§5).

## §7 · PLATFORM-SPECIFIC PROBLEMS

### LYRIA

  STRUCTURE IGNORED
    Use section tags with arrows or timestamp ranges. One main event per
    range, plainly stated.
    Syntax: 50_GOOGLE_LYRIA::§4 [OFFICIAL].

  THE SONG ENDS EARLY · THE PLANNED ENDING NEVER ARRIVES
    The plan is longer than the model: 45 s–5 min for **Lyria 4**, up to ~3 min for
    Lyria 3.5 in the API, 30 s for Clip. Compress the plan or move to Lyria 4 (5 min),
    Suno v6 (8 min; v6.1 maximum not published) or ElevenMusic (10 min).

  RESULT IS GENERIC
    Time & Place works here too. Describe the shape over time — what is thin
    at the start and what has arrived by the middle. Consider generating the
    instrumental first and the vocal as a separate pass.

  THE PROMPT IS REFUSED OR RETURNS NOTHING
    Remove real artist names and copyrighted lyrics — both are blocked [OFFICIAL].
    Watch for **false artist-name triggers** on ordinary words (e.g. Suno flagged "capo"
    in 2/54 takes [COMMUNITY, tested]; Lyria API flagged Russian "терминатор" [COMMUNITY])
    — rephrase the suspicious word. On **Lyria 4 API**, any uploaded audio reference with
    singing/speech/humming returns HTTP 400 `prohibited_content` (instrumental only on API;
    use Flow Music for vocal refs — 50_GOOGLE_LYRIA::§1). If bracketed `[0:00 - 0:06]` ranges
    trigger a refusal on Lyria, test prose timing as a hypothesis [COMMUNITY].
    Remove any exclude list on Lyria; keep at most one short exclusion clause (14_REPAIR::§3 row 10).

  TEMPO NOT LANDING
    Give the BPM as a number and name the key — Google's guide asks for both
    [OFFICIAL]. 14_REPAIR::§3 row 11.

  IT SANG THE INSTRUCTIONS
    Put the words under a `Lyrics:` header, directions above it (14_REPAIR::§3 row 25).

  NO WAY TO FIX ONE PART
    Lyria 3.5 is single-turn [OFFICIAL]; switch to **Lyria 4** (Gemini API `v1beta` / AI Studio or
    Flow Music), which supports multi-turn localized inpainting, outpainting, lyric & single-stem
    edits via `previous_interaction_id` (`store=True`) or `Part.thought_signature` — never
    re-upload a vocal track as a reference (50_GOOGLE_LYRIA::§4, §8).

  API ERRORS ON LYRIA (`404`, `400 INVALID_ARGUMENT`, `lyria-realtime-exp` `4xx`)
    - **HTTP 404** in SDK `>= 3.0.0`: all Lyria models live on **`v1beta` only** — pin
      `api_version="v1beta"` and `timeout >= 300_000` ms (50_GOOGLE_LYRIA::§8).
    - **`400 INVALID_ARGUMENT` on `lyria-4`:** `lyria-4` rejects images and unsupported params
      (`system_instruction`, `thinking_config`, `audio/l16`, tools, grounding, caching) — route
      image-to-music to `lyria-3.5` / `lyria-3-clip-preview` (50_GOOGLE_LYRIA::§8).
    - **`lyria-realtime-exp` WebSocket close / `4xx`:** shut down 2026-12-15 with no direct
      streaming replacement (50_GOOGLE_LYRIA::§9).

### GOOGLE FLOW MUSIC

  A REPLACE BREAKS THE MIX
    Scope the instruction tightly — name the one part to change, and name
    what must stay untouched.

  AN EXTENSION CHANGES STYLE
    Restate the style anchor inside the extension instruction. Do not assume
    continuity is inherited.

### ELEVENMUSIC (`music_v2_5` · 51_ELEVEN_COMPARE::§1)

| Symptom / Error | Cause [OFFICIAL] | Fix |
|---|---|---|
| Generic / average track | Left 1+ of the 5 questions open (genre, mood, instruments, tempo, era) | Answer all 5 explicitly ("French house, 122 BPM…" vs "upbeat electronic track") |
| Overcrowded intro | Omitted `"just"` / silence cue | `"start with just …"`, `"then"`, `"bring in"` |
| Delivery or break sung as lyrics | Put description inside `( )` in plan `text` | `( )` = phonetics only; move break to `{instrumental break}` and vocal style to English `positive_styles` |
| `bad_prompt` / `bad_composition_plan` | Artist/band/song/label name or copyrighted lyrics (`400`) | Use returned `prompt_suggestion` / `composition_plan_suggestion`; describe sound without names (no suggestion = harmful-content block → rewrite) |
| Audio Reference ignores target genre | Audio Reference is NOT remix / genre-transfer | Keep reference close to target genre; steer differences in prompt |
| UI edits not heard | Clicked edit, saw `"Song composition has changed"` without regenerating | Press **Generate** to apply section/style edits |
| Weak vocal expression / download blocked | Needs delivery words (`raw`, `belted`, `whispered`) / artist reference blocks download | Regenerate weak section in Composer or plan; remove third-party song reference |

### INSTRUMENTAL-ONLY FALLBACK (NO VOCALS)
  When a track needs zero vocals across the Vocal Trio: use **Suno** with the Instrumental toggle (`instrumental: true` in MCP, no vocal words in Style) or **Google Lyria 4** with `"Instrumental only, no vocals."` (50_GOOGLE_LYRIA::§3) or **ElevenMusic** with `"instrumental only"` (51_ELEVEN_COMPARE::§1).

### SUNO

  Suno-specific interface behaviour, field limits, sliders and features are
  documented in 30_SUNO_CORE. This file covers what is diagnosable from the text of
  a prompt, plus the early v6 reports in 14_REPAIR::§5.


// ═══════════════════════════════════════════════════════════════
// END OF 13_DIAGNOSE.md · SunoForge v5.1.0
// Companion file: 14_REPAIR.md (14_REPAIR::§3 Repair Table, 14_REPAIR::§5 Failure Modes)
// ═══════════════════════════════════════════════════════════════
