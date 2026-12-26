# SUNOFORGE v5.1.0 — SUNO STUDIO, PLANS, SPEECH & VISUALS

## §7 · EDITING, REMIXING AND REFERENCES ON v6

[OFFICIAL] v6 capabilities (`https://suno.com/blog/introducing-v6`):

| Capability | Suno's example |
|---|---|
| Section edit in plain language | "Change the chorus so it's sung by a gospel choir" |
| Single lyric swap | "Change the lyric from 'love' to 'light'" |
| Multi-source mashup | "Take the vocals from x, drums from y, and add new lyrics about losing control, make it 80s synthwave" |
| Sample, isolate & build beat | "Sample the riff at 0:45, isolate the guitar, build a beat around it" |
| Vibe / mixed inspirations | "Make a song that feels like midnight on a rooftop" |
| Text, audio, image & video input | "Make a song based on this image, this audio and my journal entry" |

Help center groups classic tools under "Remix & Edit — Extend, Cover, Replace Section, and more, all powered by v6" [OFFICIAL]. Plan table categories: Remix (extend, cover, adjust speed), Basic editing (crop, fade), Advanced editing (replace or add section), Add vocals, Add instrumental [OFFICIAL]. Mashup takes exactly two songs [OFFICIAL, MCP schema; first-hand, 41_MCP_AUDIO::§3].

### Song Editor, Replace Section & Edit Lyrics
- **Replace Section** [OFFICIAL, help 2025–2026; Pro, Premier, Platinum]: highlight region, edit lyrics in box, click **Recreate Section** -> 2 versions -> new full song tagged "Section" and "Full Song". Optional plain-word hint ("make this section sound dreamier"); **Quick Replace** and **Quick Extend** skip the hint; alternatives collect in **Edits Library**; drag waveform boundary to adjust transition.
- **Edit Lyrics** (NEW 2026-12-07, Web) [OFFICIAL, release notes, verified 2026-12-20]: dedicated word-swap process ("makes a new version of your song that sings your updated lyrics", "designed to keep your original melody, vocals and arrangement"; saved as new version from three-dots menu or Remix/Edit dropdown; no region selection). **First route for web lyric fixes**; Replace Section is second. Plans, credit cost, word limits, and prompting rules NOT PUBLISHED; no dedicated MCP tool yet (MCP routes audio edits via `reference_audio_ids` = Replace Section).
- **Crop** trims start or end only [OFFICIAL]. Mail (2026-10-31) lists Replace Section, Split from Mix, Remaster for Pro. Menu [2i], [6g].
- **Chain & stability rules** [first-hand, suno.com, Pro, 2026-11-05]: 1 Replace Section = 4 credits (2 versions). **Get Whole Song** on a song already built from a replacement truncated 6:05 to 4:38 — always replace on the original chain (never on a replacement) and run Get Whole Song once at the end. If the editor hangs, warn the user and give manual steps.
- **Unpublished limits & costs**: v6 max replaced-section length and edit costs NOT PUBLISHED (2024 models: 10–30 s [OFFICIAL]); UI shows price before click. [COMMUNITY, 2026-09/11]: Replace Section = 4 credits (<~29.5 s) or 10 credits (>=29.5 s); Extend = full generation. In-place word/phrase fixes cost less than regenerating a good mix.

### Remaster
[OFFICIAL, help ed. 2026-09-09]: keeps core structure, lyrics, and arrangement; refines sound quality, instrument/vocal mix and balance, sonic texture, vocal clarity, and pronunciation. Not for lyric changes or major style shifts (use **Cover**, "designed for significant transformations"). Cost NOT PUBLISHED. Help places it in Create; first-hand it sits in the song menu's Edit list. Controls: model selector + **Variation strength**:
- **Subtle**: closest to original; minor acoustic/production tweaks (use when you like the track and want cleaner mix, smoother balance, or clearer pronunciation).
- **Normal** (default): same duration/style, slight musical detail variation.
- **High**: noticeable musical and vocal differences.

