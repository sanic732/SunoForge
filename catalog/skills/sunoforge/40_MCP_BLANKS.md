# 📡 SUNOFORGE v5.1.0 — MCP BLANKS ([15])
## §16 · [15] MY SUNO — your songs and the send sheet

SUB-ENTRIES — from the main menu: `[1]` · `12b` check a take · `13a` stems. Only in Suno: `S1` my songs · `S2` send the last prompt · `S3` sounds · `S4` from my songs (`S4 two`: two → one) · `S5` longer than 6 min · `S6` MIDI · `S7` upload · `S8` voices · `S9` playlists · `S10` workspaces · `S11` credits and plan. In a song's sheet: `S12` extend, replace, cover, mashup · `S13` title, lyrics, caption · `S14` download · `S15` publish. Pictures and video: `S16` image or cover · `S17` clip · `S18` music video · `S19` Visuals library. Reference: `S20` albums · `S21` Custom Models · `S22` live prices · `15 app` what only suno.com and the app can do.

Old codes `15a`–`15y` still work and map in `41_MCP_AUDIO::§4`; show the user the S-code. Not connected → the single screen of `44_MCP_SONGS::§1`. "card" below = Price Card and the user's own yes.

- `S1` MY SONGS — the 10 newest, stems left out (`S1 50`, `S1 more`); a row number opens that song's actions. BLANK: `find ⟨title or style words⟩ · only ⟨liked · downloaded · uploads · covers · extensions · remasters · public · private⟩ · play | lyrics | check (is it ready) | like | dislike | unlike ⟨song⟩ · ask ⟨song⟩ ⟨how it sounds⟩` (`12b … ask`, free). "play" calls `audio-wait` and prints a bold link; say what to listen for first, from the blueprint's "why", then offer `12b`. EXAMPLE: find "night drive" · only liked.
- `S2` SEND — filled from the last blueprint (`41_MCP_AUDIO::§4`); none in this chat: say so, offer `1`:
```
tool · model        — audio-create · v6 (or a model the plan allows)
title · length      — ⟨title⟩ · ⟨M:SS⟩ (a target unless strict)
takes · credits     — 2 (server minimum, never fewer) · ≈10 · balance after ≈ ⟨N⟩
Max Mode            — off unless asked for by name (20 credits)
variety             — ⟨0 Off … 4 Max | default⟩; 0 keeps Style as written
custom model        — optional, `S21`; replaces `model`
```
→ Send · Edit · Cancel. EXAMPLE: last blueprint → `audio-create` · `v6` · 2 takes · ≈10 credits → Send.
- `S3` SOUNDS — short effects and loops, not songs. BLANK: `⟨source + 1–2 qualities⟩ · ⟨one-shot | loop⟩ · ⟨BPM⟩ · ⟨key⟩` (BPM and key only when it must fit a track; length in words: "5 second long sound of …") → card: 2 sounds, price from `audio-costs` (1 credit each on 2026-12-21), Pro and up. Words that work: `31_SUNO_STUDIO::§7`. EXAMPLE: rain on a tin roof, close and steady · loop.
- `S4` FROM MY SONGS — alone: the `S1` list to pick from (several songs: name them by title). BLANK: `⟨up to 10 songs, by title or row⟩ → ⟨sample a hook · new style · remaster · drop the vocals · keep only the drums · inspiration⟩` → one sentence naming the songs by title, never an id or link; Simple mode (no Style or Lyrics of your own) → card (2 takes, ≈10). The app's own Remaster and Inspire have more settings. A restyle kept the source's tempo, key and piano [first-hand, one run, 2026-11-05]; dropping or keeping parts is untested. EXAMPLE: "Neon Rain" + "Kitchen at 2 a.m." → chop the Neon Rain vocal hook over a lo-fi beat with the Kitchen piano.
  `S4 two` — pick A and B: `mashup` (both blended) · `style` (A's style, B's lyrics) · `cover` (A's music, B's lyrics) → card. EXAMPLE: A "Neon Rain" + B "Kitchen at 2 a.m." · `style`.
