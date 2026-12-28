---
file_id: 30_SUNO_CORE
version: "5.1.0"
layer: data
role: adapter
description: >
  Suno core generation mechanics as of 2026-12-21: version matrix v6/v6.1 (§1), Style field (§2), Exclude Styles (§3), Max Mode/Variety/Duration (§4), Voices (§5), Custom Models (§6), Sliders (§8), Lyrics Editor (§11), and Myths (§14). Editing, Studio, Stems, Plans, Speech, MCP, and Visuals/Spin live in 31_SUNO_STUDIO.md.
valid_as_of: "2026-12-21"
expires: "verify Suno specs after 2027-02"
scope: suno_v6 · suno_v6_1 · fields · exclude · max_mode · variety · duration · voices · custom_models · sliders · myths
depends_on: [01_ENTRY, 10_STYLE, 12_LYRICS]
used_by: [SKILL, 01_ENTRY, 10_STYLE, 12_LYRICS, 13_DIAGNOSE, 31_SUNO_STUDIO]
authority: "SINGLE SOURCE OF TRUTH FOR SUNO CORE GENERATION SPECIFICATIONS"
updated: "2026-12-21"
---

# 🟠 SUNOFORGE v5.1.0 — SUNO CORE (MODELS, FIELDS & CONTROLS)
# DATA layer · <=40 KB module · companion: 31_SUNO_STUDIO.md · valid 2026-12-21

> 📌 Editing/Remixing (`31_SUNO_STUDIO::§7`), Studio 2.0 (`31_SUNO_STUDIO::§9`), Stems (`31_SUNO_STUDIO::§10`), Plans (`31_SUNO_STUDIO::§12`), Shipped (`31_SUNO_STUDIO::§13`), Speech (`31_SUNO_STUDIO::§15, §19`), Sharing (`31_SUNO_STUDIO::§17`), and Visuals/Spin (`31_SUNO_STUDIO::§18`) live in `31_SUNO_STUDIO.md`; MCP/API overview lives in `41_MCP_AUDIO::§4`.

## §1 · VERSION MATRIX

Quotes in this section are Suno's, from the v6 announcement
https://suno.com/blog/introducing-v6 and the v6 FAQ https://help.suno.com/en/articles/13924481

[OFFICIAL] Released 2026-09-09 as "a new generation of music models developed with
our industry partners, including Warner Music Group, BMG and Believe".

─── v6 — THIS SYSTEM'S DEFAULT ─── Pro, Premier and Platinum
  "our flagship model… reliable, precise and consistently delivers polished music
  across every genre and style. When you know what you want, v6 helps you get there."
  Help center: "Suno's latest model. Recommended for most songs."

─── v6-wild ─── Pro, Premier and Platinum
  "built for exploration… less predictable and more varied, producing unexpected,
  textured and ambitious results. It gives you new ideas to riff on, build from or
  bring back into v6 for further refinement."
  The CEO, to the press: if you are looking for a specific thing, v6-wild "may not be
  the right thing for you" [COMMUNITY: press interview].

─── v6.1 ─── Pro, Premier and Platinum [OFFICIAL] released 2026-12-14
  "v6.1 and v6.1-wild, based on your feedback — now available on all paid plans!"
  Cost: "10 credits for two songs. Adding images or video as inspiration costs more,
  and the optional Max Mode uses more credits" (no official Max Mode multiplier).
  v6 models remain available in the model picker; no v6/v6-wild retirement announced;
  no v6.1-mini announced. Default model in SunoForge stays v6 (independent benchmarks
  comparing v6 vs v6.1 have not been published [COMMUNITY: The Next Web]).
  STATED CHANGES [OFFICIAL, vendor claim, untested — Suno blog & help, 2026-12-14]:
  - Crisper vocals and clearer/stronger instruments; addresses v6 feedback on
    "muffled audio and fidelity degradation in longer songs" (use as first move on Pro+).
  - "Words across languages are pronounced more accurately and clearly."
  - "Hold quality better from the first second to the last" (Suno acknowledges v6
    "some songs drifted from your prompt and picked up errors toward the end").
  - "Less stem bleed"; "improved MIDI conditioning" ("will more closely follow your file").
  - "Listens better to longer, more detailed prompts, especially if prompting for a
    specific part of a song"; recommends `[bracket]` production cues ("will adhere better
    than any model before") and "better duets" ("two voices pick up where they are supposed to").
  NOT PUBLISHED for v6.1: maximum track length (do NOT assume 8 min without confirmation),
  character limits, or compatibility with Voices / Custom Models / Speech / Sounds /
  covers / extends / mashups (when using a Voice or Custom Model, offer v6 first unless
  testing v6.1).
  Unverified community tip [COMMUNITY, asserted]: write the full Style line for v6.1;
  two or three strong descriptors for v6.1-wild.

