# SUNOFORGE v5.1.0 — GOOGLE LYRIA & FLOW MUSIC

## §1 · THE LYRIA FAMILY

- **Lyria 4 (`lyria-4`) [OFFICIAL, released 2026-12-15; verified docs & AI Studio UI 2026-12-21]:**
  - *Surfaces & Billing:* Flow Music, Gemini API (`v1beta` only, Paid Tier; no Free API tier; flat per-request billing — each multi-turn edit is a separate request; `usage_metadata` reports `0` output tokens), AI Studio (Music Playground), Gemini app (default on Pro/Ultra; AI Ultra early preview per blog), YouTube Dream Track (Shorts now, Studio soon), Gemini for business preview.
  - *Tokens / Length / Out:* `1,048,576` in / `65,536` out tokens · ~45 s to 5 min (~307 s max) · 48 kHz stereo · **192 kbps MP3 (`audio/mpeg`)** default · uncompressed **16-bit PCM WAV (`audio/wav` / `AUDIO_WAV`)** optional (§8). `output_text` returns labeled song plan and lyrics.
  - *Inputs:* Text + **1 purely instrumental WAV/MP3 audio ref** (`>= 3 s`, up to `~307 s`): *Style conditioning* (`~30 s` window) or *Direct arrangement* (timeline-locked up to `~307 s`). Vocals/speech/humming in API uploads -> HTTP 400 `PROHIBITED_CONTENT` (chain vocal edits via `previous_interaction_id`, never re-upload; Flow Music allows vocal/humming refs). **Image inputs -> `400 INVALID_ARGUMENT`** (route images to `lyria-3.5` or `lyria-3-clip-preview`).
  - *Edits & Provenance:* Multi-turn localized inpainting, left/right outpainting, lyric edits, **single-stem edits** (1 stem/call, track up to `~5 min / 307 s`; §4, §8). Embeds **both SynthID watermark AND C2PA metadata** on Gemini API.
- **Lyria 3.5 (`lyria-3.5`) [OFFICIAL]:**
  - *Status & Specs:* Released 2026-07-29 (Flow Music), GA/Stable 2026-09-03/04 (Gemini app, API `v1beta` Paid Tier, AI Studio, Google Vids). `131,072` input tokens · "Up to ~3 min" in API (app UI shows Short / Standard, minutes unpublished) · 44.1 kHz stereo MP3 default, WAV via `response_format`. Input: text + up to 10 images. Output: audio + sung lyrics as separate blocks.
  - *Reasoning & Limits [OFFICIAL]:* Reasons through structure (intro, verse, chorus, bridge) before rendering via a hidden internal prompt rewriter. Single-turn only (multi-turn -> `lyria-4`); non-deterministic; SynthID on all audio; no `negative_prompt` or `seed` in Gemini API (`lyria-002` only); blocks "specific artist voices or the generation of copyrighted lyrics".
  - *False Blocks [COMMUNITY, Google dev forum Sept-Nov 2026]:* Ordinary lyrics (Algerian wedding ~10% 2026-10-12, Nigerian Pidgin 2026-10-19, 19-of-22 thread 2026-11-09, the Russian word for "terminator" 2026-10-27) hit HTTP 400 `PROHIBITED_CONTENT` on API while passing in Flow Music (some report billing on blocked calls; no official fix). Try Flow Music or rephrase triggers first.
- **Lyria 3 Clip (`lyria-3-clip-preview` / `lyria-3-clip`) [OFFICIAL]:** `v1beta` Paid Tier (`131,072` input tokens) · always 30 s · 44.1 kHz stereo MP3 · no listed replacement. Use for short clips, loops, previews ("Iterate with Clip first", then render full songs on 3.5/4). *Naming trap:* Older guides called Clip plain "Lyria 3" — ask users whether they mean Clip, superseded Pro, or the family.
- **Lyria 3 Pro (`lyria-3-pro-preview`, 2026-03-25, 184 s):** Superseded by `lyria-3.5` (still served, no shutdown date; some paid users report HTTP 403 [COMMUNITY]); route new work to `lyria-4` / `lyria-3.5`.
- **Lyria RealTime (`models/lyria-realtime-exp`) — RETIRED 2026-12-15 [OFFICIAL]:** Shut down permanently with no streaming API replacement (§9); open-weights counterpart is Magenta RealTime.
- **Enterprise (Vertex AI / Gemini Enterprise Agent Platform, updated 2026-12-11) [OFFICIAL]:** Documents `lyria-002` (GA; 32.8 s instrumental clips with `negative_prompt`, `seed`, `sample_count`) plus Preview `lyria-3-clip-preview` and `lyria-3-pro-preview` (Interactions API, global; C2PA on 3 Pro, no negative prompting). `lyria-3.5` and `lyria-4` on Vertex docs: NOT FOUND.

