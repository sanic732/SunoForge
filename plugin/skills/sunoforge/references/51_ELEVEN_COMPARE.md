---
file_id: 51_ELEVEN_COMPARE
version: "5.1.0"
layer: data
role: adapter
description: >
  ElevenMusic (Music v2.5), aggregators, the `free` comparison, the platform decision tree behind menu [10], and ALL-mode comparison [8] for the Vocal Trio (Suno, Google Lyria/Flow, ElevenMusic) as of 2026-12-21.
valid_as_of: "2026-12-21"
expires: "verify platform specs after 2027-02"
scope: elevenmusic · aggregators · free_plans · platform_selector · portability · all_mode_example
depends_on: [01_ENTRY, 30_SUNO_CORE, 50_GOOGLE_LYRIA]
used_by: [01_ENTRY, 10_STYLE, 12_LYRICS, 13_DIAGNOSE, 61_LEGAL, 60_POSTPROD]
authority: "SINGLE SOURCE OF TRUTH FOR ELEVENMUSIC, FREE-PLAN COMPARISON AND PLATFORM SELECTOR"
updated: "2026-12-21"
---

# 🟣 SUNOFORGE v5.1.0 — ELEVENMUSIC & PLATFORM SELECTOR
# DATA layer · valid as of 2026-12-21 · Vocal Trio edition (Suno · Google · ElevenMusic)

> 📌 **Single source rule.** ElevenMusic figures live here and nowhere else. Suno figures live in 30_SUNO_CORE / 31_SUNO_STUDIO, Google figures in 50_GOOGLE_LYRIA. Comparison tables point at those files instead of copying their numbers.

> 💲 **No prices.** Plans are named because rights and features depend on them. What they cost is left to the user's own account and country.

## §1 · ELEVENMUSIC — menu [7i]

The hosted platform whose selling point is what it was trained with, and the one
that states ownership on every plan.

─── MUSIC v2.5 ─── [OFFICIAL] released 2026-09-11
  The default for prompted and reference generation in ElevenMusic; Music v2 stays
  available. In the API: `model_id="music_v2_5"` (no newer music model through Dec 2026;
  do not confuse with **Eleven Dubbing v2.5**, released 2026-12-15, which is a dubbing
  model that can sing, not a music generator [COMMUNITY]).
  In a blind test of 47,885 same-prompt pairs, v2.5 was preferred most of the time;
  the gap is widest on vocal-led and acoustic-heavy genres — R&B, soul, hip hop,
  rock, metal, orchestral, cinematic.
  "Created in collaboration with labels, publishers, and artists", "cleared for nearly
  all commercial uses, from film and television to podcasts and social media videos,
  and from advertisements to gaming." [OFFICIAL, ElevenLabs music overview, https://elevenlabs.io/docs/overview/capabilities/music] — the binding Music Terms
  of 2026-10-09 are narrower: below Enterprise Music they exclude film, TV, radio and
  Studio Games (see RIGHTS below).
  ElevenLabs signed a multi-year agreement with Universal Music Group (announced
  shortly before 2026-09-11 [date: COMMUNITY, MBW]); "This deal is separate from
  Music 2.5" [OFFICIAL].