─── v6.1-wild ─── Pro, Premier and Platinum [OFFICIAL] released 2026-12-14
  "More varied melodies every time you create"; "better for fringe genres: your punk song
  will have gritty vocals" [OFFICIAL, vendor claim, untested]. Same rule as v6-wild:
  explore on wild, refine on base.

─── v6-mini ─── every plan, including Free
  "our fastest and free version of our premium v6 models"; "A faster, lighter version
  of v6. Good for quick iterations."

─── CUSTOM MODELS ─── Pro, Premier and Platinum (sharing: Premier; Platinum sharing not stated)
  Listed in the same picker: "Models trained on your own music." Powered by v6 (§6).

  WHERE: the model picker, top-right corner of the Create form. The choice stays set
  until you change it. [OFFICIAL]
  The picker shows a "Pro" badge on v6 and v6-wild [COMMUNITY + first-hand].
  The help article on current models was reworded after these quotes were taken
  (re-checked 2026-10-28); the facts above still hold, the wording may differ.

─── SPEECH (beta) ─── opened "to everyone" on web & mobile since 2026-10-01 ("every plan" wording not re-found 2026-12)
  Not a picker entry: a separate Speech tab in Create, next to Songs. Voice and music
  in one generation — 31_SUNO_STUDIO::§15.

─── EVERYTHING BEFORE v6 IS RETIRED ─── [OFFICIAL]
  "All models prior to v6 have been retired, but your songs will still be in your
  library and remain unchanged. You will still be able to listen to, share, remaster
  and cover songs made with old models."
  "You can continue working on songs made with older models, but any new iterations
  will be made with our latest models."

  That covers v5.5, v5, v4.5-all, v4.5+ and everything older. The free tier moved
  from v4.5-all to v6-mini.

  ⚠️ A guide, preset or saved prompt that names v5.5, v5 or v4.5 is describing a
  model you can no longer select. The prompt text may still work; the version label
  does not. Repair: 14_REPAIR::§3.

─── LENGTH ─── [OFFICIAL]
  "up to 8 minutes of music in a single generation across v6, v6-wild, and v6-mini."
  For v6.1 / v6.1-wild: maximum length is NOT PUBLISHED on v6.1 pages (MCP `duration`: 15–360 s).
  Longer still: Extend continues a song from its end.

─── ONE GENERATION = TWO SONGS ─── [OFFICIAL]
  v6 and v6.1: "10 credits for two songs." Adding images or video as inspiration costs more,
  and optional Max Mode uses more credits (no official multiplier; 2x on v6 [COMMUNITY + first-hand]).

─── HOW v6 WANTS TO BE ADDRESSED ─── [OFFICIAL]
  "v6 understands more of the language and building blocks musicians use, from
  vocals, instrumentation and structure to mood, references and the overall feel of
  a song… Describe what you want and v6 figures out how to get there."
  In Simple mode "you don't need to know which tool to reach for (like Cover, Remix,
  Extend)… The model figures out the workflow if you want it to."
  Suno also says v6 was designed "to support all the ways you have liked creating
  with past models" and links a tutorial on reproducing old-model results.

─── MOBILE APP PICKER (first-hand 2026-12-21, Pro) ───
  Model dropdown lists: `v6.1 · Pro` (pre-selected in app), `v6.1-wild · Pro`, `v6 · Pro`,
  `v6-wild · Pro`, `v6-mini` (Free). Top mode selector offers 4 modes: Simple Song, Custom
  (Advanced) Song, Visuals, and Speech. SunoForge keeps `v6` as safe cross-surface default
  and recommends `v6.1` when a user wants cleaner vocals/tracks or reports muffled v6 takes.

## §2 · THE STYLE FIELD — limits, weighting, and the myth