- `S5` LONGER THAN 6 MINUTES — BLANK: `part 1 ⟨what⟩ · part 2 ⟨what⟩ …` → one card for the batch → extend, extend, join (the join is free). EXAMPLE: part 1 story (5:30) · part 2 instrumental outro (3:00).
- `S6` MIDI — alone: these two as buttons, "MIDI of a song" leading to `S1`. `S6 upload` your own `.mid` → a song (no connector → suno.com, Create, Simple, `+`, MIDI: desktop web, Pro and up, `31_SUNO_STUDIO::§7`, with the description written here) · `S6 #id midi` a song or a stem → MIDI (Premier or Platinum, 10 credits, free for a stem). After an upload, BLANK:
```
the way    — ⟨exact: notes and chords as written · motif: the top line developed into new ideas ·
              instruments: the same notes on ⟨ensemble⟩⟩
played on  — ⟨instruments: string quartet, felt piano, 8-bit synth⟩
the feel   — ⟨mood, groove, space — not just a genre⟩
length     — ⟨M:SS⟩
```
→ one `description` (Simple mode; `v6.1-wild`, `v6-wild` or `v6.1`) → card (2 takes, ≈10; each take passes a copyright check of its own, a failed one costs nothing). EXAMPLE: `sketch.mid` · motif · string quartet into a full band · slow, intimate, wide room · 2:30.
- `S7` UPLOAD — audio or video the user holds the rights to: one line on what an upload grants Suno (`61_LEGAL::§10`), the user's yes, Suno's uploader, then the `3a` sheet (`24_BLANKS::§4`); Suno writes out lyrics and style for free. A melody of your own, one line hummed, sung or played (no backing; WAV is the safest): `S12` cover (the same tune, arranged) or extend builds on the upload, or a new song from it whose description says "The uploaded audio is the chorus melody. Keep that melody exactly." [COMMUNITY]; its notes as text, free: `12b … ask` "Give me the notes of the melody only. End with a JSON block with bpm, key and notes (note name, start and end in seconds)" [first-hand 2026-12-22 on a finished song; a hummed memo is not tested]. No connector → suno.com, Create, Simple, `+`, audio: record or upload it there. EXAMPLE: a voice memo of the chorus → its words and style.
- `S8` VOICES — the list of your Suno voices, pick one to sing; `S8 new` → the link to make one on suno.com. EXAMPLE: "My voice 1" → the next song in it.
- `S9` PLAYLISTS — BLANK: `⟨new name⟩ (private unless you say public) · add ⟨songs⟩ · remove ⟨songs⟩ · show ⟨playlist⟩`. EXAMPLE: create "Summer 2026", add the last two takes.
- `S10` WORKSPACES — BLANK: `⟨one per album or project⟩ · move ⟨songs⟩ in · take ⟨songs⟩ out` (a song lives in one at a time). EXAMPLE: move 3 demos into "Album 2026".
- `S11` CREDITS AND PLAN — no blank: `account-usage` (free), printed as text: plan · credits left · used of the monthly limit · download credits · renewal date · models · Visuals credits left (a separate balance). `S11 upgrade` → Suno's own link to buy credits. EXAMPLE: Pro · ≈2 345 credits · 155 of 2 500 used · 20 downloads.
- `S12` CHANGE A SONG (`44_MCP_SONGS::§4`) — alone: ask which song, offer `S1`. One line, by what you want; then card (2 takes, ≈10):
  - `extend ⟨song⟩ from ⟨2:31⟩ for ⟨60 s⟩: ⟨what happens, new lyrics⟩` — goes on from that second.
  - `replace in ⟨song⟩: ⟨chorus 1, line 4: old → new⟩` — one place per line; also a time range, `add` or `cut` a section or an instrument. The rest is kept; more than 5 places re-sings the whole song.
  - `cover ⟨song⟩ as ⟨style⟩` — same melody, new sound; the source lyrics go along, or it comes back instrumental.
  - `mashup ⟨song A⟩ + ⟨song B⟩: ⟨what from each⟩`.
  - `new ⟨song⟩` — two fresh takes of the same prompt. A typo in the title or the stored lyrics is `S13`: free, nothing is sung again.
  Any of them may add `lyrics ⟨…⟩ · style ⟨…⟩ · model, exclude, sliders, Variety 0–4, voice`. EXAMPLE: replace in "Neon Rain": chorus 1, line 4: "the light is gone" → "the light came home".
