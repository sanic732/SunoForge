---
file_id: 50_GOOGLE_LYRIA
version: "5.1.0"
layer: data
role: adapter
description: >
  Google music models as of 2026-12-21: Lyria 4 (48 kHz, v1beta API/SDK/REST/CLI, multi-turn & single-stem edits, SynthID+C2PA), Lyria 3.5 (image-to-music), Lyria 3 Clip, Flow Music, retired Lyria RealTime (shut down 2026-12-15), prompt guide, and worked examples.
valid_as_of: "2026-12-21"
expires: "verify Lyria 4 Prompt Guide and API specs after 2027-02"
scope: lyria_4 · lyria_3_5 · lyria_clip · gemini_app · gemini_api_v1beta · cli · flow_music · iterative_edit · migration
depends_on: [01_ENTRY, 10_STYLE, 12_LYRICS]
used_by: [01_ENTRY, 10_STYLE, 12_LYRICS, 13_DIAGNOSE, 51_ELEVEN_COMPARE, 61_LEGAL]
authority: "SINGLE SOURCE OF TRUTH FOR GOOGLE LYRIA AND FLOW MUSIC"
updated: "2026-12-21"
---

# 🔵 SUNOFORGE v5.1.0 — GOOGLE LYRIA & FLOW MUSIC
# DATA layer · <=40 KB module · valid as of 2026-12-21

> 📖 **Primary source.** Google's Lyria prompt guide (`aistudio.google.com/docs/lyria-prompt-guide.md`), Lyria 4 model/migration/CLI docs (`aistudio.google.com/docs/models/lyria-4.md`, `music-generation.md`, `cli.md`, `migrate-to-interactions.md`, `aistudio.google.com/llms.txt`), DeepMind Lyria 4 blog (2026-12-15), and first-hand UI checks (2026-12-20).

## §1 · THE LYRIA FAMILY

─── LYRIA 4 ─── [OFFICIAL, released 2026-12-15; verified docs & AI Studio UI 2026-12-21]
  Released     2026-12-15 across Flow Music, Gemini API (`v1beta` only!), AI Studio (Music
               Playground), Gemini app (default on Pro/Ultra; AI Ultra early preview per blog),
               YouTube Dream Track (Shorts now, Studio soon), and Gemini for business preview.
  Identifier   `lyria-4` — Paid Tier only (no Free API tier; flat per-request billing — each
               multi-turn edit is a separate request; `usage_metadata` reports `0` output tokens).
  Tokens/Len   `1,048,576` input / `65,536` output tokens · ~45 s to 5 min (~307 s max).
  Audio out    48 kHz stereo · **192 kbps MP3 (`audio/mpeg`)** default · uncompressed **16-bit
               PCM WAV (`audio/wav` / `AUDIO_WAV`)** optional (§8). `output_text` returns the
               labeled song plan and lyrics.
  Input        Text + **1 purely instrumental WAV/MP3 audio ref** (`>= 3 s`, up to `~307 s`): *Style
               conditioning* (`~30 s` style window) or *Direct arrangement* (timeline-locked up to `~307 s`).
               - Vocals / speech / humming in uploaded audio → HTTP 400 `PROHIBITED_CONTENT`
                 (for vocal edits, chain via `previous_interaction_id` instead of re-uploading).
               - **Image inputs on `lyria-4` → `400 INVALID_ARGUMENT`** (route image-to-music
                 to `lyria-3.5` or `lyria-3-clip-preview`). Flow Music allows vocal/humming refs.
  Capabilities Multi-turn localized inpainting, left/right outpainting, lyric edits, and
               **single-stem edits** (1 stem per call, track up to `~5 min / 307 s`; §4, §8).
               Automatically embeds **both SynthID watermark AND C2PA metadata** on Gemini API.

─── LYRIA 3.5 ─── [OFFICIAL]
  Released     2026-07-29 in Flow Music · 2026-09-04 in the Gemini app, Gemini API,
               Google AI Studio and Google Vids
  Identifier   `lyria-3.5` (Gemini API `v1beta` only, Paid Tier; `131,072` input tokens)
  Length       "Up to ~3 min" in current API docs;
               Gemini app UI offers Short / Standard with no published minute figure [OFFICIAL]
  Audio out    44.1 kHz stereo · MP3 by default · WAV on request (`response_format`)
  Input        text, and up to 10 images alongside it
  Output       audio plus the lyrics it sang, as separate blocks
  Status       GA / Stable (`lyria-3.5`, 2026-09-03) [OFFICIAL].

  HOW IT THINKS [OFFICIAL]: "the model reasons through musical structure (intro,
  verse, chorus, bridge, etc.) based on your prompt. This happens before the audio is
  generated." It "uses a prompt rewriter internally" and does not show that step.

  LIMITS [OFFICIAL]:
  - prompts asking for "specific artist voices or the generation of copyrighted
    lyrics" are blocked
  - SynthID watermark on all audio
  - "Music generation is a single-turn process" on `lyria-3.5` (docs direct multi-turn
    editing to `lyria-4`); negative_prompt / seed not supported in Gemini API (`lyria-002` only)
  - the same prompt gives different results

  FALSE BLOCKS [COMMUNITY, Google developer forum, Sept–Nov 2026]: ordinary lyrics
  (including Algerian wedding lyrics 2026-10-12 ~10%, Nigerian Pidgin 2026-10-19, and a
  19-of-22 thread active 2026-11-09; also a Russian lyric containing "терминатор" in a bot
  PR 2026-10-27) returned HTTP 400 `PROHIBITED_CONTENT` while passing in Flow Music (some
  developers report billing on blocked calls; no official fix documented). Try Flow Music
  or rephrase prose/triggers before rewriting the whole song.