## §2 · SURFACES — where Lyria is reachable

| Surface | Model | Controls & Inputs | Access & Availability |
|---|---|---|---|
| **Gemini app** (web/mobile) | **Lyria 4** (default, no picker on AI Pro/Ultra [first-hand 2026-12-20]; blog notes AI Ultra early preview, free rollout may vary) | Length (Short/Standard), Vocals (Custom/With vocals/Instrumental), Genre (Custom + 17 presets), templates, photo input (§6), Nano Banana cover art | 18+; all Gemini app countries incl. Ukraine; per-plan music quotas NOT PUBLISHED [OFFICIAL + first-hand] |
| **Gemini API / AI Studio** (`v1beta`) | **`lyria-4`**, `lyria-3.5`, `lyria-3-pro-preview`, `lyria-3-clip-preview` | Full prompt, Music Playground, <=10 images (3.5), instrumental audio refs + multi-turn edits (4), MP3/WAV | Billed API project only (no free tier); Ukraine supported [OFFICIAL + first-hand] |
| **Google Flow Music** (`flowmusic.app`) | **Lyria 4** (default) & **Lyria 3.5** selectable in Producer [first-hand 2026-12-20] | Chat-centred Producer, 45 s-5 min, vocal/humming refs, prompt stem edits, 6-lang translation, Music Videos, Spaces (§7) | Free + paid plans; "140+ countries" (Ukraine list unpublished) [OFFICIAL + first-hand] |
| **YouTube Dream Track** | **Lyria 4** | Shorts (rolling out now), YouTube Studio (coming soon) | YouTube creators [OFFICIAL, blog.google 2026-12-15] |
| **Google Vids** | Lyria 3.5 | Soundtrack inside video editor | Workspace [COMMUNITY] |

*In practice:* The app hides prompt mechanics behind menus while the API takes §3-§5 verbatim — trim API prompts for the app and expand app briefs for the API. Never cite unverified third-party daily app quotas.

## §3 · PROMPTING LYRIA 4 / 3.5 — Google's shared Lyria prompt guide [OFFICIAL]

Google's shared guide covers Lyria 4, 3.5, and Clip plus a Lyria 4 editing section. **[OFFICIAL] "Both short and detailed prompts produce strong results."**
- *Short:* `"A folk song about cute cats avoiding puddles, female vocals, acoustic guitar, sound of rain"`
- *Detailed:* `"A 1980s-style synth-pop track with a driving beat, shimmering synthesizers, and a catchy, anthemic chorus... Upbeat tempo around 120 BPM, clear verse-chorus structure, and a memorable instrumental hook. The lyrics describe getting ready for a party."`

### Prompt Order & Core Elements
`[Genre + era] -> [Instruments and texture] -> [Tempo in BPM + key] -> [Mood] -> [Vocal profile + language] -> [Structure] -> [Lyrics]`
- **GENRE:** "Lead your prompt with the primary genre." Hybrids work (`"A fusion of metal and hip-hop"`). Add era or regional scene (`"Early 1990s boom-bap hip-hop"`, `"1960s French yé-yé pop"`).
- **INSTRUMENTS:** Lyria picks genre-typical instruments automatically; declare specific/unusual ones explicitly and describe interaction (`"A distorted 303 bassline cutting through crisp, tight hi-hats"`).
- **TEMPO & KEY:** Set numeric BPM (`120 BPM`, `slow tempo around 72 BPM`, `fast 160 BPM`) and root key/tonality (`in G major`, `in D minor`, `in C pentatonic`). *(Pre-v3.0 guides forbade numeric BPM based on 3 Pro docs; current docs ask for numbers, though pace words like `"a slow, swaying pace at 72 BPM"` still add colour.)*
- **MOOD [OFFICIAL]:** Ambient, Bright, Chill, Dark, Dreamy, Emotional, Ethereal, Euphoric, Funky, Groovy, Melancholic, Nostalgic, Ominous, Psychedelic, Relaxed, Soulful, Triumphant, Upbeat, Whimsical.
- **BEST PRACTICES [OFFICIAL]:** Iterate on Clip first · specify instruments, BPM, key, mood, structure · prompt in the target lyric language · use section tags · separate lyrics from musical directions (§4, §5).