WHAT IS ACTUALLY KNOWN:

  [OFFICIAL]   Suno publishes no numeric character limit for Style or Lyrics.

  [OFFICIAL, MCP schema 2026-11-04]  Style ≤1,000 characters · Lyrics ≤5,000 · Exclude
               Styles ≤1,000 · the Simple-mode description ≤3,000 · a Speech script
               ≤5,000 (41_MCP_AUDIO::§1). The web form matched these on v5.5 and v6
               [COMMUNITY].

  [COMMUNITY]  Measurable influence fades well before the hard limit. Pre-v6 testing
               put the practical ceiling near 300–400 characters; nobody has re-run
               that on v6.

  [UNVERIFIED] "Attention collapses after 200 characters." No controlled test ever
               supported a cliff there — and for v6.1 Suno explicitly claims the opposite
               ("listens better to longer, more detailed prompts" [OFFICIAL, vendor claim, untested]).

LONG OR SHORT ON v6?
  [OFFICIAL]  Suno's direction is natural language: describe the song the way a
              musician would; complex, multi-part instructions are welcome.
  [OFFICIAL, vendor claim, untested] For v6.1 Suno states it "listens better to longer,
              more detailed prompts, especially if prompting for a specific part of a song"
              (i.e. section-level `[bracket]` production cues in Lyrics, not bloated Style walls).
  [COMMUNITY, tested (weak, n=1)] On the same lyrics, a musician brief (instrument roles,
              ~100 BPM, vocal, Exclude) beat a comma tag list that yielded generic pop.
  [COMMUNITY] One tester (~150 v6 songs; Suno sponsored his v6 video and gave early
              access; affiliate links; promotes his own Suno guide and bundle) found a
              detailed style "wasn't clearly better than a four-word one" on the same
              lyrics. Moe Lueker, 2026-09-19 · `https://moelueker.com/blog/suno-v6-guide`
  [COMMUNITY] Another guide recommends per-instrument, per-section sentences and
              "say everything twice" — once in Style, once in the matching section
              label.
  [COMMUNITY] Users quoted on launch: v6 "wants to be directed exactly what to do,
              with little deviation"; others: "Your old prompts won't work."
  None of this is a controlled test. WHAT HOLDS EVERYWHERE: decisions beat
  adjectives, and the first words carry the most weight.

### PRACTICAL SHAPE
  genre + era · mood in 1–2 words · 3–4 instruments · vocal gender and character ·
  production signature · parameters as prose (BPM, key, space)

  ⚠️ Those are slot names, not syntax. The whole thing is one plain sentence, as in
  the example. Bracketed `parameter: value` forms are not read (12_LYRICS::§1).

  Example (instrument roles, not a flat tag list):
    mid-90s Seattle grunge, weary and defiant, detuned electric guitar carrying the riff,
    heavy bass locked to punchy live drums, male baritone with a gravelly worn delivery,
    analog tape saturation, wide stereo field, 92 BPM, D minor

  ⚠️ If the Style text was engineered with care, set Variety to 0 — otherwise v6 may
  rewrite it before generating (§4).

## §3 · EXCLUDE STYLES — the negative field

[OFFICIAL, 2024] A dedicated field for styles, instruments or vocal traits to keep
out. Excluded items show with a leading minus: `-piano`. Launched for Pro and Premier
as an early-access beta; Suno asked for likes and dislikes to improve it.
[COMMUNITY, HookGenius v6 guide, updated 2026-10-22, one account] After generation
Suno renders the Exclude Styles list back into the style view, after the Style text,
each item with a leading minus, in the order entered; the Style text itself is stored
untouched (an exact byte-for-byte prefix). The minus is display, not syntax: negatives
go in Exclude Styles. Whether a "-term" typed into Style does anything has not been
tested. Source: `https://hookgenius.app/learn/suno-v6-guide/`
[COMMUNITY, v6] Present in the v6 More Options panel. Current plan gating on v6 is
not stated anywhere official.

[COMMUNITY, v6] Early v6 users call it "far more necessary than previous versions":
asking v6 in the prompt text to remove humming produced more humming; the Exclude
field is the place for it.

WHAT IT IS GOOD AT:
  - removing an instrument the genre would otherwise drag in
  - suppressing a production aesthetic ("polished pop production", "auto-tune")
  - keeping an era out of a period piece

VOCAL GENDER [OFFICIAL, help "Can I choose the gender of the singer in my song?",
ed. 2026-09-09]: Custom mode → Advanced Options → Vocal Gender, Male or Female;
optionally a voice word in Style ("gritty", "soft"; e.g. "blues rock with gritty male
vocal" plus Male). Simple mode: "male" or "female" in the description ("A 90's
alternative song with female vocals"). On v6 the panel is called More Options
[COMMUNITY, v6]. The selector is "the most reliable control anyone has found"
[COMMUNITY]; the help page does not compare it with anything.
HISTORY ONLY [UNVERIFIED, checked 2026-11-05]: the 2024 tip "[female vocals]" in Lyrics
plus "male vocals" in Exclude Styles is not in Suno's current gender article (help
10153473, ed. 2026-09-09) or Exclude article (help 3161921, ed. 2025-12-19). Earlier
wording of either page could not be retrieved; this file cites no source for the 2024
tip (source verified 2026-12-20: Suno release notes 2024-09-19 "Exclude Styles" — [OFFICIAL, pre-v6];
not re-tested on v6/v6.1). Absence from current pages does not show the pairing stopped working.