─── LYRIA 3 CLIP ─── [OFFICIAL]
  Identifier   `lyria-3-clip-preview` (`v1beta` only, Paid Tier; `131,072` input tokens)
  Length       always 30 seconds
  Audio out    MP3 · 44.1 kHz stereo
  Use          "Short clips, loops, previews". Google: "Iterate with Clip first" —
               test the prompt cheaply, then render the full song on 3.5.
  ⚠️ NAMING: Google's older guide called this model plain "Lyria 3". When a user
  says "Lyria 3" they may mean Clip, the superseded Pro, or the family — ask.

─── LYRIA 3 PRO ─── superseded (`lyria-3-pro-preview`, released 2026-03-25, 184 s)
  Replaced by `lyria-3.5` (no shutdown date announced; `lyria-3-clip-preview` has no listed
  replacement [OFFICIAL]). Some paid users report HTTP 403 [COMMUNITY]; new work goes to `lyria-4`/`3.5`.

─── LYRIA REALTIME — RETIRED (SHUT DOWN 2026-12-15) ─── [OFFICIAL, migration docs]
  `models/lyria-realtime-exp` and Live Music API (`BidiGenerateMusic` / `live.music.connect`)
  were **shut down on 15 December 2026** with hard WebSocket close / HTTP `4xx`, no automatic
  rerouting, and **no drop-in real-time streaming replacement** (§9). Magenta RealTime remains
  Google's open-weights counterpart.

### ENTERPRISE
  Vertex AI / Gemini Enterprise Agent Platform (page updated 2026-12-11) document
  `lyria-002` (GA; 32.8 s instrumental clips with `negative_prompt`, `seed`, `sample_count`)
  plus `lyria-3-clip-preview` and `lyria-3-pro-preview` (Preview, Interactions API, global;
  C2PA supported on Lyria 3 Pro, negative prompting not supported) [OFFICIAL]. `lyria-3.5`
  and `lyria-4` on Vertex Cloud docs: NOT FOUND. YouTube Dream Track is rolling out
  **Lyria 4** in Shorts, with YouTube Studio coming soon [OFFICIAL, blog.google 2026-12-15].

## §2 · SURFACES — where Lyria is reachable

| Surface | Model | What you control | Access |
|---|---|---|---|
| Gemini app (web, mobile) | **Lyria 4** (default with no model picker on Google AI Pro/Ultra [first-hand 2026-12-20]; `blog.google` notes AI Ultra early preview, so free-tier rollout may still vary) | Length (Short / Standard), Vocals (Custom / With vocals / Instrumental), Genre (Custom + 17 presets), templates, photo input (the app reads the photo; API `lyria-4` takes no images, §6); Nano Banana cover art | 18+; available in all Gemini app countries incl. Ukraine; AI Ultra early preview noted in blog [OFFICIAL + first-hand] |
| Gemini API / AI Studio (`v1beta` only) | **`lyria-4`**, `lyria-3.5`, `lyria-3-pro-preview`, `lyria-3-clip-preview` (`RealTime` shut down 2026-12-15) | full prompt, Music Playground, up to 10 images (3.5), instrumental audio refs + multi-turn edits (Lyria 4), MP3/WAV | billed API project — no free API tier; Ukraine in available regions [OFFICIAL + first-hand] |
| Google Flow Music (`flowmusic.app`) | **`Lyria 4`** (default) & **`Lyria 3.5`** selectable in Producer [first-hand 2026-12-20] | chat-centred Producer, 45 s–5 min, vocal/humming refs, prompt-controlled stem editing, 6-lang translation, Music Videos, Spaces (§7) | Free + paid plans; "140+ countries" (Ukraine list not published) [OFFICIAL + first-hand] |
| YouTube Dream Track | **Lyria 4** | Shorts (rolling out now), YouTube Studio (coming soon) | YouTube creators [OFFICIAL, blog.google] |
| Google Vids | Lyria 3.5 | soundtrack inside the video editor | Workspace [COMMUNITY] |

  Country availability: "AI music generation is available in all countries where the
  Gemini app is available" (English overview; Ukraine in country selector and Gemini API
  available regions) [OFFICIAL]. Per-plan music quotas in the app are NOT PUBLISHED (do
  not cite unverified third-party daily numbers).

  WHAT THIS MEANS IN PRACTICE: the same model sits behind different controls. The app
  hides most of the prompt behind menus; the API takes everything in §3–§5 verbatim.
  A prompt tuned in the API may need trimming for the app, and vice versa.