### Official Vendor Keywords [OFFICIAL] (broader dictionaries: 20_VOCAB, 21_INSTRUMENTS)
- **Electronic & Dance:** Acid House, Breakbeat, Chillout, Chiptune, Deep House, Drum & Bass, Dubstep, EDM, Electro Swing, Glitch Hop, Hyperpop, Minimal Techno, Moombahton, Psytrance, Synthpop, Techno, Trance, Trip Hop, Vaporwave.
- **Hip-Hop & R&B:** 808 Hip Hop, Boom-Bap, Contemporary R&B, G-funk, Grime, Lo-Fi Hip Hop, Neo-Soul, New Jack Swing, Trap Beat.
- **Rock & Alternative:** Alternative Country, Blues Rock, Classic Rock, Funk Metal, Garage Rock, Indie Folk, Indie Pop, Post-Punk, 60s Psychedelic Rock, Shoegaze, Surf Rock.
- **Jazz, Soul & Funk:** Acid Jazz, Afrobeat, Bossa Nova, Disco Funk, Funk, Jazz Fusion, Latin Jazz.
- **Folk & Traditional:** Bengal Baul, Bhangra, Bluegrass, Celtic Folk, Cumbia, Indian Classical, Irish Folk, Merengue, Polka, Reggae, Reggaeton, Renaissance Music, Salsa.
- **Classical & Acoustic:** Baroque, Orchestral Score, Piano Ballad.
- **Keyboards & Synths:** Buchla Synths, Clavichord, Dirty Synths, Harpsichord, Mellotron, Moog Oscillations, Ragtime Piano, Rhodes Piano, Smooth Pianos, Spacey Synths, Synth Pads.
- **Bass & Drums:** 303 Acid Bass, 808 Hip Hop Beat, Boomy Bass, Conga Drums, Drumline, Funk Drums, Precision Bass, Tabla, TR-909 Drum Machine.
- **Guitars & Strings:** Banjo, Balalaika, Bouzouki, Cello, Charango, Dulcimer, Fiddle, Flamenco Guitar, Guitar, Harp, Koto, Lyre, Mandolin, Pipa, Shamisen, Shredding Guitar, Sitar, Slide Guitar, Viola Ensemble, Warm Acoustic Guitar.
- **Wind & Brass:** Alto Saxophone, Bagpipes, Bass Clarinet, Didgeridoo, Harmonica, Ocarina, Trumpet, Tuba, Woodwinds.
- **Percussion:** Bongos, Djembe, Glockenspiel, Hang Drum, Kalimba, Maracas, Marimba, Mbira, Steel Drum, Vibraphone.

### Rejections & Output Rules (for `02_PROTOCOLS::§6`)
- **No negative-prompt field** on Lyria 4/3.5 [COMMUNITY]: State what you want plus at most one short clause (`"Instrumental only, no vocals."` [OFFICIAL]); never pass an exclude list.
- **No artist names or copyrighted lyrics:** Safety-blocked [OFFICIAL]; translate into era, scene, and vocal traits (11_VOICES::§12).
- **No Suno-only syntax:** Strip Exclude Styles, sliders, Variety, Max Mode, `~`, CAPS stretching. Keep `[Section]` tags (§4) and `(backing vocal)` parentheses (§5).
- **Protocol Summary:** One unified prompt in the sung language · Genre+era first · Numeric BPM + key (`"at 92 BPM, in D minor"`) · `"Instrumental only, no vocals."` for instrumentals · <=10 images (`lyria-3.5`) or instrumental audio ref + multi-turn edits (`lyria-4`) · Imperceptible SynthID on every track · Clip = 30 s single idea (no verse-chorus arc).