### HOW TO WRITE IT
  8–12 items, musical vocabulary, not engineering jargon.
  Specific beats generic: "polished pop production" outperforms "pop".

  GOOD: EDM, auto-tune, overproduced, electronic drums, heavy bass, crowd noise
  WEAK: brick-wall compression, dithering, sidechain   ← engineering terms
  WEAK: bad sound, weird, cheap                        ← not musical categories

READY LISTS BY TARGET GENRE:
  Lo-fi / chill      EDM, aggressive, auto-tune, heavy drums, screaming, bright,
                     overproduced, trap bass
  Rock / metal       synth pop, smooth jazz, gentle, lo-fi, whisper vocals,
                     acoustic, mellow, electronic
  Pop / radio        death metal, noise, lo-fi, experimental, drone, harsh,
                     distorted vocals, dissonant
  Jazz               EDM, distorted guitars, auto-tune, screaming, trap, 808,
                     blast beats, overproduced
  Hip-hop / trap     orchestral, acoustic guitar, country, folk, operatic,
                     jazz scat, classical
  Cinematic / epic   lo-fi, bedroom recording, punk, garage, raw, minimal,
                     muffled, thin
  Country            EDM, synthwave, death metal, auto-tune, robotic,
                     electronic drums, dubstep
  Ambient / sleep    drums, vocals, loud, aggressive, fast, energetic, distorted,
                     bass-heavy
  Folk / acoustic    EDM, synthesizers, distortion, electronic drums, auto-tune,
                     stadium reverb, trap hi-hats
  Gospel             lo-fi, whisper, minimal, cold, robotic, distorted, sparse
  Intro humming fix  humming, vocalise, wordless vocals   (v6 launch complaint)

NEGATIVES IN THE STYLE FIELD (as opposed to the Exclude field):
  [COMMUNITY] Weak and sometimes counterproductive on every Suno generation to date.
  Naming a concept can summon it. Keep at most one or two, each right after a strong
  positive statement.

## §4 · MAX MODE, VARIETY AND DURATION — the v6 controls

─── MAX MODE ─── [OFFICIAL] since 2026-09-09 · quote: Suno's v6 FAQ, https://help.suno.com/en/articles/13924481
  "Max Mode is an option you can turn on for any generation when you want v6 to
  spend more on getting it right. It costs more credits and it's best for: songs
  longer than two minutes, covers where you want the result to stay close to the
  original, transferring the style of one song onto another, and keeping vocals and
  style consistent through the whole track. For quick ideas and shorter songs,
  standard mode is all you need."

  COST: "more credits" [OFFICIAL]. The tooltip, captured from the interface, reads
  "Uses more compute to maximize consistency throughout the song. Costs 2x credits per
  song." [COMMUNITY: UI capture]. Through the MCP the same 2x: 20 credits for a generation
  of two takes instead of 10 [first-hand, Pro, 2026-11-04; 41_MCP_AUDIO::§3]. Whether it
  is offered on v6-mini or on Free is not documented [UNVERIFIED].

  LATE-SONG DEGRADATION, MEASURED [COMMUNITY, one user, 2026-09-20]: on standard mode a
  dense 3:32 track lost dynamic range minute by minute — peak-to-RMS about 3.0–4.6 dB
  in the first minute, 2.5–2.9 in the second, 1.9–2.3 after 2:00, while loudness rose;
  1:10 versions of the same song showed none of it. Others report "muffled after ~2:30"
  and say Max Mode reduces the effect without removing it [COMMUNITY].

  WHEN THE SYSTEM RECOMMENDS IT (SUNO_MAX_MODE = "suggest"):
    ✅ target length over two minutes
    ✅ a cover that must stay close to the original
    ✅ moving one song's style onto another
    ✅ a track for release, where the vocal must hold from first line to last
    ❌ sketches, drafts, anything you will regenerate anyway

  ⚠️ NOT THE SAME THING AS THE "MAX MODE" TAGS. `[Is_MAX_MODE: MAX]`,
  `(MAX)(MAX)(MAX)(MAX)` and friends are community folklore from the v4 era — text in
  the prompt that no controlled test ever connected to quality (§14). Suno's toggle
  is a control in the interface. The tags do not switch it on, and Suno has never
  linked the two. Strip the tags; use the toggle.

  [COMMUNITY, listening observation, n=5, MasterForge 2026-09]: without Max Mode v6 held
  together ~1 min then drifted; with Max Mode drift was smaller than v5.5 on 4 of 5 tracks
  (a listening observation, not a controlled measurement). For v6.1, Suno also claims
  whole-track consistency without Max Mode [OFFICIAL, vendor claim, untested].