─── WHAT IT DOES ─── [OFFICIAL, verified 2026-12-21 via elevenlabs/plugin, elevenlabs/skills & docs]
  Length          3 seconds to 10 minutes (`music_length_ms`: 3,000–600,000 ms; up to 30
                  chunks × 3–120 s in composition plans) [OFFICIAL]
  Audio           `output_format=auto` selects `mp3_48000_192` (48 kHz!) on `music_v2` /
                  `music_v2_5`, with `mp3_48000_240`, `mp3_48000_320`, PCM/WAV options
  Vocals          any genre, multi-language lyrics (styles MUST stay English), fast rap &
                  dense phrasing; `force_instrumental: true` (prompt mode) or `"instrumental only"`
  Composition     `music_v2_5` chunk plans (mutually exclusive with text `prompt`): up to
  Plans           30 chunks (`text` ≤6,132 chars / ≤30 lines × 200 chars, `duration_ms`
                  3,000–120,000, `positive_styles` ≤50 English, `negative_styles` ≤50,
                  `context_adherence`: `low` | `medium` | `high` default). Note:
                  `respect_sections_durations` is ignored on `music_v2`/`music_v2_5`.
  Inpainting &    Mix unchanged `AudioRefChunk` (`song_id`, `range` ≥50 ms) + new
  Conditioning    `GenerationChunkInput` in one plan (`store_for_inpainting=True` on
                  `compose_detailed`, or enterprise `music.upload` with
                  `extract_composition_plan="music_v2_5"`). Optional `conditioning_ref`
                  (≤30 s) + `condition_strength` (`low` | `medium` | `high` | `xhigh`;
                  on chunk 1 it conditions the whole song).
  Video-to-Music  `POST /v1/music/video-to-music` (1–10 videos, ≤200 MB, ≤600 s total,
                  `description` ≤1,000 chars, ≤10 `tags`; defaults to `music_v1` — pass
                  `model_id="music_v2_5"`!). Flags: `use_audio_as_reference`, `add_sfx`,
                  `separate_tracks` (ZIP with separate music & SFX), `sign_with_c2pa`.
  Two Products!   **ElevenCreative Music** (`elevenlabs.io` — API, Finetunes, Include/Exclude,
                  `mcp-creative`) ≠ **ElevenMusic** (`elevenmusic.io` / iOS — separate account,
                  Free/Pro plans, **Composer**, **Muse**, **AI Stem Splitter**, **Translate**,
                  Tools: Voice to Song / Loop Studio / Genreshift / Unplugged, own MCP below).
  Composer & Muse (ElevenMusic `elevenmusic.io`): **Composer** edits/regenerates single sections
                  (style, tempo, energy, instruments, key, duration, own lyrics, multi-take audition);
                  **Muse** is a conversational co-writer (`"Regenerate the bridge."`, `"Make the intro
                  softer."`, `"Swap to just female vocals."`; edits only with permission).
  Stem Separation **API:** `POST /v1/music/stem-separation` (`two_stems_v1` | `six_stems_v1` default,
                  ZIP, optional `sign_with_c2pa`). **ElevenCreative UI:** 2 / 4 / 6 stems (paid).
                  **ElevenMusic Stem Splitter:** up to 6 (`vocals, drums, bass, guitar, piano, other`;
                  10 s–5 min; Free 5/day, Pro 500/mo; remixes of others blocked).
  Finetunes       ≤50 original tracks, 10–600 s & ≤30 MB each, ≤250 min total, ~5–10 min train
                  (copyright fail = non-refundable; Curated Finetunes also available). API
                  `POST /v1/music/finetunes` defaults to `music_v1` (retiring 2027-01-31 — pass
                  `music_v2_5` explicitly!); steer via `finetune_id` + `finetune_strength` (0<x≤1).
  Audio Reference Contradictory docs: ElevenCreative guide says `~30 s` / paid plans (one line says
                  including Free); blog says `10 s – 5 min`. NOT a remix or genre-transfer tool.
  SFX & Voice     `eleven_text_to_sound_v3` (SFX v3; default is `v2`, pass `v3` explicitly: 0.5–30 s,
                  `prompt_influence` 0–1, `loop: true`); Voice Isolator (`audio_isolation`); Dubbing v2.
  API & Streams   Paid plans only; `music.stream` & `compose_detailed_stream` (SSE + `with_timestamps`,
                  `seed` with plans only, `with_waveform_visual`). `sign_with_c2pa: true` (MP3 only,
                  default `false`) on `compose`, `compose_detailed`, `stem-separation`, `video-to-music`.
                  `bad_prompt` → `prompt_suggestion`; `bad_composition_plan` → `composition_plan_suggestion`
                  (absent for harmful content).
  ElevenCreative  OFFICIAL remote OAuth MCP (45 `creative_*` tools in 6 groups; replaces archived
  & ElevenMusic   `elevenlabs-mcp` & `elevenlabs-mcp-player` from 2026-08-20):
  MCP (Dec 2026)  - `https://api.elevenlabs.io/v1/mcp-creative` (creative only) OR `/v1/mcp`
                    (creative + agents; don't connect both). Claude catalog `…-claude-marketplace`
                    omits music/image/video — add custom connector URL!
                  - **Music via Flow node:** no standalone music tool — call `creative_generate_in_flow`,
                    poll `creative_get_flow_run_status`; inspect live music-node params via
                    `creative_get_flow_node_types` → `creative_get_model_schema` (not publicly documented)
                    & tips via `creative_get_model_guide`. Pass `estimate_only: true` first! Default 4
                    variations; NEVER call twice to retry (double-charges); links expire ~2 h.
                  - **Credits & caps:** ≈900 credits/min (varies by plan, shown pre-gen; Free MCP music
                    unconfirmed); Go/Starter/Creator capped at 1,000 gens/24 h (`daily_generation_limit_reached`),
                    Pro+ uncapped.
                  - **Separate ElevenMusic MCP:** `https://api.elevenmusic.io/v1/mcp` (2026-12-18; loops
                    2/4/8 bars, one-shots, SFX, songs, Stems; separate ElevenMusic account).
                  - Official repos: `elevenlabs/plugin` & `elevenlabs/skills` (with `evals/`).

─── RIGHTS AND DOWNLOADS ─── [OFFICIAL] Music Terms, "Last updated: 09 October 2026"
  Quotes: https://elevenlabs.io/music-terms (the terms); the launch-post history from
  https://elevenlabs.io/blog/music-v2-5-model and https://elevenmusic.io/blog/introducing-music-v2-5
  THE TERMS RULE. Their plan table (Exhibit A), as checked 2026-10-29:
    Free        downloads "Not permitted" · streaming distribution prohibited ·
                attribution "Required (denote Eleven Music when distributing)"
    Starter     downloads capped monthly · streaming distribution prohibited
    Creator and up   downloads capped monthly (larger caps per tier) · streaming
                distribution permitted · no attribution
    Every plan below Enterprise Music: commercial use "except film, TV, radio, and
                Studio Games"; Enterprise Music alone: "All online and offline
                commercial use permitted". Free to Pro are "for individual use only".
  HISTORY, superseded where it conflicts (the launch post still displays the old wording —
  the binding 2026-10-09 Music Terms govern): the 2026-09-11 launch posts said "You own what
  you make in ElevenMusic, on every plan, including Free", Free could use tracks
  commercially with credit, and offered five lossless downloads a day. ElevenMusic's
  own post already said "Rights and commercial use vary by subscription tier."
  "The permissions that apply when you create a track stay with it, so cancelling or
  downgrading doesn't change how you can use tracks you've already created." Future
  changes to the terms apply only to tracks made after them.
  "Downloads are blocked on tracks that reference other artists' songs."
  The per-tier details sit in ElevenLabs' music terms — read them for client work.

  THE HONEST TRADE-OFF [COMMUNITY]: expressive lead vocals were reported as its
  relative weakness before v2.5; the v2.5 blind test claims the biggest gains on
  exactly the vocal-led genres. Listen for yourself before promising a client a vocal.

─── PROMPTING — ElevenLabs' own guidance ─── [OFFICIAL]
  Quotes and example prompts, word for word, from ElevenLabs' music best practices:
  https://elevenlabs.io/docs/overview/capabilities/music/best-practices
  THE FIVE QUESTIONS: "A prompt answers five questions, whether you intend it to or
  not: genre, mood, instrumentation, tempo, and production era. Any question you
  leave open, the model answers with the most statistically likely choice — which is
  to say, the most average one."
  NUMBERS WORK: "The model accurately follows BPM and often captures the intended
  musical key" — write "130 BPM", "in A minor".
  STUDIO LANGUAGE MOVES THE MIX: sidechained, close-mic'd, bone-dry, tape saturation,
  plate reverb. The same "slow soul ballad, 68 BPM, female vocal" changes completely
  with "bone-dry drums, close-mic'd vocal, dead room" versus "cavernous plate reverb,
  tape echo throws, gospel room".
  ERA IS A DIAL and can turn mid-song ("1950s rock and roll with slapback echo").
  NARRATE THE ARRANGEMENT IN ORDER: "UK garage, 132 BPM — start with just a shuffled
  drum loop, add a warm sub bassline after four bars, then bring in chopped vocal
  stabs for the drop". "Without the just, the model fills the silence."
  LOOPS ARE EXCLUSION: "boom bap drum break, 90 BPM, dusty and swung, four bars, no
  melody — just drums".
  TIMING: "lyrics begin at 15 seconds", "instrumental only after 1:45"; length as
  "60 seconds" or auto.
  VOCAL DELIVERY: raw, live, breathy, whispered, belted, conversational, deadpan,
  stacked harmonies; "two singers harmonizing in C".
  INSTRUMENTAL & STEMS: "instrumental only" (or API `force_instrumental: true`). For
  isolated stems, prefix `"solo "` before instruments (`"solo electric guitar"`, `"solo
  piano in C minor"`) and `"a cappella "` before vocals (`"a cappella female vocals in A
  major, 90 BPM, soulful and raw"`).
  LANGUAGES (`music_v2_5` [OFFICIAL]): open list (`en, es, de, ja, fr` "and more" — **RU/UK not
  officially confirmed**, stress & mixed-language rules undocumented). ALWAYS specify vocal
  language explicitly (`"Spanish-language vocals"`); defaults to prompt language or English
  (Finetune dataset language does NOT set output language). Styles MUST be English; lyrics any
  language. UI follow-ups: `"make it Japanese"` / `"translate to Spanish"`. ElevenMusic Pro
  `Tools → Translate` uses **Eleven Dubbing v2.5** ("sing in 90+ languages", 2026-12-15).
  COMPOSITION PLAN MARKUP & CONTROLS (`music_v2_5` `chunks[].text` [OFFICIAL]):
    - `[Verse 1]`, `[Chorus]`, `[Bridge]` — section names (1–100 chars).
    - `(hmmm hmmm)`, `(ooh)`, `(yeah)`, `(ah ah ah ah)` — phonetic sounds ONLY (putting
      `(soft female vocals)` or `(instrumental break)` in parentheses is an official error!).
    - `{guitar solo}`, `{scratching}`, `{instrumental break}` — ONLY 3 documented `{...}` cues
      (`{whisper}`, `{belted}`, `{spoken word}`, `{scream}`, `{falsetto}`, `{choir}`, `{beat drop}`
      are UNDOCUMENTED — write delivery in `positive_styles`: `whispered`, `belted`, `ethereal choir`,
      `spoken voiceover` + `negative_styles: ["singing"]`). Note: ElevenCreative UI uses `[energetic guitar solo]`.
    - Put **6–7 English styles** in chunk 1 (`positive_styles`) to lock tone/genre. `context_adherence`:
      `high` (default, smooth seams), `medium` (balanced), `low` (may deviate/more creative; 5–10 min
      guidance undocumented). Multi-vocal: `"two singers harmonizing in C"` + plans recommended
      (per-section speaker-tag protocol undocumented).

OUTPUT SHAPE — what the ELEVENMUSIC block of 02_PROTOCOLS::§6 relies on.

Descriptive prompt that answers genre, mood, instruments, tempo (BPM) and production
era; the model follows BPM and usually the key [OFFICIAL]. Narrate the arrangement in
order ("start with… then bring in…"). Structure and per-section edits in the editor
or a composition plan. Instrumental: "instrumental only" [OFFICIAL].

## §2 · AGGREGATORS AND REGIONAL ACCESS

A practical problem this system's audience actually has: several platforms are hard
to reach without a foreign payment card, and some are region-restricted outright.

WHAT AN AGGREGATOR IS: a third-party service that holds accounts with the underlying
platforms and resells generation, often with local payment methods.

PRESENT THEM ONLY AS THIRD-PARTY INTERMEDIARIES:
  - not affiliated with the platforms they resell
  - your prompts and outputs pass through their infrastructure
  - the upstream platform's terms attach to the account holder — the aggregator,
    not you. Since Suno ties commercial rights to a download on the user's own paid
    plan (31_SUNO_STUDIO::§12), an aggregator's "Suno" output is hard to call yours
  - service can stop without notice when an upstream relationship ends
  - "Suno API" resellers are unofficial; Suno's own access is the Suno MCP (beta,
    41_MCP_AUDIO::§4) and the API portal
  [UNVERIFIED] as a category; none has been independently checked by this system.