### Song Menu & Create Inputs
[first-hand, suno.com, Pro, 2026-12-24: the same menu at every width and on a right click] (MCP reach: 41_MCP_AUDIO::§4):
- **Remix**: Cover · Reuse prompt · Mashup · Sample this song · Use as inspiration (Pro) · Voice (Pro).
- **Edit**: Edit lyrics · Extend · Crop · Remove section · Reverse · Adjust speed · Find a collaborator · Fade in · Fade out · Replace section · Get stems · Remaster (last 5 Pro) · Open in Studio (new) · Open in Editor (Pro).
- **Then**: Publish · Share (a window with eleven targets) · Create visual (Cover art · Video clip) · Download (M4A · MP3 · WAV · MP4; shows the downloads left) · Manage (Song details · Allow remixes · Allow comments · Pin to profile · Move to workspace) · Add to queue · Add to playlist · Song radio · Report · Move to trash.
- **Create (Simple mode, 2026-11-04)**: description + `+` for lyrics, styles (new/saved), playlist (Inspiration), image, video, MIDI, audio (browse/upload/record), Voice (use/add new).

### MIDI as a Create Input
[OFFICIAL, help 14594177 & blog `https://suno.com/blog/MIDI-in-create`, 2026-11-04]: `.mid`/`.midi` in Create Simple mode (desktop web, Pro & Premier). Launched on `v6-wild`; via MCP runs on `v6.1-wild`, `v6-wild`, or `v6.1` [OFFICIAL, schema 2026-12-20], with v6.1 claiming improved MIDI conditioning ("will more closely follow your file" [OFFICIAL, vendor claim, untested]).
- **Prompting**: state note-following strictness ("Use the notes and chord progressions exactly as they appear in the MIDI file" vs "take the top line motif from your MIDI file and develop it into new ideas"), name instruments ("The file tells Suno what to play; the prompt tells it what to play it on"), and describe feel beyond genre.
- **Examples**: "Arrange this MIDI for a full orchestra, with strings, brass, woodwinds and percussion." · "Transform this MIDI into a gospel choir with piano accompaniment." · "Transform this MIDI into a string quartet. Use the notes and chord progressions exactly as they appear in the MIDI file."
- **MCP** (since 2026-11-06): `midi-upload-create` + `midi_upload_id` on `audio-create` (`S6 upload`; 44_MCP_SONGS::§9; verified first-hand Pro 2026-11-07).

### Inspire & Remix Permissions
- **Inspire** [OFFICIAL, tag 4.5+; Pro per 2026-10-30 mail]: playlist of user's own songs (3–5 recommended) guides mood, tempo, and instrumentation via Custom `+Inspo` above lyrics or playlist Inspire button. No MCP tool (41_MCP_AUDIO::§4). Menu [3g].
- **Remix Permissions** [OFFICIAL]: More Actions -> Visibility & Permissions -> "Allow Remixes" (default ON after 2025-05-21; older default OFF). Remixes/covers link to the original under its timestamp and show to the original author. Remixes of others' songs are never commercial (§12).

### Writing Edit Instructions (menu [2i])
1. Name target exactly ("the second chorus", "the line 'we rise above the storm'").
2. State what changes (performer, arrangement, word, instrument).
3. State what must survive ("keep the verses, tempo and key").
4. One change per request; check the WHOLE track afterward ([COMMUNITY]: bleed outside target region is untested publicly).

