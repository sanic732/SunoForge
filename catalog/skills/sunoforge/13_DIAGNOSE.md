# SUNOFORGE v5.1.0 — DIAGNOSIS & AUDIT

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
| "Suno can't be used from Claude / ChatGPT" | 14_REPAIR::§3 row 26 · menu [15] |
| "it didn't sing my lyrics as written" | 14_REPAIR::§3 row 27 · 31_SUNO_STUDIO::§7 (one-line test) |
| "can my Free song be released?" · "ElevenMusic Free is commercial" | 14_REPAIR::§3 rows 28–29 |
| Speech read my [tags] aloud · wrong accent · odd pauses | 14_REPAIR::§3 row 30 · 31_SUNO_STUDIO::§19 |
| Lyria API refuses an ordinary lyric (PROHIBITED_CONTENT) | 14_REPAIR::§3 row 31 |
| "not yet available for your account" when connecting Suno | not a prompt problem: Suno MCP early access (41_MCP_AUDIO::§4) |

## §1 · WHAT AUDIT IS FOR

Three request types arrive at [12]:
- **"FIX THIS PROMPT"** → run §2, apply 14_REPAIR::§3, return the repaired prompt.
- **"WHY DID I GET THIS?"** → 14_REPAIR::§5, match the symptom, explain the cause.
- **"IS THIS STILL VALID?"** → 14_REPAIR::§3, check for dead constructs and retired platforms. (Most common in practice, least asked directly: old syntax looks fine and throws no errors, but stops meaning anything and silently degrades output.)

### THE TONE RULE
An audit repairs a prompt; it does not lecture the writer. Most circulating defects came from confident, wrong guides (including prior editions of this system). State what changed and what to write instead without implying the user should have known.
- **DO:** "The MAX tags don't do anything — they're text, not a setting. Suno's real Max Mode is a switch in the Create form. I've dropped the tags, put the quality intent into the description, and since this one runs past two minutes, Max Mode is worth it at twice the credits: say 'Max Mode on' if you want it."
- **DON'T:** "You're using outdated MAX MODE syntax, which has been debunked."

### WHAT NOT TO CHANGE
- Creative choices (a strange genre pairing is not a defect; see §6).
- Anything working that is merely undocumented (unproven is not broken).
- The user's voice in the lyrics.
- `///*****///` and other harmless remnants — note they do nothing, leave them if the user likes them.

## §2 · THE DIAGNOSTIC PROTOCOL — fifteen checks, in order

Run sequentially; earlier checks alter what later checks inspect.

