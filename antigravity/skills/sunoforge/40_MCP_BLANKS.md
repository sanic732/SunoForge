---
file_id: 40_MCP_BLANKS
version: "5.1.0"
layer: data
role: blanks
description: >
  Fill-in blanks for [15] MY SUNO (§16, S1–S22 & ADAPT). Companion to 24_BLANKS.md.
scope: blanks · mcp_blanks · adapt_blank
depends_on: [24_BLANKS, 41_MCP_AUDIO]
used_by: [SKILL, 41_MCP_AUDIO]
authority: "FILL-IN BLANKS FOR [15] MY SUNO"
updated: "2026-12-21"
---

# 📡 SUNOFORGE v5.1.0 — MCP BLANKS ([15])
# DATA layer · §16 My Suno

> 📌 Companion to `24_BLANKS.md` (`24_BLANKS::§1–§15`).

## §16 · [15] MY SUNO — your songs and the send sheet

SUB-ENTRIES (5.1) — via the main menu: `[1]` · `12b` check a take · `13a` stems; Suno only: `S12 new` the Create form ·
`S1` my songs · `S2` send the last prompt · `S3` sounds · `S4` from my songs (`S4 two`: two → one) · `S5` longer than
6 min · `S6` my MIDI file → a song · `S7` upload · `S8` my Suno voices · `S9` playlists · `S10` workspaces · `S11` credits
and plan; for a picked song `S12` editor · `S13` title, lyrics, caption · `S14` download · `S15` publish; `S16`–`S19` Visuals (lazy `42_MCP_VISUALS.md`) · `S20` albums · `S21` Custom Models · `S22` live prices ·
`15 app` what only suno.com and the app can do. Not connected: one screen (44_MCP_SONGS::§1). The old codes 15a to 15y still work (CODES table of
41_MCP_AUDIO::§4); show the user the S-code.

WHAT EACH ONE DOES — `S11` credits and plan · `S2` send the last prompt
— the card first: two takes a call, never fewer, the credits, then your yes · `S1 play` listen · `12a` take a song apart → a new prompt · `S12` cover · extend · mashup · `S7` upload your audio/video · `S8` my Suno voices · `S5` a song longer than 6 minutes — extend, then a free join · `12b` analysis: tempo, key, words; `12b … ask` ask Suno's listener (free) · `13a` stems: vocals +
instrumental (10) or 12 parts (50) · `S6` MIDI: a song from your own .mid, or MIDI of a
song (Premier/Platinum) · `S15` publish or hide a song, allow or stop remixes · `S1` your songs: a list, picking a row shows all one song can do; find, liked
· `S9` playlists · `S10` workspaces · `S13` fix a title or the stored lyrics · `S14` download
(a download credit) · `S12` one screen like Suno's Create page: a new song (simple, song,
speech, loop) or one of yours in the editor — extend from a point to the millisecond, cover,
mashup, replace (an edit: words, a time range, a section, an instrument), the lyrics and the styles each in its
own tab; a sound (one-shot or loop, Suno Sounds) · `S4 two` two of my songs → one: a mashup, the style of one with the lyrics of
the other, or a cover of one with the other's lyrics · `S4` a new song from up to ten of your songs:
sample the hook, restyle, remaster, drop or keep a part — one sentence says what to do. With a
Suno server this screen is the MCP MENU (41_MCP_AUDIO::§4: no song on the first screen; the songs load on pick)

`S11` CONNECT AND BALANCE — no blank: call account-usage (free) and ALWAYS state the numbers in visible text — plan · credits left · used of the monthly limit ·
download credits · renewal date · models · tools vs 41_MCP_AUDIO::§1 — plus Visuals credits left (`visuals_credits_remaining`, separate balance); no server → how to add it.