### Joins and Seams (Extend, Medleys, Genre Shifts)
Collected 2026-11-05; untested on v6 — say "not tested on v6 — listen to the seam":
1. **No ending tags before a seam** [COMMUNITY, pre-v6]: end pre-seam parts on a verse, chorus, or instrumental — omit `[Outro]`, `[End]`, `[Fade Out]`, `[Silence]`, `[Stop]`; only the final part ends.
2. **Extend inside active music** [COMMUNITY]: place extend point on a phrase end, bar line, or drum fill before any tail/fade (after a tail yields silence + a second song). Never extend from silence; if faded, Crop before the tail first [OFFICIAL].
3. **Start playing, not opening** [UNVERIFIED, inference]: begin continuation lyrics with the next section, never `[Intro]`.
4. **One take first** [OFFICIAL length · COMMUNITY route]: a single v6 generation reaches 8 minutes (v6.1 max unpublished), fitting multi-genre section maps in one take with no seam; chain extensions only if one take over-blends genres.
5. **Bridge genre shifts** [COMMUNITY practice, untested on Suno]: use one seam device (drum fill, riser, sustained pad), keep one anchor (tempo, key, motif, singer), and repeat identical BPM/key in Style (request, not lock).
6. **Repair seams in place** [OFFICIAL tools]: Replace Section across the boundary (a few seconds each side) and drag boundary, or click editor `+` between sections to add a bridge. Cut silent gaps via editor **Remove** or Studio delete-time (`Cmd/Ctrl+Shift+Backspace`) [OFFICIAL] — inner fade-out + fade-in creates a dip [UNVERIFIED, inference].
7. **Join once at the end** [OFFICIAL]: run Get Whole Song on the last extension only, check total length, and audition every seam +/-10–20 s.
- Outside Suno: 60_POSTPROD::§6. Sources: help 6141505, 3166529, 3271873, 2409601, 13680385, 13924929; r/SunoAI `1sak5lb`, `1s9unun` (2026-04-03 snapshot); `howtopromptsuno.com`.

### References, Lyrics Fidelity & Sounds
- **References** [OFFICIAL]: Simple mode combines Suno songs, playlists, audio uploads, images, and video with text guidance (`https://suno.com/blog/introducing-v6`). Count/length caps NOT PUBLISHED; [COMMUNITY, single-source guess]: <=5 images, 1 video <=~4 min, <=5 audio refs. Voice-memo hook [COMMUNITY]: describe backing in text + "The uploaded audio is the chorus melody. Keep that melody exactly."
- **Simple mode & verbatim lyrics** [COMMUNITY]: Simple mode may expand supplied lyrics; use Custom mode's Lyrics field for exact words. Even there, v6 (`v6-wild` most) may paraphrase, loop the last chorus line, or drop a final verse — run the **one-line test** (plant "the ferry leaves at seven, forty late" and verify in both takes).
- **Sample length** [COMMUNITY, one guide]: <=~15 s loops as-is; 30–60 s gives best re-arrangement room; >~60 s fragments.
- **Sounds & Sample** [OFFICIAL]: **Sample** (2026-01-20) reuses any Suno audio via Remix/Edit. **Suno Sounds** (2026-01-27; Pro/Premier at launch; runs on v6; experimental/beta, help ed. 2026-09-09): Create -> Simple / Advanced / Sounds -> **Type** (**One Shot** = short SFX; **Loop** = seamless clip/bed, may include full musical arrangements), **BPM**, **Key** (2 samples/run). Keep prompts concise ("Wind howling strong"). Understood sound words: `whoosh`, `glitch`, `rumble`, `crash`, `bark`, `kick drum`, `ambiance`. If "coffee shop ambiance" yields lofi music, name components ("background chatter and clinking cups ambiance"). State duration in text ("5 second long sound of..."). `sounds-create`: `<sound word + source + 1–2 qualities>` · loop on/off · tempo · key (MCP takes no length field; 41_MCP_AUDIO::§3, inference).

## §9 · SUNO STUDIO 2.0 — menu [13b]

[OFFICIAL] A DAW in the browser since 2026-08-13: web only, **Premier and Platinum**, not Pro. Open it from a song: Edit -> Open in Studio. SunoForge cannot press its buttons: it writes the request, the user pastes it into the chat bar.

| Wanted | What Studio does | A request to paste |
|---|---|---|
| a part of the song as MIDI | right-click the clip -> Split Stems (§10), then MIDI from that stem; Studio charges credits for it, through the connector `S6 #id midi` is free for a stem | no request, two clicks |
| a new part as MIDI | writes MIDI parts, imports, records and edits them | "Write a bass line in MIDI under the verse, roots only" |
| a second take | makes alternate takes of the selected section | "Give me two more takes of the chorus vocal" |
| effects, balance | effects on every track (sidechain compression and convolution reverb included), automation over time | "Put a high-pass filter up to 82 Hz on every EQ in the project" · "Bring all of the tracks down by 3dB" |
| a new part | generates an instrument or a voice; wavetable synth; play from a MIDI controller or the computer keys | "Add a warm pad under the bridge" |