WHAT TO RECOMMEND INSTEAD WHEN ACCESS IS THE PROBLEM:
  Try the official web surface available in your region first (Gemini app / Flow Music /
  Suno / ElevenMusic). Never treat an aggregator as equivalent to owning a direct paid plan.

WHAT NOT TO RECOMMEND:
  ❌ repackaged utility apps that bolted music generation onto an unrelated product
  ❌ anything trading under the Riffusion name (50_GOOGLE_LYRIA::§7) — never emit its address
  ❌ services with unstated training-data provenance, when the work is commercial

## §3 · WHAT YOU CAN DO WITHOUT A PAID PLAN — the word `free`

The most-asked question this system receives. Reached by the word `free` (01_ENTRY::§5).
⚠️ Read the caveat first: this table gives the SHAPE of each free offer and points at
the file with the details. Allowances change monthly and differ by country.

| Platform | Free offer | Commercial use from the free offer? |
|---|---|---|
| Suno | v6-mini, a daily credit allowance, no stems; downloads only as occasional lifetime "trial" downloads → 31_SUNO_STUDIO::§12 | ❌ Not on Free; a song made on Free can qualify later through a paid download credit (31_SUNO_STUDIO::§12) |
| Google — Gemini app | Lyria 4 default on Google AI Pro/Ultra (no model picker [first-hand 2026-12-20]); Short / Standard; 18+; quotas unpublished → 50_GOOGLE_LYRIA::§2 | ⚠️ not stated clearly enough to rely on |
| Google — Gemini API | no free tier for Lyria (`lyria-4`, `lyria-3.5`) | — |
| Flow Music | Free plan with daily credits (`Lyria 4` / `Lyria 3.5`) → 50_GOOGLE_LYRIA::§7 | ⚠️ primary clause not found |
| ElevenMusic | Free plan to listen and create; Music Terms 2026-10-09: downloads not permitted | ❌ no downloads, no streaming release; commercial release needs Creator or higher (51_ELEVEN_COMPARE::§1) |

