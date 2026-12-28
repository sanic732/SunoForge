---
file_id: 24_BLANKS
version: "5.1.0"
layer: data
role: blanks
description: >
  How blanks work (§1) and fill-in blanks for menu entries [1]–[14] (§2–§15). The blank for [15] MY SUNO lives in 40_MCP_BLANKS.md.
scope: blanks · memos · sub_entries · menu_1_to_14
depends_on: [01_ENTRY]
used_by: [SKILL, 01_ENTRY]
authority: "FILL-IN BLANKS FOR MENU ENTRIES [1]–[14]"
updated: "2026-12-21"
---

# 📄 SUNOFORGE v5.1.0 — MENU BLANKS ([1]–[14])
# DATA layer · <=40 KB module · companion: 40_MCP_BLANKS.md (40_MCP_BLANKS::§16)

> 📌 The blank for `[15]` MY SUNO lives in `40_MCP_BLANKS::§16`.

## §1 · HOW A BLANK IS SHOWN

```
[N] NAME — the promise                       ← as in the menu
one or two sentences: what this entry changes in the song
`codes` — the sub-entries, one line each      ← SUB-ENTRIES at the head of the section

ASK:   one question, with an example answer in brackets
BLANK: (a code block)
       ⟨slot⟩ — what goes here, a few words
       …
TIP:   one sentence · WHY: one sentence
EXAMPLE: the blank filled once, one line — shown under the blank so the user sees a finished one
→ "fill it", answer the ask, or edit the blank; then the ending of `SKILL.md`
```

Rules: the blank is translated into OUTPUT_LANG, slot names and the labels ASK, TIP, WHY, EXAMPLE included; in the filled result Suno Style and Exclude are in English,
lyrics, Speech scripts and Lyria prompts in the song's language (02_PROTOCOLS::§9 LANGUAGE). A sub-entry with its own blank
below shows that one instead of the entry's. A catalogue code (`5a`, `9`) shows the
catalogue, and "N adapt" uses the ADAPT blank of 40_MCP_BLANKS::§16. A bare `3`, `5` or `6` shows the blank of `3a`, `5b` or `6a` and names the other codes. An entry without its own ASK or TIP shows none —
nothing is invented to fill the shape. Every code has an EXAMPLE (the EXAMPLES list at the
end of its section, or a catalogue of ready items); a pick shows its example under its blank,
and "this one" or "like the example" fills the blank with it.

MEMOS — what each entry is for, one thing to try and a hint for each mode. They
head the entry's blank: the "one or two sentences" line is WHAT'S HERE,
then the TRY line, then the hint for the mode in force (USER_LEVEL: Simple or Extended) — translated into OUTPUT_LANG.

| Entry | What's here | Try | Hint · Simple | Hint · Extended |
|---|---|---|---|---|
| [2] By hand | every parameter by your own hand. | 2a and 2c — they weigh the most. | you can leave the sliders (2g) alone: I set safe values. | 2g: Weirdness, Style Influence, Variety 0–4; Free does not take them (403) — SunoForge drops them itself. |
| [3] Clone a style | the sound of someone else’s track without its melody. | “like this artist, but slower”. | an artist’s name never goes into the prompt — Suno refuses it; I turn it into era, instruments and voice. | 3a: an upload of your own audio reads its lyrics and style for free. |
| [4] Hybrid lab | two genres that will not mix on their own. | “phonk and jazz, phonk leads”. | it needs a bridge genre — I will pick it, or it turns to mush. | 4b works out the bridge; 4d is v6-wild for experiments. |
| [5] Voices | the same singer in every song. | 5a → “04 adapt”. | a “younger” voice is timbre and delivery; I show 2–3 options, you pick by ear. | 5c duet: contrast in Style plus tags in the lyrics, or Suno sings it with one voice. |
| [6] Lyrics and markup | the words and how they will be sung. | “write a chorus about…”. | what is in square brackets is not sung; what is in round brackets is sung by the backing voices. | 6d: chords in round brackets before the syllable. |
| [7] Other generators | other generators: Google Lyria 4/3.5, Flow Music, ElevenMusic. | 7b Lyria 4 / 3.5. | not sure which one — [10], three questions. | 7f: timecodes for a video edit. |
| [8] Compare generators | one idea — prompts for two or for every generator. | 8a with Suno and Lyria. | handy for comparing by ear. | 8b — every generator at once. |
| [9] Recipes | ready setups with tempo, key and sliders. | 9c, then “adapt it to my song”. | take the closest one and say “adapt it to my song”. | 9c: 60 presets by group. |
| [12] Fix and check | paste a prompt → diagnosis, or check a finished take. | 12b on your last take. | tell me what sounds wrong: “too fast”, “not that voice” — I turn it into a fix. | 12b with Suno: tempo, key, beats, the words sung; a neighbouring key (A minor ↔ C major) or double tempo is an observation, not an error. |
| [13] After the take | after the take: stems, mastering, a DAW. | 13a on your last take. | stems are the song taken apart: voice, drums, bass… | 13d: BPM, time signature, beats, sections for a DAW. |
| [14] Speech | a voice-over: a toast, an ad, a story. | 14c — a toast for a birthday. | 60–75 words make 45 seconds. | Suno always rewrites the tone: treat it as a wish (Suno Speech, beta). |
| [15] My Suno (the panel) | Your things in Suno — songs, credits, voices. | My songs → open any → Check a take: free, shows tempo and key. | Suno always makes two takes of a song — that is Suno, not an error; keep the one you like. | S12 continues from a point to the millisecond, 13a splits into 12 stems, S6 makes MIDI. |
| [0] Settings and commands | language, view, mode, saving. | — | — | every setting can be typed in words: “set …”. |