## §4 · STRUCTURE AND TIMING

- **Progression [OFFICIAL, 4 & 3.5]:** Tags/arrows `[Intro] -> [Verse 1] -> [Chorus] -> [Verse 2] -> [Chorus] -> [Bridge] -> [Outro]` or prose (`"Start with a quiet piano intro, build into an energetic verse, pause for a moment of silence, then explode into the chorus."`).
- **Dynamics & Transitions [OFFICIAL]:** `"Build tension through the pre-chorus, then drop to silence before an explosive chorus"` · `"Gradual crescendo throughout the song, adding one instrument per section"` · `"A sudden stop after the bridge, followed by an a cappella chorus"`.
- **Prose Timing & Length [OFFICIAL]:** `"Build to a beat drop at 12 seconds"` · `"Vocal sample repeats every 4 bars"` · `"The chorus kicks in at 22 seconds"`. No duration API parameter — state `"create a 2-minute song"` or use timestamp ranges.

### Timestamp Ranges [OFFICIAL — CC BY 4.0, `aistudio.google.com/docs/music-generation.md`]
```
[0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled vinyl crackle.
[0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody and gentle vocals
              singing about a rainy morning.
[0:30 - 0:50] Chorus: Full band with upbeat drums and soaring synth leads. The lyrics
              are hopeful and uplifting.
[0:50 - 1:00] Outro: Fade out with the piano melody alone.
```
- **Rules:**
  1. Exact order: `[M:SS - M:SS] Section: what happens`. Convert legacy `[00:15] event` (3 Pro) or invented `Intro (0-15s)` / `[End - 2:15]` markers into contiguous `[M:SS - M:SS]` ranges (14_REPAIR::§3 rows 9, 21).
  2. Ranges touch end-to-start (no gaps/overlaps), one main event per range, explicit ending in the final range.
  3. **Ceilings:** **45 s-5 min (`lyria-4`)**, **up to ~3 min (`lyria-3.5` API)**, **30 s (Clip)**. Maps exceeding the ceiling cut off before the ending — warn the user and offer to compress the map or switch platforms (Suno v6: 8 min; ElevenMusic: 10 min; Suno v6.1 max unpublished).
  4. **Block Fallback [COMMUNITY]:** If bracketed `[0:00 - 0:06]` triggers `PROHIBITED_CONTENT`, rewrite timing in prose (13_DIAGNOSE::§7).
  5. **Scoring Video:** Log edit cut times first and start a new range on each cut (paired with Veo [OFFICIAL for 3 Pro docs, not re-checked for 3.5]).

### Iterative Editing in Lyria 4 [OFFICIAL, AI Studio & migration docs]
Supports multi-turn **localized inpainting**, **left/right outpainting**, **lyric edits**, and **single-stem edits** (1 stem/call, up to `~5 min / 307 s` total; each turn billed flat):
1. **Timestamp window (`M:SS` to `M:SS`):** `"Between 0:40 and 0:55, replace the synth lead with an electric guitar solo; keep drums and bass unchanged."`
2. **Named section:** Target `"Verse 2"`, `"Chorus"`, etc., explicitly locking untouched elements.
3. **Intros (`prepend`) & Lyrics/translation:** Use **`prepend`** (never `"replace the intro"`) to add audio before 0:00; scope replacements tightly (§7).
4. **Stem verbs (`1` stem/turn) & Insert:** `Isolate` (only drums), `Remove` (drop lead guitar), `Add` (cello counter-melody from Verse 2), `Swap` (synth bass -> Motown electric bass), `Insert` breakdown.
5. **State chaining (never re-upload vocal audio!):** Interactions API `store=True` + `previous_interaction_id` (Files API Turn 1 links expire in **48 h** — pass inline `data` for the full 55-day chain); `generateContent` returns audio `Part` + `Part.thought_signature`. `output_text` returns song plan & lyrics. Block codes: `prohibited_content`, `recitation`, `safety`, `blocklist`, `content_blocked`.