The requests for effects and balance are Suno's own wording (blog, 2026-10-29); the others are examples, untested.
- The chat bar knows the track in focus, the selection and the tempo: select first, then ask. An unclear request gets a question back; Cmd+Z undoes a chat edit [OFFICIAL, help ed. 2026-08-13].
- Export: whole song, a time range, multitrack. Downloads from Studio are outside the monthly limit [OFFICIAL].
- The same song prompt works: fix the mix in Studio, not in the prompt. Below Premier: `13a` stems and a DAW (60_POSTPROD::§7), or `S12 replace`.

## §10 · STEM SEPARATION — three modes

[OFFICIAL] Overhauled 2026-06-11. Library: More Actions -> Get Stems -> pick split -> Extract. Studio: right-click clip -> Split Stems. Free plan: no stem separation [OFFICIAL].

| Mode | Output & Use Case | Tiers | Cost & Notes |
|---|---|---|---|
| **Auto Split** | Up to 12 stems (full band for DAW) | Pro, Premier, Platinum | 50 credits/extraction (= 5 generations at 10 credits; help 13925185, 13924481) [OFFICIAL] |
| **Split from Mix** | 1 target stem + 1 complement (quick vocal/inst split) | Pro, Premier, Platinum | 10 credits/stem = 20 credits total for both (help 12702337, 13925185) [OFFICIAL] |
| **Advanced Split** | Choose from ~100 instruments (clean single instrument) | Premier, Platinum | 10 credits/stem (help 13925185) [OFFICIAL]; complement billing ambiguous in help 12702337. "Regenerates vs filters" is v3 wording [UNVERIFIED] |

- **Downloads & absent instruments** [OFFICIAL]: all stems of a song count as that 1 song's download. Requesting an absent instrument "may still use credits" without yielding a usable stem (help 12702337).
- **MCP** (since 2026-11-06, `13a` / legacy `15p`): `audio-stems-create` offers `two` (vocals + instrumental, 2 takes = 4 stems, 10 credits) or `twelve` (2 takes x 12 = 24 stems, 50 credits); Split from Mix and Advanced Split unavailable [first-hand, Pro, 2026-11-07; 44_MCP_SONGS::§9]. Song/stem MIDI (`audio-midi`, `S6 ... midi`) requires Studio (Premier/Platinum; refused on Pro first-hand), free on Get Stems stems [OFFICIAL]. External tools: 60_POSTPROD.

## §12 · PLANS — what each one unlocks

[OFFICIAL] Plan tiers and features (subscription prices omitted by policy):

- **FREE**: `v6-mini` only · daily credits (pricing page says 50/day [OFFICIAL]; one test account showed 100/month [first-hand, 2026-10-29]) · shared queue (4 concurrent) · audio uploads <=8 min · no stems · no add-on credits · NO monthly downloads · NO commercial rights · Remix (extend, cover, adjust speed) & Co-write · Voices ("to try" per 2026-08-07 note; locked per 2026-10-28 table) · Speech (beta) · Suno MCP (beta, 41_MCP_AUDIO::§4).
- **PRO**: `v6`, `v6-wild`, `v6.1`, `v6.1-wild` · monthly credits · 20 downloads/month · commercial rights · Auto Split & Split from Mix · own Voice · Custom Models · audio uploads <=30 min · priority queue (10 concurrent) · purchasable extra credits & downloads · early access · Shareable Workspaces.
- **PREMIER**: all Pro features · **Suno Studio 2.0** · 60 downloads/month (unlimited inside Studio) · **Advanced Split** (Premier/Platinum per pricing & help 12702337/13925185; 2026-10-31 Pro email mention was promo) · add vocals/instrumentals to existing songs · larger monthly credits · shareable Custom Models.
- **PLATINUM** (2026-11-17, web-only purchase [OFFICIAL, help.suno.com]): all Premier features + monthly Visual Credits + largest monthly Song credits & downloads (120 downloads/month [OFFICIAL per report]; press cites 15,000 Song + 20,000 Visual credits [COMMUNITY]).
- **Notes**: Pro, Premier, and Platinum all include commercial rights, priority generation, and early access [OFFICIAL, 2026-11-17] (older "How do I get more credits?" page omits Platinum — stale). Bought top-up credits never expire while subscribed [OFFICIAL].