─── VARIETY ─── [OFFICIAL] since 2026-09-09 · quote: Suno's v6 FAQ, https://help.suno.com/en/articles/13924481
  "The Variety slider is designed to introduce variety in your outputs by adjusting
  and updating your style prompts. If you'd like to retain full control of your style
  tags, reduce the Variety slider to 0."

  In plain words: above zero, v6 may rewrite your Style text before it generates —
  differently for each take. [COMMUNITY] Observed on camera: Style rewritten at the
  higher settings.

  STEPS [OFFICIAL, MCP schema 2026-11-05; UI labels COMMUNITY; not found in public web docs]:
  0 Off "Exact style" → 1 Normal "Balanced variety" → 2 High "Distinct styles" →
  3 Extra "Bold exploration" → 4 Max "Unreasonably varied". Default reported as Normal
  on v6/v6-mini, Off on v6-wild; the web form showed Off on 2026-12-24 [first-hand, Pro] —
  look before sending. For v6.1, Suno's product page repeats the same rule
  [OFFICIAL, verified 2026-12-20]: "set it to 0 for full control or raise it to explore"
  — extend the Variety 0 rule to v6.1 (untested on v6.1).

  RULE FOR THIS SYSTEM:
    Engineered Style (recipes, clones, client briefs)  → Variety 0
    Loose idea, happy to be surprised                  → default
    Exploring directions                               → High, or switch to v6-wild

  This is the best-supported v6-specific prompting rule there is: the vendor states
  it. When a user says "Suno ignored my style", check Variety first.

  MEASURED [COMMUNITY, HookGenius, updated 2026-10-22, 27 renders × 2 takes]: with
  Variety Off the stored Style matched the pasted text in 52 of 54 takes; with Normal
  it was rewritten in every one of 30 takes. Lyrics, title and the Exclude list were
  kept as written at every setting — Variety touches Style only.
  Source: `https://hookgenius.app/learn/suno-v6-guide/` (published 2026-09-09, updated
  2026-10-22); HookGenius sells an app and a paid guide.

### DURATION
  [OFFICIAL] Added 2026-07-20 for v5.5 on the web, in the Create form.
  [COMMUNITY, v6] Present on v6: Auto, or Custom from 10 seconds to 6 minutes in
  5-second steps, with 3:00 as the reported default. Custom at the 6:00 end often stops
  early or trails silence. Mobile availability not documented.
  [OFFICIAL] A single generation can reach 8 minutes. [COMMUNITY] Beyond the
  slider's range, length comes from the amount of lyrics, and past 8 minutes from
  Extend.

  BEHAVIOR [COMMUNITY]:
  - The value is a TARGET, not a guarantee. Long settings often undershoot; give
    enough lyrics to fill it
  - If the audio has not resolved by the target, it can cut abruptly
  - On Auto, v6 tends to come back longer than v5.5 did
  - A widely repeated tip for v6: under about three and a half minutes holds up
    better; for longer pieces, generate the back half separately with Extend — or
    use Max Mode, which Suno aims at exactly this

  PRACTICAL PAIRING:
    Set duration AND give the lyrics to fill it. A 5-minute target with two verses
    produces padding, instrumental drift, or an early cut.
    Rough guide: ~1 minute of song ≈ one verse + one chorus at moderate tempo.

  RELATIONSHIP TO EXTEND: complementary. Duration shapes the first generation;
  Extend adds material to a finished track.

  HISTORY: a 2026-07 first-hand measurement reached 7:59 on the old free model in one
  generation. The claim that the free tier caps near two minutes had no source then
  and has none now.

## §5 · VOICES — your own voice

[OFFICIAL] Introduced 2026-03-26. Personas became Voices; "Style Personas are still
available within the Voices menu".

