---
file_id: 31_SUNO_STUDIO
version: "5.1.0"
layer: data
role: adapter
description: >
  Suno editing & references (§7), Suno Studio 2.0 (§9), stem separation (§10), plans & downloads (§12), release timeline (§13), Suno Speech (§15, §19), sharing (§17), and Visuals & Spin (§18) (MCP & API overview lives in 41_MCP_AUDIO::§4) as of 2026-12-21.
valid_as_of: "2026-12-21"
expires: "verify Suno plans, Studio and Visuals after 2027-02"
scope: suno_editing · studio_2 · stems · plans · downloads · speech · mcp_overview · sharing · visuals · spin
depends_on: [30_SUNO_CORE]
used_by: [SKILL, 01_ENTRY, 60_POSTPROD, 61_LEGAL, 41_MCP_AUDIO]
authority: "SINGLE SOURCE OF TRUTH FOR SUNO EDITING, STUDIO, PLANS, SPEECH AND VISUALS"
updated: "2026-12-21"
---

# 🎛️ SUNOFORGE v5.1.0 — SUNO STUDIO, PLANS, SPEECH & VISUALS
# DATA layer · companion to 30_SUNO_CORE.md · valid 2026-12-21

> 📌 Core Suno models, Style/Exclude fields, Max Mode, Variety, Voices, Custom Models, and Sliders live in `30_SUNO_CORE.md`.

## §7 · EDITING, REMIXING AND REFERENCES ON v6

[OFFICIAL] What v6 added, in Suno's own examples (https://suno.com/blog/introducing-v6):

| Capability | Suno's example |
|---|---|
| Edit one section in plain language, keep the rest | "Change the chorus so it's sung by a gospel choir" |
| Update a single lyric without rebuilding the song | "Change the lyric from 'love' to 'light'" |
| Mashup from several sources in one request | "Take the vocals from x, drums from y, and add new lyrics about losing control, make it 80s synthwave" |
| Sample, isolate and build a beat in one workflow | "Sample the riff at 0:45, isolate the guitar, build a beat around it" |
| Start from a vibe or a mix of inspirations | "Make a song that feels like midnight on a rooftop" |
| Start from text, audio, images and video | "Make a song based on this image, this audio and my journal entry" |

The help center groups the classic tools under "Remix & Edit — Extend, Cover, Replace
Section, and more, all powered by v6" [OFFICIAL]. The plan table lists Remix (extend,
cover, adjust speed), Basic editing (crop, fade), Advanced editing (replace or add
section), Add vocals, Add instrumental [OFFICIAL].

A mashup takes exactly two songs [OFFICIAL, the MCP schema; first-hand, 41_MCP_AUDIO::§3].

SONG EDITOR [OFFICIAL, help center, 2025–2026]: Replace Section is for Pro, Premier and Platinum —
highlight a region, edit its lyrics in the box, Recreate Section → two versions to choose
from, then a new full song tagged "Section" and "Full Song". A replacement may carry an
optional hint in plain words ("make this section sound dreamier"); Quick Replace and
Quick Extend skip the hint; alternatives collect in the Edits Library; the transition is
moved by dragging the boundary on the waveform. EDIT LYRICS (NEW 2026-12-07, Web) [OFFICIAL, release notes, verified 2026-12-20]: a
separate editing process made specifically for changing words in an existing song —
"Choose Edit Lyrics and Suno makes a new version of your song that sings your updated
lyrics", "designed to keep your original melody, vocals and arrangement" (saved as a new
version; opened from the song's three-dots menu or Remix/Edit dropdown; no region
selection needed). For fixing a lyric line on the web, **Edit Lyrics is now the first
route** and Replace Section the second. Plans, credit cost, word limits and prompting
rules for Edit Lyrics are NOT PUBLISHED; no dedicated MCP tool yet (MCP still routes
song audio edits through `reference_audio_ids` = Replace Section). Crop trims only the beginning or end; Remaster: the paragraph
below. Suno's mail of 2026-10-31 lists Replace Section, Split from Mix and
Remaster for Pro. Menu [2i], [6g].
  [first-hand, suno.com, Pro, 2026-11-05]: one Replace Section run cost 4 credits for its two
  versions. Get Whole Song on a song that was itself built from a replacement gave 4:38
  instead of 6:05 — replace on the original chain, never on a replacement, and take the
  whole song once, at the end. If the editor hangs, say
  so and give the manual steps.

REMASTER [OFFICIAL, help center, ed. 2026-09-09]: keeps the core structure, lyrics and
arrangement; works on sound quality, the mix and balance of instruments and vocals, sonic
texture, vocal clarity and pronunciation. Controls: a model selector and Variation
strength — Subtle (very close to the original; only small acoustic and production details
change), Normal (default; same duration and style, slight variation in musical details),
High (more noticeable differences, possibly in musical elements and vocals). Suno's advice:
Subtle "if you already like the track but want a slightly cleaner mix, smoother balance, or
clearer pronunciation". Not for changing lyrics or drastically altering the style — that is
Cover, "designed for significant transformations". The page places it in the Create menu;
first-hand it sits in the song menu's Edit list (below). Credit cost not published.