## §3 · PROMPTING LYRIA 4 / 3.5 — Google's shared Lyria prompt guide [OFFICIAL]

No separate Lyria 4 prompt guide page exists — the shared guide covers 4/3.5/Clip plus a dedicated Lyria 4 editing section.

[OFFICIAL] "Both short and detailed prompts produce strong results."
  Short:  "A folk song about cute cats avoiding puddles, female vocals, acoustic
           guitar, sound of rain"
  Detailed: "A 1980s-style synth-pop track with a driving beat, shimmering
           synthesizers, and a catchy, anthemic chorus… Upbeat tempo around 120 BPM,
           clear verse-chorus structure, and a memorable instrumental hook. The
           lyrics describe getting ready for a party."

THE ORDER THIS SYSTEM USES (from the guide's sections and its best practices):
```
[Genre + era] → [Instruments and texture] → [Tempo in BPM + key] → [Mood]
→ [Vocal profile + language] → [Structure] → [Lyrics]
```
  GENRE      "Lead your prompt with the primary genre." Hybrids welcome ("A fusion of
             metal and hip-hop"). Name an era or regional variant ("Early 1990s
             boom-bap hip-hop", "1960s French yé-yé pop").
  INSTRUMENTS Lyria picks genre-typical instruments by itself; "If you want specific
             instruments or unusual combinations, declare them explicitly", and say
             how they sound together ("A distorted 303 bassline cutting through crisp,
             tight hi-hats").
  TEMPO, KEY "Set the tempo directly (e.g. 120 BPM, slow tempo around 72 BPM, fast
             160 BPM)"; "Specify the root key and tonality (e.g. in G major, in D
             minor, in C pentatonic)".
  MOOD       Google's list: Ambient, Bright, Chill, Dark, Dreamy, Emotional, Ethereal,
             Euphoric, Funky, Groovy, Melancholic, Nostalgic, Ominous, Psychedelic,
             Relaxed, Soulful, Triumphant, Upbeat, Whimsical.
  VOCALS, LYRICS, STRUCTURE — §4 and §5.

BEST PRACTICES [OFFICIAL]: iterate on Clip first · be specific — "Mention instruments,
BPM, key, mood, and structure" · prompt in the language the lyrics should be in · use
section tags · separate your lyrics from your musical directions.

⚠️ WHAT CHANGED: editions up to v3.0 taught "tempo in words, never a number" for
Lyria, from the Lyria 3 Pro guide. The current guide asks for numbers. Descriptive
tempo still works as extra colour ("a slow, swaying pace at 72 BPM").

GENRE KEYWORDS Google lists for Lyria [OFFICIAL]:
  Electronic & Dance  Acid House, Breakbeat, Chillout, Chiptune, Deep House, Drum &
                      Bass, Dubstep, EDM, Electro Swing, Glitch Hop, Hyperpop, Minimal
                      Techno, Moombahton, Psytrance, Synthpop, Techno, Trance, Trip
                      Hop, Vaporwave
  Hip-Hop & R&B       808 Hip Hop, Boom-Bap, Contemporary R&B, G-funk, Grime, Lo-Fi Hip
                      Hop, Neo-Soul, New Jack Swing, Trap Beat
  Rock & Alternative  Alternative Country, Blues Rock, Classic Rock, Funk Metal, Garage
                      Rock, Indie Folk, Indie Pop, Post-Punk, 60s Psychedelic Rock,
                      Shoegaze, Surf Rock
  Jazz, Soul & Funk   Acid Jazz, Afrobeat, Bossa Nova, Disco Funk, Funk, Jazz Fusion,
                      Latin Jazz
  Folk & Traditional  Bengal Baul, Bhangra, Bluegrass, Celtic Folk, Cumbia, Indian
                      Classical, Irish Folk, Merengue, Polka, Reggae, Reggaeton,
                      Renaissance Music, Salsa
  Classical & Acoustic Baroque, Orchestral Score, Piano Ballad

INSTRUMENT KEYWORDS [OFFICIAL]:
  Keyboards & Synths  Buchla Synths, Clavichord, Dirty Synths, Harpsichord, Mellotron,
                      Moog Oscillations, Ragtime Piano, Rhodes Piano, Smooth Pianos,
                      Spacey Synths, Synth Pads
  Bass & Drums        303 Acid Bass, 808 Hip Hop Beat, Boomy Bass, Conga Drums,
                      Drumline, Funk Drums, Precision Bass, Tabla, TR-909 Drum Machine
  Guitars & Strings   Banjo, Balalaika, Bouzouki, Cello, Charango, Dulcimer, Fiddle,
                      Flamenco Guitar, Guitar, Harp, Koto, Lyre, Mandolin, Pipa,
                      Shamisen, Shredding Guitar, Sitar, Slide Guitar, Viola Ensemble,
                      Warm Acoustic Guitar
  Wind & Brass        Alto Saxophone, Bagpipes, Bass Clarinet, Didgeridoo, Harmonica,
                      Ocarina, Trumpet, Tuba, Woodwinds
  Percussion          Bongos, Djembe, Glockenspiel, Hang Drum, Kalimba, Maracas,
                      Marimba, Mbira, Steel Drum, Vibraphone

These are the terms the vendor says the model recognizes. The fuller descriptor
dictionary for all platforms: 20_VOCAB, 21_INSTRUMENTS.

WHAT LYRIA DOES NOT TAKE:
  NEGATIVE PROMPTS — the documented Lyria 4 / 3.5 calls have no negative-prompt field
    [COMMUNITY: reviewers of the API]. Google's own instrumental example is
    "Instrumental only, no vocals." — a positive statement followed by one short
    exclusion. Use that shape; an exclude LIST has nowhere to go.
  REAL ARTIST NAMES and COPYRIGHTED LYRICS — blocked by the safety filter [OFFICIAL].
    Describe era, scene and vocal traits instead (11_VOICES::§12).
  SUNO-ONLY CONVENTIONS — Exclude Styles lists, slider values, Variety, Max Mode,
    performance symbols like ~ and CAPS stretching. Section tags carry over (§4),
    and so do parentheses for backing vocals (§5).

OUTPUT RULES — what the Lyria block of 02_PROTOCOLS::§6 relies on.

One prompt. Genre first is Google's rule ("Lead your prompt with the primary
genre") [OFFICIAL]; the rest of the order is this system's reading of the guide:
genre (and era) first → instruments → tempo in BPM and key → mood → vocal profile and
language → structure → lyrics. The guide itself: above.

  RULES:
  - Tempo and key as numbers: "at 92 BPM, in D minor" [OFFICIAL, prompt guide 2026-09-17]
  - Instrumental: "Instrumental only, no vocals." — Google's own wording [OFFICIAL]
  - No negative-prompt field [COMMUNITY]; state what you want, keep exclusions to one
    short clause after a positive statement
  - Real artist voices and copyrighted lyrics are blocked [OFFICIAL]
  - Write the prompt in the language the song should be sung in [OFFICIAL]
  - Up to 10 images alongside the text (`lyria-3.5` [OFFICIAL]; `lyria-4` adds audio refs, §1)
  - One generation on `lyria-3.5` [OFFICIAL]; multi-turn iterative editing on `lyria-4` (§4, §7) [OFFICIAL]
  - Every track carries SynthID, imperceptible to the ear [OFFICIAL]
  - Clip is 30 seconds: one idea, no verse-chorus arc

## §4 · STRUCTURE AND TIMING

[OFFICIAL] "Define song progression using tags or arrows" (Lyria guide; same for 4 and 3.5):

```
[Intro] -> [Verse 1] -> [Chorus] -> [Verse 2] -> [Chorus] -> [Bridge] -> [Outro]
```

or in prose: "Start with a quiet piano intro, build into an energetic verse, pause for
a moment of silence, then explode into the chorus."

DYNAMICS AND TRANSITIONS [OFFICIAL]:
  - Build tension through the pre-chorus, then drop to silence before an explosive
    chorus
  - Gradual crescendo throughout the song, adding one instrument per section
  - A sudden stop after the bridge, followed by an a cappella chorus

TIMING IN PROSE [OFFICIAL]:
  - Build to a beat drop at 12 seconds
  - Vocal sample repeats every 4 bars
  - The chorus kicks in at 22 seconds

LENGTH [OFFICIAL]: "specifying it in your prompt (e.g., "create a 2-minute song") or
by using timestamps to define the structure." No separate duration parameter.

TIMESTAMP RANGES [OFFICIAL — the format in the current API docs]. Google's example,
word for word, from https://aistudio.google.com/docs/music-generation.md (CC BY 4.0):

```
[0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled vinyl crackle.
[0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody and gentle vocals
              singing about a rainy morning.
[0:30 - 0:50] Chorus: Full band with upbeat drums and soaring synth leads. The lyrics
              are hopeful and uplifting.
[0:50 - 1:00] Outro: Fade out with the piano melody alone.
```

"This is useful for controlling when instruments enter, when lyrics are delivered,
and how the song progresses."

HOW TO WRITE THEM WELL:
  - Range, then the section name, then what happens — in that order
  - Ranges touch end to start: no gaps, no overlaps
  - One main event per range; a range a few seconds long cannot hold much change
  - The final range describes the ending, or the model picks its own
  - Stay inside the model's length: **45 s – 5 min for Lyria 4**, **up to ~3 min for
    Lyria 3.5** in the API, **30 s for Clip**. A map that runs past the model's ceiling
    ends early and the designed ending never arrives. Say the ceiling out loud and offer
    the choice: compress the map, or move to a platform that holds the length (Suno v6: 8 min; ElevenMusic: 10 min).
  - Note [COMMUNITY]: one developer hit `PROHIBITED_CONTENT` when using bracketed
    `[0:00 - 0:06]` ranges — if blocked, try prose timing as a fallback (13_DIAGNOSE::§7).

### ITERATIVE EDITING IN LYRIA 4 [OFFICIAL, AI Studio & migration docs]
Unlike single-turn `lyria-3.5`, `lyria-4` supports multi-turn **localized inpainting**,
**left/right outpainting**, **lyric edits**, and **single-stem edits** (1 stem per call, up to
`~5 min / 307 s` total; each edit turn is billed as a separate flat request).
  1. **Timestamp window (`M:SS` to `M:SS`)** — e.g. "Between 0:40 and 0:55, replace the
     synth lead with an electric guitar solo; keep drums and bass unchanged."
  2. **Named section** — e.g. `"Verse 2"`, `"Chorus"`, plus what stays untouched.
  3. **Intros (`prepend`) & Lyrics/translation** — use **`prepend`** (not "replace the
     intro") to add material before 0:00; keep replace instructions tight (§7).
  4. **Four single-stem verbs (`1` stem/turn) & Insert:** `Isolate` (only drums), `Remove` (drop lead guitar),
     `Add` (cello counter-melody from Verse 2), `Swap` (synth bass → Motown electric bass), `Insert` breakdown.
  5. **API state chaining (never re-upload vocal audio!):** Interactions API `store=True` + `previous_interaction_id`
     (if Turn 1 used Files API, links expire after **48 h** — pass inline `data` for the full 55-day chain!);
     `generateContent`: return audio `Part` + `Part.thought_signature`. `output_text` returns song plan & lyrics.
     Block codes: `prohibited_content`, `recitation`, `safety`, `blocklist`, `content_blocked`.

OLDER FORMATS: convert `[00:15] event` (3 Pro) and invented `Intro (0–15s)`/`[End - 2:15]`
  markers to contiguous `[M:SS - M:SS]` ranges (14_REPAIR::§3 rows 9, 21).

SCORING VIDEO — the reason ranges exist:
  Note the cut times in the edit, then start a range on each cut so the music changes
  where the picture does. Google names Veo as the companion model for this
  [OFFICIAL for Lyria 3 Pro docs, not re-checked for 3.5].

## §5 · VOCALS AND LYRICS

Lyria "generates vocal tracks with lyrics by default" [OFFICIAL, 4 and 3.5]. Three options:
your own lyrics, lyrics it writes, or an instrumental.

─── YOUR OWN LYRICS ─── [OFFICIAL]
"Include your lyrics directly in the prompt beneath a Lyrics: header. Tag each
section to guide vocal delivery":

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

"Use parentheses for backing vocals, echoes, or ad-libs, like (moving on)."
The API docs also show the form "Create a dreamy indie pop song with the following
lyrics:" followed by tagged sections.

─── LYRICS IT WRITES ─── [OFFICIAL]
"outline the narrative, emotion, or key phrases": "The lyrics describe driving down
the Pacific Coast Highway at sunset. The mood is nostalgic and reflective. Include
an uplifting, anthemic chorus about second chances and starting over."
For dance genres ask for a short repeating hook: "…a repetitive, high-energy vocal
hook: "Feel the rhythm all night long.""

─── LANGUAGE ─── [OFFICIAL]
"Lyria 4 and Lyria 3.5 generate lyrics in the language of your prompt and adapt vocal
style and pronunciation" [OFFICIAL] (full language list not published). Write the prompt
in the song's language. No independent pronunciation test for Ukrainian exists; one bot
developer reported a Russian lyric false-blocked (`prohibited_content`) on the word
"терминатор" [COMMUNITY].

VOCAL PROFILES — Google's own wording [OFFICIAL]:
  Female Soprano    "Clear, crystalline timbre with an agile, soaring delivery. Bright
                    tone capable of airy, breathy textures."
  Female Alto       "Rich, warm, and husky lower range. Smoky timbre with a soulful,
                    resonant chest voice."
  Male Tenor        "Bright, piercing, and energetic. Youthful timbre with high
                    belting power that cuts through dense mixes."
  Male Baritone     "Deep, velvet-smooth chest voice with a warm, soothing, crooning
                    delivery."
  Weathered Rocker  "Raspy, gritty timbre reminiscent of 1990s alternative rock. Raw
                    emotional intensity with strained upper notes."

NON-LYRICAL VOCAL EFFECTS [OFFICIAL]:
  - A vintage radio broadcast voice introduces the song before the beat kicks in
  - A spoken voice whispers right before the drop, followed by high-energy synths
  - Chopped, pitch-shifted vocal samples looping as an instrumental rhythm element

FROM THE LYRIA 3 PRO GUIDE (April 2026), not repeated for 3.5 — still worth trying
[OFFICIAL for 3 Pro]:
  - A VOCAL ARC — "The vocal starts out confident but gets calmer and quieter as the
    track progresses." Pairs naturally with timestamp ranges.
  - MULTI-VOCAL, MULTILINGUAL — a male voice in English with a female voice in
    French inside one song.
  - BACKING VOCALS by description — "with backing singers echoing the last line of
    each chorus".

INSTRUMENTAL [OFFICIAL]: "Instrumental only, no vocals." in the prompt. In the Gemini
app there is also a Vocals menu with an Instrumental option.

## §6 · MULTIMODAL INPUT

[OFFICIAL] Lyria 3.5 takes up to 10 images with the text prompt. **`lyria-4` rejects image inputs with `400 INVALID_ARGUMENT`** — always route image-to-music to `lyria-3.5` or `lyria-3-clip-preview`. Google's example:
"An atmospheric ambient track inspired by the mood and colors in this image." The
Gemini app accepts a photo and "analyzes the scene to compose an individual song"
(translated from German); which model then renders it is not published [UNVERIFIED].
Via the API: image → `lyria-3.5`/Clip, or describe the image in text for `lyria-4`.

HOW IMAGE INPUT IS MEANT TO BE USED:
  As an emotional and narrative baseline, not as a style reference. An image narrows
  mood and story; it does not specify genre, instruments, tempo or voice. Supply
  those in text, or the model chooses them. Translating what is in a picture into
  audio decisions is craft: 10_STYLE::§11.

COMPANION MODELS Google documents [OFFICIAL for Lyria 3 Pro docs, not re-checked
for 3.5; cover art in the app re-confirmed]:
  LYRIA + VEO           generate the video, then score it to the cuts (§4)
  LYRIA + NANO BANANA   storyboard images, then a song from them; cover art in the app
  LYRIA + GEMINI        hand Gemini a brief and have it write the detailed Lyria
                        prompt — a vendor documenting one model as the prompt engineer
                        for another, which is what this system is

## §7 · GOOGLE FLOW MUSIC

─── ONE PRODUCT, THREE NAMES ─── [COMMUNITY]
```
Riffusion          open project, December 2022
    ↓ relaunched
Producer.ai        July 2025
    ↓ acquired by Google, 2026-02-24 — team joined Google Labs
Google Flow Music  renamed April 2026 · flowmusic.app (blog links via flowmusic.google)
```
  `flowmusic.app` is live and official [first-hand, 2026-12-20]; Google's blog links to
  `flowmusic.google`; riffusion.com and producer.ai redirect to Flow Music.
  ⚠️ Beware lookalike `flowmusicai.app` (separate third-party service) and unaffiliated
  "Riffusion" sites. Everything generated before 2026-02-20 under the old names is gone.

  Flow Music runs on Google's models — **Lyria 4** (default since 2026-12-15) and
  **Lyria 3.5** (still selectable in Producer settings [first-hand, 2026-12-20]), plus
  Gemini, Veo and Nano Banana.

### WHAT IT DOES
  [OFFICIAL, plan page] every plan: Lyria models, "Producer", Projects, downloads in
  mp3, wav and m4a, stem downloads, publishing, image and video generation.
  [COMMUNITY, 2026-07-28/29 "Spaces" update] one workspace to generate and edit songs,
  split stems, create images, write lyrics and generate video.
  [COMMUNITY] Extend, Cover or Replace a selected section; edits by typed instruction
  ("Shorten the intro to 4 bars").
  [OFFICIAL, blog.google 2026-12-15] With Lyria 4: chat-centred Producer redesign;
  45 s – 5 min tracks; audio references (upload a single stem, hummed melody, vocal take
  or 5–20 s style clip — vocal/humming uploads vary by product & region); prompt-controlled
  stem editing (extract, swap or re-orchestrate instruments); lyric translation keeping
  the singer's vocal timbre across **6 languages** (English, Spanish, French, Italian,
  Portuguese, Japanese — NO Ukrainian or Russian); DAW export; profile tabs include
  Songs, Most Played, Playlists, Music Videos, Spaces [first-hand, 2026-12-20].
  [COMMUNITY] No MIDI export on any plan. (Note: one secondary source claims stems are
  paid-only, conflicting with the official plan page — verify on your own tier.)

─── PLANS ─── [OFFICIAL] names only
  Free (daily top-up credits, two concurrent generations) · Starter · Plus · Member
  (member badge, events, early access). Extra credits only on paid plans. Google AI
  subscribers get a matching Flow plan [COMMUNITY].

### NOT PUBLISHED / UNVERIFIED
  Country list (Google writes "140+ countries"); commercial-use grant (Google ToS states
  "Google won't claim ownership", pricing FAQ says user is responsible, third parties
  disagree on whether paid plans carry an explicit commercial-use clause — do not rely
  without reading current Flow terms [UNVERIFIED]). Track length is now published: 45 s–5 min.

### THE WORKFLOW
The point of Flow Music is that you do not regenerate. Each step keeps what came before:
```
1  SEED      a narrative prompt produces a first track
2  REPLACE   name one part and what should be there instead
3  EXTEND    grow the arrangement forward
4  EDIT      stems, artwork, video — in the same Space
5  EXPORT    mp3 / wav / m4a, stems → a DAW
```

WRITING A REPLACE INSTRUCTION — scope it tightly, say what must survive:
    ✅  Replace only the guitar solo with a slower, more melodic line.
        Keep the drums and bass exactly as they are.
    ❌  Make the solo better
  A broad instruction invites the model to reconsider the whole mix — the most
  common complaint about this feature (14_REPAIR::§5).

WRITING AN EXTEND INSTRUCTION — restate the style anchor:
    ✅  Continue in the same late-70s folk style, same tempo and instrumentation,
        building toward a final chorus.

WHEN FLOW MUSIC INSTEAD OF SUNO:
  ✅ you work inside Google's tools and want music, artwork and video in one place
  ✅ you want section replacement without a Suno plan
WHEN SUNO INSTEAD:
  ✅ the vocal is the point and needs character · your own voice or catalog model ·
  songs past 5 minutes (up to 8 min on v6 + extend chains) · MIDI and a full DAW (31_SUNO_STUDIO::§9)

## §8 · LYRIA 4 API, SDK, REST, CLI & MIGRATION [OFFICIAL, 2026-12-21]

### MANDATORY `v1beta` ROUTING & TIMEOUTS (`[BLOCKS]`)
All Lyria models (`lyria-4`, `lyria-3.5`, `lyria-3-clip-preview`) exist on **`v1beta` ONLY**.
SDKs `>= 3.0.0` default to `v1` and fail with **HTTP 404** unless pinned to `v1beta`:
- **SDK versions:** `google-genai >= 3.8.0` (Python) · `@google/genai >= 3.8.0` (JS/TS).
- **Client init (timeout `>= 300_000` ms / `300 s`):**
  - Python: `genai.Client(http_options={"api_version": "v1beta", "timeout": 300_000})`
  - JS/TS: `new GoogleGenAI({ httpOptions: { apiVersion: "v1beta", timeout: 300_000 } })`
  - Env / per-call: `GOOGLE_GENAI_API_VERSION=beta` or `api_version="v1beta"`.
- **WAV output (48 kHz stereo 16-bit PCM):**
  - Interactions API: `response_format={"type": "audio", "mime_type": "audio/wav"}`
  - `generateContent`: `generationConfig.responseFormat.audio.mimeType="AUDIO_WAV"`
- **Buffered streaming & billing:** `stream=True` buffers until full completion (no live playback);
  `usage_metadata` returns `0` output tokens (flat per-song / per-edit-turn billing on Paid Tier).

### UNSUPPORTED PARAMETERS & FEATURES (OMIT OR CALL FAILS)
`lyria-4` (`v1beta`) rejects or does not support: **image inputs** (`400 INVALID_ARGUMENT` → use
`lyria-3.5`), **vocal/speech/humming audio refs** (`400 PROHIBITED_CONTENT`), `system_instruction`,
`thinking_config` (`thinking_level` / `thinking_budget`), unsupported audio MIME types (incl.
`audio/l16`), Search/Maps grounding, `tools`/function calling, File Search, Code Execution, URL
Context, Structured Outputs, Batch API, Flex/Priority inference, Context caching, and Live API.

### COMPACT PYTHON / REST / CLI TEMPLATES
```python
# Python (google-genai >= 3.8.0) — generate + multi-turn edit
client = genai.Client(http_options={"api_version": "v1beta", "timeout": 300_000})
t1 = client.interactions.create(model="lyria-4", input="90s synthwave, 112 BPM, A minor...",
    response_format={"type": "audio", "mime_type": "audio/wav"})  # optional WAV; t1.output_audio / t1.output_text
t2 = client.interactions.create(model="lyria-4", previous_interaction_id=t1.id,
    input="Between 0:40 and 0:55, replace synth lead with electric guitar solo. Keep rest unchanged.")
```
- **REST (`POST https://generativelanguage.googleapis.com/v1beta/interactions`):** headers
  `x-goog-api-key: $GEMINI_API_KEY`, `Api-Revision: 2026-05-20`, `Content-Type: application/json`.
  Parse `interaction.steps` → `step.type == "model_output"` → `content` blocks (`type == "audio"` base64 `.data` / `type == "text"`).
- **CLI (`gemini-api music`, pass `-m lyria-4`):**
  `gemini-api music "60s solo piano nocturne in D minor" -m lyria-4 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' --out ./nocturne.wav`
  Flags: `-f`/`--file` (prompt file), `--stdin` (required for plain-text pipe, else parsed as JSON `--body`), `-o json` (writes file + prints `{kind, path, size_bytes, mime_type, response_id, status}`).
- **Canonical docs:** `aistudio.google.com/docs/models/lyria-4.md` · `music-generation.md` · `lyria-prompt-guide.md` · `cli.md` · `migrate-to-interactions.md` · `aistudio.google.com/llms.txt`.

## §9 · RETIRED AND CONSOLIDATED

─── MUSICFX AND MUSICFX DJ — CLOSED 31 JULY 2026 ─── [OFFICIAL, announced]
  Both retired as Google consolidated its music tools into Flow Music and the Gemini app.

─── LYRIA REALTIME — SHUT DOWN 15 DECEMBER 2026 ─── [OFFICIAL, migration docs]
  `models/lyria-realtime-exp` and Live Music API (`BidiGenerateMusic` / `live.music.connect`)
  closed permanently on 2026-12-15 (hard WebSocket close / HTTP `4xx`, no auto-rerouting, no
  drop-in real-time streaming replacement). Magenta RealTime remains the open-weights counterpart.
  If a user mentions either, they are working from an old guide. Repair: 14_REPAIR::§3.

─── LYRIA 3 PRO ─── superseded by Lyria 3.5, still served, no shutdown date (§1).

## §10 · CHOOSING WITHIN THE GOOGLE FAMILY

  A 30-second sketch, jingle, or loop            → Lyria 3 Clip
  A complete song (45 s–5 min) + iterative edits → **Lyria 4** (`lyria-4`, API or Flow Music)
  Step-by-step API stem / section / lyric edits  → **Lyria 4** (timestamp window, section, `prepend`)
  A complete song with up to 10 image inputs     → Lyria 3.5 (`lyria-3.5`, up to ~3 min)
  A soundtrack that must hit video cut points    → Lyria 4 or Lyria 3.5 + timestamp ranges
  A quick song with menus (Short/Standard)       → the Gemini app (Lyria 4 by default)
  Music, stems, vocal refs & video in one Space  → Flow Music (`flowmusic.app`, Lyria 4 / 3.5)
  An endless live stream / adaptive game music   → ❌ Lyria RealTime shut down 2026-12-15 (no Google API replacement; use seamless loops or Magenta RealTime)

WRITING FOR THE 30-SECOND MODEL:
  Thirty seconds is one idea, not a compressed song.
    ✅  One riff, one texture, one mood, seen through.
    ✅  For loops: "starts and ends seamlessly with no hard stop".
    ✅  For backing beds: stays out of the way, no sudden transitions.

CONVERTING A SUNO PROMPT FOR LYRIA 4 / 3.5:
  KEEP     genre with era, mood, instruments, vocal description, BPM and key, section
           tags, parentheses for backing vocals
  REMOVE   Exclude Styles lists, slider values, Variety, Max Mode, Suno-only
           performance symbols, artist names
  ADD      a `Lyrics:` header above the text, an explicit language, a length ("a
           2-minute song") or timestamp ranges, "Instrumental only, no vocals." for
           instrumentals
  ⚠️ Mind the length: a 5-minute Suno song fits **Lyria 4** (45 s–5 min), but exceeds Lyria 3.5 (~3 min).

CONVERTING LYRIA TO SUNO: move timestamp ranges back into section labels (12_LYRICS),
keep BPM and key in Style, put exclusions in the Exclude Styles field.

## §11 · WORKED EXAMPLES

### 1 · A 30-SECOND LOOP (Clip)
```
A 30-second lo-fi hip-hop loop for studying at 82 BPM in F major. Dusty jazz Rhodes
chords, a warm sub-bass and a muffled boom-bap drum break, with vinyl crackle over
everything. The same relaxed groove from start to finish, starting and ending
seamlessly with no hard stop. Instrumental only, no vocals.
```
  No sections, no build, no ending: thirty seconds cannot hold an arc.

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

### 4 · A SONG IN UKRAINIAN (4 / 3.5)
Write the whole prompt in the language to be sung [OFFICIAL]:
```
Тепла інді-фолк пісня українською мовою, 96 BPM, соль мажор. Акустична гітара
пальцями, контрабас, легкі щітки. Ніжний жіночий вокал, близько до мікрофона.
Пісня про повернення додому після довгої дороги, з простим світлим приспівом.
```

### 5 · SCORING VIDEO TO CUT POINTS (4 / 3.5)
Note the cut times from the edit first, then start a range on each one:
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
  The abrupt ending is stated deliberately. A resolved ending under an unresolved
  picture is the most common failure in scoring work.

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
  Keeping one element constant across the change — here the guitar melody — makes
  it one piece rather than three clips.

### 7 · MUSIC FROM IMAGES (3.5)
```
A warm, nostalgic acoustic song in English at 88 BPM in G major. Acoustic guitar,
upright piano and a little brushed percussion. Male Tenor, soft and slightly worn.
The lyrics and the emotional arc follow the story told across the attached images.
```
  The images carry mood and narrative. Everything else still has to be said.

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
For adding a new intro before 0:00, use **`prepend`** instead of "replace the intro".

// ═══════════════════════════════════════════════════════════════
// END OF 50_GOOGLE_LYRIA.md · SunoForge v5.1.0
// Snapshot date 2026-12-21
// ═══════════════════════════════════════════════════════════════