WHO: the plan page lists "Record, upload, and create with your own voice" under Pro
and Premier. Since 2026-08-07 Voices is on iOS and Android and "Now available to try
on free plans. Do more on paid plans." [OFFICIAL, https://suno.com/release-notes]. The plan comparison table seen on
2026-10-28 shows Voices locked on Free — Suno's own pages disagree; check in the app.
18+ only; not offered in every country, and the list is not published [OFFICIAL].
The Voices page now markets it as cloning your voice and suggests recording in the
style you want to sing; others can cover or remix shared songs that use your Voice
[OFFICIAL]. Through the Suno MCP: "Use your own Suno Voice on any track you create
from your AI" (41_MCP_AUDIO::§4). In the web Speech UI, Voice is not offered [COMMUNITY]; the MCP
`speech-create` schema accepts `voice_id` [OFFICIAL, schema], untested whether it works.

THREE WAYS IN [OFFICIAL]: a voice from a song in your library · record in real time
· upload a file.

INPUT LENGTH [OFFICIAL, help "Voices", ed. 2026-05-01, pre-v6]: "15 seconds up to
4 minutes"; you pick the best 2 minutes.
  [OFFICIAL, Suno blog, 2026-06-05, pre-v6] record as long as you can: "Aim for at
  least a minute if you can" (the upload stops at 4 min and Suno uses the best 2).
  Use a quiet room, not an echoing bathroom or hallway. No flawless studio take
  needed. Try several genres and tempos to find where the voice works.
  [UNVERIFIED] 90–120 seconds of varied singing gives the best result (no source found).

AUDIO [OFFICIAL]: acapella with a decent microphone in a neutral room works best.
Backing music is accepted — Suno runs stem extraction to isolate the vocal.

VERIFICATION [OFFICIAL]: "Suno will display a short phrase for you to read aloud.
This spoken recording is compared against your uploaded singing recording to confirm
they are from the same person."
CHECKBOX [OFFICIAL]: you "affirm that you have the rights to use this voice".
TERMS: own voice only — the clause and the training licence: 61_LEGAL::§3.
Training: every upload falls under the general content licence in the terms, which
covers improving Suno's models — see 61_LEGAL::§3.

ON v6:
  [OFFICIAL] "If you use Voices, Custom Models, or My Taste, make sure you're on a
  compatible model." The Voices help page still names v5.5 as required — it predates
  v6 and is out of date.
  [COMMUNITY] Existing voices get an "Upgrade Voice to v6" action; the menu shows
  "Voice (new)" and "Style Voice (legacy)"; Voices do not apply to instrumentals.

PRIVACY: only the creator can generate with their voice [OFFICIAL, Voices FAQ,
ed. 2026-03-26, pre-v6].

COST: no separate price published. Assume normal generation credits.

WORKING WITH VOICES:
  - Draft with stock vocals, switch to your Voice for the final take
  - Audio Influence decides how much of your voice survives; if the result does not
    sound like you, raise it [OFFICIAL, Voices FAQ troubleshooting, ed. 2026-03-26;
    how-to, ed. 2026-05-01: "up fairly high"; pre-v6]
  - Suno says "clone"; in practice expect your character, not your double
  - Give the model range: sing high and low, loud and soft, in the source clip
  - Duets with a saved Voice [COMMUNITY, tested]: a saved Voice paired with a second
    same-gender voice on v6 collapsed into one voice — use strong register/gender contrast
    or test on v6.1.
  - Note: compatibility of Voices on v6.1 is NOT PUBLISHED; offer v6 first unless testing.

## §6 · CUSTOM MODELS — train on your catalog

[OFFICIAL] Pro, Premier and Platinum. Upload "as few as six songs" (bulk upload available);
"up to three models"; "about 2-5 minutes" to train; the model appears in the picker.
Sharing: since 2026-10-15 Premier can share a model with up to 10 collaborators, "now
with double the inputs" (31_SUNO_STUDIO::§17; deleted models can no longer generate; Platinum sharing
not stated) [OFFICIAL]. Custom Models help still says "Fine-tune v6"; whether Custom
Models run on v6.1 and who owns Custom Model output is NOT PUBLISHED. Through MCP,
generating ON an existing Custom Model is now supported (`custom_model_id`, `S21`);
training one stays on suno.com.
[OFFICIAL] "You must own the rights to all of the songs you upload." Enforced by
terms, not by a technical check — the responsibility is yours.
[OFFICIAL] Since v6: "Any custom models you've created will automatically get
upgraded so that v6 powers your model moving forward." (v6 FAQ,
https://help.suno.com/en/articles/13924481) Songs made with the old model
stay as they were.
[COMMUNITY] The upload screen suggests "24+ songs for best results". Creating a model
costs credits.
[UNVERIFIED] What happens to a model after a copyright complaint is not documented.