Marks: every row restates a fact marked in its own section — [OFFICIAL] for Suno,
the Gemini app, the Gemini API, and ElevenMusic; Flow Music commercial clause [UNVERIFIED].

THE ANSWER MOST PEOPLE ACTUALLY NEED:
**"Free" and "free to use commercially" are two different questions, and the
platforms differ far more on the second than on the first.**

  IF YOU JUST WANT TO MAKE MUSIC AND LISTEN TO IT
    Any free option is fine. Start with whichever interface you like.

  IF IT WILL EVER BE PUBLISHED, MONETISED OR HANDED TO A CLIENT
    On Suno, download it with a paid download credit — rights follow the download.
    ElevenMusic Free: no downloads and no streaming release — a release needs Creator or higher (51_ELEVEN_COMPARE::§1).

WHAT NOT TO SAY:
  ❌ a credit-to-song conversion or a price from memory — they vary and change
  ❌ that a free plan grants commercial rights, without naming which platform
  ❌ "free forever" marketing as if it covered the rights to the output

## §4 · WHICH GENERATOR — menu [10]

The decision tree behind menu [10]. When the answers pull apart, rights decide first, then length, then editing.

```
Is the vocal performance the point of the track?
  → Suno v6 / v6.1 (v6.1 recommended if v6 sounds muffled or drifts late [OFFICIAL, vendor claim, untested]).
    ElevenMusic v2.5 is the challenger on vocal-led genres with cleared training provenance.

Does it need an answer for a client who asks where the music came from?
  → ElevenMusic v2.5 (made with rights holders; commercial release from Creator+, film/TV/games Enterprise).

Must it hit specific timings in a video or use iterative section/stem edits?
  → Google Lyria 4 (45 s–5 min, 48 kHz stereo, timestamp windows & iterative stem edits; 50_GOOGLE_LYRIA::§4).

Will you change one part later without losing the rest?
  → Suno v6 / v6.1 plain-language edits & Web Edit Lyrics · Lyria 4 iterative edits · Flow Music Replace · ElevenMusic Composer.

Do you need a pure instrumental bed or long single generation?
  → Suno v6 (`[Instrumental]`, up to 8 min; v6.1 maximum not published) · Google Lyria 4 (`Instrumental only, no vocals.`, up to 5 min) ·
    ElevenMusic (`instrumental only`, up to 10 min).

An endless live stream you steer while it plays?
  → ❌ Lyria RealTime shut down 2026-12-15 [OFFICIAL] with no Google API streaming replacement (use seamless loops or open-weights Magenta RealTime — 50_GOOGLE_LYRIA::§9).

Release on streaming?
  → Suno with a paid download (Pro and up) · ElevenMusic Creator and up.

Stems of a finished song?
  → Suno 2 or 12 (Pro and up) · ElevenMusic up to 6 · Lyria 4 one stem per request.

Your own voice, or your catalogue's style?
  → Suno Voices and Custom Models · ElevenMusic Finetunes.

A 30-second sketch, jingle or loop?
  → Lyria 3 Clip (30 s) · a Suno v6-mini draft · ElevenMusic short generation (from 3 s).

Interactive live vibe mixing / mobile stem-mood exploration?
  → Suno Spin (interactive mood XY pad & vocal/instrument bubbles, 31_SUNO_STUDIO::§18) · Flow Music Spaces.
```