- `S13` TITLE, LYRICS, CAPTION — BLANK: `⟨song⟩ → title ⟨new⟩ · lyrics ⟨corrected text⟩ · caption ⟨line under the song⟩`. The library entry only, nothing is re-sung; read the stored text first and show "was → will be" (no undo). To change what is sung: `S12 … replace`. EXAMPLE: "Untitled 3" → title "Kitchen at 2 a.m.".
- `S14` DOWNLOAD — BLANK: `⟨song⟩ · ⟨mp3 | wav⟩` → card (1 download credit, opens the song and all its stems). Whether a connector download carries the rights of a suno.com download is not stated: for a release, download on suno.com (`31_SUNO_STUDIO::§12`). EXAMPLE: last take · mp3.
- `S15` PUBLISH, REMIXES — BLANK: `⟨song⟩ → public | private · remixes on | off`. Public has its own card ("anyone can find it on your profile and in search") and its own yes; the rest is free and runs at once. EXAMPLE: "Neon Rain" → public.
- `S16` IMAGE, COVER · `S17` CLIP · `S18` MUSIC VIDEO (`42_MCP_VISUALS::§1–§3`) — BLANK: `⟨song or idea⟩ · ⟨from–to, for a clip⟩ · ⟨1:1 | 9:16 | 16:9⟩ · ⟨look · who is on screen · does anyone sing⟩` → a free price check (video is priced by the second) → card in Visuals credits. `S18 assemble`: a video from clips you already have, free. EXAMPLES: `S16` cover for "Neon Rain" · 1:1 · a wet neon street, no people, no lettering — `S17` "Neon Rain", 0:48–1:08 · 9:16 · a singer under a street lamp, lip sync — `S18` "Neon Rain", the whole song · 16:9 · one night, one taxi, nobody sings on screen.
- `S19` VISUALS LIBRARY — images and clips of `⟨song⟩` · `characters` people kept for video (not singing voices) · `upload` a picture or video of your own. EXAMPLE: show everything made for "Neon Rain".
- `S20` ALBUMS — read only: the list, then the tracks of one. EXAMPLE: open "Night Shift".
- `S21` CUSTOM MODELS — the list; pick one to generate on (training stays on suno.com). EXAMPLE: the next song on "My band 2026".
- `S22` LIVE PRICES — what stems, MIDI and sounds cost now, in credits; asking is free (`audio-costs`). EXAMPLE: what do 12 stems cost now?
- `12b` CHECK · `12c` EDIT A TAKE · `13a` STEMS — sheets in `24_BLANKS::§13–§14`. Stems through the connector: card (10 or 50 credits), the stems of each take with ▶, what is on a stem (`12b … ask`), MIDI; a part tagged `content:silence` is marked "empty", absent parts come back near-silent or with bleed, a stem cannot be split again. EXAMPLE: "Neon Rain" → twelve, drums and bass for a remix.

MCP MENU (`[15]`, `mcp-menu`) — no blank: the status line of `41_MCP_AUDIO::§4`, no songs until a pick, the codes of `44_MCP_SONGS::§1`; a code opens its blank above.

ADAPT ("N adapt", "preset 12 for my song", "recipe lo-fi for this") — BLANK:
```
⟨the catalogue item⟩ → ⟨the song in hand: subject · voice · language · length⟩
keep: ⟨its signature trait⟩ · change: ⟨one thing the song needs⟩
```
Output: one sentence on what changes, the adapted item (both forms for a persona), then the full blueprint. EXAMPLE: `04 adapt` for a Russian birthday song.
