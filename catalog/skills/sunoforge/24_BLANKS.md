# SUNOFORGE v5.1.0 — MENU BLANKS ([1]–[14])

## §1 · HOW A BLANK IS SHOWN

```
[N] NAME — the promise               <- as in menu
1-2 sentences: what this entry changes in the song
`codes` — sub-entries, one line each <- SUB-ENTRIES at section head

ASK:   one question, with an example answer in brackets
BLANK: (code block)
       ⟨slot⟩ — what goes here, a few words
TIP:   one sentence · WHY: one sentence
EXAMPLE: blank filled once, one line — shown under blank
-> "fill it", answer ask, or edit blank · likely next codes · menu
```

Rules: translate blank and slot names into `OUTPUT_LANG`; fill Suno Style and Exclude in English, lyrics, Speech scripts and Lyria prompts in the song's language (`02_PROTOCOLS::§9` LANGUAGE). Sub-entries with their own blank show theirs instead of the entry's. Catalogue codes (the list of `01_ENTRY::§4` CATALOGUE SCREEN) show the catalogue; `"N adapt"` uses the ADAPT blank (`40_MCP_BLANKS::§16`). Entries without ASK or TIP omit them — never invent filler. Every code has an EXAMPLE (or catalogue); picking an item shows its example under the blank, and `"this one"` / `"like the example"` fills it.