### Downloads & Commercial Rights (since 2026-09-03)
[OFFICIAL, help 13614785 & `https://suno.com/terms-of-service`]:
- **Caps**: Free = up to 7 lifetime personal/non-commercial trial downloads for pre-2026-09-03 accounts (newer accounts "may occasionally receive trial downloads"; quote verified 2026-11-04, not re-found officially 2026-12-17) · Pro = 20/mo · Premier = 60/mo (unlimited from Studio) · Platinum = 120/mo [OFFICIAL per report].
- **Formats & counting**: Web exports M4A, MP3, WAV, lyric-video MP4, stems, MIDI [first-hand, Pro, 2026-11-04]; MCP gives MP3 and WAV only. Lyric-video MP4 rendered a Cyrillic title as `"NO GLYPH"` boxes in one export while body lyrics rendered fine — inspect title zoomed in or use Latin characters [first-hand, 2026-11-04]. 1 song = 1 download across all formats/stems; re-downloads free; unused downloads do not roll over; extra downloads purchasable; caps apply retroactively to pre-Sept-3 songs (all remain playable/shareable on Suno).
- **Rights follow the PAID DOWNLOAD, not generation** [OFFICIAL]: *"You may not commercially exploit Output that has not been downloaded by you through an approved channel."*
  - Unsubscribed/Free songs (and remixes of your **own** songs) become commercial once downloaded with a **paid download credit** [OFFICIAL] — older "upgrading later doesn't grant rights" advice is obsolete.
  - Free trial downloads are personal/non-commercial. Remixes of **other people's** songs are non-commercial on every plan (61_LEGAL::§2).
  - Whether MCP downloads count as an "approved channel" is unstated (41_MCP_AUDIO::§4) — download release masters in Suno web/app. Full rules: 61_LEGAL.

## §15 · SPEECH (beta) — voice and music in one take

[OFFICIAL] Launched 2026-10-01 for all tiers (web, iOS, Android): generates spoken narration and soundtrack together in one take via Create -> **Speech** tab (separate from Songs/model picker).

- **Fields** [COMMUNITY, UI reviews 2026-10-02/03; first-hand 2026-10-28]:
  - **Simple**: one-line idea; Suno writes script, voice, and music.
  - **Advanced**: **Script** (exact spoken words) · **Tone** (delivery, tone, pacing, mood, setting + underscore brief) · **Vocal Gender** (Male / Female) · **Background music** (On / Off) · **Variety** (5 steps: `"Exact style"` to `"Unreasonably varied"`).
- **Rules & quirks**:
  - Use **Advanced** whenever exact words matter (numbers, names, brands, facts); for dry narration set Background music **Off** and Variety to **"Exact style"**.
  - Single voice per take; bracket tags/speaker labels undocumented; no word-level timing or pause control. Web UI lacked own Voice in Oct 2026, though MCP `speech-create` has `voice_id` [OFFICIAL, schema 2026-11-04, untested].
  - [OFFICIAL, launch post]: dramatic pauses can run long and accents may wander mid-read.
  - **NOT PUBLISHED** [UNVERIFIED]: language list (non-English scripts worked verbatim via MCP [first-hand, 41_MCP_AUDIO::§3]; Japanese reported [COMMUNITY]), max duration (~8 min per CPO press quote 2026-10-02 [COMMUNITY]; MCP allows 15–360 s, 41_MCP_AUDIO::§3), credit cost (10 credits/2 takes on MCP [first-hand, 2026-11-04] and web [COMMUNITY]), and separate rights terms (default to paid-download rule, §12; downloads count against monthly cap [COMMUNITY]).

## §17 · SHARING — workspaces, shared models, albums

- **Shareable Workspaces** [OFFICIAL, 2026-10-15, web; Pro & Premier]: invite-only shared team song library; remixes made inside stay inside. Credit spender and song ownership NOT PUBLISHED.
- **Shareable Custom Models** [OFFICIAL, 2026-10-15, web; Premier only, Platinum unstated]: share a Custom Model with up to 10 collaborators ("now with double the inputs"; exact track count unstated; help page still says "private").
- **Albums** [OFFICIAL, 2026-10-05, web/iOS/Android]: LP/EP of your own songs (or converted playlist). Publishing an album publishes all unpublished tracks inside, notifies followers, and opens them to remixes unless "Allow Remixes" is off (§7). Changes no rights.