THE SHAPE OF THE FIELD — qualitative on purpose; numbers live in the platform files:

| Platform | Vocal | Editing after | Rights posture |
|---|---|---|---|
| Suno v6 / v6.1 | strongest character; own voice; MCP + Visuals | plain-language section/line edits, Web Edit Lyrics, Studio 2.0 | commercial on paid plans (Pro/Premier/Platinum), bound to download |
| Google Lyria 4 | strong, many languages, 48 kHz stereo up to 5 min | multi-turn inpainting/outpainting/single-stem edits (`v1beta` API, Flow) | Google terms per surface; SynthID + C2PA (Gemini API) |
| Flow Music (`Lyria 4` / `3.5`) | strong; accepts hummed/vocal refs | chat-centred Producer, Replace, stem edits, translation (6 langs) | commercial clause not clearly published |
| ElevenMusic v2.5 | strong, fast rap, narrative arrangement; up to 10 min, 48 kHz | chunk plans (`[ ]`/`( )`/`{ }`), inpainting, video-to-music, ElevenCreative MCP | Free: no download/streaming; paid plans own it (51_ELEVEN_COMPARE::§1) |

Marks: the vocal column is [COMMUNITY] judgement; editing and rights columns restate [OFFICIAL] facts from each platform's section.

HOW TO ANSWER A COMPARISON QUESTION:
  1. Ask what the track is FOR before naming a platform. "For me" and "for a client" have different answers.
  2. Name one platform, not five. Give the runner-up in one line.
  3. Say the trade-off out loud. Every option here loses something.
  4. If rights are involved at all, route to `legal` — 61_LEGAL.