[COMMUNITY] 6 is the floor, not the target. Stylistic consistency matters more than
count — a catalog spanning six genres teaches the model to average them.

STRATEGIES:
  "Band" model        6+ tracks by one project → its arrangement habits
  "Beat" model        6+ lo-fi or trap instrumentals → consistent groove and mix
  "Score" model       6+ cinematic pieces → a reusable soundtrack generator
  "Client" model      a client's catalog, with written permission → on-brand music
  Switch models per task rather than building one model for everything.

WHAT IT TRANSFERS: arrangement habits, harmonic tendencies, production texture,
instrument choices. Not lyrics, not melody, not a specific singer.

## §8 · SLIDERS

  Weirdness          Safe → Chaos; "50% is the 'normal' expected result"
                     [OFFICIAL, help "Creative Sliders", ed. 2025-06-03, pre-v6]
  Style Influence    how close you stay to the Style input, Loose → Strong
                     [OFFICIAL, same page]
  Audio Influence    a third slider that appears only with an audio source: an
                     Audio Upload [OFFICIAL, same page] or a Voice ("have the Audio
                     Influence slider up fairly high" [OFFICIAL, help "Voices",
                     ed. 2026-05-01, pre-v6]). Suno does not say it applies to
                     covers or remixes (observed present on a v6.1-wild cover [COMMUNITY]).
  Vocal Gender       [COMMUNITY] the most reliable vocal-gender control available.
  Variety            v6 / v6.1 — see §4.

  Reported v6 defaults 50 / 50 / 25 (Weirdness · Style Influence · Audio Influence):
  [UNVERIFIED], no source found 2026-11-05. "50% = normal" describes how the slider
  behaves; it is not a stated default.

⚠️ The tables below come from the v4.5–v5.5 era [COMMUNITY]. No one has tested them
on v6. Use them as a starting point and adjust by ear.