## §18 · VISUALS — images, clips, Sequences and Visual Credits

[OFFICIAL] Launched 2026-11-17 (web, iOS, Android; verified 2026-12-20). Uses **Visual Credits**, separate from Song credits (`account-upgrade` does not sell Visual Credits; prices omitted).

- **Capabilities** [OFFICIAL, Visuals help & MCP schemas 2026-12-20]:
  - **Images**: `1:1`, `9:16`, `16:9`; <=4 reference images; assignable as song cover art (`S16`).
  - **Video clips**: Lip Sync, start/end keyframes, <=9 reference images, `+ Character` consistency (Characters = video images, NOT vocal Voices/Personas).
  - **Sequences** (in **Visuals Editor**, NOT Studio): shot-by-shot music videos over a song with burned-in lyrics and free keyframe animatic export (`S18`).
  - **Models**: web help names **H3 Move** (self-hosted MiniMax H3 base, no data shared with MiniMax; Fast 480p & Standard 720p). MCP `visuals-models` [first-hand, 2026-12-20] also lists **HappyWan** (480p/720p/1080p), **Seedance 2.5**, and **Kling 4.5** (no song input).
  - **Credits & MCP**: anyone can buy non-expiring Visual Credits; Platinum includes monthly Visual Credits; Pro/Premier got a limited-time grant [OFFICIAL] (Pro showed 300 [first-hand, 2026-12-21]). On MCP (`S16`–`S18`), ALWAYS run `dry_run: true` before spending.
  - **NOT PUBLISHED**: standalone export formats and commercial terms for Visuals videos — never promise commercial rights on Visuals outputs (61_LEGAL::§2).
- **Suno Spin Interactive Mixer** [first-hand, mobile, 2026-12-21]: steers live playback via pill bubbles (Genres, Instruments, Tempo, Vocals: Auto/Instrumental/Female/Male/Duet/Choir + Language + Delivery & Tone sliders) and a 2D Atmosphere XY pad (Dark <-> Bright x Calm <-> Energetic: Cozy, Romantic, Anxious, Euphoric). Catalogues (21 Genre families, 10 Lyric Theme groups, 12 Instrument families): 22_GENRES::§4, 21_INSTRUMENTS::§3.

## §19 · SCRIPTS FOR SUNO SPEECH — menu [14]

Method for Speech (beta) (§15; block format: 02_PROTOCOLS::§6). Spoken sections inside a sung song stay a Song using `[Spoken word]` (12_LYRICS::§8); use Speech only for end-to-end spoken pieces.

### The Script (written for the ear)
- Short sentences, one idea per line (long sentences sound flat).
- Punctuation is the only pause control: comma = breath, period = beat, new paragraph = longer rest.
- Write numbers, dates, abbreviations, and unusual names phonetically ("twenty twenty-six", "three to five p.m.").
- No brackets, tags, speaker names, or stage directions — the model may read them aloud.
- One voice per take; build dialogues from separate takes joined in post.
- Format user text without rewriting (01_ENTRY::§7, rule 9a): split long sentences into lines only with consent.

### The Tone (casting + music brief)
State speaker age, timbre, energy · explicit accent ("neutral American", "soft Irish" — counters drift [OFFICIAL]) · pace/emotion arc start to end · setting · music genre, instruments, low level under voice, and swell points:

```
Tone: a warm, unhurried woman in her fifties, neutral British accent held steady
throughout, telling a bedtime story to a child who is nearly asleep; she slows down
and softens toward the end. Beneath her, a gentle solo piano in A major, very quiet,
leaving room for every word.
```

### Settings, Length & Language
- **Settings**: Background music **Off** (clean narration) · Variety = **"Exact style"** · **Vocal Gender** stated explicitly.
- **Length & language**: press cites ~8 min max (§15), but keep takes to 30–60 s (~45–100 words; 70–75 words filled 45 s on MCP, 41_MCP_AUDIO::§3) and join them [COMMUNITY]. Write Script in target language; test unverified languages with one short take first.
