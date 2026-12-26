# SUNOFORGE v5.1.0 — SUNO CORE (MODELS, FIELDS & CONTROLS)

## §1 · VERSION MATRIX

Quotes in §1 are from Suno's v6 announcement (`https://suno.com/blog/introducing-v6`) and v6 FAQ (`https://help.suno.com/en/articles/13924481`). [OFFICIAL] v6 launched 2026-09-09 as "a new generation of music models developed with our industry partners, including Warner Music Group, BMG and Believe". (Help article wording was edited after capture, re-checked 2026-10-28; facts hold.)

| Selectable Model | Plan Tier | Role & Vendor Notes |
|---|---|---|
| `v6` (SunoForge default) | Pro, Premier, Platinum | [OFFICIAL] "Flagship model… reliable, precise and consistently delivers polished music across every genre and style. When you know what you want, v6 helps you get there." Help: "Recommended for most songs." |
| `v6-wild` | Pro, Premier, Platinum | [OFFICIAL] "Built for exploration… less predictable and more varied, producing unexpected, textured and ambitious results. It gives you new ideas to riff on, build from or bring back into v6 for further refinement." CEO to press: if seeking a specific thing, v6-wild "may not be the right thing for you" [COMMUNITY: press interview]. |
| `v6.1` | Pro, Premier, Platinum | [OFFICIAL, released 2026-12-14] Feedback update; v6/v6-wild remain in picker (no retirement announced; no `v6.1-mini`). SunoForge keeps `v6` default (no independent v6 vs v6.1 benchmarks published [COMMUNITY: The Next Web]). Recommend `v6.1` first on Pro+ for cleaner vocals/tracks or muffled v6 takes. |
| `v6.1-wild` | Pro, Premier, Platinum | [OFFICIAL, released 2026-12-14] "More varied melodies every time you create"; "better for fringe genres: your punk song will have gritty vocals" [OFFICIAL, vendor claim, untested]. Rule: explore on wild, refine on base. |
| `v6-mini` | All plans (incl. Free) | [OFFICIAL] "Fastest and free version of our premium v6 models"; "A faster, lighter version of v6. Good for quick iterations." |
| Custom Models (`custom_model_id`) | Pro, Premier, Platinum | [OFFICIAL] Listed in same picker: "Models trained on your own music." Powered by v6 (§6). Sharing: Premier (Platinum sharing not stated). |
| Speech (beta) | Separate Create tab | [OFFICIAL] Opened "to everyone" on web & mobile since 2026-10-01 ("every plan" wording not re-found 2026-12). Separate tab next to Songs; voice + music in one generation (31_SUNO_STUDIO::§15). |

### v6.1 STATED CHANGES & UNKNOWNS
- **Stated improvements** [OFFICIAL, vendor claim, untested — Suno blog & help, 2026-12-14]:
  - Crisper vocals and clearer/stronger instruments; addresses v6 "muffled audio and fidelity degradation in longer songs".
  - "Words across languages are pronounced more accurately and clearly."
  - "Hold quality better from the first second to the last" (acknowledges v6 "some songs drifted from your prompt and picked up errors toward the end").
  - "Less stem bleed"; "improved MIDI conditioning" ("will more closely follow your file").
  - "Listens better to longer, more detailed prompts, especially if prompting for a specific part of a song"; recommends `[bracket]` production cues ("will adhere better than any model before") and "better duets" ("two voices pick up where they are supposed to").
- **NOT PUBLISHED for v6.1**: Maximum track length (do NOT assume 8 min without confirmation), character limits, or compatibility with Voices / Custom Models / Speech / Sounds / covers / extends / mashups. When using a Voice or Custom Model, offer `v6` first unless explicitly testing `v6.1`.
- **Prompt sizing tip** [COMMUNITY, asserted, unverified]: Write the full Style line for `v6.1`; use 2–3 strong descriptors for `v6.1-wild`.