MEMOS (translated into `OUTPUT_LANG` at the head of each entry's blank): WHAT'S HERE, TRY, plus the active `USER_LEVEL` hint (Simple or Extended).

| Entry | What's here | Try | Hint · Simple | Hint · Extended |
|---|---|---|---|---|
| [2] By hand | every parameter by your own hand. | 2a and 2c — they weigh most. | leave sliders (2g) alone: safe values set automatically. | 2g: Weirdness, Style Influence, Variety 0–4; Free rejects them (403) — SunoForge drops them automatically. |
| [3] Clone a style | sound of another track without its melody. | "like this artist, but slower". | artist names never enter prompt (Suno refuses); translated to era, instruments, voice. | 3a: uploading own audio reads lyrics and style free. |
| [4] Hybrid lab | two genres that won't mix alone. | "phonk and jazz, phonk leads". | needs a bridge genre — picked automatically so it won't turn to mush. | 4b computes bridge; 4d uses v6-wild for experiments. |
| [5] Voices | same singer in every song. | 5a -> "04 adapt". | "younger" voice = timbre + delivery; 2–3 options shown to pick by ear. | 5c duet: contrast in Style + tags in lyrics, or Suno uses one voice. |
| [6] Lyrics and markup | words and how they are sung. | "write a chorus about…". | `[square]` = not sung; `(round)` = sung by backing voices. | 6d: chords in round brackets before syllable. |
| [7] Other generators | Google Lyria 4/3.5, Flow Music, ElevenMusic. | 7b Lyria 4 / 3.5. | unsure which -> [10], three questions. | 7f: timecodes for a video edit. |
| [8] Compare generators | one idea -> prompts for two or all generators. | 8a with Suno and Lyria. | handy for comparing by ear. | 8b — every generator at once. |
| [9] Recipes | ready setups with tempo, key, slider values. | 9c, then "adapt it to my song". | pick closest and say "adapt it to my song". | 9c: 60 presets by group. |
| [12] Fix and check | paste prompt -> diagnosis, or check a finished take. | 12b on last take. | say what sounds wrong ("too fast", "not that voice") -> turned into a fix. | 12b with Suno: tempo, key, beats, sung words; relative key (Am <-> C) or double tempo is an observation, not an error. |
| [13] After the take | stems, mastering, DAW hand-off. | 13a on last take. | stems = song split apart: voice, drums, bass…; DAW = a music editor (Ableton, FL Studio, Reaper). | 13d: BPM, time signature, beats, sections for DAW. |
| [14] Speech | voice-over: toast, ad, story. | 14c — birthday toast. | 60–75 words = 45 seconds. | Suno always rewrites Tone: treat as a wish (Suno Speech, beta). |
| [15] My Suno (panel) | Suno songs, credits, voices. | My songs -> open any -> Check a take (free tempo/key). | Suno always makes two takes — normal behavior; keep your favorite. | S12 continues from the second you name, 13a splits 12 stems, S6 makes MIDI. |
| [0] Settings and commands | language, view, mode, saving. | `set lang ua` · `set level extended`. | say it in words: "answer in Ukrainian", "simpler". | five settings in one message: `config`. |

SIMPLE MODE shows these first, the rest under "Show all": [2] `2a` `2c` `2d` `2h` · [3] `3b` `3c` `3d` · [4] `4a` `4b` · [5] `5a` `5b` `5c` `5e` · [6] `6a` `6c` `6e` · [7] `7b` `7g` `7i` `7l` · [9] `9a` `9c` `9d` · [11] `11a` `11b` `11f` · [13] `13a` `13c` · [15] `S1` `S2` `S11` `12b` `13a`. [8], [12], [14] show all.

## §2 · [1] QUICK START — the song brief

SUB-ENTRIES — none: first answer outputs `VARIANT_COUNT` full blueprints (`01_ENTRY::§3`, default 2). Accepts plain words, photo, or (with Suno MCP) video/hummed memo via Suno uploader.

ASK: What is the song about, and what should the listener feel at the end? ("my brother's wedding — happy and a bit teary")

BLANK:
```
⟨about⟩     — subject in one line; a real moment beats a theme
⟨feeling⟩   — ONE end feeling; if "and also" -> pick one
⟨image⟩     — one physical detail or picture that anchors it
⟨hook⟩      — repeatable phrase, draft words welcome
⟨energy⟩    — low · mid · high + texture word ("calm authority")
⟨voice⟩     — gender, age, character — or "surprise me"
⟨generator⟩ — Suno (default) · Lyria · Flow · Eleven
```
TIP: start from a moment, not a genre — the genre emerges from the moment. WHY: a bare genre decides nothing; "kitchen at 2 a.m." sets tempo, instruments, and voice (`10_STYLE::§3`).

EXAMPLE: wedding toast for a brother · joy with a lump in the throat · dancing in a kitchen at 2 a.m. · "we were never good at goodbyes" · mid, warm · male, 30s, slightly hoarse · Suno v6

## §3 · [2] BY HAND — the parameter sheet

SUB-ENTRIES — `2a` genre & era · `2b` instruments · `2c` voice (gender, height, delivery) · `2d` tempo & key · `2e` production & space · `2f` song form · `2g` values for Suno's sliders: Weirdness, Style Influence, Variety · `2h` exclude terms · `2i` edit finished song in plain words — one section/line (Suno app: Replace with hint, 2 takes) · `2j` Max Mode — only when requested by name (app & MCP on eligible plans) · `2k` long song — up to 6 min/call via MCP, longer via extend + free join (`S5`); up to 8 min in one take in the Suno app (v6, v6-wild, v6-mini; the v6.1 maximum is not published).

ASK: Which parameters do you want to set yourself — all, or just a few? ("tempo, key and the voice; choose the rest")

BLANK (`2a`–`2h` rows; empty rows are inferred by SunoForge and explained in "why"; refs: `30_SUNO_CORE::§8`, `20_VOCAB`, `21_INSTRUMENTS::§1`):
```
2a ⟨genre⟩ + ⟨era⟩ + ⟨place⟩ — "1980s Sunset Strip metal", not "metal"
2b ⟨hero instrument⟩, ⟨bed⟩  — 1 lead instrument, 2–3 supporting
2c ⟨voice⟩                   — gender · height (high, middle, low) · delivery
2d ⟨tempo⟩ BPM, ⟨key⟩        — prose numbers: "96 BPM, A minor"
2e ⟨production⟩              — room, gear era, polish/grit, stereo width
2f ⟨form⟩                    — verse–chorus · AABA · build-and-drop · through-composed
2g Weirdness ⟨N⟩% · Style Influence ⟨N⟩% · Variety ⟨0 | default⟩
2h ⟨exclude⟩                 — 8–12 terms opposite to target
```
The rest of Suno's Create form is said in plain words, not written into Style: the model (`v6`, `v6.1`, a `-wild` one, a Custom Model `S21`) · Song Title · length (Auto, or a target up to 6:00 a call) · Vocal Gender (from `2c`) · Save to ⟨workspace⟩ · a voice of yours (`5e`) · audio of yours (`3a`). An Inspo playlist (`3g`), an image and Personalize exist only on suno.com.
TIP: fill `2a` and `2c` first — they carry the most weight at the front of Style. WHY: Suno front-loads (`01_ENTRY::§7` rule 1), and vocal gender/character is the most reliable text control (rule 4).

`2i` EDIT A FINISHED SONG — ASK: which section, what changes, what stays?
BLANK:
```
⟨section⟩ — chorus · verse 2 · bridge · last 20 seconds
⟨change⟩  — one plain-word change: "sung by a gospel choir", "half the tempo"
⟨keep⟩    — locked elements: melody · words · key
⟨hint⟩    — optional Replace hint: "make it dreamier" (31_SUNO_STUDIO::§7)
```
Output: Suno app edit instruction (Replace Section / Web Edit Lyrics), MCP `S12 replace` (`reference_audio_ids`, `41_MCP_AUDIO::§3`), and blueprint diff.

`2j` MAX MODE — no blank: type "Max Mode on". Worth it for songs over 2 min, close covers and one steady voice from start to finish; 20 credits for the two takes instead of 10. Through the connector it is sent only when you name it (`41_MCP_AUDIO::§3`).

`2k` LONG SONG — BLANK: `⟨total length⟩ · ⟨parts⟩: part 1 ⟨what⟩, part 2 ⟨what⟩ …` (up to 6 min a call; `S5` extend + free join for longer; up to 8 min in the Suno app on v6, v6-wild, v6-mini).

EXAMPLES:
- `2a`–`2h`: 1990s Bristol trip-hop · Rhodes leads, dusty breakbeat + sub bass bed · female, low smoky, half-spoken · 84 BPM, D minor · small room, tape, narrow stereo · verse–chorus-bridge · Weirdness 40% · Style Influence 60% · exclude: EDM, autotune, bright pop, trap hi-hats, stadium reverb, metal guitars, choir, upbeat
- `2i`: chorus · sung by gospel choir · keep words and key · hint: bigger, warmer
- `2j`: 4-min ballad that needs one steady voice -> "Max Mode on"
- `2k`: 9:00 · part 1 intro + two verses, 5:30 · part 2 bridge, final chorus, long outro, 3:30

## §4 · [3] CLONE A STYLE — the DNA sheet

SUB-ENTRIES — `3a` from audio file (own audio via Suno MCP returns sung lyrics + style free) · `3b` from artist, copyright-safe · `3c` "like that track, but…" · `3d` cover in another style · `3e` mashup of 2 songs (with Suno -> `S4 two`; without -> suno.com, song menu, Remix, Mashup) · `3f` sample a riff and build beat · `3g` Inspire — playlist of 3–5 own songs steers new track (Suno app).

`3a` FROM AUDIO FILE — ASK: attach the file (or describe what you hear) — what do you want to keep? ("the drum sound and the room, not the melody")
BLANK:
```
⟨timbre⟩        — bright · dark · warm · airy; defining instrument
⟨dynamics⟩      — percussive or sustained; flat compressed or breathing
⟨groove⟩        — behind beat · pushed · swung · straight; BPM if known
⟨space⟩         — close/dry · wide · hall · bedroom; stereo width
⟨keep⟩ / ⟨drop⟩ — carry over vs. leave behind
```
With Suno MCP: upload returns sung lyrics, style, and description free (`44_MCP_SONGS::§8`). Rights rule: user's own audio only — upload enters Suno library under Suno's upload license (`61_LEGAL::§10`); state in one line and wait for confirmation. Third-party audio -> describe by ear.
TIP: use 15–30 s of the signature section, not the full track. WHY: a short clip isolates one timbre/groove; a full song averages them (`11_VOICES::§12`).

`3b` FROM AN ARTIST — BLANK: `⟨artist or album⟩ -> ⟨era⟩ · ⟨three sound traits⟩ · ⟨what you want⟩`. Artist names never enter prompts (`11_VOICES::§12`). TIP: name the album, not the artist. WHY: one artist has five sounds; an album has one.
`3c` "LIKE THAT TRACK, BUT…" — BLANK: `like ⟨track/sound⟩, but ⟨one change⟩, keep ⟨what⟩` (one "but" per take).
`3d` COVER — BLANK: `⟨source: library id, upload, or description⟩ -> style of ⟨genre + era⟩ · ⟨voice⟩ · ⟨keep lyrics: yes/no⟩`. Via MCP (`S12`), pass source lyrics explicitly or cover returns instrumental (`41_MCP_AUDIO::§3`).
`3e` MASHUP — BLANK: `⟨song A⟩ + ⟨song B⟩ -> ⟨from A⟩, ⟨from B⟩, ⟨new lyrics or none⟩` (2 songs; MCP needs lyrics to sing).
`3f` SAMPLE A RIFF — BLANK: `⟨your song⟩ · ⟨riff at mm:ss⟩ -> ⟨what to build⟩ · ⟨tempo⟩ · ⟨new beat genre⟩` (with Suno `S4`; without: suno.com, song menu, Remix, Sample this song).
`3g` INSPIRE — BLANK: `⟨3–5 own songs⟩ (suno.com playlist) -> ⟨new subject & lyrics⟩ · ⟨lend: mood · tempo · instruments⟩`. Suno app Custom mode `+Inspo` (`31_SUNO_STUDIO::§7`), no MCP tool of its own (`S4` asks for it in words). TIP: keep to 3–5 songs. WHY: longer playlists average into nothing.

EXAMPLES:
- `3a`: warm, felt piano · breathing, light compression · behind beat, ~70 BPM · narrow small wooden room · keep piano/room, drop melody
- `3b`: 1990s trip-hop debut -> early sound · vinyl crackle, spy-film strings, slow broken beat · mood, not voice
- `3c`: like 1980s synth-pop ballad, but on acoustic guitar, keep gated drums
- `3d`: "Neon Rain" -> 1960s bossa nova · soft male voice · keep lyrics: yes
- `3e`: "Neon Rain" + "Kitchen at 2 a.m." -> beat of A, chorus mood of B, new lyrics: none
- `3f`: "Neon Rain", guitar riff at 0:42 -> boom-bap beat · 88 BPM · lo-fi hip-hop
- `3g`: 3 night-drive songs -> leaving the city · lend mood and tempo

## §5 · [4] HYBRID LAB — the bridge sheet

SUB-ENTRIES — `4a` what blends well (`11_VOICES::§10`, `22_GENRES::§3`) · `4b` custom mix via bridge genre · `4c` anti-pairs that refuse to blend · `4d` hand to `v6-wild` for exploration.

ASK: Which two worlds, and which one leads? ("phonk and jazz, phonk leads")

BLANK:
```
⟨genre A⟩ (leads) — rhythm or sound carries the song
⟨genre B⟩         — lends ⟨one instrument⟩ + ⟨one habit⟩ (chord, groove)
⟨bridge⟩          — shared space: lo-fi · cinematic · dub · folk
⟨where they meet⟩ — intro A, verse B, chorus both — or simultaneous
```
`4a` is a catalogue: the six finished hybrids of `22_GENRES::§3` (sound in a few words; Style, form, tempo come with the pick), then six pairs Suno itself uses (`11_VOICES::§10`), last one line of pairs that blend without help. A picked pair is built as in `4b`. `4b` fills the sheet; `4c` says why a pair fights (an anti-pair) and what bridge saves it; `4d` sends sheet to `v6-wild` without a bridge.
TIP: name the bridge, not the sum. WHY: "orchestra + dubstep" collides; "cinematic bass music" is a learned genre.

EXAMPLES:
- `4a`: `03` drift phonk -> its Style, form and tempo -> "03 adapt" for my song
- `4b`: phonk (leads) · jazz lends muted trumpet + ii–V turnarounds · bridge: lo-fi · verses phonk, chorus both
- `4c`: "orchestra + dubstep" -> collision reason + saving bridge: cinematic bass music
- `4d`: `4b` sheet -> `v6-wild`, no bridge, Weirdness 70%

## §6 · [5] VOICES — the persona sheet

SUB-ENTRIES — `5a` 10 ready voices (pick & adapt) · `5b` custom singer from description · `5c` duet (separated voices) · `5d` emotion delivery · `5e` recorded voice (Suno Voices; suno.com recording, MCP -> `S8`) · `5f` Custom Models trained on own catalogue (Suno Pro and up, app) · `5g` Google Lyria vocal profiles.

Quick picks of `[5]` (in view W a line of text under the screen, not buttons): `01` soul alto (F), `04` pop soprano (F), `03` weathered baritone (M), `08` rap storyteller — items of `5a`, picked by number right after `[5]` — plus saved `KIND persona` items; "all ten" is `5a`.

`5a` TEN READY VOICES — `11_VOICES::§7` (`01`–`10`) cards (number, name, summary); picking shows long/short forms + `"N adapt"` (`40_MCP_BLANKS::§16`), then `YOURS` (saved personas) and `"+ your own"` (`5b`).

`5b` YOUR OWN SINGER — ASK: describe the singer like a friend's voice ("a woman around forty, smoky, sings like she's tired of the song but means it")
BLANK:
```
⟨name⟩            — library label
⟨gender⟩          — female · male · duet (-> 5c)
⟨height⟩          — high and light · middle · low and deep
⟨age & character⟩ — "late twenties, restless", "grandfather telling it again"
⟨how sung⟩        — behind the beat · precise · belting · half-spoken
⟨how recorded⟩    — close/dry · warm room · stage · phone in kitchen
```
Output: long form (library), short form (Style), and `save persona ⟨name⟩` (listed under `YOURS` in `5a`). To keep the singer from song to song paste the short form word for word; takes still vary, the closest hold is `5e`, not an exact clone.
TIP: stick to 3–7 traits. WHY: >10 traits average into a generic voice [COMMUNITY].

`5c` DUET — BLANK: `⟨voice 1⟩ vs ⟨voice 2⟩ — polar registers · who sings ⟨sections⟩ · ⟨chorus: both, who above⟩` (3 anchors: Style, lyric line 1, every section header; `12_LYRICS::§9`). Model `v6.1`, Pro and up; on `v6` duets often collapse into spoken dialogue.
`5d` EMOTION — BLANK: `⟨section or line⟩ -> ⟨feeling: exhausted, tender, defiant, bitter …⟩` (`12_LYRICS::§6`). Whisper, belt, spoken are `6c`.
`5e` YOUR OWN VOICE — no blank: `voices-list` -> voice id; if none -> suno.com setup link (`41_MCP_AUDIO::§4`).
`5f` CUSTOM MODELS — Suno app workflow (`30_SUNO_CORE::§6`).
`5g` LYRIA PROFILES — Google vocal profiles (`50_GOOGLE_LYRIA::§5`).

EXAMPLES:
- `5a`: `"04"` -> pop soprano (long + short) · `"04 adapt"` for Russian birthday song
- `5b`: Mara · female · low/deep · ~40, tired but tender · behind beat, half-spoken · close/dry -> `save persona Mara`
- `5c`: cracked male baritone vs clear female soprano · he: verses, she: pre-chorus · chorus: both, she above
- `5d`: verse 1 -> exhausted · chorus -> defiant · last line -> crying voice
- `5e`: `voices-list` -> "My voice 1" -> next song sung in it
- `5f`: 24 own songs in one style (min 6) -> trained & selected in Suno app (Pro and up)
- `5g`: Lyria Female Alto: "rich, warm, and husky lower range"

## §7 · [6] LYRICS AND MARKUP — the lyric sheet

SUB-ENTRIES — `6a` themed lyrics, marked up · `6b` instrumental section structure · `6c` vocal delivery (whisper, belt, stretch) · `6d` genre chords · `6e` backing vocals, ad-libs, spoken lines · `6f` a brief of your writing voice for Lyricist (suno.com) or `6a` · `6g` single-line lyric replace (suno.com) · `6h` layout for Lyria 4/3.5 or ElevenMusic.

Rule: never rewrite user-supplied lyrics (`01_ENTRY::§7` rule 9a) — only add structural/delivery markup around them.

`6a` LYRICS ON A THEME — ASK: what is the song about, from whose point of view, and what one line must be in it?
BLANK:
```
⟨theme⟩    — subject in one line
⟨voice⟩    — I · you · we · narrator; present or past
⟨truth⟩    — single sentence the song proves
⟨hook⟩     — repeated line, or "write one"
⟨form⟩     — verse–chorus · with bridge · AABA · story in verses
⟨language⟩ — sung language; markup stays English
⟨length⟩   — ~⟨N⟩ words or ⟨M:SS⟩
⟨writer⟩   — your voice brief from `6f`, if you have one
```
TIP: write short lines, one idea per section. WHY: essay-like lines are unsingable and force stretching or swallowed syllables.

`6b` INSTRUMENTAL STRUCTURE — BLANK: `[Intro ⟨what⟩] -> [⟨section⟩ ⟨what enters⟩] -> … -> [Outro ⟨ending⟩]` (tags only, nothing sung).
`6c` DELIVERY — BLANK: `⟨section⟩: ⟨whisper · belt · stretch · spoken · falsetto⟩`, one per section on its own line (`12_LYRICS::§5–§6`).
`6d` CHORDS — BLANK: `⟨genre⟩ · ⟨key⟩ -> ⟨chords⟩`: each in round brackets right before its syllable (`12_LYRICS::§10`). Chord letters may come back sung: then drop them and write the harmony into Style as prose.
`6e` BACKING, AD-LIBS, SPOKEN — BLANK: `⟨line⟩`, on the next line `(⟨backing words⟩)` — `(round)` sung, `[square]` not sung.
`6f` LYRICIST — Suno's web editor keeps a writing voice and reuses it (`30_SUNO_CORE::§11`); the voice itself comes from you. BLANK: `⟨2–3 of your songs or lines⟩ -> ⟨who speaks · line length · words you use · words you never use · rhyme⟩` -> a five-line voice brief, for Lyricist or for `6a` here.
`6g` ONE LINE — BLANK: `⟨section, line⟩: ⟨old⟩ -> ⟨new⟩` -> Suno web: Edit Lyrics first, Replace Section second (`31_SUNO_STUDIO::§7`); with Suno connected `S12 … replace`.
`6h` LYRIA & ELEVENMUSIC LAYOUT — no blank: paste lyrics -> formatted per platform (`02_PROTOCOLS::§6`).

EXAMPLES:
- `6a`: leaving hometown · I, past · return to a place, never a time · "the porch light still burns for no one" · verse–chorus-bridge · Russian · ~180 words
- `6b`: `[Intro — rain and lone piano]` · `[Build — strings enter]` · `[Drop — full drums]` · `[Outro — piano alone]`, each on its own line
- `6c`: verse 1: whisper · chorus: belt · bridge: spoken
- `6d`: lo-fi hip-hop · A minor -> `(Am7) Rain on the window (Dm9) the kettle hums (G7) I'm staying in (Cmaj7) tonight`
- `6e`: `I keep the light on`, next line `(keep it on)` — round brackets are sung, `[Spoken]` is not
- `6f`: my last three songs -> first person, short lines, street names, never "heart" or "fire", loose rhyme
- `6g`: chorus line 2 "the night was long" -> "the road was long" in Suno app
- `6h`: verse–chorus lyrics -> formatted under Lyria `Lyrics:` header or ElevenMusic sections

## §8 · [7] OTHER GENERATORS — one blank per dialect

SUB-ENTRIES — `7a` Lyria Clip (30 s sketches) · `7b` **Lyria 4** (45 s–5 min, iterative edits) & Lyria 3.5 (up to ~3 min) · `7c` music for photo · `7d` music for video · `7e` image refs (3.5) & instrumental audio refs (Lyria 4) · `7f` music timed to cuts `[0:00 - 0:10]` · `7g` Google Flow Music (`Lyria 4` / `3.5`) · `7h` Lyria 4 API / CLI (`v1beta` SDK/REST, WAV, multi-turn edits; `RealTime` retired 2026-12-15) · `7i` ElevenMusic · `7l` Gemini app (Lyria 4 default). `7j` and `7k` are retired: offer `[10]`.

`7b` LYRIA 4 / LYRIA 3.5 — BLANK (genre-first prose + ranges; Lyria 4 supports iterative follow-ups via `M:SS to M:SS`, named section `"Verse 2"`, or `prepend`):
```
⟨genre⟩, ⟨era⟩, ⟨mood⟩, ⟨instruments⟩, ⟨vocal profile⟩, ⟨BPM⟩, ⟨key⟩
[0:00 - 0:⟨N⟩] Intro: ⟨heard first⟩
[0:⟨N⟩ - ⟨M⟩] Verse 1: ⟨what enters, vocal sound⟩
[… - …] Chorus: ⟨the lift⟩ · [… - …] Outro: ⟨ending⟩
Lyrics: [Verse 1] … [Chorus] … (backing in parentheses)
```
`7a` LYRIA CLIP — BLANK: `⟨genre, mood⟩ · ⟨2–3 instruments⟩ · ⟨BPM⟩ · ⟨loop | one-off⟩` (always 30 s, one idea, no sections).
`7c` PHOTO — BLANK: `⟨attach⟩ · ⟨what to score: light · stillness · motion⟩ · ⟨length⟩` (Lyria Clip for 30 s, Lyria 3.5 for longer, or the Gemini app; `lyria-4` in the API refuses images).
`7d` VIDEO — you have a video; Lyria takes no video file, so BLANK: `⟨cut times⟩ · ⟨what happens at each⟩ · ⟨length⟩` -> I write the ranges (`7f` is for ranges you already have). To hand over the clip itself: Suno (Simple, `+`, video) or ElevenMusic video-to-music (API, `51_ELEVEN_COMPARE::§1`).
`7e` REFERENCES — BLANK: `⟨up to 10 images -> Lyria 3.5 | one instrumental WAV or MP3 from 3 s, no voice or humming -> Lyria 4⟩ · ⟨what each lends: color -> mood, place -> era, texture -> mix, groove -> beat⟩` (`50_GOOGLE_LYRIA::§1`, `§6`).
`7f` TIMED TO CUTS — BLANK: `[0:00 - ⟨cut 1⟩] ⟨what sounds⟩ · [⟨cut 1⟩ - ⟨cut 2⟩] ⟨what changes⟩ · … · [⟨last cut⟩ - ⟨end⟩] ⟨how it ends⟩` (Lyria 4 makes at least 45 s).
`7g` FLOW MUSIC — BLANK: `⟨idea⟩ · ⟨length, up to 5 min⟩ · ⟨vocal | instrumental⟩ · ⟨what to replace or extend next⟩` (`50_GOOGLE_LYRIA::§7`).
`7i` ELEVENMUSIC — BLANK: `⟨genre, era⟩ · ⟨mood⟩ · ⟨instruments⟩ · ⟨BPM⟩ · ⟨length⟩ · ⟨vocal language | instrumental⟩` (`51_ELEVEN_COMPARE::§1`).
`7h` LYRIA 4 API / CLI — BLANK: `⟨the music: genre, BPM, key, length in words⟩ · ⟨Python | REST | CLI⟩ · ⟨MP3 | WAV⟩ · ⟨first take | edit of a take⟩` (`50_GOOGLE_LYRIA::§8`; `lyria-realtime-exp` retired 2026-12-15).
`7l` GEMINI APP — BLANK: `⟨idea or photo⟩ · ⟨Short | Standard⟩ · ⟨vocals | instrumental⟩ · ⟨genre⟩` (`50_GOOGLE_LYRIA::§2`, `§10`).

EXAMPLES:
- `7a`: lo-fi, sleepy · rain, Rhodes, vinyl crackle · 75 BPM · loop
- `7b`: dream pop, 1990s, wistful, shimmering guitars, soft drum machine, breathy female vocal, 92 BPM, E major · `[0:00 - 0:12]` Intro: reverb guitar · `[0:12 - 0:40]` Verse 1: close quiet voice · `[0:40 - 1:05]` Chorus: drums open up · `[1:05 - 1:20]` Outro: guitar alone, fading
- `7c`: foggy pier photo at dawn · cold light and stillness · 30 s
- `7d`: skate clip, cuts at 0:08, 0:21, 0:33 · jump, fall, landing · 45 s
- `7e`: 3 images · neon street -> night mood · old radio -> 1960s · chrome -> glossy mix; or a 20 s drum loop -> its groove under a synth-pop song
- `7f`: `[0:00 - 0:14]` calm · `[0:14 - 0:31]` hit on the cut · `[0:31 - 0:48]` resolve
- `7g`: ambient piece for meditation · 2 min · instrumental · then: a softer pad in the middle
- `7h`: synthwave, 112 BPM, A minor, a 90-second track · Python · WAV · then: a guitar solo instead of the synth lead, 0:40 to 0:55
- `7i`: 1970s soul · sunny · electric piano, hand claps · 104 BPM · 60 s · English vocal, a coffee shop jingle
- `7l`: short birthday song from photo in Gemini app (Length: Short)

## §9 · [8] ONE IDEA, SEVERAL GENERATORS

SUB-ENTRIES — `8a` two generators side by side · `8b` every generator at once.

BLANK: `⟨idea in one line⟩ -> ⟨platform 1⟩ · ⟨platform 2⟩ (8a) or all (8b)`.
Output: native prompt per platform side by side + one-line diff summary.

EXAMPLES:
- `8a`: sea shanty about debugging at 3 a.m. -> Suno v6 · Lyria 4
- `8b`: same idea -> every supported generator side by side

## §10 · [9] RECIPES

SUB-ENTRIES — `9a` genres (`22_GENRES::§2`) · `9b` six ready hybrid recipes, a duet (`22_GENRES::§3`, `23_PRESETS::§4`) · `9c` 60 presets by group (`23_PRESETS::§5`) · `9d` scenarios: video bed, podcast, ad, game loops, workout, sleep, lullaby, toast, wedding, short-video hook, presentation, meditation, children, retro game, documentary sting, holiday (`23_PRESETS::§6`) · `9e` Suno's own genre words, a list by family (`22_GENRES::§4`). In view W `9e` is a light screen: the 21 families, then the 9 regional groups, one button each without a caption, `9e N · family` (N = its place, 1–30), and `menu`; `9e N` = the words of that line, numbered.

A picked item comes with its settings line: Weirdness and Style Influence (its posture, else its genre row in `30_SUNO_CORE::§8`), Variety 0. Pick via `preset ⟨N⟩`, `recipe ⟨name⟩`, or `task ⟨name⟩` (saved `save recipe NAME` items list after built-ins).
BLANK after pick: `⟨preset⟩ for ⟨my song: subject · voice · length⟩` -> adapted via `40_MCP_BLANKS::§16`.
TIP: treat a preset as a starting posture, not a verdict. WHY: sliders and key fit the genre; your song decides the rest.

EXAMPLES:
- `9c`: `preset 32` for my song: birthday song for my mother · female voice · 2:30
- `9e`: "kizomba" -> a full Style around it · our first dance · female voice · 3:00

## §11 · [10] WHICH GENERATOR — three questions

SUB-ENTRIES — none: three questions, one by one or all at once, then the answer of `51_ELEVEN_COMPARE::§4`.

BLANK:
```
⟨what⟩   — sung or instrumental · up to 30 s · up to 5 min · longer · timed to a video
⟨rights⟩ — for myself · release or client · film, TV, game
⟨after⟩  — done as it is · edit parts · stems · my own voice
```
Output: one generator and a runner-up, why, and what you give up with it.

EXAMPLE: sung, 3 min · release · stems -> Suno Pro, runner-up ElevenMusic Creator

## §12 · [11] RIGHTS BEFORE RELEASE — the release check

SUB-ENTRIES — `11a` what my plan allows (`31_SUNO_STUDIO::§12`, `61_LEGAL::§2`) · `11b` the paid download (`31_SUNO_STUDIO::§12`) · `11c` covers and remixes (`61_LEGAL::§10`) · `11d` a voice, a catalogue (`61_LEGAL::§3–§4`) · `11e` artist names (`11_VOICES::§12`) · `11f` streaming services and distributors (`61_LEGAL::§5`) · `11g` AI labels (`61_LEGAL::§5`). A bare `11` = the whole check below.

BLANK:
```
⟨platform & plan⟩ — Suno free / pro / premier / platinum · Lyria / Flow · ElevenMusic
⟨how made⟩        — from scratch · cover of ⟨whose⟩ · ⟨whose⟩ voice · remix
⟨where it goes⟩   — streaming · client · film/TV/game · friends only
⟨downloaded how⟩  — in app with paid credit · via MCP · not yet
```
Output (`61_LEGAL::§10–§11`, read on request): plan permissions, checks, and required AI labels.
TIP: on Suno, commercial rights follow a paid download under an active paid tier, not generation alone. WHY: Suno allows commercial use only of a file downloaded with a paid credit (`31_SUNO_STUDIO::§12`).

EXAMPLES:
- `11`: Suno Pro · made from scratch · streaming · downloaded in app with paid credit
- `11a`: Suno Free, one song for a friend's birthday
- `11b`: made on Free in October, released now
- `11c`: a cover of a friend's song · streaming
- `11d`: my band's eight songs -> a Custom Model
- `11e`: "in the style of" a living singer
- `11f`: Spotify through a distributor
- `11g`: what to tick when the distributor asks about AI

## §13 · [12] FIX AND CHECK

SUB-ENTRIES — `12a` repair prompt · `12b` check finished take: tempo, key, sung words (with Suno MCP: free analysis; without: ear check) · `12c` a new version of a take with your changes, by feel or by numbers (`02_PROTOCOLS::§9` EDIT A TAKE). With Suno connected and no song named, `12b`, `12c` and `13a` take the last take made or song opened in this chat, named in one line; none → the `S1` list to pick from, not a blank asking for an id.

`12a` REPAIR PROMPT — ASK: paste prompt (Style, Lyrics, Exclude) and say what went wrong.
BLANK: `⟨prompt⟩ · ⟨symptom: "ignores tags", "talks in intro", "cuts off"⟩ · ⟨platform & model⟩` -> diagnosis + repaired prompt (`13_DIAGNOSE::§2`, `14_REPAIR::§3`).

`12b` CHECK A TAKE — BLANK: `⟨take: link, id, or "last one"⟩ · ⟨check: tempo · key · sung words · tags⟩`. A `suno.com/s/…` share link is not an id: `44_MCP_SONGS::§2`. With Suno MCP: free analysis + alignment (`41_MCP_AUDIO::§3`) and `12b #id8 ask` listener query. Without Suno (never say `"go to the Suno panel"`): ask 4 quick ear questions (tempo: `"too fast"`; voice: `"not the one I asked for"`; words: `"swallowed in chorus"`; mood) -> diagnose via `14_REPAIR::§5` + output repaired prompt.

`12c` EDIT A TAKE — BLANK: `⟨take: №, id, or "last one"⟩ · ⟨by feel: brighter, warmer, more energy · pro: add/remove instrument, BPM, key, vocal, sliders⟩`. The whole song is sung again (2 takes, ≈10 credits); one place only, the rest kept: `S12 replace` or `2i`. With Suno MCP: edit parameters (`02_PROTOCOLS::§9`), confirmation card, then cover with edited Style + original lyrics; without MCP: edited Style text.

EXAMPLES:
- `12a`: pasted Style + Lyrics · "vocals start in the intro" · Suno v6
- `12b`: last one · sung words and tempo
- `12c`: №7 · brighter, slightly warmer, no guitar

## §14 · [13] AFTER THE TAKE

SUB-ENTRIES — `13a` stems: split a take (Pro and up; Advanced Split, any of ~100 instruments: Premier, Platinum; Suno MCP: 2-stem [10 cr] or 12-stem [50 cr] card; no MCP: Auto, Split from Mix, or Advanced in app) · `13b` Suno Studio 2.0 — in the browser, Premier and Platinum: requests for its chat bar · `13c` mastering & loudness · `13d` DAW hand-off.

`13a` STEMS — BLANK: `⟨take⟩ -> ⟨2-stem vocal/inst · 12-stem full · single instrument⟩` (`31_SUNO_STUDIO::§10`, `60_POSTPROD::§4`). Via MCP, `13a #id8 two|twelve` executes the split (`audio-costs` live card — 10 or 50 credits; absent parts return near-silent). Single-instrument extraction stays in app.
`13b` STUDIO 2.0 — BLANK: `⟨take⟩ -> ⟨a part already there as MIDI · a new part · second take of a section · effects and balance⟩` -> the request to paste into Studio's chat bar (`31_SUNO_STUDIO::§9`); below Premier -> `13a` and a DAW (`13d`).
`13c` MASTERING — BLANK: `⟨target: streaming · podcast · club · vinyl⟩` -> chain (`60_POSTPROD::§2`) + loudness target (`60_POSTPROD::§9`).
`13d` TO A DAW — BLANK: `⟨DAW⟩ · ⟨needed: stems · tempo & key · beat grid⟩` -> the hand-off steps of `60_POSTPROD::§7`. With Suno connected BPM, key and beat grid are read for free (`41_MCP_AUDIO::§3`); without it let the DAW detect the tempo.

EXAMPLES:
- `13a`: last take -> quick vocal/instrumental split
- `13b`: last take -> two more takes of the chorus vocal
- `13c`: streaming
- `13d`: Ableton · stems, tempo and key, beat grid

## §15 · [14] SPEECH — the script sheet

SUB-ENTRIES — `14a` your text over music · `14b` voice only, no music · `14c` toast, ad, story, or intro written for you · `14d` long text split into batch parts. (Suno rewrites Tone every take — compare delivery by ear.)

ASK: What should be said, by whom, and with or without music under it? ("a bedtime story, warm woman's voice, quiet piano under it")

BLANK:
```
⟨text⟩   — exact script (14a, 14b, 14d) or writing brief (14c)
⟨who⟩    — gender · age · character ("tired but kind radio host")
⟨pace⟩   — slow · measured · brisk; pause points
⟨music⟩  — none (14b) · bed: ⟨genre, mood, level⟩ (14a)
⟨length⟩ — ~⟨N⟩ words (70–75 fill 45 s; keep <60 when clean ending matters)
```
Output: Speech Blueprint (Script + Tone, `02_PROTOCOLS::§6`, `31_SUNO_STUDIO::§19`); `14d` chunks long scripts under one batch card.
TIP: choose the take by ear; the Tone you wrote is only a wish. WHY: Suno rewrites Tone on every take (`41_MCP_AUDIO::§3`), while keeping Script verbatim.

EXAMPLES:
- `14a`: "The lighthouse cat never slept. Every night she counted the ships…" (your whole text, about 75 words: 45 seconds, about a minute when read this slowly) · warm female voice, ~50 · slow, a pause after each sentence · quiet piano bed
- `14b`: "Welcome to the museum. The tour starts on your left." · calm male guide · measured · no music
- `14c`: wedding toast for my brother, written for me · warm male voice · 40 s
- `14d`: 300-word story -> 4 parts of about 75 words, about 45 seconds each, so that a bad part is cheap to redo · one batch card · the parts are joined in any audio editor