## §5 · PLATFORMS DELIBERATELY NOT COVERED

If a user asks for one of these, say it is not covered and why.

### UDIO
  Not a target. Downloads were disabled 2025-10-29 after its settlement and remain disabled ("personal
  and non-commercial use only"; "a share link is the most you can take with you" [COMMUNITY
  quoting OFFICIAL Help Centre, updated 2026-02-17]); Starstruck still not launched as of
  2026-11-16 [COMMUNITY]. A walled garden you cannot export from is not a production tool. 61_LEGAL::§7.

### OPEN-WEIGHTS / LOCAL MODELS & INSTRUMENTAL-ONLY ENGINES (DROPPED IN v5.1.0)
  Since v5.1.0, SunoForge focuses strictly on the **Vocal Trio** (Suno, Google Lyria/Flow, ElevenMusic).
  Open-weights/local models and instrumental-only engines previously listed in earlier snapshots are
  deliberately not maintained here because their weights, repos, and hardware requirements churn monthly
  while their prompt syntax requires no separate dialect (if a user pastes prompts into an external
  open-weights song model, standard Suno `Style` + `[Verse]`/`[Chorus]` lyrics transfer directly).

─── MUSICFX, MUSICFX DJ, LYRIA 3 PRO ─── retired, or superseded and still served: 50_GOOGLE_LYRIA::§9.