## §5 · VOCALS AND LYRICS

Lyria generates vocal songs with lyrics by default [OFFICIAL, 4 & 3.5]:

1. **Your Own Lyrics [OFFICIAL]:** Place under `Lyrics:` (or `"Create a dreamy indie pop song with the following lyrics:"`) with section tags; use parentheses `(moving on)` for backing vocals, echoes, or ad-libs:
```
Lyrics:

[Intro]
Ooooh, yeah

[Verse 1]
Early morning rain on the window pane
City lights wash away the pain

[Chorus]
We keep moving on (moving on)
Until the morning light
```
2. **Model-Written Lyrics [OFFICIAL]:** Give narrative, emotion, or key phrases: `"The lyrics describe driving down the Pacific Coast Highway at sunset. The mood is nostalgic and reflective. Include an uplifting, anthemic chorus about second chances and starting over."` For dance tracks, ask for a short repeating hook: `"...a repetitive, high-energy vocal hook: \"Feel the rhythm all night long.\""`
3. **Instrumental [OFFICIAL]:** Add `"Instrumental only, no vocals."` (or select Instrumental in the Gemini app Vocals menu).

### Language, Profiles & Effects
- **Language [OFFICIAL]:** Lyria 4/3.5 write lyrics in the prompt's language and adapt pronunciation/style (supported list unpublished). Write the entire prompt in the sung language. No independent Ukrainian pronunciation benchmark exists; note the false block on the Russian word for "terminator" (§1) [COMMUNITY].
- **Official Vocal Profiles [OFFICIAL]:**
  - *Female Soprano:* `"Clear, crystalline timbre with an agile, soaring delivery. Bright tone capable of airy, breathy textures."`
  - *Female Alto:* `"Rich, warm, and husky lower range. Smoky timbre with a soulful, resonant chest voice."`
  - *Male Tenor:* `"Bright, piercing, and energetic. Youthful timbre with high belting power that cuts through dense mixes."`
  - *Male Baritone:* `"Deep, velvet-smooth chest voice with a warm, soothing, crooning delivery."`
  - *Weathered Rocker:* `"Raspy, gritty timbre reminiscent of 1990s alternative rock. Raw emotional intensity with strained upper notes."`
- **Non-Lyrical Vocal Effects [OFFICIAL]:** `"A vintage radio broadcast voice introduces the song before the beat kicks in"` · `"A spoken voice whispers right before the drop, followed by high-energy synths"` · `"Chopped, pitch-shifted vocal samples looping as an instrumental rhythm element"`.
- **Legacy 3 Pro Techniques (April 2026, worth testing on 4/3.5) [OFFICIAL for 3 Pro]:** *Vocal Arc* (`"The vocal starts out confident but gets calmer and quieter as the track progresses"`, great with ranges) · *Multi-vocal/Multilingual* (male English + female French in one song) · *Descriptive Backing* (`"with backing singers echoing the last line of each chorus"`).

## §6 · MULTIMODAL INPUT

- **Image Routing [OFFICIAL]:** `lyria-3.5` takes up to 10 images with text (`"An atmospheric ambient track inspired by the mood and colors in this image."`). **`lyria-4` rejects images (`400 INVALID_ARGUMENT`)** — route API image-to-music to `lyria-3.5` or `lyria-3-clip-preview`, or describe the visual in text for `lyria-4`. The Gemini app accepts a photo to compose a song (underlying render model unpublished [UNVERIFIED]).
- **Craft Rule:** Images set an emotional/narrative baseline, NOT an audio spec — still declare genre, instruments, BPM, key, and voice in text (10_STYLE::§11).
- **Companion Models [OFFICIAL for 3 Pro docs; app cover art re-confirmed]:** **Lyria + Veo** (generate video, score to cuts, §4) · **Lyria + Nano Banana** (storyboard images -> song; app cover art) · **Lyria + Gemini** (brief -> detailed Lyria prompt).

## §7 · GOOGLE FLOW MUSIC