[COMMUNITY, v6, one tester, Moe Lueker, 2026-09-19 · https://moelueker.com/blog/suno-v6-guide]
Weirdness 30–50 for detailed prompts; above 50 and under 90 for exploring ("past that
you start hearing weird artifacts"); Style Influence around 40 for generic prompts,
around 65 for precise ones (the values he used: 40 and 65).
[COMMUNITY, v6, not on that page] One user fixed muffled vocals on v6-wild with
Weirdness ~20 and Style Influence ~80.

BY GOAL:
  Authentic genre recreation    Weirdness 20–35% · Style Influence 90–100%
  Balanced creative fusion      Weirdness 40–50% · Style Influence 70–85%
  Wild experiment               Weirdness 70%+   · Style Influence 40–60%  (or v6-wild)
  Faithful remix                Weirdness 20–30% · Style Influence 90%+
  Transformative remix          Weirdness 50%+   · Style Influence 60–75%

BY GENRE:
  Rock / metal        Weirdness 40–60% · Style 70–85%  low weirdness = clean guitars
  Electronic / EDM    Weirdness 50–80% · Style 50–70%  tolerates chaos well
  Jazz / classical    Weirdness 30–50% · Style 75–95%  accuracy is the point
  Lo-fi / hip-hop     Weirdness 45–65% · Style 65–80%  groove needs some slack
  Vocal-forward       Weirdness 40–50% · Style 80–95%  protects vocal quality
  Instrumental        Weirdness 35–55% · Style 80–90%  clarity over surprise
  Pop / radio         Weirdness 20–35% · Style 85–95%  predictability is the goal
  Trap / rap          Weirdness 35–55% · Style 70–85%
  Country             Weirdness 25–40% · Style 85–95%  genre fidelity is critical
  Cinematic / epic    Weirdness 30–50% · Style 80–90%  controlled drama
  Ambient / drone     Weirdness 30–55% · Style 75–90%
  Metalcore / extreme Weirdness 45–65% · Style 70–85%  [COMMUNITY, v6] v6 is reported
                                                       weakest on metal — try v6-wild
  Drum & bass         [COMMUNITY, v6] reported weak on v6 — try v6-wild
  Gospel / choir      Weirdness 25–45% · Style 85–95%  arrangement must stay legible
  Folk / singer-songwriter  Weirdness 25–45% · Style 80–95%

FOR EXTEND: lower weirdness than the base track, around 45–55% [COMMUNITY, pre-v6].
High weirdness during extension is a common cause of sudden genre shifts.

## §11 · LYRICS EDITOR

[OFFICIAL] Rebuilt 2026-07-09, web:
  Lyricist                 lock in a writing voice and reuse it across songs
  Natural language editing ask for changes in plain words
  Variations and References rhyme and reference suggestions
  Song structure labels    "Add labels like "Verse" and "Outro"… tell Suno how you
                           want the song to flow" — you place them
  Autosave · Full screen editor

The plan table also lists "Co-write with Suno", "Inspire" and "Magic Song
Descriptions" as creation features [OFFICIAL].

WHAT THIS CHANGES FOR PROMPTING:
  Two paths coexist and a prompt system must support both:
  - web with the editor → lyrics plus labels placed with the editor's label tool
  - mobile, pasting, automation, exact control → supply lyrics already marked up
  12_LYRICS::§2 covers both.

## §14 · MYTHS — kept here so they stop circulating

These appear in guides, in previous SunoForge editions, and in forum advice.
None survived checking. Listed so the system can recognize and repair them.

  "MAX MODE tags unlock hidden quality"
  [UNVERIFIED] Controlled comparison (Jan 2026) found no hidden mode behind
  [Is_MAX_MODE: MAX] or (MAX)(MAX)(MAX)(MAX). Originates from a single Reddit post.
  ⚠️ Suno's REAL Max Mode (2026-09-09) is a toggle in the interface (§4). It shares
  the name and nothing else. Typing MAX into the prompt does not switch it on.

  "Style attention dies after 200 characters"
  [UNVERIFIED] No test shows a cliff there. Influence fades gradually.

  "Parametric tags control the mix"
  [UNVERIFIED] [Reverb: 30%], [BPM: 120], [eq: scooped] were never parsed.
  On v6, typing "weirdness 20%" into Style "does not move anything" [COMMUNITY].

  "Pipe stacking is deprecated and causes artifacts"
  [UNVERIFIED] Never documented as deprecated, never reproduced. One uncontrolled v6
  generation used `[Bridge | Female — Whispered…]` [COMMUNITY, n=1] — dispute unresolved.

  "Tracks drift to generic pop after two minutes"
  [UNVERIFIED] as a fixed two-minute clock — HOWEVER, late-song drift on v6 IS acknowledged
  by Suno ("some songs drifted from your prompt and picked up errors toward the end", blog
  2026-12-14 [OFFICIAL]). Cure: try v6.1 on Pro+ [OFFICIAL, vendor claim, untested] or Max Mode.

  "There is a paid Basic plan"
  [COMMUNITY] No paid "Basic" tier on pricing pages (some ToS summaries call Free "Free (Basic)",
  and `sounds-create` schema mentions "Free or Basic").

  "Suno MCP has 32 tools"
  [COMMUNITY] Outdated snapshot from morning of 2026-11-04; connector grew to 41 (Nov) and
  67 tools, 63 of them for SunoForge to work with (Dec 2026). Always trust the live session list.

  "v5/v5.5 has 88% prompt adherence"
  [UNVERIFIED] No such metric was ever published.

  "Studio comes with Pro"
  [OFFICIAL — corrected] Studio is on Premier and Platinum only (not Pro), in 1.2 and in 2.0.

  "The free tier caps songs at about two minutes"
  [OFFICIAL — corrected] v6-mini, like the rest of v6, generates up to 8 minutes.

  "My Suno songs are commercial because I made them while subscribed"
  [OFFICIAL — corrected since 2026-09-03] Rights follow the download on a paid plan.

  "A song made on Free can never become commercial"
  [OFFICIAL — corrected, help center, October 2026] A paid download credit can make
  it eligible (31_SUNO_STUDIO::§12).

  "Suno has no official API, so it cannot be driven from an AI assistant"
  [OFFICIAL — corrected 2026-10-28] The Suno MCP (beta, 41_MCP_AUDIO::§4) and the Suno API portal.
  Tool names from third-party "Suno MCP" servers are not Suno's.

  "Variety changes my lyrics"
  [COMMUNITY — measured] It rewrites Style only (§4).

// ═══════════════════════════════════════════════════════════════
// END OF 30_SUNO_CORE.md · SunoForge v5.1.0
// Snapshot date 2026-12-21 · Companion: 31_SUNO_STUDIO.md
// ═══════════════════════════════════════════════════════════════