### PICKER, RETIREMENT, CREDITS, LENGTH & ADDRESSING
- **Picker UI**: Top-right corner of Create form; persists until changed [OFFICIAL]. Web shows "Pro" badge on v6/v6-wild [COMMUNITY + first-hand]. Mobile app (first-hand 2026-12-21, Pro) lists `v6.1 · Pro` (pre-selected), `v6.1-wild · Pro`, `v6 · Pro`, `v6-wild · Pro`, `v6-mini` (Free), plus 4 top modes: Simple Song, Custom (Advanced) Song, Visuals, Speech.
- **Pre-v6 retirement** [OFFICIAL]: All models prior to v6 (`v5.5`, `v5`, `v4.5-all`, `v4.5+`, older) are retired. Free tier moved from `v4.5-all` to `v6-mini`. Old library songs remain unchanged and can be listened to, shared, remastered, and covered, "but any new iterations will be made with our latest models." Guides/presets naming pre-v6 models reference unselectable labels (prompt text may still work; repair via 14_REPAIR::§3).
- **Length** [OFFICIAL]: "Up to 8 minutes of music in a single generation across v6, v6-wild, and v6-mini." For `v6.1` / `v6.1-wild`: max length is NOT PUBLISHED (MCP `duration`: 15–360 s). Beyond single-gen limits, use Extend from track end.
- **Credits (1 generation = 2 songs)** [OFFICIAL]: v6 and v6.1 cost "10 credits for two songs." Image/video inspiration costs more; optional Max Mode uses more credits (no official multiplier; 2x on v6 [COMMUNITY + first-hand]).
- **How v6 wants to be addressed** [OFFICIAL]: Understands musician vocabulary ("vocals, instrumentation and structure to mood, references and the overall feel… Describe what you want and v6 figures out how to get there") while supporting legacy prompting styles. In Simple mode, the model selects workflows (Cover, Remix, Extend) automatically if desired.

## §2 · THE STYLE FIELD — limits, weighting, and the myth

### CHARACTER LIMITS & ATTENTION
- [OFFICIAL] Suno publishes no numeric web UI character limit for Style or Lyrics.
- [OFFICIAL, MCP schema 2026-11-04] Style ≤1,000 chars · Lyrics ≤5,000 · Exclude Styles ≤1,000 · Simple-mode description ≤3,000 · Speech script ≤5,000 (41_MCP_AUDIO::§1). Web form matched these on v5.5 and v6 [COMMUNITY].
- [COMMUNITY] Measurable influence fades before the hard limit (pre-v6 practical ceiling ~300–400 chars; untested on v6).
- [UNVERIFIED] Myth: "Attention collapses after 200 characters." No controlled test showed a cliff, and for v6.1 Suno claims it "listens better to longer, more detailed prompts" [OFFICIAL, vendor claim, untested].

### LONG OR SHORT ON v6 / v6.1?
- [OFFICIAL] Suno directs natural-language musician descriptions; complex, multi-part instructions are welcome. For v6.1, Suno highlights section-specific `[bracket]` production cues in Lyrics rather than bloated Style walls [OFFICIAL, vendor claim, untested].
- [COMMUNITY, tested (weak, n=1)] On identical lyrics, a musician brief (instrument roles, ~100 BPM, vocal, Exclude) beat a comma tag list that yielded generic pop.
- [COMMUNITY] Moe Lueker (~150 v6 songs; Suno-sponsored video/early access, affiliate/paid guide; 2026-09-19, `https://moelueker.com/blog/suno-v6-guide`) found a detailed style "wasn't clearly better than a four-word one" on identical lyrics. Another guide advises per-instrument/per-section sentences and "say everything twice" (Style + section label). Launch users split between "wants to be directed exactly what to do" and "old prompts won't work."
- **Universal rule**: Concrete musical decisions beat vague adjectives, and leading words carry the most weight.

### PRACTICAL SHAPE
Slot order (write as one plain prose sentence—NOT bracketed `[parameter: value]` syntax, which is ignored; 12_LYRICS::§1):
`genre + era · mood (1–2 words) · 3–4 instruments with roles · vocal gender & character · production signature · prose parameters (BPM, key, space)`