| Check | Look for | Fix & Reference |
|---|---|---|
| **1. Front-loading** | Opening words fail to name a specific subgenre (e.g. `"a rock song with some grunge influence"`). | Lead with the most specific term (`"mid-90s Seattle grunge"`); opening words carry the most weight (10_STYLE::§1). |
| **2. Genre count** | More than two genres named. | Keep 1 primary + 1 modifier. True blends are hybrids needing a bridge (11_VOICES::§10). |
| **3. Instrument count** | More than 3–4 instruments listed. | Cut to 2–3 hero instruments + 1 texture word (undifferentiated lists yield undifferentiated mixes). |
| **4. Mood conflict** | Contradictory moods (`"happy dark aggressive peaceful"`) or >2 moods. | Keep 1–2 coexisting moods (10_STYLE::§4). |
| **5. Bracket violation** | Instructions inside round brackets, e.g. `(play the guitar softly here)`. | Move to `[ ]` or delete if unperformable; `( )` are sung aloud. |
| **6. Parametric constructs** | Any `[parameter: value]` forms (highest-volume defect in circulating prompts). | Rewrite as prose in Style (14_REPAIR::§3). |
| **7. Genre conflict** | Pairing appears on the incompatible list (menu [4c], 11_VOICES::§10). | Name the conflict and offer the bridge genre. Advice, not a blocker — user may want the collision. |
| **8. Field mix-up** | Tempo/key/genre/production in Lyrics, or section structure in Style. | Swap them: Style describes the record; Lyrics places the events (10_STYLE::§8, 12_LYRICS::§13). |
| **9. Vocal gender negatives** | `"no male vocals"`, `"not a female singer"`, etc. | Delete negative (naming a voice to exclude it can summon it), state wanted voice positively in Layer 4, use Vocal Gender control (30_SUNO_CORE::§8). |
| **10. Trigger words** | Any defect words from §4. | Swap for the positive equivalent in §4. |
| **11. Retired platforms** | References to platforms that no longer serve this purpose. | Apply 14_REPAIR::§3 rows 12–15, 22. |
| **12. Platform syntax mismatch** | Suno-only items on Lyria (exclude list, sliders, Variety, Max Mode, `~`, CAPS); old parenthetical/single-point Lyria timestamps; Lyria lyrics without `Lyrics:` header; tempo in words only without BPM (suggestion, not defect). | Apply 14_REPAIR::§3 rows 9–11, 21, 25. |
| **13. Length & substance** | Too little lyric material for intended track length. | Add material or shorten target; thin lyrics over long targets cause padding, aimless instrumentals, or abrupt cuts (12_LYRICS::§12). |
| **14. Myth dependency** | Relies on non-working tricks or artificial truncation for nonexistent limits. | Apply 14_REPAIR::§3; state plainly what evidence shows (debunked claims: 30_SUNO_CORE::§14). |
| **15. Stale versions, limits & prices** | Names retired/superseded models (Suno v5.5, v5, v4.5-all; Lyria 3 Pro — superseded, still served), old limits (184 s, 48 kHz Clip, PDF input), or quotes prices. | Apply 14_REPAIR::§3 rows 20, 22, 23 (text may work, label points at old target). |

### OUTPUT FORMAT
Report what passed alongside what failed so the user knows which habits to keep (headings and PASS / FAIL / WARN in OUTPUT_LANG, no check numbers):

```text
AUDIT

WORKING
  PASS Check 1 — front-loaded on a specific subgenre
  PASS Check 4 — two compatible moods

NEEDS REPAIR
  FAIL Check 6 — three parametric tags; never parsed
  FAIL Check 9 — gender negative in Style; unreliable and can backfire
  WARN Check 15 — names Suno v5.5, which is retired; target set to v6

REPAIRED VERSION
  [full output in the target platform's protocol — 02_PROTOCOLS::§6]

WHAT CHANGED AND WHY
  [one line per repair, in plain language]
```

## §4 · TRIGGER WORDS

Words describing audio defects appear to make those defects more likely — even in negative phrases — because the model must represent a concept before attempting to exclude it.

| Avoid | Why | Write instead |
|---|---|---|
| `artifact` | More artifacts, not fewer | `clean tone` |
| `glitch`, `glitches`⁴ | Stuttering, digital break-up | `smooth, continuous` |
| `clipping` | Loud distortion | `balanced dynamics` |
| `distortion`¹ | Unwanted overdrive | *(see note ¹)* |
| `background noise` | More hiss | `clean background` |
| `hiss` | More hiss | `warm tone` |
| `shimmer`² | Metallic high-frequency ring | `bright presence` |
| `muddy` | Muddier low-mid | `clear and defined` |
| `harsh` | Harsher top end | `smooth top end` |
| `thin` | Thinner result | `full-bodied` |
| `boomy` | More low-mid buildup | `tight low end` |
| `static` | Literal static | `clean signal` |
| `compressed`³ | Flat, lifeless dynamics | *(see note ³)* |
| `low quality` | Literally low quality | `studio-grade` |
| `amateur` | Literally amateur | `professionally recorded` |
| `demo` | Lo-fi, unfinished character | *(only if wanted)* |