─── RIFFUSION AND PRODUCER.AI ─── earlier names of Google Flow Music.

─── MUREKA (V9.5) ─── noted in late-2026 rankings [COMMUNITY]; specs not verified, not covered.

### CONSUMER APPS WITHOUT PUBLISHED SPECIFICATIONS
  Chat-style and mobile music apps, several of them front-ends that switch between the
  models above. None publishes specifications, training provenance or licensing terms
  in a form worth citing [UNVERIFIED]. Mention as a category if asked; recommend none
  by name, and never for commercial work.

### VOICE-CLONING-ONLY TOOLS
  Not music generators. Where cloning your own voice is the need, Suno Voices includes
  a verification step (30_SUNO_CORE::§5). Tools that clone any voice in seconds without
  one are a legal problem wearing a convenience feature (61_LEGAL::§3).

## §6 · WORKED EXAMPLES

### ELEVENMUSIC · A COMMERCIAL BED, NARRATED IN ORDER
```
A sixty-second soundtrack for an outdoor clothing advertisement. Uplifting indie
folk-pop with a cinematic lift, 104 BPM, in D major. Start with just a fingerpicked
acoustic guitar, bring in brushed drums after eight bars, then a string pad and a
warm female lead singing wordless "ooh" lines. Hopeful and unforced; falls away to a
single guitar note at the end. Close-mic'd, warm, a little tape saturation.
```
  Why here: the client will ask where the music came from, and this platform has an
  answer. Release it from Creator or higher — the Music Terms of 2026-10-09 allow no
  downloads on Free and no streaming release on Free or Starter, and exclude film, TV,
  radio and games below Enterprise Music (51_ELEVEN_COMPARE::§1).

### ELEVENMUSIC · A GENRE SWITCH
```
Begins as a slow operatic aria with full orchestra and a soprano singing in Italian,
breaks without warning into aggressive modern metal at 180 BPM with distorted guitars
and a screamed male vocal, then returns to the opening aria as if nothing happened.
```
  Then regenerate whichever passage comes back weakest, alone, in the section editor.

### ELEVENMUSIC · FIVE QUESTIONS OPEN vs ANSWERED (OFFICIAL CONTRAST)
  Weak (all 5 open): `upbeat electronic track`
  Strong (all 5 answered): `French house, 122 BPM, filtered disco sample chops, sidechained bass, tight four-on-the-floor kick, rooftop-at-sunset mood, warm analog glue`
  Three rooms on one ballad (`slow soul ballad, 68 BPM, female vocal`): `bone-dry drums, close-mic'd vocal, dead room` vs `cavernous plate reverb, tape echo throws, gospel room` vs `tape saturation, wow and flutter, dusty vinyl crackle`.

### ELEVENMUSIC · A REFERENCE THAT CARRIES THE FEEL
  Upload ~30 seconds of your own recording, then: "same energy, half-time drums,
  female vocal, brighter chorus". The reference carries groove and palette; the text
  says what should be different. Keep other people's recordings out — references are
  screened.

## §7 · WHAT TRANSFERS BETWEEN PLATFORMS

A convergence worth noticing in 2026: Suno, Google (Lyria 4 / 3.5 / Flow) and ElevenLabs
all respond to the same six-layer foundation (10_STYLE::§1) — genre with an era first, named
instruments, a numeric BPM and key, a vocal described by gender, range and timbre,
section tags in the lyrics, and parentheses for backing vocals.

WHAT HAS TO BE STRIPPED WHEN LEAVING SUNO:
  Exclude Styles lists · slider values · Variety · Max Mode · Suno-only performance symbols