- **Example**: `mid-90s Seattle grunge, weary and defiant, detuned electric guitar carrying the riff, heavy bass locked to punchy live drums, male baritone with a gravelly worn delivery, analog tape saturation, wide stereo field, 92 BPM, D minor`
- **Critical**: Set **Variety = 0** for engineered Style prompts, otherwise v6/v6.1 may rewrite Style before generating (§4).

## §3 · EXCLUDE STYLES — the negative field

- **Mechanics**: [OFFICIAL, 2024] Dedicated field for styles, instruments, or vocal traits to omit (launched as Pro/Premier beta; displays items with leading minus like `-piano`). Present in v6 More Options panel [COMMUNITY, v6; current plan gating unstated officially].
- **Storage behavior** [COMMUNITY, HookGenius v6 guide ed. 2026-10-22, `https://hookgenius.app/learn/suno-v6-guide/`, n=1 account]: Post-generation, Suno renders Exclude items after the untouched byte-for-byte Style prefix with leading minuses in entry order. `-term` is display formatting, not Style syntax (typing `-term` in Style is untested).
- **Why use it on v6** [COMMUNITY, v6]: Far more necessary than prior versions. Asking in positive Style/Lyrics to "remove humming" caused *more* humming; put negatives in Exclude Styles. Keep negatives out of Style (at most 1–2 immediately following a strong positive, as naming a concept in Style can summon it [COMMUNITY]).
- **Best uses**: Removing genre-default instruments, suppressing production tropes (`polished pop production`, `auto-tune`), keeping modern eras out of period pieces.

### VOCAL GENDER CONTROL
- [OFFICIAL, help 10153473 ed. 2026-09-09] Custom mode → Advanced Options ("More Options" on v6 [COMMUNITY]) → **Vocal Gender** (`Male` or `Female`), optionally paired with a Style timbre word (e.g., `blues rock with gritty male vocal` + `Male`). Simple mode: write `male` or `female` in description. [COMMUNITY] The UI selector is the most reliable gender control available.
- **History note**: The 2024 pairing `[female vocals]` in Lyrics + `male vocals` in Exclude Styles came from 2024-09-19 release notes [OFFICIAL, pre-v6; verified 2026-12-20], is absent from current help articles (10153473 ed. 2026-09-09; 3161921 ed. 2025-12-19) [checked 2026-11-05], and is untested on v6/v6.1 (absence does not prove it broke).

### HOW TO WRITE EXCLUDE LISTS
Use 8–12 specific musical terms, not DSP/engineering jargon or vague judgments.
- **Good**: `EDM, auto-tune, overproduced, electronic drums, heavy bass, crowd noise`
- **Weak (engineering)**: `brick-wall compression, dithering, sidechain`
- **Weak (non-musical)**: `bad sound, weird, cheap`

| Target Genre / Fix | Ready Exclude List |
|---|---|
| Lo-fi / chill | `EDM, aggressive, auto-tune, heavy drums, screaming, bright, overproduced, trap bass` |
| Rock / metal | `synth pop, smooth jazz, gentle, lo-fi, whisper vocals, acoustic, mellow, electronic` |
| Pop / radio | `death metal, noise, lo-fi, experimental, drone, harsh, distorted vocals, dissonant` |
| Jazz | `EDM, distorted guitars, auto-tune, screaming, trap, 808, blast beats, overproduced` |
| Hip-hop / trap | `orchestral, acoustic guitar, country, folk, operatic, jazz scat, classical` |
| Cinematic / epic | `lo-fi, bedroom recording, punk, garage, raw, minimal, muffled, thin` |
| Country | `EDM, synthwave, death metal, auto-tune, robotic, electronic drums, dubstep` |
| Ambient / sleep | `drums, vocals, loud, aggressive, fast, energetic, distorted, bass-heavy` |
| Folk / acoustic | `EDM, synthesizers, distortion, electronic drums, auto-tune, stadium reverb, trap hi-hats` |
| Gospel | `lo-fi, whisper, minimal, cold, robotic, distorted, sparse` |
| Intro humming fix | `humming, vocalise, wordless vocals` (addresses common v6 launch complaint) |