- **Lineage & Domains [COMMUNITY + first-hand 2026-12-20]:** Riffusion (Dec 2022) -> Producer.ai (July 2025) -> acquired by Google Labs (2026-02-24) -> **Google Flow Music** (April 2026). Live at `flowmusic.app` (blog uses `flowmusic.google`; `riffusion.com` and `producer.ai` redirect). Pre-2026-02-20 tracks were wiped. **Avoid lookalike `flowmusicai.app`** and unaffiliated "Riffusion" sites.
- **Stack & Features:** Runs **Lyria 4** (default since 2026-12-15) and **Lyria 3.5** (selectable in Producer settings [first-hand 2026-12-20]), plus Gemini, Veo, Nano Banana.
  - *All plans [OFFICIAL, plan page]:* Lyria models, Producer, Projects, MP3/WAV/M4A + stem downloads *(one secondary source claims stems are paid-only — verify on your tier)*, publishing, image/video generation. No MIDI export on any plan [COMMUNITY].
  - *Spaces (2026-07-28/29) [COMMUNITY]:* Unified workspace for songs, Extend / Cover / Replace sections (`"Shorten the intro to 4 bars"`), stem splitting, lyrics, artwork, video.
  - *Lyria 4 Upgrades [OFFICIAL, blog.google 2026-12-15 + first-hand]:* Chat-centred Producer; 45 s-5 min length; audio refs (single stem, hummed melody, vocal take, or 5-20 s style clip — vocal/humming varies by product/region); prompt stem editing (extract, swap, re-orchestrate); timbre-preserving lyric translation in **6 languages** (English, Spanish, French, Italian, Portuguese, Japanese — NO Ukrainian or Russian); DAW export; profile tabs (Songs, Most Played, Playlists, Music Videos, Spaces).
- **Plans & Terms:** Free (daily top-up credits, 2 concurrent generations) · Starter · Plus · Member (badge, events, early access; extra credits on paid plans only) [OFFICIAL]. Google AI subscribers get a matching Flow plan [COMMUNITY]. Exact "140+ countries" list and explicit commercial-use grant remain UNPUBLISHED / UNVERIFIED (ToS: "Google won't claim ownership"; FAQ puts responsibility on user — check current Flow terms).

### Iterative Workflow & Prompting
`1 SEED (narrative prompt) -> 2 REPLACE (swap one part) -> 3 EXTEND (grow forward) -> 4 EDIT (stems/art/video in Space) -> 5 EXPORT (MP3/WAV/M4A/stems -> DAW)`
- **REPLACE (scope tightly, lock the rest; 14_REPAIR::§5):** Good: `"Replace only the guitar solo with a slower, more melodic line. Keep the drums and bass exactly as they are."` · Bad: `"Make the solo better"` (broad prompts trigger full-mix regeneration).
- **EXTEND (restate style anchor):** `"Continue in the same late-70s folk style, same tempo and instrumentation, building toward a final chorus."`
- **Flow Music vs Suno:** Choose **Flow Music** for unified Google music/art/video Spaces or section replacement without a paid Suno plan. Choose **Suno** for vocal character, custom voice/catalog models, tracks > 5 min (up to 8 min on v6 + extend chains), or MIDI + full DAW (31_SUNO_STUDIO::§9).

## §8 · LYRIA 4 THROUGH THE API — menu [7h]

[OFFICIAL, docs 2026-12-21] For developers; the Gemini app and Flow Music need none of this. Paid tier, flat price per request, every edit turn is a request. Set the API version to `v1beta`: SDKs from 3.0 on use `v1` by themselves, and there every Lyria call returns 404.

```python
from google import genai   # google-genai >= 3.8.0
client = genai.Client(http_options={"api_version": "v1beta", "timeout": 300_000})
t1 = client.interactions.create(model="lyria-4", input="A 90-second synthwave track, 112 BPM, A minor...",
    response_format={"type": "audio", "mime_type": "audio/wav"})   # without it: MP3; the sound is in t1.output_audio, the lyrics in t1.output_text
t2 = client.interactions.create(model="lyria-4", previous_interaction_id=t1.id,
    input="Between 0:40 and 0:55, replace synth lead with electric guitar solo. Keep rest unchanged.")
```
- **REST:** `POST https://generativelanguage.googleapis.com/v1beta/interactions`, headers `x-goog-api-key` and `Api-Revision: 2026-05-20`; audio comes back as base64 in the `model_output` step.
- **CLI:** `gemini-api music "A 60-second solo piano nocturne in D minor" -m lyria-4 --out ./nocturne.mp3`
- **Refused by `lyria-4`:** images (use `lyria-3.5`), a vocal, spoken or hummed reference, `system_instruction`, `thinking_config`, tools, Batch, caching.