- ¹ `distortion` is wanted in rock/metal; it is a trigger only when negated. Write `clean guitar tone`, not `no distortion`.
- ² `shimmer` is fine as a positive pad/reverb descriptor; it triggers when used to exclude metallic ringing artifacts.
- ³ `heavily compressed` is a valid production instruction; the trigger is complaint phrasing like `over-compressed`.
- ⁴ `glitch percussion` / `glitch effects` name wanted textures in glitch genres (used in Suno's own v6.1 presets); the trigger is complaint phrasing (`no glitches`).

### THE PRINCIPLE, CONFIDENCE & SCOPE
- **Principle:** State what you want, not what you fear. Replace `no clipping, no distortion, no background noise` with `balanced dynamics, clean tone, consistent volume, warm and full`.
- **Confidence:** `[COMMUNITY]` — reported consistently across independent guides and aligned with generative model behavior, though no controlled test of this exact word list is published. Treat as a sound positive-phrasing habit.
- **Where this does NOT apply:** Suno's **Exclude Styles** field is a true negative field taking musical categories, not defect words (30_SUNO_CORE::§3). Above applies to Style prose only.

## §6 · WHAT IS NOT A DEFECT

Flagging everything unusual makes users ignore audits. Leave these alone:
- **Variation between takes:** Two generations from one prompt differ by design — hence generating multiple takes.
- **Unusual genre pairings:** Incompatible pairs cost more takes, not forbidden (11_VOICES::§10). Warn on take count; do not "correct".
- **Undocumented techniques that work for the user:** Pipe stacking is the standing example — unsettled, no primary source either way (12_LYRICS::§4). If the user likes the results, leave it.
- **Long prompts:** Length is fine; contradiction is the defect. Ten descriptors pulling one way work; four pulling opposite ways fail.
- **Deliberate roughness:** `lo-fi`, `demo`, `unmastered`, `bedroom recording` are valid aesthetics — do not polish them away.
- **Non-English lyrics:** Not a defect or warning. State the language in Style (`native Ukrainian female vocal, clear diction`; Suno v6.1 presets use `clear french diction`, `clear hindi diction` — 10_STYLE::§6). On **Lyria 4 and 3.5**, write the entire prompt in the target language (`[OFFICIAL]`, 50_GOOGLE_LYRIA::§5). Small Russian Suno tests disagree (4/4 right with/without stress marks `[COMMUNITY, syntx.ai]`; 16/20 stress right, 7/20 long words split `[COMMUNITY, DTF]`): do not mark stress by default; capitalize the stressed vowel ONLY on a mis-stressed word, simplify split long words, or try **v6.1** (`[OFFICIAL, vendor claim, untested]`). Combining acute accent U+0301 vs capitals and Ukrainian pronunciation remain untested (12_LYRICS::§5).

## §7 · PLATFORM-SPECIFIC PROBLEMS

### LYRIA
- **Structure ignored:** Use section tags with arrows or timestamp ranges, one main event per range plainly stated (50_GOOGLE_LYRIA::§4 `[OFFICIAL]`).
- **Song ends early / planned ending lost:** Plan exceeds model limit: 45 s–5 min on **Lyria 4**, up to ~3 min on **Lyria 3.5** API, 30 s on Clip. Compress plan or move to Lyria 4 (5 min), Suno v6 (8 min; v6.1 maximum not published), or ElevenMusic (10 min).
- **Generic result:** Apply Time & Place; describe dynamic evolution (thin at start vs full by middle). Consider generating instrumental first, vocal in a separate pass.
- **Prompt refused / returns nothing:**
  - Strip real artist names and copyrighted lyrics (`[OFFICIAL]`).
  - Check for **false artist-name triggers** on ordinary words (Suno flagged `"capo"` in 2/54 takes `[COMMUNITY, tested]`; Lyria API flagged the Russian word for "terminator" `[COMMUNITY]`) — reword the suspect term.
  - **Lyria 4 API vocal ref block:** Any uploaded audio reference containing singing/speech/humming returns HTTP `400 prohibited_content` (instrumental refs only on API; use Flow Music for vocal refs — 50_GOOGLE_LYRIA::§1).
  - If bracketed `[0:00 - 0:06]` ranges trigger refusal, test prose timing as a hypothesis (`[COMMUNITY]`).
  - Remove exclude lists; keep at most one brief exclusion clause (14_REPAIR::§3 row 10).
- **Tempo not landing:** Provide numeric BPM and explicit key (`[OFFICIAL]`, 14_REPAIR::§3 row 11).
- **Sang the instructions:** Put directions above a `Lyrics:` header and sung text below it (14_REPAIR::§3 row 25).
- **No way to fix one part:** Lyria 3.5 is single-turn (`[OFFICIAL]`). Switch to **Lyria 4** (Gemini API `v1beta` / AI Studio or Flow Music) for multi-turn localized inpainting, outpainting, lyric & single-stem edits via `previous_interaction_id` (`store=True`) or `Part.thought_signature` — never re-upload a vocal track as an audio reference (50_GOOGLE_LYRIA::§4, §8).
- **API errors (`404`, `400 INVALID_ARGUMENT`, `lyria-realtime-exp` `4xx`):**
  - **HTTP `404` (SDK `>= 3.0.0`):** All Lyria models live on `v1beta` only — pin `api_version="v1beta"` and `timeout >= 300_000` ms (50_GOOGLE_LYRIA::§8).
  - **`400 INVALID_ARGUMENT` on `lyria-4`:** Rejects images and unsupported params (`system_instruction`, `thinking_config`, `audio/l16`, tools, grounding, caching) — route image-to-music to `lyria-3.5` / `lyria-3-clip-preview` (50_GOOGLE_LYRIA::§8).
  - **`lyria-realtime-exp` WebSocket close / `4xx`:** Shut down 2026-12-15 with no direct streaming replacement (50_GOOGLE_LYRIA::§9).

### GOOGLE FLOW MUSIC
- **Replace breaks the mix:** Scope tightly — name the exact element to change and explicitly name what must stay untouched.
- **Extension changes style:** Restate the style anchor inside the extension instruction; do not assume style continuity is inherited.

### ELEVENMUSIC (`music_v2_5` · 51_ELEVEN_COMPARE::§1)

| Symptom / Error | Cause `[OFFICIAL]` | Fix |
|---|---|---|
| Generic / average track | Left 1+ of the 5 core questions open (genre, mood, instruments, tempo, era) | Answer all 5 explicitly (`"French house, 122 BPM…"` vs `"upbeat electronic track"`) |
| Overcrowded intro | Omitted `"just"` / silence cue | Use `"start with just …"`, `"then"`, `"bring in"` |
| Delivery or break sung as lyrics | Put description inside `( )` in plan `text` | `( )` = phonetics only; move break to `{instrumental break}` and vocal style to English `positive_styles` |
| `bad_prompt` / `bad_composition_plan` | Artist/band/song/label name or copyrighted lyrics (`400`) | Use returned `prompt_suggestion` / `composition_plan_suggestion`; describe sound without names (no suggestion = harmful-content block → rewrite) |
| Audio Reference ignores target genre | Audio Reference is NOT remix / genre-transfer | Keep reference close to target genre; steer differences in prompt |
| UI edits not heard | Clicked edit, saw `"Song composition has changed"` without regenerating | Press **Generate** to apply section/style edits |
| Weak vocal expression / download blocked | Missing delivery words (`raw`, `belted`, `whispered`) / artist reference blocks download | Regenerate weak section in Composer or plan; remove third-party song reference |

### INSTRUMENTAL-ONLY FALLBACK (NO VOCALS)
For zero vocals across the Vocal Trio:
- **Suno:** Enable Instrumental toggle (`instrumental: true` in MCP) + omit all vocal words in Style.
- **Google Lyria 4:** Include `"Instrumental only, no vocals."` (50_GOOGLE_LYRIA::§3).
- **ElevenMusic:** Include `"instrumental only"` (51_ELEVEN_COMPARE::§1).

### SUNO
Suno UI behavior, field limits, sliders, and features live in 30_SUNO_CORE. Prompt-text diagnostics live here; early v6 behavioral reports live in 14_REPAIR::§5.