## §4 · MAX MODE, VARIETY AND DURATION — the v6 controls

### MAX MODE
- **Definition** [OFFICIAL, v6 FAQ `https://help.suno.com/en/articles/13924481`, since 2026-09-09]: Toggle spending more compute for consistency. Best for: songs >2 min, faithful covers, style transfer between songs, and keeping vocals/style consistent end-to-end. Standard mode suffices for quick ideas and short songs.
- **Credit cost**: "More credits" [OFFICIAL]. UI tooltip: "Uses more compute to maximize consistency throughout the song. Costs 2x credits per song." [COMMUNITY: UI capture]. MCP matches 2x: 20 credits per 2-take generation instead of 10 [first-hand, Pro, 2026-11-04; 41_MCP_AUDIO::§3]. Availability on `v6-mini` or Free is undocumented [UNVERIFIED].
- **Late-song degradation**:
  - [COMMUNITY, measured, n=1 user, 2026-09-20] Standard-mode dense 3:32 track lost dynamic range progressively (peak-to-RMS ~3.0–4.6 dB in min 1 → 2.5–2.9 dB in min 2 → 1.9–2.3 dB after 2:00 as loudness rose; 1:10 takes showed none). Users report "muffled after ~2:30" and say Max Mode reduces but doesn't eliminate it [COMMUNITY].
  - [COMMUNITY, listening obs., n=5, MasterForge 2026-09] Without Max Mode v6 drifted after ~1 min; with Max Mode drift beat v5.5 on 4/5 tracks. For `v6.1`, Suno claims whole-track consistency even without Max Mode [OFFICIAL, vendor claim, untested].
- **When SunoForge recommends it (`SUNO_MAX_MODE = "suggest"`)**: Target >2 min; faithful covers; style transfer; release-ready tracks needing start-to-finish vocal hold. Skip on sketches/drafts.
- **Warning — UI toggle vs prompt folklore**: Real Max Mode is the UI/MCP toggle. Prompt text like `[Is_MAX_MODE: MAX]` or `(MAX)(MAX)(MAX)(MAX)` is v4-era folklore (§14) that does NOT activate the toggle. Strip the tags; use the toggle.

### VARIETY
- **Definition** [OFFICIAL, v6 FAQ, since 2026-09-09]: "Introduces variety in your outputs by adjusting and updating your style prompts. If you'd like to retain full control of your style tags, reduce the Variety slider to 0." Above 0, Suno rewrites Style differently per take [COMMUNITY, observed on camera]. Same rule confirmed on v6.1 product page [OFFICIAL, verified 2026-12-20; untested on v6.1].
- **Steps** [OFFICIAL, MCP schema 2026-11-05; UI labels COMMUNITY]:
  - `0` Off ("Exact style") · `1` Normal ("Balanced variety") · `2` High ("Distinct styles") · `3` Extra ("Bold exploration") · `4` Max ("Unreasonably varied").
  - Reported defaults: `1` (Normal) on `v6`/`v6-mini`; `0` (Off) on `v6-wild` [COMMUNITY].
- **Measured impact** [COMMUNITY, HookGenius ed. 2026-10-22, 27 renders × 2 takes]: Variety `0` kept pasted Style exact in 52/54 takes; Variety `1` (Normal) rewrote Style in 30/30 takes. Lyrics, Title, and Exclude Styles were never altered at any setting.
- **System rule**: Engineered Style (recipes, clones, client briefs) → **Variety 0** (check first if "Suno ignored my style"). Loose ideas → default (`1`). Exploring → High (`2+`) or switch to `v6-wild`/`v6.1-wild`.