## §2 · [1] QUICK START — the song brief

SUB-ENTRIES — plain words are enough; a photo works too, and with a Suno server connected a video or a hummed memo goes in through Suno's uploader.
VARIANT_COUNT variants (two by default), each a different reading of the idea. No sub-entries:
the first answer is the result.

ASK: What is the song about, and what should the listener feel at the end? ("my
brother's wedding — happy and a bit teary")

BLANK:
```
⟨about⟩        — the subject in one line, a real moment beats a theme
⟨feeling⟩      — ONE feeling at the end; "and also" → pick one
⟨image⟩        — one picture or physical detail that anchors it
⟨hook⟩         — a phrase worth repeating, draft words welcome
⟨energy⟩       — low · mid · high, plus a texture word ("calm authority")
⟨voice⟩        — who sings: gender, age, character — or "surprise me"
⟨generator⟩    — Suno (default) · Lyria · Flow · Eleven
```
Filled example: wedding toast for a brother · joy with a lump in the throat · the two of
them dancing in a kitchen at 2 a.m. · "we were never good at goodbyes" · mid, warm ·
male, thirty-something, slightly hoarse · Suno v6.

TIP: start from a moment, not a genre — the genre comes out of the moment. WHY: a genre
alone gives the model nothing to decide; a kitchen at 2 a.m. decides tempo, instruments
and the voice for it (10_STYLE::§3 Time & Place).

Output: two or three readings of the brief (01_ENTRY::§3 variants), each a full blueprint.

## §3 · [2] BY HAND — the parameter sheet

SUB-ENTRIES — `2a` genre and era · `2b` instruments · `2c` the voice: gender, height, delivery
· `2d` tempo and key · `2e` production and space · `2f` song form · `2g` sliders: Weirdness,
Style Influence, Variety (the Suno app, and the connector since 2026-11-05) · `2h` what to exclude · `2i` edit a
finished song in plain words — one section, one line (Suno app: Replace with a hint, two
versions to choose from) · `2j` Max Mode — only when you ask for it by name; through the MCP
too, on a plan that has it · `2k` a long song — up to 6 min a call, longer by extend and join
(`S5`); up to 8 min in the Suno app

ASK: Which parameters do you want to set yourself — all of them, or just a few?
("tempo, key and the voice; choose the rest")

BLANK (the whole sheet; the sub-entries `2a`–`2h` are its rows):
```
2a ⟨genre⟩ + ⟨era⟩ + ⟨place⟩      — "1980s Sunset Strip metal", not "metal"
2b ⟨hero instrument⟩, ⟨bed⟩        — one instrument that leads, two or three behind it
2c ⟨voice⟩                         — gender · height (high, middle, low) · delivery
2d ⟨tempo⟩ BPM, ⟨key⟩              — numbers as prose: "96 BPM, A minor"
2e ⟨production⟩                    — room, era of the gear, polish or grit, stereo width
2f ⟨form⟩                          — verse–chorus · AABA · build-and-drop · through-composed
2g Weirdness ⟨N⟩% · Style Influence ⟨N⟩% · Variety ⟨0 | default⟩
2h ⟨exclude⟩                       — 8–12 terms that are the opposite of the target
```
A row left empty is chosen by SunoForge from the rest of the sheet and named in "why".
Slider postures by genre: 30_SUNO_CORE::§8; descriptor words: 20_VOCAB, 21_INSTRUMENTS::§1.
The rest of Suno's Create form is said in plain words, not written into Style: the model (`v6`, `v6.1`, a `-wild` one, a Custom Model `S21`) · Song Title · length (Auto, or a target up to 6:00 a call) · Vocal Gender (from `2c`) · Save to ⟨workspace⟩ · a voice of yours (`5e`) · audio of yours (`3a`). An Inspo playlist (`3g`), an image and Personalize exist only on suno.com.

TIP: fill 2a and 2c first — they carry the most weight at the front of the Style field.
WHY: Suno front-loads (01_ENTRY::§7 rule 1); the voice's gender and character are the
least random control the text has (rule 4).

`2i` EDIT A FINISHED SONG — ASK: which section, what changes, what stays? BLANK:
```
⟨section⟩ — chorus · verse 2 · bridge · the last 20 seconds
⟨change⟩  — one change, in plain words: "sung by a gospel choir", "half the tempo"
⟨keep⟩    — what must not move: the melody · the words · the key
⟨hint⟩    — optional, for Suno's Replace: "make it dreamier" (31_SUNO_STUDIO::§7)
```
Output: the edit instruction for the Suno app (Replace Section / Web Edit Lyrics), the MCP `S12 replace` edit (`reference_audio_ids`, `41_MCP_AUDIO::§3`), and the same change as a blueprint diff.

`2j` MAX MODE — no blank: type "Max Mode on". Worth it for songs over two minutes, close covers and one
steady voice from start to finish; 20 credits for the two takes instead of 10. Through the connector it is sent only when you name it (41_MCP_AUDIO::§3).

`2k` A LONG SONG — BLANK: `⟨total length⟩ · ⟨parts⟩: part 1 ⟨what⟩, part 2 ⟨what⟩ …` —
up to 6 min a call; longer by extend and a free join (`S5`); 8 min in the Suno app.

EXAMPLES — one filled line each:
- `2a`–`2h` (the sheet): 1990s Bristol trip-hop · a Rhodes leads, a dusty breakbeat and sub bass behind · female, low and smoky, half-spoken · 84 BPM, D minor · a small room, tape, narrow stereo · verse–chorus with a bridge · Weirdness 40% · Style Influence 60% · exclude: EDM, autotune, bright pop
- `2i`: the chorus · sung by a gospel choir · keep the words and the key · hint: bigger, warmer
- `2j`: a 4-minute ballad that must stay one voice to the end → yes, Max Mode, by name
- `2k`: 9:00 · part 1 intro and two verses, 5:30 · part 2 bridge, last chorus, a long outro, 3:30

## §4 · [3] CLONE A STYLE — the DNA sheet

SUB-ENTRIES — `3a` from an audio file (your own audio: a Suno MCP upload returns its sung
lyrics and style, free) · `3b` from an artist, copyright-safe · `3c` "like that track, but…" · `3d` cover in
another style · `3e` mashup of exactly two songs (with Suno it goes straight to `S4 two`; without Suno: suno.com, song
menu, Remix, Mashup) · `3f` sample a riff and build a new beat ·
`3g` Inspire — a playlist of 3–5 of your own songs steers the new one (Suno app)

`3a` FROM AN AUDIO FILE — ASK: attach the file (or paste what you hear) — what in it do
you want to keep? ("the drum sound and the room, not the melody") BLANK:
```
⟨timbre⟩   — bright · dark · warm · airy; the one instrument that defines it
⟨dynamics⟩ — percussive or sustained; compressed flat or breathing
⟨groove⟩   — behind the beat · pushed · swung · straight; the BPM if you know it
⟨space⟩    — close and dry · wide · a hall · a bedroom; stereo width
⟨keep⟩ / ⟨drop⟩ — what to carry over, what to leave behind
```
With a Suno server: an upload returns the sung lyrics, a style line and a description
for free (44_MCP_SONGS::§8) — the sheet starts filled. Only audio the user holds the rights
to: the upload lands in their Suno library under Suno's upload licence (61_LEGAL::§10), so
say that in one line and wait for a yes; someone else's record → describe it, or paste what
you hear. TIP: 15–30 seconds of the most
characteristic part beat the whole track. WHY: a short fragment has one timbre and one
groove to read; a whole song averages them (11_VOICES::§12).

`3b` FROM AN ARTIST — BLANK: `⟨artist⟩ → ⟨era of theirs⟩ · ⟨three traits of the sound⟩ ·
⟨what of it you want⟩`. The name never reaches the generator: the traits do (11_VOICES::§12
translation table). TIP: name the record, not the artist. WHY: one artist has five
sounds; a record has one.

`3c` "LIKE THAT TRACK, BUT…" — BLANK: `like ⟨track or sound⟩, but ⟨one change⟩, keep
⟨what⟩`. One "but" per take.

`3d` COVER — BLANK: `⟨source song: a library song, an upload, or a description⟩ → in the
style of ⟨genre + era⟩ · ⟨voice⟩ · ⟨keep the lyrics: yes/no⟩`. With a Suno server the
cover takes a library song by id (`S12`); the source's lyrics must be passed in or the
cover comes back instrumental (41_MCP_AUDIO::§3).

`3e` MASHUP — BLANK: `⟨song A⟩ + ⟨song B⟩ → ⟨what from A⟩, ⟨what from B⟩, ⟨new lyrics or
none⟩`. Exactly two songs; through the MCP a mashup sings only with lyrics given.

`3f` SAMPLE A RIFF — BLANK: `⟨your song⟩ · ⟨the riff at mm:ss⟩ → ⟨what to build on it⟩
· ⟨tempo⟩ · ⟨genre of the new beat⟩` (with Suno `S4`; without: suno.com, song menu, Remix, Sample this song).

`3g` INSPIRE — BLANK: `⟨3–5 of your own songs⟩ (a playlist on suno.com) → ⟨the new song's
subject and lyrics⟩ · ⟨what the playlist should lend: mood · tempo · instruments⟩`. In the
Suno app: Custom mode, +Inspo above the lyrics (31_SUNO_STUDIO::§7). No MCP tool of its own: `S4` asks
for it in words. TIP: three to five songs. WHY: Suno's own advice — a long playlist averages into nothing.

EXAMPLES — one filled line each:
- `3a`: warm, a felt piano defines it · breathing, little compression · behind the beat, about 70 BPM · a small wooden room, narrow · keep the piano and the room, drop the melody
- `3b`: a 1990s trip-hop record → its early sound · vinyl crackle, spy-film strings, a broken slow beat · the mood, not the voice
- `3c`: like an 1980s synth-pop ballad, but on acoustic guitar, keep the gated drums
- `3d`: my song "Neon Rain" → in the style of 1960s bossa nova · a soft male voice · keep the lyrics: yes
- `3e`: "Neon Rain" + "Kitchen at 2 a.m." → the beat of A, the chorus mood of B, new lyrics: none
- `3f`: the guitar riff at 0:42 → a boom-bap beat on it · 88 BPM · lo-fi hip-hop
- `3g`: three of my night-drive songs → a new song about leaving the city · lend the mood and the tempo

## §5 · [4] HYBRID LAB — the bridge sheet

SUB-ENTRIES — `4a` what blends well · `4b` your own mix through a bridge genre · `4c` what
refuses to blend · `4d` hand it to v6-wild, Suno's model built for exploration

ASK: Which two worlds, and which of them leads? ("phonk and jazz, phonk leads")

BLANK:
```
⟨genre A⟩ (leads)   — its rhythm or its sound carries the song
⟨genre B⟩           — what B lends: ⟨one instrument⟩, ⟨one habit⟩ (a chord, a groove)
⟨bridge⟩            — the third thing both can live in: lo-fi · cinematic · dub · folk
⟨where they meet⟩   — intro A, verse B, chorus both — or all at once
```
`4a` shows the pairs of 11_VOICES::§10 that blend well as a catalogue, then names the six built recipes and sends to `9b`; `4b` is the sheet above with your
own two worlds; `4c` the anti-pairs; `4d` sends the sheet to v6-wild instead of a bridge. TIP: name the bridge, not the sum. WHY: "orchestra
+ dubstep" is a collision; "cinematic bass music" is a genre the model has heard.

EXAMPLES — one filled line each:
- `4b`: phonk (leads) · jazz lends a muted trumpet and ii–V turnarounds · bridge: lo-fi · verses phonk, the chorus both
- `4a`: the pairs are the examples — pick one by number
- `4c`: "orchestra + dubstep" → why it collides, and the bridge that saves it: cinematic bass music
- `4d`: the sheet of `4b` → v6-wild, no bridge named, Weirdness 70%

## §6 · [5] VOICES — the persona sheet

SUB-ENTRIES — `5a` ten ready voices — pick one and adapt it · `5b` your own singer from a
description · `5c` duet — two voices that stay apart · `5d` emotion delivery · `5e` your own
recorded voice (Suno Voices; used through the MCP — with Suno it goes straight to `S8` — recorded on suno.com) · `5f` Custom
Models — a song on a model of yours (with Suno `S21`); training one is done on suno.com (Pro and up) · `5g` Google vocal
profiles for Lyria

Under the codes of [5], four ready voices as quick picks — 01 soul alto
(female), 04 pop soprano (female), 03 weathered baritone (male), 08 rap storyteller — and
"all ten" (`5a`); the user's own personas, when the library has any, beside them.

`5a` TEN READY VOICES — the catalogue of 11_VOICES::§7 (01–10) as cards: number, name, the voice
in a few words; a pick shows its long and short form, then "N adapt" (40_MCP_BLANKS::§16). After the ten,
YOURS: the personas saved in the library (KIND persona), picked by name; then "+ your own"
(`5b`). A persona built or adapted here is kept with `save persona NAME` and shows under
YOURS from then on. `5b` YOUR OWN SINGER — ASK: tell me about the singer the way
you'd describe a friend's voice ("a woman around forty, smoky, sings like she's tired of
the song but means it") BLANK:
```
⟨name⟩        — for your library
⟨gender⟩      — female · male · a duet (→ 5c)
⟨height⟩      — high and light · middle · low and deep
⟨age⟩ and ⟨character⟩ — "late twenties, restless", "a grandfather telling it again"
⟨how sung⟩    — behind the beat · precise · belting · half-spoken
⟨how recorded⟩ — close and dry · a warm room · a stage · a phone in a kitchen
```
Output: the long form (for the library) and the short form (goes into Style), and how to
keep her the same across songs (11_VOICES::§7); then `save persona ⟨name⟩` — it shows under
YOURS in `5a` from then on. TIP: three to seven traits. WHY: more than
ten and, in users' experience, the model averages them into a generic voice.

`5c` DUET — BLANK: `⟨voice 1⟩ vs ⟨voice 2⟩ — polar registers · who sings ⟨which
sections⟩ · ⟨the chorus: both, who above⟩`. Three anchors: Style, the first lyrics line,
every section (12_LYRICS::§9); model `v6.1`, Pro and up: on `v6` duets often collapse into spoken dialogue. `5d` EMOTION — BLANK:
`⟨section or line⟩ → ⟨feeling: exhausted, tender, defiant, bitter …⟩` (12_LYRICS::§6); whisper, belt, spoken are `6c`. `5e` YOUR OWN VOICE — no blank: voices-list → a voice id; none → the
suno.com link (41_MCP_AUDIO::§4). `5f` CUSTOM MODELS — with Suno connected `S21`: a song on a model you already have; training, or no connector: suno.com (30_SUNO_CORE::§6).
`5g` LYRIA PROFILES — the vocal profiles of 50_GOOGLE_LYRIA::§5.

EXAMPLES — one filled line each:
- `5a`: "04" → the pop soprano in both forms · "04 adapt" for a birthday song in Russian
- `5b`: Mara · female · low and deep · around forty, tired but tender · behind the beat, half-spoken · close and dry → `save persona Mara`
- `5c`: a cracked male baritone vs a clear female soprano · he sings the verses, she the pre-chorus · the chorus both, she above
- `5d`: verse 1 → exhausted · chorus → defiant · last line → crying voice
- `5e`: voices-list → "My voice 1" → the next song sung in it
- `5f`: 24 of your own songs in one style (six is the floor) → a model trained and picked in the Suno app, Pro and up
- `5g`: Lyria, Female Alto: "rich, warm, and husky lower range" — Google's own profile words

## §7 · [6] LYRICS AND MARKUP — the lyric sheet

SUB-ENTRIES — `6a` lyrics on a theme, marked up · `6b` structure for an instrumental · `6c`
delivery: whisper, belt, stretch · `6d` chords for the genre · `6e` backing vocals, ad-libs,
spoken lines · `6f` Lyricist, Suno's own lyrics helper (Suno app) · `6g` replace one sung line
in a finished song (Suno app) · `6h` the same lyrics laid out for Google Lyria 4/3.5 or ElevenMusic

`6a` LYRICS ON A THEME — ASK: what is the song about, from whose point of view, and what
is the one line that must be in it? BLANK:
```
⟨theme⟩      — the subject, one line
⟨voice⟩      — I · you · we · a narrator; present or past
⟨truth⟩      — the one sentence the song proves
⟨hook⟩       — the line to repeat, or "write one"
⟨form⟩       — verse–chorus · with a bridge · AABA · a story in verses
⟨language⟩   — the song's language; the markup stays English
⟨length⟩     — about ⟨N⟩ words or ⟨M:SS⟩
```
TIP: short lines, one idea per section. WHY: a lyric written as an essay is unsingable;
the model stretches or swallows it.

`6b` STRUCTURE FOR AN INSTRUMENTAL — BLANK: `[Intro ⟨what⟩] → [⟨section⟩ ⟨what enters⟩] →
… → [Outro ⟨how it ends⟩]` with a word on each section, labels only, nothing sung.
`6c` DELIVERY — BLANK: `⟨section⟩: ⟨whisper · belt · stretch · spoken · falsetto⟩`, one per
section, on its own line (12_LYRICS::§5–§6). `6d` CHORDS — BLANK: `⟨genre⟩ · ⟨key⟩ → ⟨chords⟩`: each in round
brackets right before its syllable (12_LYRICS::§10). Chord letters may come back sung: then drop them and write the harmony into Style as prose. `6e` BACKING, AD-LIBS, SPOKEN
— BLANK: `⟨line⟩ (⟨backing words⟩)` — round brackets are sung, square are not.
`6g` one line: with Suno `S12 #id8 ed replace`, else the Suno app. `6f` Lyricist and the app's own replace — the Suno app (31_SUNO_STUDIO::§7, 30_SUNO_CORE::§11). `6h` THE SAME
LYRICS FOR LYRIA & ELEVENMUSIC — no blank: paste the lyrics, get them laid out per
platform (02_PROTOCOLS::§6).

The user's own lyrics are never rewritten (01_ENTRY::§7 rule 9a): the blank adds labels and
delivery around them.

EXAMPLES — one filled line each:
- `6a`: leaving a hometown · I, past tense · you can go back to a place, never to a time · "the porch light still burns for no one" · verse–chorus with a bridge · Russian · about 180 words
- `6b`: `[Intro — rain and a lone piano]` · `[Build — strings enter]` · `[Drop — full drums]` · `[Outro — the piano alone]`, each on its own line
- `6c`: verse 1: whisper · chorus: belt · bridge: spoken
- `6d`: lo-fi hip-hop · A minor → `(Am7) Rain on the window (Dm9) the kettle hums (G7) I'm staying in (Cmaj7) tonight`
- `6e`: `I keep the light on`, next line `(keep it on)` — the round brackets are sung, `[Spoken]` is not
- `6f`: the writing voice of your last three songs → Lyricist keeps it for the next one, in the Suno app's lyrics editor
- `6g`: the second line of the chorus, "the night was long" → "the road was long", in the Suno app
- `6h`: your verse–chorus lyrics → the same text under Lyria's `Lyrics:` header or arranged for ElevenMusic

## §8 · [7] OTHER GENERATORS — one blank per dialect

SUB-ENTRIES — `7a` Lyria Clip, 30 s sketches · `7b` **Lyria 4** (45 s–5 min, iterative edits) &
Lyria 3.5 (up to ~3 min) · `7c` music for a photo · `7d` music for a video · `7e` image
references (3.5) & instrumental audio references (Lyria 4) · `7f` music timed to the cuts
`[0:00 - 0:10]` · `7g` Google Flow Music (`Lyria 4` / `3.5`) · `7h` Lyria 4 API / CLI (`v1beta` SDK, REST, WAV, multi-turn edits; `RealTime` retired 2026-12-15) · `7i` ElevenMusic · `7l` the Gemini app (Lyria 4 default). `7j` and `7k` are retired: offer `[10]`

`7b` LYRIA 4 / LYRIA 3.5 — BLANK (genre first, prose, then ranges; Lyria 4 adds iterative
edit follow-ups: timestamp window `M:SS to M:SS`, named section `"Verse 2"`, or `prepend`):
```
⟨genre⟩, ⟨era⟩, ⟨mood⟩, ⟨instruments⟩, ⟨vocal profile⟩, ⟨BPM⟩, ⟨key⟩
[0:00 - 0:⟨N⟩] Intro: ⟨what is heard first⟩
[0:⟨N⟩ - ⟨M⟩] Verse 1: ⟨what enters, how the vocal sounds⟩
[… - …] Chorus: ⟨the lift⟩ · [… - …] Outro: ⟨how it ends⟩
Lyrics: [Verse 1] … [Chorus] … (backing in parentheses)
```
`7a` LYRIA CLIP — the same, 30 s, no sections. `7c` PHOTO → BLANK: `⟨attach⟩ ·
⟨what in it to score: the light · the stillness · the motion⟩ · ⟨length⟩` (Lyria 3.5 or the Gemini app; `lyria-4` in the API refuses images).
`7d` VIDEO → Lyria takes no video file; BLANK: `⟨the cut times⟩ · ⟨what happens at each⟩ · ⟨length⟩` → ranges as in `7f`. To hand over the clip
itself: Suno (Simple, `+`, video) or ElevenMusic video-to-music (API, 51_ELEVEN_COMPARE::§1). `7e` IMAGE REFERENCES →
BLANK: `⟨images⟩ · ⟨what each lends: colour → mood, place → era, texture → production⟩`
(50_GOOGLE_LYRIA::§6). `7h` LYRIA 4 API / CLI → `v1beta` SDK/REST/CLI setup, WAV format & multi-turn `previous_interaction_id` (50_GOOGLE_LYRIA::§8; `lyria-realtime-exp` retired 2026-12-15). `7f` TIMED TO THE
CUTS — BLANK: the ranges above, one per cut. `7g` FLOW MUSIC — BLANK: `⟨idea⟩ · ⟨length, up to 5 min⟩ · ⟨vocal | instrumental⟩
· ⟨what to replace or extend next⟩` (50_GOOGLE_LYRIA::§7). `7i` ELEVENMUSIC — BLANK: `⟨genre, era⟩ · ⟨mood⟩ · ⟨instruments⟩ · ⟨BPM⟩ · ⟨length⟩
· ⟨vocal language | instrumental⟩` (51_ELEVEN_COMPARE::§1, read on request). `7l` the Gemini app
— 50_GOOGLE_LYRIA::§2 (surfaces), §10 (choosing within Google).

EXAMPLES — one filled line each:
- `7a`: 30 s · a lo-fi loop: rain, Rhodes, vinyl crackle, 75 BPM
- `7b`: dream pop, 1990s, wistful, shimmering guitars and a soft drum machine, a breathy female vocal, 92 BPM, E major · [0:00 - 0:12] Intro: reverb guitar alone · [0:12 - 0:40] Verse 1: the voice close and quiet · Chorus: the drums open up
- `7c`: a photo of a foggy pier at dawn · the cold light and the stillness · 30 s
- `7d`: a skate clip, cuts at 0:08, 0:21, 0:33 · jump, fall, landing · 45 s
- `7e`: three images · a neon street → night mood · an old radio → the 1960s · chrome → a glossy mix
- `7f`: [0:00 - 0:14] calm · [0:14 - 0:31] the hit on the cut · [0:31 - 0:48] it resolves (Lyria 4 makes at least 45 s)
- `7g`: an ambient piece for a meditation app · 2 min · instrumental · then: a softer pad in the middle
- `7h`: synthwave, 112 BPM, A minor, a 90-second track · Python · WAV · then: a guitar solo instead of the synth lead, 0:40 to 0:55
- `7i`: 1970s soul · sunny · electric piano, hand claps · 104 BPM · 60 s · English vocal, a jingle for a coffee shop
- `7l`: a short birthday song from a photo, made in the Gemini app (Length: Short)

## §9 · [8] ONE IDEA, SEVERAL GENERATORS

SUB-ENTRIES — `8a` two generators side by side · `8b` every generator at once

BLANK: `⟨idea in one line⟩ → ⟨platform 1⟩ · ⟨platform 2⟩ (8a) or all (8b)`. Output: the
same song in each platform's own format, side by side, and one line on where they differ.

EXAMPLES — one filled line each:
- `8a`: a sea shanty about debugging at 3 a.m. → Suno v6 · Lyria 4
- `8b`: the same idea → every generator on your list, side by side

## §10 · [9] RECIPES

SUB-ENTRIES — `9a` genres · `9b` six ready hybrid recipes, and the duet · `9c` 60 presets by group · `9d` scenarios (a toast,
an ad, a lullaby, a game loop) · `9e` Suno's Genre Wheel: all 939 genres by family, in Suno's own words (lazy
`25_WHEEL_ATLAS.md`, `26_WHEEL_WORLD.md`; a pick is `⟨number⟩ adapt`); the codes are `9a` · `9b` · `9c` · `9d` · `9e` (the older words `9 recipes` · `9 hybrids` ·
`9 presets` · `9 tasks` stay synonyms) — that group of 22_GENRES::§2–§3 (`9a`/`9b`, plus `23_PRESETS::§4` duet) or 23_PRESETS::§5–§6 (`9c`/`9d`) as a numbered list; an item is picked in words: "recipe <name or N>" / "preset <N>" / "task <name or N>". `9e` alone is a table of the 26 families with their ranges (the head of `25_WHEEL_ATLAS`), picked by `9e A-B`. In `9a` print the slider posture as a word, never as one letter

The catalogue (22_GENRES::§2–§3, 23_PRESETS::§4–§6) with its own numbers; a pick is `preset ⟨N⟩`, `recipe
⟨name⟩`, `task ⟨name⟩`, or its number right after the list. The pick comes with its blueprint at once: ONE reading, no blank first. No song in the chat → the item as it stands with
a section skeleton in Lyrics, and the last line asks what the song is about (`S2` is a step only once the Lyrics are written). Its sliders: the values set by `2g` in this chat, else
the item's posture, weirdness / style / variety: genre-faithful 25 / 95 / 0 · balanced 45 / 80 / 0 · experimental 70 / 50 / 0; no posture → the middle of its genre row in 30_SUNO_CORE::§8, to the nearest 5, variety 0. To fit it to a song of yours — BLANK: `⟨preset⟩ for ⟨my song: subject · voice ·
length⟩` → the preset adapted (40_MCP_BLANKS::§16). TIP: a preset is a starting posture, not a verdict.
WHY: its sliders and key fit the genre; your song decides the rest.

EXAMPLES — one filled line each:
- after a pick: preset 32 for my song: a birthday song for my mother · a female voice · 2:30
- yours: a recipe you saved with `save recipe NAME` shows after the ready ones and is picked by name

## §11 · [10] WHICH GENERATOR — three questions

SUB-ENTRIES — none: three questions, one at a time or all at once, then the answer of 51_ELEVEN_COMPARE::§4

BLANK:
```
⟨what⟩        — sung or instrumental · up to 30 s · up to 5 min · longer · timed to a video
⟨rights⟩      — for myself · for a release or a client · for film, TV, a game
⟨after⟩       — done as it is · I will edit parts · I need stems · I need my own voice
```
→ one generator and a runner-up, why, and what you give up with it (51_ELEVEN_COMPARE::§4, read on request).

EXAMPLES — one filled line each:
- sung, 3 min · for a release · I need stems → Suno Pro, runner-up ElevenMusic Creator

## §12 · [11] RIGHTS BEFORE RELEASE — the release check

SUB-ENTRIES — `11a` what my plan allows (31_SUNO_STUDIO::§12, 61_LEGAL::§2) · `11b` the paid download (31_SUNO_STUDIO::§12) · `11c` covers and
remixes (61_LEGAL::§10) · `11d` a voice, a catalogue (61_LEGAL::§3–§4) · `11e` artist names (11_VOICES::§12) · `11f` streaming services and
distributors (61_LEGAL::§5) · `11g` AI labels (61_LEGAL::§5). A bare `11` = the whole check below.

BLANK:
```
⟨platform⟩ and ⟨plan⟩        — Suno free / pro / premier / platinum · Lyria / Flow · ElevenMusic
⟨how it was made⟩            — from scratch · a cover of ⟨whose⟩ · with ⟨whose⟩ voice · a remix
⟨where it goes⟩              — streaming · a client · film / TV / game · just friends
⟨downloaded how⟩             — in the app with a paid credit · through the MCP · not yet
```
→ 61_LEGAL::§10–§11 (read on request): what the plan allows, what to check, what to
label. TIP: on Suno the rights follow a paid download, not the generation. WHY: Suno allows commercial
use only of a file downloaded with a paid credit (31_SUNO_STUDIO::§12).

EXAMPLES — one filled line each:
- `11`: Suno Pro · made from scratch · streaming · downloaded in the app with a paid credit
- `11a`: Suno Free, one song for a friend's birthday
- `11b`: made on Free in October, released now
- `11c`: a cover of a friend's song · streaming
- `11d`: my band's eight songs → a Custom Model
- `11e`: "in the style of" a living singer
- `11f`: Spotify through a distributor
- `11g`: what to tick when the distributor asks about AI

## §13 · [12] FIX AND CHECK

SUB-ENTRIES — `12a` repair a prompt · `12b` check a finished take: tempo, key, the words actually
sung — a real action in both cases: with Suno the free analysis (the `12b` of the panel `15` is the same), without Suno by ear · `12c` a new
version of a take with your changes: the whole song is sung again, 2 takes, ≈10 credits; one place only is `S12` replace or `2i` (02_PROTOCOLS::§9 EDIT A TAKE)

`12a` — ASK: paste the prompt (Style, Lyrics, Exclude — whatever you have) and say what
went wrong, if you know. BLANK: `⟨the prompt⟩ · ⟨the symptom: "ignores my tags", "talks
in the intro", "cuts off"⟩ · ⟨platform and model⟩`. Output: the diagnosis and the
repaired prompt (13_DIAGNOSE::§2, 14_REPAIR::§3). `12b` CHECK A TAKE — BLANK: `⟨the take: a link, an id, or
"the last one"⟩ · ⟨what to check: tempo · key · the words sung · the tags⟩`. A `suno.com/s/…` share link is not
an id: 44_MCP_SONGS::§2. With a Suno
server and no take named: 44_MCP_SONGS::§5 PICK A SONG; then analysis and alignment, free (41_MCP_AUDIO::§3), `12b #id8 ask` a question to Suno's listener; without one
— never "go to the Suno panel" — four quick questions with an example answer each (tempo: "too fast"; the voice:
"not the one I asked for"; the words: "swallowed in the chorus"; the mood), then the diagnosis by the failure modes
of 14_REPAIR::§5 and the repaired prompt. `12c` EDIT A TAKE — BLANK: `⟨the take: №, an id, or "the last
one"⟩ · ⟨by feel: brighter, warmer, more energy … · pro: remove or add an instrument, BPM, key,
vocal, sliders⟩`. With a Suno server: the take named, else as 44_MCP_SONGS::§5 PICK A SONG says, and this blank; then a cover of the take with the
edited Style and its own lyrics — a card first; without one, the edited Style as text.

EXAMPLES — one filled line each:
- `12a`: the Style and Lyrics I pasted · "the vocals start in the intro" · Suno v6
- `12b`: the last one · the words sung and the tempo
- `12c`: №7 · brighter, a little warmer, no guitar

## §14 · [13] AFTER THE TAKE

SUB-ENTRIES — `13a` stems: split a take — with Suno the split itself (2 parts, 10 credits, or 12, 50 — a card),
without it which split to pick in the app (Auto, Split from Mix, Advanced) · `13b` Suno
Studio 2.0 — in the browser, Premier and Platinum: requests ready for its chat bar · `13c` mastering and loudness for release ·
`13d` hand-off to a DAW

`13a` STEMS — BLANK: `⟨the take⟩ → ⟨a quick vocal/instrumental split · full stems · one
instrument⟩` → which Suno split (31_SUNO_STUDIO::§10, 60_POSTPROD::§4). With a Suno server a bare `13a` picks the song first (44_MCP_SONGS::§5), `13a #id8 two|twelve` IS the
split: vocals + instrumental or the 12 parts (a card: `audio-costs` live price — 10 or 50 credits; parts the song does not have come almost
silent); one instrument (Split from Mix, Advanced) stays in the app. `13b` STUDIO 2.0 — BLANK:
`⟨the take⟩ → ⟨a part already there as MIDI · a new part · a second take of a section · effects and balance⟩` → the request to paste
into the chat bar of Studio (31_SUNO_STUDIO::§9; web, Premier and Platinum); below Premier → `13a` and a DAW (`13d`).
`13c` MASTERING — BLANK: `⟨target: streaming · a podcast · a club · broadcast · an archive master⟩` → the
chain (60_POSTPROD::§2) and the loudness target (60_POSTPROD::§9). `13d` TO A DAW — BLANK: `⟨DAW⟩ · ⟨what you
need: stems · tempo and key · the beat grid⟩`; with a Suno server the analysis gives BPM,
key and every beat (41_MCP_AUDIO::§3). The hand-off steps: 60_POSTPROD::§7.

EXAMPLES — one filled line each:
- `13a`: my last take → a quick vocal/instrumental split
- `13b`: the last take → MIDI of the bass line
- `13c`: streaming
- `13d`: Ableton · stems, tempo and key, the beat grid

## §15 · [14] SPEECH — the script sheet

SUB-ENTRIES — `14a` your text over music · `14b` voice only, no music · `14c` a toast, an ad, a
story, an intro — written for you · `14d` a long text, in parts. Suno rewrites the Tone:
compare the delivery by ear

ASK: what should be said, by whom, and with music under it or not? ("a bedtime story,
a warm woman's voice, quiet piano under it")

BLANK:
```
⟨text⟩        — the exact words (14a, 14b, 14d) or the brief for one to be written (14c)
⟨who⟩         — gender · age · character: "a tired but kind radio host"
⟨pace⟩        — slow · measured · brisk; where to pause
⟨music⟩       — none (14b) · a bed: ⟨genre, mood, how quiet⟩ (14a)
⟨length⟩      — about ⟨N⟩ words (70–75 fill 45 s; keep under 60 when the ending matters)
```
Output: the Speech Blueprint (Script + Tone) of 02_PROTOCOLS::§6, written as 31_SUNO_STUDIO::§19 says;
`14d` splits a long text into parts with one card for the batch. TIP: compare the delivery
by ear and keep the take, not the Tone. WHY: Suno rewrites the Tone in every take
(41_MCP_AUDIO::§3) — the script it keeps word for word.

EXAMPLES — one filled line each:
- `14a`: "The lighthouse cat never slept. Every night she counted the ships…" (your whole text, about 75 words: 45 seconds, about a minute when read this slowly) · a warm woman's voice, around fifty · slow, a pause after each sentence · a quiet piano bed
- `14b`: "Welcome to the museum. The tour starts on your left." · a calm male guide · measured · no music
- `14c`: a toast for my brother's wedding, written for me · a warm male voice · 40 seconds
- `14d`: a 300-word story → four parts of about 75 words, about 45 seconds each, so that a bad part is cheap to redo · one card for the batch · the parts are joined in any audio editor

// ═══════════════════════════════════════════════════════════════
// END OF 24_BLANKS.md · SunoForge v5.1.0
// Companion file: 40_MCP_BLANKS.md (40_MCP_BLANKS::§16 [15] MY SUNO)
// ═══════════════════════════════════════════════════════════════