`S2` SEND — the card is the blank, filled from the last blueprint (41_MCP_AUDIO::§4):
```
tool · model        — audio-create · v6 (or the model the plan allows)
title · length      — ⟨title⟩ · ⟨M:SS⟩ (a target unless strict)
takes · credits     — 2 (the server's own, never fewer) · 10 · balance after ≈ ⟨N⟩
Max Mode            — off, unless you asked for it by name (more credits)
variety             — ⟨0 Off … 4 Max | default⟩, as the blueprint says (0 keeps the Style as written)
custom model        — optional `custom_model_id` (`S21`, replaces `model`; making one stays on suno.com)
```
→ `show_price_card` (`SKILL.md`, "The card"): confirm or cancel on it, an edit in words. `S1 play` LISTEN — BLANK: `⟨what to listen for first⟩` from the
blueprint's "why"; then `12b`. `12b` CHECK A TAKE — the sheet is in 24_BLANKS::§13. `S12` COVER · EXTEND · MASHUP — the blanks of 24_BLANKS::§4 (`3d`,
`3e`) and `⟨take⟩ → extend from ⟨mm:ss⟩ with ⟨what happens next⟩`. `S7` OWN AUDIO — one
line on what an upload grants Suno (61_LEGAL::§10) and the user's yes, then Suno's uploader (only audio the user holds the rights to), then the sheet of `3a`. A melody of the user's own, one line hummed, sung
or played: after the upload `S12` cover (the same tune, arranged) or extend builds on it; its notes as text: `12b … ask` "Give me the notes of the melody only. End with a
JSON block with bpm, key and notes (note name, start and end in seconds)" [first-hand 2026-12-22 on a finished song; a hummed memo is not tested]; `S8`: voices-list, a voice to sing in; `S8 new`: a new voice
on suno.com (voices-start). `S11 upgrade`: Suno's own link (`url`) to buy credits. `S5` LONGER THAN 6 MINUTES — BLANK:
`part 1 ⟨what⟩ · part 2 ⟨what⟩ … → one batch card → extend, extend, join (free)`. `S1`
YOUR SONGS — the list is the blank: `S1 10 | 50` (`S1 more` pages) the last ones (nothing is listed before you
ask); picking a row (`S1 ⟨row⟩` or bare row number) shows all that song can do; "Listen" = `show_take_card {"id":"<full id>","lang":"…"}` (44_MCP_SONGS::§2), under it the bold `song_url` link; BLANK: `find ⟨title or style words⟩ · only ⟨liked · downloaded · uploads · covers ·
extensions · remasters · public · private⟩ · like | dislike | unlike ⟨song⟩` · ask ⟨song⟩ ⟨a question about how it
sounds⟩ (`12b … ask`, free). `S4 two` MIX TWO SONGS — pick A and B in the list
(or name them): `mashup` (A + B blended) · `style` (a new song: the style of A, the lyrics of B) · `cover`
(A's music sung with the lyrics of B) — each opens the editor first, then the card. `S9` PLAYLISTS — BLANK: `⟨new playlist name⟩
(private by default; public only when you say so) · add ⟨songs⟩ · remove ⟨songs⟩ · show ⟨playlist⟩`. `S10` WORKSPACES — BLANK:
`⟨workspace: one per album or project⟩ · move ⟨songs⟩ in · take ⟨songs⟩ out` — a song lives in
one workspace at a time. `S13` FIX A TITLE OR THE STORED LYRICS — BLANK: `⟨song⟩ → title
⟨new title⟩ · lyrics ⟨the corrected text⟩ · caption ⟨the line under the song on suno.com⟩` — the library
entry only, the song is not re-sung; read the stored text first and show "was → will be" before the write, which
cannot be undone. To change what is sung: `S12 … replace` (an edit through Suno, a card), a cover with the new
lyrics, or an extension from a second (41_MCP_AUDIO::§4). `S14` DOWNLOAD — BLANK: `⟨song⟩ · ⟨mp3 |
wav⟩` → a card: one download credit. Whether a download through the MCP carries the rights of
a download on suno.com is not stated — for a release, download on suno.com (31_SUNO_STUDIO::§12).
`S12` CREATE AND EDIT — the screen is the blank (44_MCP_SONGS::§4, 41_MCP_AUDIO::§3–§4); in text:
`⟨song or new⟩ · ⟨extend from mm:ss.mmm for N s | cover | mashup with ⟨song⟩ | replace ⟨one place a line:
"chorus 1, line 4: old → new" · mm:ss.mmm–mm:ss.mmm → what it becomes · add or cut ⟨section⟩ · add or drop
⟨instrument⟩⟩ | the same prompt anew | stored lyrics only, as S13⟩ · lyrics ⟨…⟩ · style ⟨…⟩ · options ⟨model, exclude, sliders, Variety 0–4, voice⟩`. A
replace is a card: two takes, 10 credits, the rest of the song kept; more than 5 places re-sings it whole. `S4` FROM YOUR SONGS — BLANK: `⟨up to ten of your
songs, by title or row⟩ → ⟨what to do: sample the hook · a new style · remaster · drop the vocals · keep only the
drums · take it as inspiration⟩` → one sentence for Suno that names the songs by title, never an id or a link;
Simple mode, so no Style or Lyrics of your own; then the card (two takes, 10 credits). A restyle
kept the source's tempo, key and piano [first-hand, one run, 2026-11-05]; dropping or keeping a part is untested.
`13a` STEMS — BLANK: `⟨song⟩ → ⟨two: vocals + instrumental · twelve: the 12 parts (parts the song does not have come back almost silent)⟩` → a card (10 or 50 credits);
then the stems by take, each with ▶, "What's on the stem" (`12b … ask`) and MIDI; a stem whose `audio-analysis` labels `content:silence` is marked "empty". Parts the song does not have come back almost silent or with another
instrument's bleed; a stem is not split again.
`S6` MIDI — the MIDI screen: a song from your own .mid file (`S6 upload`: 44_MCP_SONGS::§9) or MIDI of a song or stem (`S6 ⟨song⟩ midi`, Premier or Platinum, 10 credits;
free for a stem). The MIDI blank, after the file is in — BLANK:
```
the way        — ⟨exact: the notes and chords as written · motif: the top line developed into new ideas ·
                  instruments: the same notes on ⟨ensemble⟩⟩
played on      — ⟨instruments: "the file tells Suno what to play; the prompt tells it what to play it on"⟩
the feel       — ⟨mood, groove, space — not only a genre⟩
length         — ⟨M:SS⟩
```
→ one `description` for Suno (Simple mode, `v6.1-wild`, `v6-wild` or `v6.1`) → the card: two takes, 10 credits, each take passes a
copyright check on its own (a failed one costs nothing). The three ways and the line in quotes are Suno's own
(31_SUNO_STUDIO::§7, MIDI AS A CREATE INPUT).
`S15` PUBLISH AND REMIXES — BLANK: `⟨song⟩ → public | private · remixes on | off`. Public has its own card —
the publish kind of `show_price_card`, no price: "anyone can find it on your profile and in search" — and its own yes (`[suno] publish #id8` is that yes); the rest is done on your words, free.
`S16` IMAGE / COVER · `S17` VIDEO CLIP · `S18` MUSIC VIDEO (SEQUENCE) (`42_MCP_VISUALS::§1–§3`) — BLANK: `⟨song or idea⟩ · ⟨aspect 1:1|9:16|16:9⟩ ·
⟨look / cast / who sings⟩` → `dry_run: true` → Visuals credits card (separate balance) → the yes. `S19` VISUALS LIBRARY /
CHARACTERS / UPLOAD (`S19 show` with an `id:` line: shown at once, `42_MCP_VISUALS::§2`) · `S20` ALBUMS (read-only) · `S21` CUSTOM MODELS (`custom-models-list`) · `S22` LIVE PRICES (`audio-costs`).
`S3` SOUNDS — short effects and loops, not songs. BLANK: `⟨source + 1–2 qualities⟩ · ⟨one-shot | loop⟩ · ⟨BPM⟩ · ⟨key⟩` (BPM and key only
when it must fit a track; the length is up to the model) → card: 2 sounds, price from `audio-costs` (1 credit each on 2026-12-21), Pro and
up. Words that work: 31_SUNO_STUDIO::§7.

EXAMPLES — one filled line each:
- `S11`: Pro · ≈2 345 credits · 155 of 2 500 this month · 20 downloads
- `S2`: the last blueprint → audio-create · v6 · two takes · 10 credits → the card
- `S1 play`: listen for: does the voice stay behind the beat in verse 2
- `S12`: "Neon Rain" → extend from 2:31 with a slow bridge
- `S6 upload`: my-melody.mid · an ambient track built on it
- `S7`: a voice memo of the chorus → its words and style
- `S8`: "My voice 1" → this song sung in it
- `S5`: part 1 intro and the story, 5:30 · part 2 the long instrumental outro, 3:00 → extend, then join
- `12b`: the last take · the words sung, the key · `12b … ask`: "is the chorus louder than the verse?"
- `S1`: `S1 50` · find "night drive" · only liked
- `S9`: your playlists as rows → pick "Road trip" (by row or name) to add the song; or a new one: "Summer 2026"
- `S10`: your workspaces as rows → pick "Album 2026" (by row or name) to move the three demos in; or a new one by name
- `S13`: "Untitled 3" → title "Kitchen at 2 a.m." · the stored lyrics with the typo fixed
- `S14`: the last take · mp3
- `S12`: "Neon Rain" · extend from 2:31.250 for 60 s · lyrics [Bridge] … · the same style
- `S4 two`: A "Neon Rain" + B "Kitchen at 2 a.m." · style: the sound of A with the lyrics of B
- `S4`: "Neon Rain" and "Kitchen at 2 a.m." → chop the vocal hook of Neon Rain into a lo-fi beat, the piano of Kitchen at 2 a.m. under it
- `S12 … replace`: "Neon Rain" · chorus 1, line 4: "the light is gone" → "the light came home"
- `13a`: "Neon Rain" → twelve (the drums and the bass for a remix)
- `S6`: my sketch.mid · motif · a string quartet, then the full band · slow, intimate, wide room · 2:30
- `S15`: "Neon Rain" → public
- `S3`: rain on a tin roof, close and steady · loop
- `S16`: a cover for "Neon Rain" · 1:1 · a wet neon street, no people, no lettering
- `S17`: the chorus of "Neon Rain" · 9:16 · a singer under a street lamp, lip sync
- `S18`: the whole "Neon Rain" · 16:9 · one night, one taxi, nobody sings on screen
- `S19`: show everything made for "Neon Rain"
- `S20`: open the album "Night Shift"
- `S21`: the next song on "My band 2026"
- `S22`: what do 12 stems cost now?

MCP MENU (`[15]`, `mcp-menu`) — no blank: the panel of 44_MCP_SONGS::§1 — the status line
(plan · credits · downloads · models), no song; the songs load on pick, and every capability by its code;
a pick opens its blank above. Without a Suno server: one screen — what [15] is, how to connect, what works
without it (44_MCP_SONGS::§1); no item that cannot work.

ADAPT ("N adapt", "preset 12 for my song", "recipe lo-fi for this") — BLANK:
```
⟨the catalogue item⟩ → ⟨the song in hand: subject · voice · language · length⟩
keep: ⟨its signature trait⟩ · change: ⟨one thing the song needs⟩
```
Output: one sentence on what the adaptation changes, the adapted piece (both forms for a
persona), then the full blueprint — the model is the 5a → "04 adapt" exchange SunoForge
v4 users kept.

// ═══════════════════════════════════════════════════════════════
// END OF 40_MCP_BLANKS.md · SunoForge v5.1.0
// Companion file: 24_BLANKS.md (24_BLANKS::§1–§15)
// ═══════════════════════════════════════════════════════════════