### DURATION
- **Controls**: Added 2026-07-20 on web (`v5.5`) [OFFICIAL]. On `v6` [COMMUNITY]: `Auto`, or `Custom` from `0:10` to `6:00` in 5-sec steps (`3:00` reported default; `6:00` custom often stops early or trails silence; mobile availability undocumented). Single generation reaches up to 8 min on `v6`/`v6-wild`/`v6-mini` [OFFICIAL] (beyond 6:00 slider, driven by lyric length; beyond 8:00, use Extend; `v6.1` max unpublished). Historical note: old free model hit 7:59 first-hand (2026-07); "2-min free cap" was always a myth.
- **Behavior & pairing** [COMMUNITY]:
  - Duration is a **target**, not a hard guarantee: too few lyrics for a 5:00 target causes instrumental drift, padding, or early cuts; unresolved endings at target can cut abruptly.
  - Rule of thumb: **~1 minute ≈ 1 verse + 1 chorus** at moderate tempo. Match lyric count to target duration.
  - On `Auto`, `v6` runs longer than `v5.5`. Under ~3:30 holds fidelity best on standard `v6`; for longer pieces, either enable Max Mode, try `v6.1`, or build the second half via Extend.

## §5 · VOICES — your own voice

- **Overview & Access**: [OFFICIAL, launched 2026-03-26] Replaced Personas ("Style Personas are still available within the Voices menu"; UI shows "Voice (new)" and "Style Voice (legacy)" [COMMUNITY]). Marketed for Pro/Premier on plan table (locked on Free in 2026-10-28 table), though 2026-08-07 release notes stated iOS/Android Voices were "Now available to try on free plans. Do more on paid plans" (`https://suno.com/release-notes`) — pages conflict; verify in-app. 18+ only; country-restricted (list unpublished) [OFFICIAL].
- **Surfaces**: Web, mobile, and Suno MCP (`voice_id`; 41_MCP_AUDIO::§4) [OFFICIAL]. Not offered in web Speech UI [COMMUNITY]; MCP `speech-create` schema lists `voice_id` [OFFICIAL, schema, untested]. Does not apply to instrumentals [COMMUNITY].
- **Creation & Input** [OFFICIAL, help ed. 2026-05-01 & blog 2026-06-05, pre-v6]:
  - 3 sources: library song vocal, live mic recording, or audio upload.
  - Length: 15 s to 4 min upload; you select the best 2 min ("Aim for at least a minute if you can"). Claim that "90–120 s varied singing is optimal" is [UNVERIFIED].
  - Audio quality: Neutral quiet room (no echoing bathroom/hallway) with decent mic acapella is best; backing music is accepted via automatic stem extraction.
- **Verification, Privacy & Legal** [OFFICIAL]: Requires reading a displayed spoken phrase aloud to match against the sung audio + rights affirmation checkbox. Own voice only; uploads fall under Suno's general ToS training license (61_LEGAL::§3). Only the creator can generate with their Voice, though others can cover/remix shared songs made with it [OFFICIAL]. Cost: normal generation credits (no separate fee published).
- **v6 / v6.1 & Workflow**:
  - [OFFICIAL] Must select a compatible model (Voices help still outdatedly says v5.5). Legacy voices show "Upgrade Voice to v6" [COMMUNITY]. **`v6.1` compatibility is NOT PUBLISHED** — default to `v6` unless testing.
  - Draft with stock vocals first; apply Voice on final takes. Raise **Audio Influence** "up fairly high" if likeness is weak [OFFICIAL, pre-v6]. Expect vocal character rather than an exact clone; include wide pitch/dynamic range in source audio.
  - **Duets warning** [COMMUNITY, tested]: Pairing a saved Voice with a second same-gender voice on `v6` collapsed into one voice — use strong gender/register contrast or test on `v6.1`.

## §6 · CUSTOM MODELS — train on your catalog