THE SONG MENU [first-hand, suno.com, Pro, 2026-12-24, two readings: the same twelve entries at desktop, narrow and phone width and on a right click] — Remix: Cover · Reuse prompt · Mashup · Sample this song · Use as inspiration (Pro) · Voice (Pro). Edit: Edit lyrics · Extend · Crop · Remove section · Reverse · Adjust speed · Find a collaborator · Fade in · Fade out · Replace section · Get stems · Remaster (the last five Pro) · Open in Studio (new) · Open in Editor (Pro). Publish. Share: on a desktop a window with eleven targets, Copy link and Embed among them. Create visual (new): Cover art · Video clip. Download: a window with M4A · MP3 · WAV · MP4 video, a row "Stems & MIDI", the button "Unlock & Download" and the downloads left with their refresh date. Manage: Song details · Allow remixes · Allow comments · Pin to profile · Move to workspace. Add to queue · Add to playlist · Song radio. Report · Move to trash. The phone app [COMMUNITY, one screenshot] has a sheet from below: playlist, like and share on top, then details and download · queue and Spin · reuse, remix, remaster, create a voice · radio · report · delete, and a wide Publish. The Create form that day: tabs Songs · Speech · Sounds · Visuals; Simple | Advanced; a model picker; "+ Audio" (Upload · Browse · Record), "+ Voice", "+ Inspo" (a playlist, not a song); More options, folded: Exclude styles · Vocal Gender · Duration Custom/Auto ("10 seconds to 6 minutes") · Max Mode ("Costs 2x credits per song") · Weirdness · Style Influence · Variety (Off by default) · Personalize (only with Variety on) · Song Title · Save to (a workspace). On 2026-11-04: Create, Simple mode: a description plus "+" for lyrics, styles (new or saved), a
playlist (Inspiration), an image, a video, MIDI, audio (browse, upload, record) and a Voice
(use one, add new). Which of these the MCP reaches: 41_MCP_AUDIO::§4.