WHAT HAS TO BE ADDED WHEN ARRIVING:
  LYRIA 4 / 3.5  a `Lyrics:` header, the language, a length or timestamp ranges,
                 "Instrumental only, no vocals." for instrumentals (50_GOOGLE_LYRIA::§10)
  FLOW MUSIC     narrative seed prompt, then scoped Replace / Extend / Stem edit turns
  ELEVENMUSIC    narrated arrangement (text mode) OR `music_v2_5` chunk plan (`[Section]`,
                 `(backing)`, `{inline cue}`, 6–7 English `positive_styles` in chunk 1);
                 "instrumental only" / `solo <inst>` / `a cappella <vocal>`

ONE THING THAT NEVER TRANSFERS:
Expectations about the vocal. The same description produces markedly different
amounts of character on each platform, and that difference is the main reason to
choose one over another (51_ELEVEN_COMPARE::§4). Never promise the voice from one platform on another.

## §8 · ONE IDEA, EVERY PLATFORM — menu [8]

The same brief rendered for each covered platform, demonstrating menu [8]
ALL mode. Formats are never mixed — each target gets its own dialect
(02_PROTOCOLS::§6).

BRIEF: a melancholy song about standing outside in the rain at three in the morning.

### 🟠 SUNO v6 / v6.1

Settings: v6 (or v6.1 if vocals sound muffled) · Variety 0 · Max Mode on (a release, over two minutes)
Style:
```
early-2000s Reykjavík post-rock, melancholic and vast, fingerpicked acoustic
guitar with a warm cello swell and soft brushed drums, female alto with a
slight quaver, close-miked, lo-fi analog warmth, 82 BPM, A minor
```

Lyrics:
```
[Intro]
[Rain]

[Verse 1]

[Chorus]

[Verse 2]

[Chorus]

[Bridge — voice and guitar only]

[Outro]
[Fade Out]
```

### 🔵 GOOGLE LYRIA 4 / 3.5

Google's order, BPM and key as numbers, structure as ranges (Lyria 4 supports up to 5 min + iterative follow-up edits):
```
Early-2000s Icelandic post-rock, melancholy and vast, at 82 BPM in A minor.
Fingerpicked acoustic guitar, a warm cello swell and soft brushed drums. Female
Alto with a slight quaver, recorded very close, singing in English. The lyrics
are about standing outside in the rain at three in the morning.

[0:00 - 0:20] Intro: rain, then a single fingerpicked guitar alone.
[0:20 - 0:50] Verse 1: the voice enters, quiet and close.
[0:50 - 1:20] Chorus: cello swells underneath, brushed drums arrive.
[1:20 - 1:40] Bridge: everything falls away to voice and guitar.
[1:40 - 2:00] Outro: a held cello note fading into the rain.
```

### 🟢 FLOW MUSIC

```
SEED     the Lyria prompt above, without the ranges
REPLACE  "Replace only the brushed drums with a slower, softer pattern.
          Keep the guitar and cello exactly as they are."
EXTEND   "Continue in the same Icelandic post-rock style, same tempo and
          instrumentation, building to a final swell and then resolving."
```

### 🟣 ELEVENMUSIC

```
Early-2000s Icelandic post-rock, melancholy and vast, 82 BPM in A minor. Start
with just a fingerpicked acoustic guitar and rain, bring in a warm cello swell and
soft brushed drums on the first chorus, fall away completely in the middle, then
return larger. A female alto with a slight quaver, close and unpolished.
```
  Sections then adjusted and regenerated in the editor or Composer.

### WHAT CHANGED BETWEEN THEM

The six layers are identical across all four surfaces. Tempo and key are numbers everywhere.
What changed: Suno keeps structure in its Lyrics field with Variety and Max Mode as settings;
Lyria puts structure inside the prompt as ranges (and Lyria 4 adds multi-turn iterative edits);
Flow Music edits conversationally; ElevenMusic narrates the arrangement in order.

// ═══════════════════════════════════════════════════════════════
// END OF 51_ELEVEN_COMPARE.md · SunoForge v5.1.0
// Snapshot date 2026-12-21 · Vocal Trio edition (Suno · Google Lyria/Flow · ElevenMusic)
// ═══════════════════════════════════════════════════════════════