- **Specs & Access** [OFFICIAL]: Pro, Premier, Platinum. Upload **6+ songs** (bulk upload supported; UI suggests **24+ songs** for best results [COMMUNITY]), train in ~2–5 min, up to **3 models** max. Appears in model picker. Creating a model costs credits [COMMUNITY].
- **Sharing & MCP** [OFFICIAL]: Since 2026-10-15, Premier can share a model with up to 10 collaborators with "double the inputs" (31_SUNO_STUDIO::§17; deleted models cannot generate). MCP supports generating on existing models via `custom_model_id` (`S21`), while training stays on `suno.com`.
- **Model Version & Rights**: Existing custom models auto-upgraded to `v6` (old outputs unchanged) [OFFICIAL, v6 FAQ]. Help still states "Fine-tune v6"; whether `v6.1` runs Custom Models and Custom Model output ownership rules are **NOT PUBLISHED**. Uploader must own all rights to training tracks (enforced via ToS, not technical filter) [OFFICIAL]; effect of copyright complaints on trained models is [UNVERIFIED].
- **What Transfers & Strategy** [COMMUNITY]: Transfers arrangement habits, harmonic tendencies, production texture, and instrument palette — NOT lyrics, melody, or a specific singer. Consistency beats track count (6 genres = muddled average). Build task-specific models:
  - *Band*: 6+ tracks from one project → signature arrangement.
  - *Beat*: 6+ lo-fi/trap instrumentals → consistent groove & mix.
  - *Score*: 6+ cues → reusable soundtrack generator.
  - *Client*: client catalog (with written permission) → on-brand music.

## §8 · SLIDERS

- **Weirdness**: Safe → Chaos; "50% is the 'normal' expected result" [OFFICIAL, help "Creative Sliders" ed. 2025-06-03, pre-v6].
- **Style Influence**: Loose → Strong adherence to Style text [OFFICIAL, same page].
- **Audio Influence**: Appears only with an Audio Upload [OFFICIAL, same page] or Voice ("up fairly high" [OFFICIAL, Voices help ed. 2026-05-01]). Not officially documented for covers/remixes, though observed on a `v6.1-wild` cover [COMMUNITY].
- **Vocal Gender** (§3) & **Variety** (§4).
- *Note on defaults*: Reported v6 defaults `50 / 50 / 25` (Weirdness / Style / Audio) are [UNVERIFIED, no source 2026-11-05].

### STARTING RANGES (v4.5–v5.5 COMMUNITY baselines — adjust by ear on v6/v6.1)
- **v6 observations** [COMMUNITY]: Moe Lueker (2026-09-19) used Weirdness `30–50` for detailed prompts, `50–90` for exploration (artifacts above `90`), and Style Influence `~40` (generic) or `~65` (precise). Another user cured muffled `v6-wild` vocals with Weirdness `~20` / Style Influence `~80`. For **Extend**, keep Weirdness lower than base (`~45–55%`) to avoid abrupt genre shifts [COMMUNITY, pre-v6].

| Goal / Genre | Weirdness | Style Influence | Notes |
|---|---|---|---|
| Authentic genre recreation | 20–35% | 90–100% | Strict fidelity |
| Balanced creative fusion | 40–50% | 70–85% | Safe hybridizing |
| Wild experiment | 70%+ | 40–60% | Or switch to `v6-wild` / `v6.1-wild` |
| Faithful remix | 20–30% | 90%+ | Holds close to source |
| Transformative remix | 50%+ | 60–75% | Reimagines arrangement |
| Pop / radio | 20–35% | 85–95% | Predictability is the goal |
| Country | 25–40% | 85–95% | Genre fidelity critical |
| Gospel / choir · Folk / acoustic | 25–45% | 80–95% | Keeps arrangement legible |
| Jazz / classical | 30–50% | 75–95% | Accuracy prioritized |
| Cinematic / epic · Ambient / drone | 30–55% | 75–90% | Controlled drama / texture |
| Instrumental · Trap / rap | 35–55% | 70–90% | Clarity over surprise |
| Vocal-forward | 40–50% | 80–95% | Protects vocal clarity |
| Rock / metal | 40–60% | 70–85% | Lower weirdness = cleaner guitars |
| Lo-fi / hip-hop | 45–65% | 65–80% | Groove benefits from slack |
| Metalcore / extreme · Drum & bass | 45–65% | 70–85% | [COMMUNITY, v6] `v6` reported weak here — try `v6-wild` / `v6.1-wild` |
| Electronic / EDM | 50–80% | 50–70% | Tolerates chaos well |