MIDI AS A CREATE INPUT [OFFICIAL, help "Using MIDI files in Create", ed. 2026-11-04 ·
https://help.suno.com/en/articles/14594177 ; blog "Start Songs with MIDI", 2026-11-04 ·
https://suno.com/blog/MIDI-in-create]: a .mid or .midi file added in Create, Simple mode;
desktop web, Pro and Premier (help). At launch it ran on v6-wild; through MCP it now runs on `v6.1-wild`, `v6-wild` or `v6.1`
[OFFICIAL, schema 2026-12-20], and for v6.1 Suno claims improved MIDI conditioning
("will more closely follow your file" [OFFICIAL, vendor claim, untested]). The prompt says how closely to follow the file: "Use the notes and chord
progressions exactly as they appear in the MIDI file", or "take the top line motif from your
MIDI file and develop it into new ideas" (blog). Name the instruments — "The file tells Suno
what to play; the prompt tells it what to play it on" — and describe the feel, not just the
genre (help). Suno's example prompts (blog): "Arrange this MIDI for a full orchestra, with
strings, brass, woodwinds and percussion." · "Transform this MIDI into a gospel choir with
piano accompaniment." · "Transform this MIDI into a string quartet. Use the notes and chord
progressions exactly as they appear in the MIDI file." MCP: since 2026-11-06 `midi-upload-create` and
`midi_upload_id` on `audio-create` (`S6 upload`; 44_MCP_SONGS::§9) — a song from an original score was made
first-hand on Pro, 2026-11-07.

INSPIRE [OFFICIAL, help center "Inspire", tag 4.5+]: a playlist of the user's own songs
guides a new one — Custom mode, "+Inspo" above the lyrics box, or the Inspire button on a
playlist; Suno analyses mood, tempo and instrumentation and applies them to the new
lyrics and style. Suno's advice: short playlists of 3–5 songs. Mail of 2026-10-30: "Inspire,
now in your plan" (Pro). No MCP tool reaches it (41_MCP_AUDIO::§4). Menu [3g].

NOT PUBLISHED: how long a replaced section may be on v6 (in 2024 it was 10–30 seconds),
what each edit costs.
  [COMMUNITY, user measurements 2026-09, repeated by third-party guides 2026-11] Replace
  Section: 4 credits for a selection under about 29.5 seconds, 10 credits from 29.5 seconds;
  Extend costs a full generation. The 2024 release note set the selection at 10–30 seconds
  [OFFICIAL, old models]; no v6 limit is published — the app shows the price before the click. Fixing one word or one short phrase in place is therefore
  cheaper than regenerating a song whose mix you like.

REMIX PERMISSIONS [OFFICIAL]: More Actions → Visibility & Permissions → "Allow
Remixes". On by default for songs made after 2025-05-21 (older songs default off). A
remix or cover links back to the original under its timestamp, and the original's
author sees every remix. Remixes of other people's songs are never commercial (§12).

HOW TO WRITE AN EDIT INSTRUCTION (method; menu 2i):
  1. Name the target exactly — "the second chorus", "the line 'we rise above the storm'"
  2. Say what changes — performer, arrangement, a word, an instrument
  3. Say what must survive — "keep the verses, tempo and key"
  4. One change per request; listen to the WHOLE track after it
  [COMMUNITY] Whether a chorus-only edit or a one-word swap bleeds into the rest of the
  song has not been tested publicly. Check before you rely on it.

JOINS AND SEAMS — a song built from parts (extend, a medley, two genres). Collected
2026-11-05; no source tested them on v6, so say "not tested on v6 — listen to the seam".
  1. No ending before a seam [COMMUNITY, pre-v6]: a part that will be extended ends on a
     verse, chorus or instrumental section — no [Outro], [End], [Fade Out], [Silence] or
     [Stop]; such tags "might trigger the end of the song". Only the last part ends.
  2. Extend from inside the music [COMMUNITY]: the point sits on a phrase end, a bar line
     or a drum fill before any tail or fade; a point after the tail gave "the same song,
     then a little bit of silence, then another song". Never extend from silence: if the
     take already fades, Crop it to just before the tail (Crop trims the start or the end
     only [OFFICIAL]) or set the point earlier, then extend.
  3. The new part starts playing, not opening [UNVERIFIED, inference]: its lyrics begin
     with the section that follows, never with [Intro].
  4. One take first [OFFICIAL length · COMMUNITY route]: a single v6 generation reaches 8
     minutes, so two genre families can be one take with a section map (genre and
     instruments in each section label) and no seam at all; chain extensions only when
     one take blends the genres too much.
  5. A genre change gets a bridge [COMMUNITY practice, untested on Suno]: one device at the
     seam (drum fill, riser, sustained pad) and one thing kept (tempo, key, motif or
     singer); the same BPM and key in every part's Style — a request, not a lock.
  6. A bad seam is repaired in place [OFFICIAL tools]: Replace Section across the boundary,
     a few seconds each side, pick the better version, drag the boundary; or the editor's
     "+" between two sections adds a bridge. A silent gap is cut, not faded around: the
     editor's Remove, or Studio's delete time (Cmd/Ctrl+Shift+Backspace) [OFFICIAL]; a
     fade-out plus a fade-in at an inner seam is itself the dip [UNVERIFIED, inference].
  7. Join once, at the end [OFFICIAL]: Get Whole Song on the last extension only; then
     listen to every seam ±10–20 s and check the total length (the first-hand note above).
  Outside Suno (a DAW, Audacity): 60_POSTPROD::§6 JOINING TWO PARTS.
  Sources: help.suno.com/en/articles/6141505 (Song Editor), 3166529 (Crop), 3271873
  (Replace Section), 2409601 (Get Whole Song), 13680385 (Studio shortcuts), 13924929
  (v6 length); r/SunoAI threads 1sak5lb and 1s9unun (pre-v6, read 2026-11-05 from a
  snapshot of 2026-04-03); howtopromptsuno.com (undated).

REFERENCES [OFFICIAL]: in Simple mode one prompt can reference "Suno songs, playlists,
audio uploads, images and video" together with detailed guidance. v6 "can understand
the feeling behind a reference and use it as the starting point for something
original" (https://suno.com/blog/introducing-v6). Limits on the number and length of references are not published.
  [COMMUNITY] Reported limits: up to 5 images, 1 video up to about 4 minutes, up to 5
  audio references — a single source, treat as a guess.
  [COMMUNITY] A voice-memo hook: describe everything except the hook in the text and
  say "The uploaded audio is the chorus melody. Keep that melody exactly."

⚠️ SIMPLE MODE AND YOUR LYRICS [COMMUNITY]: Simple mode has been seen expanding
supplied lyrics instead of singing them verbatim. When the words must stay exactly as
written, use the full form with the Lyrics field.
  Even there, v6 — v6-wild most of all — sometimes paraphrases a line, loops the last
  chorus line or drops a final verse [COMMUNITY]. The "one-line test": plant one odd,
  checkable line ("the ferry leaves at seven, forty late") and listen for it in both
  takes before trusting the rest.

SAMPLE LENGTH [COMMUNITY, one guide]: up to ~15 s tends to be looped as is; 30–60 s
gives the most room for re-arrangement; past ~60 s results fragment.

### SOUNDS AND SAMPLES
  [OFFICIAL] Sounds (2026-01-27): one-shot samples and loops from scratch, as a Create
  mode; Pro or Premier at launch. "Suno Sounds" now runs on v6.
  [OFFICIAL] Sample (2026-01-20): any sound in Suno can be used as a sample via the
  Remix/Edit menu.
  [OFFICIAL, help "Suno Sounds", ed. 2026-09-09; "a new, experimental feature", "in beta"]
  HOW TO PROMPT SOUNDS: Create → Simple / Advanced / Sounds. Type (One Shot = a single,
  short sound; Loop = a seamless repeating clip), BPM, Key; two samples a run. Specific and
  concise beats a sentence: "Wind howling strong", not "the sound of a lot of wind outside
  during a storm". Sound words Suno says are understood well: whoosh, glitch, rumble, crash,
  bark, kick drum, ambiance. One Shot for pure sound effects; Loop for musical elements or
  background beds — loops may include full musical arrangements. If "coffee shop ambiance"
  gives lofi music, name the parts: "background chatter and clinking cups ambiance". A
  sound too short or too long: state the duration ("5 second long sound of…").
  Blank for sounds-create: ⟨sound word + source + one or two qualities⟩ · loop on/off ·
  tempo · key; length only through the wording of the description — the MCP takes no
  length (41_MCP_AUDIO::§3; an inference, not Suno's advice).

## §9 · SUNO STUDIO 2.0

[OFFICIAL] "Studio 2.0 is here", 2026-08-13 — a total overhaul of the browser-based
DAW. **Premier and Platinum.** Web.

─── SUNO BRIDGE (beta) ─── [OFFICIAL, Suno blog 2026-11-13]
  "Suno Bridge: Your DAW, Suno-powered." Announced on Suno's blog (footer link "Bridge
  (beta)", no release-notes entry). Plan gates and full feature details not yet verified.

─── WHAT STUDIO 2.0 HAS ───
  MIDI               import, record and edit MIDI on the timeline; play with a MIDI
                     controller or the typing keyboard
  Chat bar           generate instruments and vocals, create new plugins and synth
                     presets, ask for help; aware of BPM and able to undo prompt
                     edits (2026-09-02); creates new audio stems from a MIDI clip and
                     renames clips on request (2026-09-17)
                     How it behaves [OFFICIAL, help 13670721, ed. 2026-08-13, pre-v6]:
                     beta; two surfaces, the floating Magic Bar and a docked left panel
                     (the 1 key toggles); requests are grounded in the focused track,
                     the selection and the tempo; an ambiguous request gets a
                     clarifying poll; every chat edit undoes with Cmd+Z; history kept
                     per project (clearable in settings); composes MIDI parts,
                     generates alternate audio takes for a selected section, builds
                     custom effect plugins offered as "Add to track". Plan and credit
                     cost are not stated on that page.
  Session chores     [OFFICIAL, blog "Meet Chat", 2026-10-29; a how-to, not stated as
                     new]: "Rename each track according to the clip name" · "Bring
                     all of the tracks down by 3dB" · "Add the Compressor and EQ
                     effect to each track" · "Put a high-pass filter up to 82 Hz on
                     every EQ in the project" · creative options and feedback on
                     request.
  Audio effects      including sidechain compression and convolution reverb, or
                     designed through the chat bar
  Wavetable synth    basses, leads, pads, chords; presets designed through the chat bar
  Musical typing     play MIDI parts from the keyboard, with arpeggiator and chord mode
  Automation         effect parameters that change over time
  Stems              right-click a clip → Split Stems (§10)
  Downloads          from Studio, without the monthly download limit [OFFICIAL]
  2026-10-08         better downbeat detection for new clips (a cappella included),
                     clip time-stretch by shift-click-drag, exponential and
                     logarithmic fade curves, pop-out windows for synth, typing
                     keyboard and plugins [OFFICIAL]
  Plan page wording  "now with MIDI, effects, automation, and design-your-own-plugins"
                     (2026-10-28) [OFFICIAL]

  Carried from 1.1/1.2 (not re-listed by Suno for 2.0, assume present) [UNVERIFIED]:
  6-band Track EQ with presets, Loop Recording, Context Window, Cover on stems,
  Remove FX, Warp Markers, Alternates (take lanes), time signatures beyond 4/4.

REQUESTS TO PASTE into the chat bar (menu [13b]; select the track or the passage first):
  a part already there as MIDI   no request: right-click the clip → Split Stems, then MIDI from that stem
  a new part as MIDI             "Write a bass line in MIDI under the verse, roots only"
  a second take                  "Give me two more takes of the chorus vocal"
  effects, balance               the Session chores lines above; those are Suno's words; the two requests above are untested [UNVERIFIED]

EXPORT: full song, a selected time range, multitrack; MIDI from stems costs credits
[OFFICIAL].

WHAT IT CHANGES ABOUT PROMPTING: less. Studio moves fixes downstream. Prompt for the
performance; repair the mix in Studio. What goes to a DAW, and how: 60_POSTPROD.

## §10 · STEM SEPARATION — three modes

[OFFICIAL] Overhauled 2026-06-11. From the library: More Actions → Get Stems → pick
the split → Extract. In Studio: right-click the clip → Split Stems.

  Auto Split        "up to 12 stems" — the classic full split
                    Pro, Premier and Platinum · the expensive one: 50 credits an extraction
                    [OFFICIAL, help 13925185, ed. 2026-09-09] — five generations' worth
                    at 10 credits each (v6 FAQ, help 13924481)

  Split from Mix    "a single instrument or vocal, plus a complement track"
                    Pro, Premier and Platinum · 10 credits a stem, and the complement is the
                    second stem: "20 credits total for both stems created" [OFFICIAL,
                    help "Advanced Stem Separation" 12702337, ed. 2026-06-12, pre-v6;
                    help 13925185, ed. 2026-09-09: "10 credits per stem"]

  Advanced Split    choose from "nearly 100 instruments" — "Choose exactly what to
                    extract". Suno says the overhaul made stems "cleaner, crisper,
                    free from artifacts" across the tool [OFFICIAL]; that the top
                    mode regenerates rather than filters is v3 wording [UNVERIFIED]
                    **Premier and Platinum** (help 13925185 predates Platinum and names Premier) · 10 credits a stem [OFFICIAL, help 13925185,
                    ed. 2026-09-09]. Whether a complement is billed too is unclear:
                    the 2026-06-12 page's sentence for this mode is ambiguous

  Free: no stem separation [OFFICIAL].
  Downloads: all stems of a song count as that one song's download [OFFICIAL].
  Asking for an instrument the song does not contain "may still use credits", and
  may not give a usable stem [OFFICIAL, help 12702337, ed. 2026-06-12, pre-v6].

WHEN TO USE WHICH:
  a quick vocal/instrumental split          → Split from Mix
  the full band laid out for a DAW          → Auto Split
  one clean instrument, artifacts unacceptable → Advanced Split

THROUGH THE MCP (since 2026-11-06, `13a` / legacy `15p`): `audio-stems-create` with `two` (vocals + instrumental, two takes, 4
stems, 10 credits) or `twelve` (two takes of 12 parts, 24 stems, 50 credits) — the Get Stems split; Split from Mix
and Advanced Split are not offered [first-hand, Pro, 2026-11-07; 44_MCP_SONGS::§9]. MIDI of a song or a stem
(`audio-midi`, `S6 … midi`) needs a plan with Studio (Premier or Platinum); free for a Get Stems stem [OFFICIAL; refused on Pro first-hand].

External separation tools are the fallback, not the default — 60_POSTPROD says when
leaving Suno still wins.

## §12 · PLANS — what each one unlocks

[OFFICIAL] Plan names and what they unlock. Prices are deliberately absent.

  FREE      v6-mini only · a daily credit allowance · standard features · shared
            queue (4 songs at once) · audio uploads up to 8 minutes · no stems ·
            no add-on credits · NO monthly downloads (see below) · NO COMMERCIAL
            RIGHTS · Remix (extend, cover, adjust speed) and Co-write with Suno ·
            Voices "to try" per the 2026-08-07 note, locked per the 2026-10-28 table
            · Speech (beta) · the Suno MCP (beta, 41_MCP_AUDIO::§4)

  PRO       v6, v6-wild, v6.1 and v6.1-wild · a monthly credit allowance · 20 song downloads a month
            · commercial use rights · Auto Split and Split from Mix · own voice ·
            Custom Models · audio uploads up to 30 minutes · priority queue (up to
            10 songs at once) · extra credits and downloads purchasable · early
            access to new features · Shareable Workspaces

  PREMIER   everything in Pro · Suno Studio 2.0 · 60 song downloads a month ·
            Advanced Split (not on Pro — the pricing page, help 12702337 and 13925185,
            release note 2026-06-11 [OFFICIAL, checked 2026-11-04]; Suno's mail of
            2026-10-31 to a Pro account listed it anyway — a promo, not a grant) · add new vocals or
            instrumentals to existing songs · a larger monthly credit allowance ·
            shareable Custom Models

  PLATINUM  launched 2026-11-17 (web-only purchase [OFFICIAL, verified help.suno.com]):
            everything in Premier (Studio 2.0, all v6/v6.1 models, commercial use rights,
            priority generation, early access) + monthly Visuals credits + largest monthly
            Song credits and downloads (120 downloads/month [OFFICIAL per report]; press
            reports 15,000 Song + 20,000 Visual credits [COMMUNITY]; no prices here).

  NOTE: All three paid plans (Pro, Premier, Platinum) include commercial use rights,
  priority generation and early access [OFFICIAL, help.suno.com 2026-11-17]. Suno's
  older help page "How do I get more credits?" still lists only Pro and Premier (stale).
  Free pricing page states "50 credits a day" [OFFICIAL] vs 100/month on one test account
  (2026-10-29 [first-hand]). Credits bought on top do not expire (need active subscription).

─── DOWNLOADS — since 2026-09-03 ─── [OFFICIAL] https://help.suno.com/en/articles/13614785
  Free      "Up to 7 total (lifetime) trial downloads for personal, non-commercial
            use only" — for accounts that existed before 3 September; accounts
            created later "may occasionally receive trial downloads"
  Pro       20 per month, with commercial use rights
  Premier   60 per month, with commercial use rights; unlimited from inside Studio
  Platinum  120 per month [OFFICIAL per report; help says "largest monthly downloads"], with commercial use rights
  (Free 7 lifetime trial downloads: quote from help 13614785 as of 2026-11-04; re-check —
   not re-found officially 2026-12-17, secondary sources still cite pre-Sept-3 accounts.)

  Formats in the download dialog: M4A · MP3 · WAV · video MP4 · stems and MIDI [first-hand,
  Pro, 2026-11-04]; the MCP gives MP3 and WAV only. The MP4 is a lyric video — cover, the
  lyrics in time, "made with Suno"; in one export the Cyrillic title came out as "NO GLYPH"
  placeholder boxes (on a phone they pass for a narrow font) while the lyrics showed fine —
  zoom in on the title before posting, or use a Latin title [first-hand, one export, 2026-11-04].
  One song = one download, whatever the format. Stems count as part of the song's
  download. Re-downloading the same song is free. Unused downloads do not roll over.
  More can be bought. The caps apply to every song, including ones made before
  3 September; every song stays playable and shareable on Suno.

─── THE RULE THAT CHANGED ─── [OFFICIAL] the terms: https://suno.com/terms-of-service
  Commercial rights now follow the DOWNLOAD, not the generation:
  "You may not commercially exploit Output that has not been downloaded by you
  through an approved channel." Suno: "Songs downloaded from Suno on paid plans remain
  yours to use commercially or personally."

─── SONGS MADE WITHOUT A SUBSCRIPTION ─── [OFFICIAL, help center, edit date not checked]
  "Songs made while not subscribed can now qualify by using one of your paid download
  credits." Without a paid download credit such a song is not eligible. The same
  article: original creators can make remixes of their own songs commercial the same
  way; remixes of someone else's song never qualify.

  PRACTICAL CONSEQUENCES:
  - What makes a song commercial is a download with a PAID download credit
  - A Free-plan song can become commercial later: subscribe (or buy downloads) and
    download it with a paid download credit — older advice that "upgrading later does
    not change that" is out of date
  - Free's trial downloads are personal and non-commercial
  - Remixes of other people's songs are non-commercial on every plan (61_LEGAL::§2)
  - Whether a download made through the Suno MCP is an "approved channel" is not
    stated (41_MCP_AUDIO::§4) — for a release, download in Suno itself
  Full rights picture: 61_LEGAL.

## §13 · WHAT SHIPPED — the moving parts

[OFFICIAL] Chronological:

  2026-01-20  Mashup (two songs) and Sample
  2026-01-27  Sounds — one-shots and loops from scratch
  2026-02-16  Studio 1.2
  2026-03-26  v5.5 — Voices, Custom Models, My Taste
  2026-05-13  Android Auto and CarPlay
  2026-05-14  mobile overhaul, vocal gender selector, Create memory
  2026-06-04  iOS: lyrics from Notes, audio from Voice Memos
  2026-06-11  stem separation overhaul — three modes
  2026-07-07  custom soccer anthem generator, mobile
  2026-07-09  lyrics editor rebuilt
  2026-07-15  iMessage keyboard
  2026-07-20  Duration slider (then v5.5, web)
  2026-07-31  cover art editing with text prompts
  2026-08-07  Voices on iOS and Android; Free can try Voices
  2026-08-10  new terms published, effective 2026-09-03; download limits announced
  2026-08-13  Studio 2.0
  2026-08-14  Studio shortcuts help: delete time (Cmd/Ctrl+Shift+Backspace), duplicate time, fade
              toggle; no crossfade shortcut
  2026-08-19  playlist improvements · 2026-08-20 offline playlists on mobile
  2026-09-02  Studio updates — BPM-aware chat bar, plugin copying
  2026-09-03  new terms and download caps in force
  2026-09-08  partnership with Believe and TuneCore
  2026-09-09  v6, v6-wild, v6-mini; every earlier model retired; Max Mode; Variety
  2026-09-17  Studio: better MIDI, stems from a MIDI clip
  2026-10-01  Speech (beta) — voice and music in one take; Community Guidelines and
              Safety page updated (Content Credentials, 61_LEGAL)
  2026-10-05  Albums
  2026-10-08  Studio: downbeat detection, clip stretch, fade curves, pop-out windows
  2026-10-15  Collaboration: Shareable Workspaces, shareable Custom Models
  2026-10-23  iOS 1.93: iPhone Duo, AirPlay
  2026-10-28  Suno MCP (beta) — generate from Antigravity, ChatGPT, Gemini and other
              MCP clients (41_MCP_AUDIO::§4)
  2026-10-29  Studio: Clip Settings sidebar (volume, pitch, loop, reverse, stretch), auto-stretch
              of library and uploaded clips to the project tempo, fine pitch in cents
  2026-11-04  Suno MCP schema change: clip_count gone (two takes a call), max_mode added
  2026-11-06  Suno MCP: stems, MIDI out and in, publish and remixes, song edits through
              reference_audio_ids, a caption, a 12-song player (41_MCP_AUDIO)

  2026-11-06  Daily Song Challenge (iOS, Android, all plans) [OFFICIAL]
  2026-11-13  Suno Bridge (beta) — blog announcement (§9) [OFFICIAL]
  2026-11-17  Visuals launched (web, iOS, Android; §18) + Platinum plan (web-only) +
              credits split into Song credits and Visual Credits [OFFICIAL]
  2026-11-19  Visuals FAQ updated (H3 Move, self-hosted) [OFFICIAL]; MCP "available to
              everyone" [COMMUNITY, secondary report]
  2026-12-02  "Remix the holiday classics" (40+ public-domain songs, all plans) [OFFICIAL]
  2026-12-07  Edit Lyrics (web) — lyric-only edit keeping melody/vocals/arrangement (§7) [OFFICIAL]
  2026-12-14  v6.1 and v6.1-wild on all paid plans: production cues `[ ]`, detailed
              section prompts, improved MIDI conditioning & duets (30_SUNO_CORE::§1) [OFFICIAL]
  2026-12-17  "Introducing Spin" (Create, iOS & Android app 1.101+; interactive mood/vocal/instrument mixer — §18, 21_INSTRUMENTS::§3, 22_GENRES::§4) [OFFICIAL]
  2026-12-20  Suno MCP re-read: 67 tools, 63 of them for SunoForge to work with (Visuals, Sequences, Albums,
              Custom Models, audio-costs, cover_image_id) (41_MCP_AUDIO)

  Official programmatic access now exists: the Suno MCP (41_MCP_AUDIO::§4) and the Suno API portal.

## §15 · SPEECH (beta) — voice and music in one take

[OFFICIAL] Launched 2026-10-01, opened "to everyone", web, iOS and Android: "the first
model to create a speech and its soundtrack together, in one take" — a bedtime story
over soft piano, a pep talk over stadium drums. A separate Speech tab in Create, next
to Songs; not an entry in the model picker.

WHAT YOU FILL IN [COMMUNITY: UI reviews 2026-10-02/03; matches first-hand screenshots
2026-10-28]:
  Simple     one line with the idea; Suno writes the words and picks voice and music
  Advanced   Script — the exact words to be spoken
             Tone — UI hint "Describe the delivery: tone, pacing, mood and setting";
             the music is described here too
             Vocal Gender — Male / Female
             Background music — On / Off (Off = plain narration)
             Variety — five steps, "Exact style" to "Unreasonably varied"

NOT PUBLISHED [UNVERIFIED]: supported languages (non-English scripts came back word for word
in first-hand takes through the MCP [41_MCP_AUDIO::§3]; Japanese reported [COMMUNITY]), the
maximum duration in the docs (about 8 min by the press, below), credit cost in the docs,
separate rights terms. Until Suno says otherwise the general rule applies: rights
follow a paid download (§12).
[COMMUNITY] The web form offered no own Voice for Speech in October; the MCP's speech-create
has a `voice_id` field [OFFICIAL, schema 2026-11-04], not tried yet. There is no word-level
timing and no pause control.
[OFFICIAL, launch post] "Beta really does mean beta": dramatic pauses can run long and
accents can wander mid-read.

WHAT THE FORM GATES — facts; how to write the Script and the Tone is 31_SUNO_STUDIO::§19
(menu [14]), the only copy of the method:
  - Advanced whenever the words must be exact: numbers, names, brands, facts; Simple
    writes its own script from one line
  - Clean narration: Background music Off, Variety at "Exact style"
  - Nothing documents bracket tags or speaker labels in the Script; one voice a take
  - Length: "a maximum duration of around eight minutes" — Suno's CPO to the press on
    2026-10-02 [COMMUNITY: press, not documentation]; through the MCP 15–360 s
    (41_MCP_AUDIO::§3). Languages and the price are not published; a speech generation
    cost 10 credits for two takes through the MCP [first-hand, 2026-11-04] and 10 in the
    web UI [COMMUNITY, one test, 2026-10]. Speech downloads count against the plan's
    monthly downloads [COMMUNITY].

## §17 · SHARING — workspaces, shared models, albums

[OFFICIAL] 2026-10-15, web:
  Shareable Workspaces     a song library shared with a team; "Only the people you
                           invite can access a workspace". Pro and Premier. A remix
                           made inside a workspace stays in it.
  Shareable custom models  share a Custom Model with up to 10 collaborators, "now with double
                           the inputs". Premier only (Platinum not stated). The new track count is not stated,
                           and the Custom Models help page still says "private".
  Not published: whose credits a shared workspace spends; who owns songs made there.

[OFFICIAL] Albums, 2026-10-05, web, iOS, Android: an LP or EP of your own songs only; a
playlist can become an album. Publishing an album publishes every unpublished song in
it and notifies followers — those songs turn public and open to remixes unless "Allow
Remixes" is off (§7). Albums change no rights.

## §18 · VISUALS — images, clips, Sequences and Visual Credits

[OFFICIAL] Launched 2026-11-17 (web, iOS, Android; verified suno.com release notes 2026-12-20):
"Turn any Suno song into a video clip, a lyrics video, or create a whole world for your music."
Credits split into **Song credits** and **Visual Credits** (separate balance; `account-upgrade`
does not sell Visual Credits).

  WHAT IT DOES [OFFICIAL, Suno Visuals help & MCP schemas 2026-12-20]:
  - Images (1:1, 9:16, 16:9; up to 4 reference images; can be set as song cover art via MCP `S16`)
  - Video clips with Lip Sync, start/end keyframes, up to 9 reference images, "+ Character"
    consistency (Characters are video images, NOT singing Voices/Personas)
  - **Sequences** in the **Visuals Editor** (NOT Studio): shot-by-shot music videos over a song,
    with burned-in lyrics and free keyframe animatic export (`S18`)
  - Models: web help names **H3 Move** ("based on H3 from MiniMax… self-hosted and we do not
    share data with MiniMax", Fast 480p and Standard 720p); MCP `visuals-models` (2026-12-20
    [first-hand]) also lists HappyWan (480p/720p/1080p), Seedance 2.5 and Kling 4.5 (no song input)
  - **Credits:** "Anybody can buy Visuals credits" (bought credits don't expire); Platinum includes
    monthly Visual Credits; Pro and Premier receive "a limited number of Visual credits" for a
    limited time [OFFICIAL] (no official count per plan; Pro showed 300 [first-hand, Pro, 2026-12-21];
    no `$` prices here). Through MCP, ALWAYS price with `dry_run: true` before any spend (`S16`–`S18`).
  - **NOT PUBLISHED:** commercial use terms for Visuals video outputs and standalone export formats
    — do NOT promise commercial rights on Visuals videos (61_LEGAL::§2).

─── SUNO SPIN INTERACTIVE MIXER (first-hand 2026-12-21) ───
  Mobile Spin UI lets users steer a live track via interactive pill bubbles (Genres,
  Instruments, Tempo, Vocals: Auto/Instrumental/Female/Male/Duet/Choir + Language +
  Delivery & Tone sliders) and a 2D Atmosphere XY pad (Dark ↔ Bright × Calm ↔ Energetic:
  Cozy, Romantic, Anxious, Euphoric). Full native Genre (21 families), Lyric Theme (10
  groups) and Instrument (12 families) catalogues live in 22_GENRES::§4 and 21_INSTRUMENTS::§3.

## §19 · SCRIPTS FOR SUNO SPEECH — menu [14]

Suno Speech (beta) speaks a script over music it composes in the same take. What is
known about it, and what is not: 31_SUNO_STUDIO::§15. The block format: 02_PROTOCOLS::§6. This is
the method — how to write the two fields so the take comes out right.

### THE SCRIPT — written for the ear
  - Short sentences; one idea per line. A long sentence comes out flat.
  - Punctuation is the only pause control: a comma is a breath, a full stop a beat,
    a new paragraph a longer rest. Nothing else is documented.
  - Numbers, dates, abbreviations and names written the way they are said:
    "twenty twenty-six", "three to five p.m."; an unusual name spelled phonetically.
  - No brackets, no tags, no speaker names, no stage directions — the model may read
    them aloud. Only the words to be spoken.
  - One voice per take. A dialogue is two takes, joined afterwards.
  - The user's own text is formatted, not rewritten (01_ENTRY::§7, rule 9a): split long
    sentences into lines only with their consent.

### THE TONE — a casting brief
  Who speaks: age, timbre, energy · the accent, named outright ("neutral American",
  "soft Irish") — accents are reported to drift [OFFICIAL, launch post] · pace and
  emotion, and how they change from start to end · the setting · then the music:
  genre, instruments, how loud under the voice, where it rises.

```
Tone: a warm, unhurried woman in her fifties, neutral British accent held steady
throughout, telling a bedtime story to a child who is nearly asleep; she slows down
and softens toward the end. Beneath her, a gentle solo piano in A major, very quiet,
leaving room for every word.
```

### SETTINGS
  Background music Off — clean narration · Variety at "Exact style" — the take that
  follows the brief most closely · Vocal Gender stated, not left to chance.

### LENGTH AND LANGUAGE
  Length: about 8 minutes by the press, not the docs (31_SUNO_STUDIO::§15). Keep pieces to
  30–60 seconds of speech — about 45–100 words; 70–75 words filled 45 s through the MCP
  (41_MCP_AUDIO::§3) — and join them [COMMUNITY]. The Script is written in the language to be
  spoken; no language list is published — for a new language, test one short take first.

### WHEN A SONG, NOT SPEECH
  A spoken intro, bridge or outro inside a sung song stays in the song: `[Spoken
  word]` (12_LYRICS::§8). Speech is for pieces that are speech from start to end.

// ═══════════════════════════════════════════════════════════════
// END OF 31_SUNO_STUDIO.md · SunoForge v5.1.0
// Snapshot date 2026-12-21 · Companion: 30_SUNO_CORE.md
// ═══════════════════════════════════════════════════════════════