## §9 · RETIRED AND CONSOLIDATED

- **MusicFX & MusicFX DJ — Closed 2026-07-31 [OFFICIAL]:** Consolidated into Flow Music and the Gemini app.
- **Lyria RealTime — Shut down 2026-12-15 [OFFICIAL]:** `models/lyria-realtime-exp` and Live Music API (`BidiGenerateMusic` / `live.music.connect`) closed permanently (hard WebSocket close / HTTP `4xx`, no auto-rerouting, no drop-in real-time streaming API replacement). Migrate to seamless Clip loops or open-weights Magenta RealTime (14_REPAIR::§3).
- **Lyria 3 Pro (`lyria-3-pro-preview`):** Superseded by `lyria-3.5`, still served, no shutdown date (§1).

## §10 · CHOOSING WITHIN THE GOOGLE FAMILY

- **30 s sketch, jingle, or seamless loop** -> **Lyria 3 Clip** (`lyria-3-clip-preview`)
- **Complete song (45 s-5 min) + iterative edits** -> **Lyria 4** (`lyria-4`, API or Flow Music)
- **Step-by-step API stem / section / lyric edits** -> **Lyria 4** (window, section, `prepend`, stem verbs)
- **Complete song from <=10 images** -> **Lyria 3.5** (`lyria-3.5`, up to ~3 min)
- **Soundtrack synced to video cut points** -> **Lyria 4** or **Lyria 3.5** + `[M:SS - M:SS]` ranges
- **Quick song via simple menus (Short/Standard)** -> **Gemini app** (Lyria 4 default)
- **Music, stems, vocal/humming refs & video in one Space** -> **Flow Music** (`flowmusic.app`, 4 / 3.5)
- **Endless live stream / adaptive game audio** -> None in API (RealTime retired; use Clip loops or Magenta RealTime)

### Clip Rules & Suno <-> Lyria Conversion
- **30-Second Clip Model:** Holds one riff, texture, and mood — never a compressed song arc. For loops add `"starts and ends seamlessly with no hard stop"`; for beds avoid sudden transitions.
- **Suno -> Lyria 4/3.5:** *Keep* genre+era, mood, instruments, vocal profile, BPM+key, `[Section]` tags, `(backing)` parentheses. *Remove* Exclude Styles, sliders, Variety, Max Mode, `~`/CAPS, artist names. *Add* `Lyrics:` header, explicit sung language, duration (`"a 2-minute song"`) or `[M:SS - M:SS]` ranges, `"Instrumental only, no vocals."` for instrumentals. Check ceilings (5 min fits `lyria-4`, exceeds `lyria-3.5` ~3 min).
- **Lyria -> Suno:** Convert timestamp ranges to section labels (12_LYRICS), keep BPM/key in Style, move exclusions to Exclude Styles.

## §11 · WORKED EXAMPLES

### 1 · A 30-SECOND LOOP (Clip)
```
A 30-second lo-fi hip-hop loop for studying at 82 BPM in F major. Dusty jazz Rhodes
chords, a warm sub-bass and a muffled boom-bap drum break, with vinyl crackle over
everything. The same relaxed groove from start to finish, starting and ending
seamlessly with no hard stop. Instrumental only, no vocals.
```
No sections, no build, no ending: 30 seconds cannot hold an arc.

### 2 · A JINGLE WITH ONE HIT POINT (Clip)
```
A bright, optimistic corporate opener at 110 BPM in D major. Plucked marimba and
light strings over a soft electronic pulse, with a single warm brass swell. Begins
almost bare, gathers gradually, lands on one clear accent shortly before the end,
then resolves immediately. Instrumental only, no vocals.
```

