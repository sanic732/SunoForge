# SUNOFORGE v5.1.0 — ELEVENMUSIC & PLATFORM SELECTOR

Plan tiers are named only where features or commercial rights depend on them; prices are omitted.

## §1 · ELEVENMUSIC

- **Model (`music_v2_5`, 2026-09-11) [OFFICIAL]:** Default in ElevenMusic (`music_v2` stays available). Blind-test lead in 47,885 pairs, widest on R&B, soul, hip hop, rock, metal, orchestral, cinematic. Separate from **Eleven Dubbing v2.5** (2026-12-15 singing dubber [COMMUNITY]) and separate from the UMG deal [OFFICIAL]. Audition expressive lead vocals yourself before client promises [COMMUNITY].
- **Two Separate Accounts/Products [OFFICIAL]:** **ElevenCreative Music** (`elevenlabs.io`: API, Finetunes, Include/Exclude, `mcp-creative`) vs **ElevenMusic** (`elevenmusic.io` / iOS: Free/Pro, **Composer** per-section regen/style/tempo/key/lyrics/multi-take, **Muse** chat co-writer, **AI Stem Splitter**, **Translate** in 90+ langs via Dubbing v2.5, Voice to Song, Loop Studio, Genreshift, Unplugged).

| Area | Key v2.5 Limits & Syntax [OFFICIAL, verified 2026-12-21] |
|---|---|
| Length & Audio | 3 s–10 min (`music_length_ms`: `3000`–`600000`). `output_format=auto` -> `mp3_48000_192` (48 kHz; `240`/`320`, PCM/WAV). Instrumental: `force_instrumental: true` or `"instrumental only"`. |
| Composition Plans | Exclusive with `prompt`. <=30 chunks: `text` <=6,132 chars (<=30x200), `duration_ms` `3000`–`120000`, `positive_styles` <=50 English, `negative_styles` <=50, `context_adherence` (`high` default\|`medium`\|`low`). `respect_sections_durations` ignored on `music_v2`/`music_v2_5`. |
| Inpaint & Refs | Mix `AudioRefChunk` (`song_id`, `range` >=50 ms) + `GenerationChunkInput` (`store_for_inpainting=True` on `compose_detailed`, or enterprise `music.upload` w/ `extract_composition_plan="music_v2_5"`). `conditioning_ref` <=30 s + `condition_strength` (`low`..`xhigh`; chunk 1 = full song). Audio Ref docs conflict (`~30 s` vs `10 s–5 min`, paid vs Free); not a remix tool. |
| Video-to-Music | `POST /v1/music/video-to-music`: 1–10 videos, <=200 MB, <=600 s, `description` <=1,000 chars, <=10 `tags`. Defaults to `music_v1` — pass `model_id="music_v2_5"`. Flags: `use_audio_as_reference`, `add_sfx`, `separate_tracks`, `sign_with_c2pa`. |
| Stems & SFX | API `POST /v1/music/stem-separation` (`two_stems_v1` \| `six_stems_v1` default); Creative UI 2/4/6 (paid); ElevenMusic Splitter <=6 (`vocals, drums, bass, guitar, piano, other`, 10 s–5 min; Free 5/day, Pro 500/mo; blocks others' songs). SFX: `eleven_text_to_sound_v3` (default `v2`, pass `v3`: 0.5–30 s, `prompt_influence` 0–1, `loop: true`), `audio_isolation`, Dubbing v2. |
| Finetunes | `POST /v1/music/finetunes` (defaults to `music_v1` retiring 2027-01-31 — pass `music_v2_5`): <=50 original tracks (10–600 s, <=30 MB, <=250 min; copyright fail non-refundable) + Curated. Steer via `finetune_id` + `finetune_strength` (`0<x<=1`). |
| API & MCP | Paid plans: `music.stream` / `compose_detailed_stream` (SSE + `with_timestamps`, `seed` on plans only, `with_waveform_visual`), `sign_with_c2pa: true` (MP3), `prompt_suggestion` / `composition_plan_suggestion`. **Creative MCP:** `https://api.elevenlabs.io/v1/mcp-creative` or `/v1/mcp` (custom URL on Claude; `creative_generate_in_flow` -> `creative_get_flow_run_status`, schema via `creative_get_flow_node_types` -> `creative_get_model_schema`/`guide`; `estimate_only: true` first, default 4x, never retry-call twice, ~2 h links, ~900 credits/min, Go–Creator 1,000 gens/24 h cap, Pro+ uncapped). **ElevenMusic MCP:** `https://api.elevenmusic.io/v1/mcp` (loops 2/4/8 bars, one-shots, SFX, songs, stems). |

- **Style Tags & Lyrics (`02_PROTOCOLS::§6`) [OFFICIAL]:** Answer 5 slots (genre, mood, instruments, `130 BPM`, era `1970s analog`; `in A minor`). Studio mix words move space (`bone-dry, close-mic'd` vs `cavernous plate reverb, tape saturation, sidechained`). Narrate in order (`start with just a drum loop, add sub bass after four bars` — omit `just` and silence fills); loops exclude (`four bars, no melody — just drums`); timing works (`lyrics begin at 15 seconds`). Prefix isolated stems `"solo <inst>"` or `"a cappella <vocal>"`. Always state vocal language (`"Spanish-language vocals"`, `en/es/de/ja/fr`+; RU/UK unconfirmed); styles MUST stay English.
- **Chunk Markup (`chunks[].text`):** Put **6–7 English `positive_styles`** in chunk 1. `[Verse 1]` headers (1–100 chars); `(ooh)` / `(hmmm hmmm)` phonetic backing ONLY (never `(soft female vocals)` or `(instrumental break)`); `{guitar solo}`, `{scratching}`, `{instrumental break}` are the ONLY 3 documented `{...}` cues (put `whispered`/`belted`/`spoken voiceover` + `negative_styles: ["singing"]` in styles; Creative UI uses `[energetic guitar solo]`).
- **Commercial Note (Music Terms 2026-10-09 supersede 2026-09-11 posts) [OFFICIAL]:** **Free:** no downloads, no streaming, attribution required. **Starter:** capped downloads, no streaming. **Creator+:** capped downloads, streaming allowed, no attribution. Free–Pro = individual use; all plans below **Enterprise Music** exclude film, TV, radio, and Studio Games. Rights lock at creation; downloads blocked on songs referencing other artists.

## §2 · AGGREGATORS AND REGIONAL ACCESS

Third-party resellers [UNVERIFIED] route prompts/outputs through their own accounts, can vanish without notice, and break direct paid-plan ownership (Suno commercial rights bind to direct paid downloads, `31_SUNO_STUDIO::§12`; "Suno API" resellers are unofficial — official is Suno MCP beta / API portal, `41_MCP_AUDIO::§4`).
Use official regional surfaces first (Gemini app, Flow Music, Suno, ElevenMusic); never recommend bolted-on wrappers, unverified-provenance tools for client work, or anything under the Riffusion name (`50_GOOGLE_LYRIA::§7` — never emit its URL).

## §3 · FREE PLANS

Allowances vary by country/month (never guess prices or credit-to-song ratios). "Free to generate" != "free for commercial release".

| Platform | Free Offer | Commercial Release from Free? |
|---|---|---|
| Suno [OFFICIAL] | `v6-mini`, daily credits, no stems, rare lifetime trial downloads (`31_SUNO_STUDIO::§12`) | No; qualifies later if downloaded with a paid download credit |
| Gemini / Lyria [OFFICIAL] | App: Lyria 4 default on AI Pro/Ultra (no picker), Short/Standard, 18+, quotas unpublished (`50_GOOGLE_LYRIA::§2`). API (`lyria-4`/`3.5`): no free tier | App: unclear/unreliable; API: N/A |
| Flow Music | Free daily credits (`Lyria 4` / `3.5`, `50_GOOGLE_LYRIA::§7`) | Unclear — primary commercial clause not found [UNVERIFIED] |
| ElevenMusic [OFFICIAL] | Create/listen only (2026-10-09 terms block Free downloads) | No; requires Creator+ (`§1`) |

**Two different questions:** "free to use" is not "free to release". Only making and listening: any free option is fine. If it will ever be published, monetised or handed to a client: on Suno download with a paid download credit (rights follow the download); ElevenMusic Free has no downloads and no streaming release — a release needs Creator or higher (`§1`).

WHAT NOT TO SAY: ❌ a credit-to-song conversion or a price from memory · ❌ that a free plan grants commercial rights without naming the platform · ❌ "free forever" as if it covered the rights to the output.

## §4 · WHICH GENERATOR — menu [10]

Ask what the track is FOR, name ONE primary + ONE runner-up, state the trade-off, and route rights to `61_LEGAL`. When the answers pull apart, rights decide first, then length, then editing.

- **Vocal character is the point:** Suno v6 / v6.1 (v6.1 if v6 sounds muffled or drifts late [OFFICIAL, vendor claim, untested]). Runner-up: ElevenMusic v2.5.
- **Client needs training-data provenance:** ElevenMusic v2.5 (Creator+ web/streaming; Enterprise Music film/TV/radio/games).
- **Exact video timestamps or multi-turn stem edits:** Google Lyria 4 (45 s–5 min, 48 kHz stereo, `50_GOOGLE_LYRIA::§4`).
- **Edit one section/lyric without losing the rest:** Suno v6/v6.1 plain-language edits & Web Edit Lyrics, Lyria 4 iterative edits, Flow Music Replace, or ElevenMusic Composer.
- **Pure instrumental or long single pass:** Suno v6 (`[Instrumental]`, up to 8 min; v6.1 max unpublished), Lyria 4 (`Instrumental only, no vocals.`, up to 5 min), ElevenMusic (`instrumental only`, up to 10 min).
- **Endless steerable live stream:** Lyria RealTime shut down 2026-12-15 [OFFICIAL] with no Google API streaming replacement (use seamless loops or open-weights Magenta RealTime, `50_GOOGLE_LYRIA::§9`).
- **Release on streaming:** Suno with a paid download (Pro and up) or ElevenMusic Creator and up.
- **Stems of a finished song:** Suno 2 or 12 (Pro and up), ElevenMusic up to 6, Lyria 4 one stem per request.
- **Own voice or catalogue style:** Suno Voices / Custom Models, or ElevenMusic Finetunes.
- **30-second sketch, jingle, or loop:** Lyria 3 Clip (30 s), Suno `v6-mini`, or ElevenMusic (from 3 s).
- **Interactive live mood/stem exploration:** Suno Spin XY pad & bubbles (`31_SUNO_STUDIO::§18`) or Flow Music Spaces.

| Platform | Vocal [COMMUNITY] | Post-Gen Editing [OFFICIAL] | Rights Posture [OFFICIAL] |
|---|---|---|---|
| Suno v6 / v6.1 | Strongest character; Voices; MCP+Visuals | Plain-language edits, Web Edit Lyrics, Studio 2.0 | Paid plans (Pro/Premier/Platinum), bound to download |
| Google Lyria 4 | Strong, multilingual, 48 kHz <=5 min | Multi-turn inpaint/outpaint/stem edits (`v1beta`, Flow) | Per Google surface; SynthID + C2PA (API) |
| Flow Music | Strong; hummed/vocal refs | Chat Producer, Replace, stem edits, 6-lang translate | Commercial clause unpublished [UNVERIFIED] |
| ElevenMusic v2.5 | Strong, fast rap, narrated builds; 10 min, 48 kHz | Chunk plans, Composer, Muse, inpaint, video-to-music | Free: no download; Creator+: streaming; Enterprise: broadcast/games |

## §6 · WORKED EXAMPLES

**ElevenMusic — Narrated Commercial Bed (all 5 slots answered):**
```text
Sixty-second outdoor-apparel soundtrack. Uplifting indie folk-pop with cinematic lift, 104 BPM, in D major, warm 1970s analog feel. Start with just fingerpicked acoustic guitar, bring in brushed drums after eight bars, then a string pad and close-mic'd female alto singing wordless "ooh" lines; end on one guitar note. Subtle tape saturation.
```
*Note:* `just` keeps the intro sparse. Release from Creator+ (online) or Enterprise Music (TV/radio, `§1`).

## §7 · WHAT TRANSFERS BETWEEN PLATFORMS

| Rule | Details |
|---|---|
| Transfers | 6-layer core (`10_STYLE::§1`): era+genre, named instruments, numeric BPM + key, vocal gender/range/timbre, `[Section]` tags, `(backing)` vocals. |
| Strip from Suno | Exclude Styles lists, slider values, Variety, Max Mode, Suno-only performance symbols. |
| Add on Target | **Lyria 4/3.5:** `Lyrics:` header, language, length/ranges, `Instrumental only, no vocals.` (`50_GOOGLE_LYRIA::§10`). **Flow:** prose seed + Replace/Extend/Stem turns. **ElevenMusic:** ordered narrative OR `music_v2_5` plan (`[Section]`, `(phonetic)`, `{guitar solo\|scratching\|instrumental break}`, 6–7 English `positive_styles` in chunk 1); `instrumental only` / `solo <inst>` / `a cappella <vocal>`. |
| Never Transfers | Vocal character — identical vocal prompts sound distinct on each engine (`§4`). |

## §8 · ONE IDEA, EVERY PLATFORM — menu [8]

Brief: *Melancholy early-2000s Icelandic post-rock, standing in rain at 3 AM (82 BPM, A minor, close female alto w/ quaver, fingerpicked guitar, cello swell, brushed drums).* Never mix dialects (`02_PROTOCOLS::§6`).

| Target | Native Rendering |
|---|---|
| Suno v6 / v6.1 | **Settings:** v6 (v6.1 if muffled), Variety 0, Max Mode on. **Style:** `early-2000s Reykjavik post-rock, melancholic and vast, fingerpicked acoustic guitar, warm cello swell, soft brushed drums, close-miked female alto with slight quaver, lo-fi analog warmth, 82 BPM, A minor`. **Lyrics:** `[Intro] [Rain]` -> `[Verse 1]` -> `[Chorus]` -> `[Bridge — voice and guitar only]` -> `[Outro] [Fade Out]`. |
| Google Lyria 4 / 3.5 | `Early-2000s Icelandic post-rock, melancholy and vast, at 82 BPM in A minor. Fingerpicked acoustic guitar, warm cello swell, soft brushed drums. Close Female Alto with slight quaver singing in English about standing in the rain at 3 AM. [0:00 - 0:20] Intro: rain and solo guitar. [0:20 - 0:50] Verse 1: quiet close vocal. [0:50 - 1:20] Chorus: cello swells, brushed drums enter. [1:20 - 1:40] Bridge: voice and guitar only. [1:40 - 2:00] Outro: held cello fading into rain.` |
| Flow Music | **Seed:** Lyria prose without `[0:00 - ...]` ranges. **Replace:** `"Replace only the brushed drums with a slower, softer pattern; keep guitar and cello unchanged."` **Extend:** `"Continue in the same Icelandic post-rock style and tempo, building to a final swell then resolving."` |
| ElevenMusic | `Early-2000s Icelandic post-rock, melancholy and vast, 82 BPM in A minor. Start with just fingerpicked acoustic guitar and rain, bring in a warm cello swell and soft brushed drums on the first chorus, fall away to voice and guitar in the middle, then return larger. Close, unpolished female alto with a slight quaver.` Refine in Composer or chunk plan. |