## §11 · LYRICS EDITOR

- **Web rebuild (2026-07-09)** [OFFICIAL]: Includes **Lyricist** (reusable writing voice), natural-language editing requests, rhyme/reference **Variations and References**, user-placed **Song structure labels** ("Verse", "Outro", etc.), Autosave, and Full-screen view. Plan table also lists **Co-write with Suno**, **Inspire**, and **Magic Song Descriptions** [OFFICIAL].
- **Prompting impact**: Support two parallel workflows (12_LYRICS::§2) — (1) Web editor users placing UI structure labels, and (2) Mobile, copy-paste, MCP/automation, or precision users supplying pre-tagged `[Section]` lyrics directly.

## §14 · MYTHS — kept here so they stop circulating

| Myth | Reality & Source Status |
|---|---|
| "`[Is_MAX_MODE: MAX]` or `(MAX)` tags unlock hidden quality" | [UNVERIFIED] Jan 2026 controlled test found zero effect (single Reddit origin). Real **Max Mode** (2026-09-09) is a UI/MCP toggle (§4); prompt text never switches it on. |
| "Style attention dies after 200 characters" | [UNVERIFIED] No cliff exists; influence fades gradually (§2). |
| "Parametric tags (`[Reverb: 30%]`, `[BPM: 120]`, `[eq: scooped]`) mix audio" | [UNVERIFIED] Never parsed. Typing `weirdness 20%` in v6 Style moves nothing [COMMUNITY]. |
| "Pipe stacking `[Bridge \| Female — Whispered]` is deprecated/causes artifacts" | [UNVERIFIED] Never documented as deprecated or reproduced; used in uncontrolled v6 takes [COMMUNITY, n=1] — unresolved. |
| "Tracks drift to generic pop at an exact 2:00 clock" | [UNVERIFIED] No fixed 2:00 timer, **HOWEVER** Suno acknowledges late-song prompt drift/errors on `v6` (blog 2026-12-14 [OFFICIAL]). Cure: `v6.1` on Pro+ [OFFICIAL, vendor claim, untested] or Max Mode. |
| "There is a paid Basic plan" | [COMMUNITY] No paid Basic tier on pricing pages (some ToS summaries call Free "Free (Basic)"; `sounds-create` schema says "Free or Basic"). |
| "Suno MCP has 32 tools" | [COMMUNITY] Outdated 2026-11-04 morning count; grew to 41 (Nov) and 67, of which SunoForge works with 63 (Dec 2026). Always inspect live session tools. |
| "v5/v5.5 has 88% prompt adherence" | [UNVERIFIED] Fabricated metric; never published. |
| "Studio comes with Pro" | [OFFICIAL — corrected] Studio (1.2 & 2.0) requires **Premier** or **Platinum**, not Pro. |
| "Free tier caps songs near 2 minutes" | [OFFICIAL — corrected] `v6-mini` generates up to 8 minutes like `v6` and `v6-wild`. |
| "Songs are commercial simply because I created them while subscribed" | [OFFICIAL — corrected since 2026-09-03] Commercial rights follow **downloading on an active paid plan**. |
| "A song generated on Free can never become commercial" | [OFFICIAL — corrected Oct 2026 help] Spending a paid-plan download credit can grant eligibility (31_SUNO_STUDIO::§12). |
| "Suno has no official API or AI assistant integration" | [OFFICIAL — corrected 2026-10-28] Official Suno MCP (beta, 41_MCP_AUDIO::§4) and Suno API portal exist. Ignore third-party unofficial MCP tool names. |
| "Variety rewrites my lyrics" | [COMMUNITY — measured] Variety rewrites **Style** only; Lyrics, Title, and Exclude stay intact (§4). |