### 3 · A FULL SONG WITH YOUR OWN LYRICS (4 / 3.5)
```
A late-1990s Bristol trip-hop song at 76 BPM in C minor, heavy and nocturnal. Dusty
breakbeat drums, a deep detuned bassline, a filtered Rhodes and a distant string
sample. Female Alto: rich, husky and very close, singing in English with almost no
projection.
[Intro] -> [Verse 1] -> [Chorus] -> [Verse 2] -> [Chorus] -> [Outro]

Lyrics:

[Verse 1]
Four in the morning and the streetlights hum
Nobody waiting and nowhere to run

[Chorus]
I don't mind the long way home (long way home)
The city sleeps, I walk alone
```

### 4 · A SONG IN ANOTHER LANGUAGE (4 / 3.5)
Write the whole prompt in the language to be sung [OFFICIAL]: genre, tempo, key, instruments, voice and theme, all in that language, the lyrics too. A prompt in English brings English vocals.

### 5 · SCORING VIDEO TO CUT POINTS (4 / 3.5)
Note edit cut times first, then start a range on each cut:
```
A tense modern orchestral cue for a chase sequence at 140 BPM in E minor. Low
strings, taiko percussion and a rising synthetic drone. Instrumental only, no vocals.

[0:00 - 0:07] Intro: a single sustained low string note, almost still, faint
              percussion underneath.
[0:07 - 0:19] Build: a pulse enters in the low strings, quiet but insistent.
[0:19 - 0:34] Chase: percussion arrives hard and the rhythm doubles.
[0:34 - 0:38] Break: near-silence except one high sustained note.
[0:38 - 0:52] Climax: full orchestra and drums at maximum intensity.
[0:52 - 0:54] Ending: one accented hit, no decay.
```
States an abrupt ending deliberately; a resolved cadence under an unresolved picture is the top scoring failure.

### 6 · A GENRE SHIFT INSIDE ONE TRACK (4 / 3.5)
```
[0:00 - 0:25] Intro: solo classical guitar, warm and intimate, a slow melody alone
              in a quiet room.
[0:25 - 0:55] Jazz trio: double bass and brushed drums join; relaxed swing.
[0:55 - 1:35] Modern: the drums switch to a hard trap beat at 140 BPM and a deep 808
              replaces the double bass. The guitar keeps its melody unchanged.
[1:35 - 1:55] Return: everything strips back to the solo guitar.
[1:55 - 2:00] Ending: a single held chord.
Instrumental only, no vocals.
```
Keeping one constant element across the shift (the guitar melody) binds it into one piece rather than three clips.

### 7 · MUSIC FROM IMAGES (3.5)
```
A warm, nostalgic acoustic song in English at 88 BPM in G major. Acoustic guitar,
upright piano and a little brushed percussion. Male Tenor, soft and slightly worn.
The lyrics and the emotional arc follow the story told across the attached images.
```
Images supply mood and story; genre, instruments, BPM, key, and voice still require text.

### 8 · A BED UNDER A VOICEOVER (4 / 3.5)
```
A calm, understated ambient bed for a documentary voiceover at 64 BPM in D major.
Sustained warm pads, a sparse piano figure and almost no percussion. Even, with no
sudden changes; nothing draws attention to itself. Instrumental only, no vocals.
[0:00 - 0:20] a single pad fading in
[0:20 - 1:00] a quiet piano figure begins, repeating gently
[1:00 - 1:40] a low string layer joins underneath, still restrained
[1:40 - 2:00] thins back out to the opening pad
```

### 9 · MULTI-TURN EDIT & SINGLE-STEM SWAP (Lyria 4)
Turn 1: generate a 90-second track via `lyria-4` (`v1beta`, `store=True`).
Turn 2 (`previous_interaction_id=turn1.id` — never re-upload a vocal track as a ref):
```
Between 0:40 and 0:55, replace the synth lead with a soaring electric guitar solo.
Keep the drums, bass, vocals, tempo and key unchanged.
```
To add a new intro before 0:00, use **`prepend`** instead of `"replace the intro"`.
