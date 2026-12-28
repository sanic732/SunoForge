---
file_id: 14_REPAIR
version: "5.1.0"
layer: core
role: diagnostics
description: >
  The Repair Table of dead/legacy prompt constructs (§3) and Audio/Prompt Failure Modes (§5). Companion to 13_DIAGNOSE.md.
scope: repair_table · dead_constructs · failure_modes
depends_on: [13_DIAGNOSE]
used_by: [SKILL, 13_DIAGNOSE]
authority: "SINGLE SOURCE OF TRUTH FOR PROMPT REPAIRS AND FAILURE MODES"
updated: "2026-12-21"
---

# 🔧 SUNOFORGE v5.1.0 — REPAIR TABLE & FAILURE MODES
# CORE layer · §3 Repair Table, §5 Failure Modes

> 📌 Companion to `13_DIAGNOSE.md`. Start from `13_DIAGNOSE::§0` Symptom Index, then open `14_REPAIR::§3` (dead constructs) or `14_REPAIR::§5` (failure modes).

## §3 · THE REPAIR TABLE — dead constructs

Every row: what to find, what to write instead, and what to tell the user.
This is the mechanical core of [12]. Rows 1–8 are syntax, 9–11 are
cross-platform, 12–15 are retired products, 16–19 are stale facts, 20–25 are the
v4.0 migrations (September 2026), 26–31 the v5.0 ones (October 2026). Rows are numbered for reference; new rows go at
the end.

### 1 · MAX MODE TAGS
  FIND     [Is_MAX_MODE: MAX] · [QUALITY: MAX] · [REALISM: MAX]
           [REAL_INSTRUMENTS: MAX] · (MAX)(MAX)(MAX)(MAX)
  REPLACE  delete. If the user wanted a quality signal, express it as
           description: "studio-grade recording, detailed and dynamic"
  SAY      There is no hidden quality mode behind these tags. A controlled
           comparison found no difference beyond normal variation. The tags
           read as plain descriptive words, so removing them costs nothing.
           Since 2026-09-09 Suno has a REAL Max Mode — a switch in the Create
           form, for songs over two minutes, close covers, style transfer and
           whole-track consistency. The tags do not turn it on.
  THEN     for a long track or a release, offer Max Mode in words — it goes into the
           blueprint only when the user names it, at twice the credits (30_SUNO_CORE::§4)
  MARK     tags [UNVERIFIED] · origin: a single forum post · toggle [OFFICIAL]

### 2 · THE SLASH-ASTERISK SEPARATOR
  FIND     ///*****/// as the first line of the Lyrics field
  REPLACE  nothing. Leave it.
  SAY      It does nothing, and it does no harm. Keep it if you like it.

### 3 · MIX PARAMETER TAGS
  FIND     [eq: scooped] · [eq: midrange-clear] · [compression: heavy]
           [focus: bass] · [wide stereo field] · [Sidechain] · [Reverb: 30%]
  REPLACE  the same intent as prose inside Style:
           "scooped mids, heavily compressed, wide stereo, pumping sidechain"
  SAY      Bracketed mix parameters were never parsed. The same words work
           as ordinary description — that part was always doing the work.
  MARK     [UNVERIFIED]

### 4 · MUSICAL PARAMETER TAGS
  FIND     [BPM: 120] · [Tempo: 120 BPM] · [Key: A minor]
           [Chord progression: Am - F - C - G]
  REPLACE  in Style, as prose: "120 BPM, A minor"
           for chords, inline in the lyric: "(Am) the city sleeps"
  SAY      Same as above. The inline chord form is the one that works.
  WHERE    12_LYRICS::§10

### 5 · MOOD AND ENERGY TAGS
  FIND     [Mood: Uplifting] · [Energy: High] · [Energy: Low→High]
           [Atmosphere: Cyberpunk] · [Vibe: Midnight drive]
  REPLACE  in Style: "uplifting", "builds from near-silence to full force",
           "cyberpunk night city"
  SAY      Parametric form again. The words were carrying the meaning; the
           brackets and colon were not.

### 6 · ATMOSPHERE TAGS WITH A COLON
  FIND     [Sound: Rain] · [sound:thunder] · [Sound: City ambience]
  REPLACE  section-level: [Rain] · [Thunder] · [City ambience]
           track-level: describe it in Style — "with rain under the intro"
  SAY      Drop the "Sound:" prefix. The plain bracket is a section event,
           which is what you wanted.
  WHERE    12_LYRICS::§11

### 7 · VOCAL PARAMETER TAGS
  FIND     [Vocal Style: Raspy] · [Vocal: female] · [Choir: Gospel]
           [Persona: Pop Star]
  REPLACE  [Raspy lead vocal] · [Gospel choir] — or, better, a persona
           description in Style (11_VOICES::§7)
  SAY      Delivery direction belongs in plain brackets; who is singing
           belongs in the Style field.

### 8 · GENDER NEGATIVES
  FIND     "no male vocals" · "without male voice" · "not a female singer"
           stacked gender exclusions of any kind
  REPLACE  a positive statement in Layer 4: "solo female vocalist, breathy
           soprano, intimate delivery" — plus the interface gender selector
  SAY      Gender negatives are unreliable and sometimes produce the opposite,
           because naming a voice type puts it in front of the model. The
           selector in More Options is the reliable control.
  WHERE    30_SUNO_CORE::§8 for the Vocal Gender control; §3 for Exclude Styles
  MARK     [COMMUNITY, widely reproduced]

### 9 · LYRIA STRUCTURE IN THE OLD FORMAT
  FIND     "Intro (0–15s)" · "[End - 2:15]" · "verse (15-45s)"
  REPLACE  timestamp ranges: `[0:00 - 0:15] Intro: what happens` and so on to
           the end — or section tags with arrows: `[Intro] -> [Verse 1] -> …`
  SAY      Google documents timestamps and section tags. The parenthetical form
           was our invention and it was wrong.
  MARK     [OFFICIAL] · full syntax in 50_GOOGLE_LYRIA::§4

### 10 · EXCLUDE LISTS AIMED AT LYRIA
  FIND     an exclude list or a negative-prompt block aimed at Lyria
  REPLACE  delete the list; state the wanted result positively. If one thing
           must be kept out, use Google's own shape — a positive statement and
           one short clause: "Instrumental only, no vocals."
  SAY      Lyria 4 and 3.5 have no negative-prompt field (only `lyria-002` has one).
           A list has nowhere to go.
  MARK     no field [COMMUNITY: API reviewers] · the one-clause example [OFFICIAL]

### 11 · TEMPO WITHOUT A NUMBER — rule revised in v4.0
  FIND     a tempo given only in words, on any platform
  REPLACE  keep the words, add the number: "a fast, driving pace at 140 BPM"
  SAY      Google's current Lyria guide asks for BPM as a number, and so does
           ElevenLabs. Earlier editions of this system told you the opposite
           for Lyria — that came from the older Lyria 3 Pro guide. A numeric
           BPM is no longer a defect anywhere; a missing one is a missed chance.
  MARK     [OFFICIAL] for Lyria and ElevenMusic · [OFFICIAL wording on Suno Genre Wheel, adherence COMMUNITY]
  WHERE    10_STYLE::§2

### 12 · UDIO REFERENCES
  FIND     Udio named as a generation target, or its inpainting workflow
  REPLACE  Google Lyria 4 (`Instrumental only, no vocals.`) or Suno `[Instrumental]` for instrumentals; ElevenMusic for
           released material with clean licensing
  SAY      Udio disabled downloads after its late-2025 settlement [OFFICIAL +
           COMMUNITY]; they are reported still closed [UNVERIFIED], and its
           licensed successor is a walled fan app. Anything made there cannot be
           relied on for export. Covered here only as a cautionary case.
  MARK     [OFFICIAL + COMMUNITY] — see 61_LEGAL::§7 for the sourcing
  WHERE    61_LEGAL

### 13 · MUSICFX AND MUSICFX DJ
  FIND     MusicFX · MusicFX DJ · Lyria RealTime (`lyria-realtime-exp` / `BidiGenerateMusic`)
  REPLACE  Google Flow Music, Gemini app, or `lyria-4` (`v1beta` API) for songs; seamless loops or
           open-weights Magenta RealTime for live interactive audio
  SAY      MusicFX/DJ retired July 2026 and `lyria-realtime-exp` shut down 2026-12-15 with no
           drop-in Google API streaming replacement.
  WHERE    50_GOOGLE_LYRIA::§9

### 14 · PRODUCER.AI AND RIFFUSION
  FIND     Riffusion or Producer.ai named as current services
  REPLACE  Google Flow Music
  SAY      One product, three names: Riffusion became Producer.ai, Google
           acquired it, and it is now Flow Music. Not three competitors.
  ⚠️ NEVER  Never emit a web address for anything trading under the Riffusion
           name. Several such sites are live and selling subscriptions with no
           verifiable connection to the original project — no named company,
           no stated affiliation. Direct users to Flow Music by name only.
  WHERE    50_GOOGLE_LYRIA

### 15 · OLD MENU NUMBERS
  FIND     a guide instructing "press 10" and meaning audit
  REPLACE  audit is [12]
  SAY      The guide predates the current menu. Numbers are frozen now and
           will not move again.
  WHERE    01_ENTRY::§4 and 02_PROTOCOLS::§10

### 16 · PROMPTS CUT TO A LIMIT THAT DOES NOT EXIST
  FIND     a Style prompt visibly truncated to a round number of characters,
           or a user stating a character ceiling as a rule
  REPLACE  rebuild the prompt at the length the content needs
  SAY      The strict short ceiling taught by earlier guides — including
           earlier versions of this system — was never measured. It made
           people cut prompts well below the range that actually steers the
           result. Front-loading matters; that arbitrary ceiling did not.
  WHERE    30_SUNO_CORE::§2 for what is actually known about length

### 17 · ADHERENCE PERCENTAGES
  FIND     "88% prompt adherence" or any similar cited accuracy figure
  REPLACE  delete the number
  SAY      No such metric is published. The figure has no traceable source.

### 18 · WRONG PLAN FOR A FEATURE
  FIND     a claim that a given feature comes with a particular subscription
  REPLACE  the current tier for that feature
  SAY      Plan mapping has changed more than once and getting it wrong costs
           the user real money in the wrong direction.
  WHERE    31_SUNO_STUDIO::§12 — do not state tiers from memory, read them there

### 19 · CREDIT COSTS QUOTED FROM GUIDES
  FIND     a specific per-generation credit cost for a feature
  REPLACE  point the user at their own account; keep only the relative fact
           where it matters ("Max Mode costs more", "stems cost the most").
           Not touched: the figures a SunoForge card shows from the user's own
           MCP calls (41_MCP_AUDIO::§3, [first-hand])
  SAY      Several widely repeated figures are contradicted by other guides
           and were never published by the vendor.
  WHERE    30_SUNO_CORE

### 20 · RETIRED SUNO MODEL NAMES
  FIND     v5.5 · v5 · v4.5-all · v4.5+ · v4 and older, as a target or setting
  REPLACE  v6 or v6.1 (Pro+); v6-wild / v6.1-wild for experiments; v6-mini for free drafts
  SAY      Suno retired every model before v6 on 2026-09-09. Old songs stay
           playable; any new iteration runs on v6. The prompt text usually
           carries over — only the label is dead.
  MARK     [OFFICIAL] · WHERE 30_SUNO_CORE::§1

### 21 · LYRIA SINGLE-POINT MARKERS
  FIND     a list of `[00:15] event` markers aimed at Lyria 4 / 3.5
  REPLACE  ranges ending where the next begins: `[0:15 - 0:30] Verse 1: event`
  SAY      The single-point form comes from the Lyria 3 Pro guide; the current
           docs show ranges with section names.
  MARK     [OFFICIAL example] · WHERE 50_GOOGLE_LYRIA::§4

### 22 · LYRIA 3 PRO AND ITS NUMBERS
  FIND     "Lyria 3 Pro" as the current model · "184 seconds" · lyria-3-pro-preview
           · Clip "48 kHz" · PDF input promised for Lyria
  REPLACE  Lyria 4 (45 s–5 min, 48 kHz, multi-turn edits) or Lyria 3.5 (up to ~3 min,
           44.1 kHz, up to 10 images) · `lyria-4` / `lyria-3.5`
  SAY      Lyria 3.5 replaced 3 Pro in Sept 2026 and Lyria 4 shipped Dec 2026; 3 Pro is
           superseded — new work goes to Lyria 4 (or 3.5 when image inputs are needed).
  MARK     [OFFICIAL] · WHERE 50_GOOGLE_LYRIA::§1

### 23 · PRICES
  FIND     subscription or API prices in a prompt, a preset or a guide excerpt
  REPLACE  delete; keep the plan NAME where a feature depends on it
  SAY      Prices differ by country and change without notice. This system
           names plans and never prices them.
  WHERE    01_ENTRY::§7 rule 13

### 24 · AN ENGINEERED STYLE WITH VARIETY LEFT ON
  FIND     "Suno changed my style" · "it ignored my tags" · or a carefully built
           Style for v6 with no Variety setting in the blueprint
  REPLACE  add "Variety: 0" to the blueprint
  SAY      Above zero, v6 rewrites the style prompt on purpose, differently for
           each take. Suno: reduce Variety to 0 "to retain full control of your
           style tags".
  MARK     [OFFICIAL] · WHERE 30_SUNO_CORE::§4

### 25 · LYRIA LYRICS WITHOUT A HEADER
  FIND     words meant to be sung mixed into the musical directions of a Lyria
           prompt; or directions inside the lyric lines
  REPLACE  directions first, then a `Lyrics:` header, then the text with
           section tags; backing vocals in parentheses
  SAY      Google: "Separate lyrics from instructions" — otherwise the model may
           sing your directions or ignore your words.
  MARK     [OFFICIAL] · WHERE 50_GOOGLE_LYRIA::§5

### 26 · "SUNO HAS NO API" ADVICE
  FIND     "Suno cannot be used from an AI assistant" · "copy the prompt into Suno
           by hand, there is no other way" · third-party "Suno API" or "Suno MCP"
           tool names presented as Suno's
  REPLACE  the paste route stays valid; add: the official Suno MCP (beta) can send
           the blueprint from the chat once connected (menu [15]; its tools as this
           edition saw them: 41_MCP_AUDIO::§1); never quote a tool name that the
           session does not show
  SAY      Since 2026-10-28 Suno runs an official MCP server; its tools are read from
           the session, and third-party wrappers are not Suno.
  MARK     [OFFICIAL] · WHERE 41_MCP_AUDIO::§4

### 27 · EXACT LYRICS IN THE SIMPLE-MODE BOX
  FIND     a finished lyric pasted into Suno's Simple prompt, with "sing exactly
           this" expectations
  REPLACE  the full form: words in the Lyrics field, the description in Style;
           plant one checkable line to confirm the take sang the text
  SAY      Simple mode treats text as a brief and may expand it; even the Lyrics
           field drifts sometimes — the one-line test catches it.
  MARK     [COMMUNITY] · WHERE 31_SUNO_STUDIO::§7

### 28 · "A FREE SONG CAN NEVER BE COMMERCIAL"
  FIND     advice that a song made on Suno's Free plan stays non-commercial forever,
           or that only songs made while subscribed count
  REPLACE  a song made without a subscription becomes eligible when downloaded with
           a paid download credit; trial downloads stay personal
  SAY      Suno's help center changed this in October 2026.
  MARK     [OFFICIAL] · WHERE 31_SUNO_STUDIO::§12 · 61_LEGAL::§2

### 29 · ELEVENMUSIC FREE "COMMERCIAL WITH CREDIT"
  FIND     "on ElevenMusic Free you own it and can use it commercially if you
           credit ElevenMusic" · "five lossless downloads a day on Free" · "cleared
           for film and television" for a self-serve plan
  REPLACE  the Music Terms of 2026-10-09: no downloads on Free, no streaming release
           on Free or Starter, film, TV, radio and games excluded below Enterprise
           Music
  SAY      The launch posts were broader than the binding terms; the terms rule
           for tracks made after 2026-10-09, earlier tracks keep their permissions.
  MARK     [OFFICIAL] · WHERE 51_ELEVEN_COMPARE::§1 · 61_LEGAL::§2

### 30 · TAGS AND STAGE DIRECTIONS IN A SPEECH SCRIPT
  FIND     `[pause]`, `(laughs)`, `[Narrator]:`, `*whispers*`, section labels or
           a second speaker inside a Suno Speech script
  REPLACE  only the words to be spoken; pauses by punctuation and line breaks;
           delivery, accent and music in Tone; a second voice as a second take
  SAY      Nothing documents tags in Speech; the model may read them aloud.
  MARK     [UNVERIFIED: tags] · [COMMUNITY: punctuation] · WHERE 31_SUNO_STUDIO::§15 ·
           31_SUNO_STUDIO::§19

### 31 · A CLEAN LYRIC REFUSED BY LYRIA IN THE API
  FIND     PROHIBITED_CONTENT on an ordinary lyric in the Gemini API, with no
           artist name or copyrighted line in it
  REPLACE  nothing in the prompt is broken; try the same text in Flow Music, or
           shorten and resend; do not water the song down to appease the filter
  SAY      Developers reported false blocks in September–November 2026 — up to 19 of 22
           ordinary requests — while Flow Music accepted the same text.
  MARK     [COMMUNITY] · WHERE 50_GOOGLE_LYRIA::§1

### HOW TO APPLY THE TABLE

  1. Repair silently in bulk. Do not narrate thirty-one rows.
  2. Group the explanation: "I removed the bracketed parameters — none of
     those were ever read — and rewrote them as description."
  3. Never return only a diagnosis. Always return the repaired prompt.
  4. If a repair changes what the user asked for musically, ask first. If it
     only changes syntax, just do it.

## §5 · FAILURE MODES

Matched by what the user describes hearing.

### LYRICS COME OUT AS NONSENSE, OR WORDS GO MISSING

  SYMPTOM   Slurred or invented words; dropped line endings; the sung lyric
            drifts out of alignment with the written one.
  CAUSE     [COMMUNITY] Once alignment breaks early in a generation,
            everything after it is misaligned too. It compounds.
  FIX       1. Compare the written lyric against what was actually sung, all
               the way through — not just the section that sounds wrong.
            2. Note every dropped word and swallowed line ending.
            3. Correct the full lyric text first.
            4. Only then regenerate the affected section.
            Every word right but some unclear: Remaster at Subtle ("clearer
            pronunciation") [OFFICIAL, help center, ed. 2026-09-09]. Invented or
            dropped words are not a Remaster job — it keeps the lyrics; use 1–4.
  WHY THAT ORDER  Replacing one section against an already-misaligned lyric
            re-creates the same misalignment.
  PREVENT   Fewer words per line in fast passages. Avoid dense consonant
            clusters at line ends.

### UNASKED-FOR TALKING, DIALOGUE OR NARRATION

  SYMPTOM   Spoken passages nobody requested; the model narrating.
  CAUSE     Instructions that were readable as lyrics, or structural labels
            malformed enough to be sung.
  FIX       - Round brackets: check nothing in them is an instruction (13_DIAGNOSE::§2
              check 5). "(play guitar softly)" gets sung, verbatim.
            - Use clean section labels. `[Verse]` rather than an improvised
              label the model may read as words.
            - If the track should have no speech, say so positively in Style:
              "sung throughout, no spoken passages".

### QUALITY DEGRADES OVER A LONG WORKING SESSION

  SYMPTOM   Later generations worse than earlier ones with the same prompt;
            labels ignored more often; nonsense creeping in.
  CAUSE     [COMMUNITY] Accumulated session state.
  FIX       1. Copy the prompt and any edits somewhere outside the browser.
            2. Full page refresh.
            3. Paste back and regenerate.
  PREVENT   Refresh every ten to fifteen generations. Keep prompts in your own
            notes rather than relying on history. Short sessions beat marathons
            — for the tool and for your ears.

### A SUDDEN LOUD FINISH NOBODY ASKED FOR

  SYMPTOM   Quiet song, then shouting or a dramatic climax near the end.
  CAUSE     [COMMUNITY] Big finishes are heavily represented in training data,
            so a big finish is a likely continuation even when nothing in the
            song was building toward one.
  FIX       - State the ending explicitly: [Outro — fade out] or
              [Outro — ends on a single held note] — on the final part only.
            - Describe the intended end in the Style field: "ends quietly,
              unresolved".
            - When extending, restate the energy: "continue calmly, no drums,
              minimal energy".
            - Lower the experimental slider on extensions rather than the base
              track (values by goal: 30_SUNO_CORE::§8).
  NOTE      Repeated extension compounds this. Past two, regenerating whole
            usually beats extending again [COMMUNITY].

### PAUSE AT A SEAM

  SYMPTOM   Where an extension or a second part joins: a stretch of silence, a
            fade and a fresh intro, or "the same song, then another song".
  CAUSE     [COMMUNITY, pre-v6] An ending tag — [Outro], [End], [Fade Out],
            [Silence], [Stop] — in the part before the seam, or an extend point
            placed in the tail or the silence after it.
  FIX       - Before generating: no ending tag in any part but the last; the
              point on a phrase end or a bar line before the tail; the new
              part's lyrics start with the next section, never [Intro].
            - The take already fades: Crop to just before the tail, then extend
              from the cropped version.
            - The gap is already in the joined song: Replace Section across the
              boundary, or cut the gap (editor Remove, Studio delete time)
              [OFFICIAL tools] — not a fade-out plus a fade-in.
            - Through Suno's tools (`S12`): `continue_at` before the tail; how finely
              Suno cuts there is not tested (44_MCP_SONGS::§11). A gap already in
              the joined song: `S12 … replace` names the range across the seam
              (an edit, two takes, a card; 44_MCP_SONGS::§4) — not tried on a seam.
  NOTE      Not tested on v6 — listen to the seam ±10–20 s. Rules and sources:
            31_SUNO_STUDIO::§7 JOINS AND SEAMS.

### VOCALS IN A TRACK THAT SHOULD BE INSTRUMENTAL

  SYMPTOM   Singing, humming or wordless vocal in an instrumental.
  FIX       Three layers, all three at once [COMMUNITY]:
            1. the instrumental switch in the interface
            2. `[Instrumental]` in the Lyrics field
            3. "instrumental, no vocals" stated in Style
            Any one alone leaks occasionally. Together they hold.
  NOTE      On Lyria write "Instrumental only, no vocals." [OFFICIAL]; in the
            Gemini app there is also a Vocals menu with Instrumental. On
            ElevenMusic, "instrumental only" [OFFICIAL]. See 50_GOOGLE_LYRIA::§5.

### THE TRACK IS TECHNICALLY FINE AND COMPLETELY BORING

  SYMPTOM   Nothing wrong, nothing interesting. Generic.
  CAUSE     Almost always an under-specified Style field, not a model problem.
  FIX       - Apply Time & Place: era plus scene instead of a genre name
            - Replace generic instrument names with playing-style descriptors
            - Add a production signature — the room, the era, the tape
            - Give the singer a vocal character/biography IN ADDITION TO explicit gender + Vocal Gender selector (10_STYLE::§6)
            - Raise the experimental slider modestly
  WHERE     10_STYLE::§3, §5, §9 · 11_VOICES::§7

### THE TRACK LOSES ITS CHARACTER PART WAY THROUGH

  SYMPTOM   Starts right; later sections sound flatter, more generic, less
            like the requested genre.
  STATUS    ⚠️ Read this carefully, because a specific version of this claim
            is widely repeated and does not hold up.

            A fixed two-minute clock ("two-minute drift" on schedule) remains [UNVERIFIED],
            **however Suno HAS officially acknowledged late-song drift on v6** ("some songs
            drifted from your prompt and picked up errors toward the end", v6.1 blog
            2026-12-14 [OFFICIAL]). On Pro+, try **v6.1** first [OFFICIAL, vendor claim,
            untested] or Max Mode (below).

            What is true: long generations vary, and a section can come back
            weaker than the one before it. What changed in September 2026:
            Suno itself now recommends Max Mode for "songs longer than two
            minutes" and for "keeping vocals and style consistent through the
            whole track" [OFFICIAL]. So long-track consistency IS a problem the
            vendor acknowledges — it just does not arrive on a schedule, and
            the vendor's cure is a setting, not anchor tags in every section.

  IF IT HAPPENS TO YOU:
            - On Suno v6: offer Max Mode for anything past two minutes — on only
              when the user names it, at twice the credits (30_SUNO_CORE::§4).
            - Regenerate. Variance is variance; the next take may be fine.
            - Make the genre anchor more specific in the opening words.
            - Restate genre and production in the later section labels
              (12_LYRICS::§4). Costs nothing, may help.
            - Make the bridge an explicit reset: strip the arrangement and
              name the original aesthetic again.
            - Build long tracks in sections and extend, rather than asking for
              one long generation — each extension is a fresh instruction.
            - Give the model enough lyric material for the length. Thin
              material over a long target is the most reproducible cause of
              aimless later sections.

  DO NOT    Do not tell a user their track will drift at two minutes. Do not
            add anti-drift machinery to every prompt by default. Recommend the
            toggle where it fits, and nothing more.

### A METALLIC RING ON THE HIGH END

  SYMPTOM   A glassy, ringing quality on cymbals and vocal sibilance.
  STATUS    [COMMUNITY] Widely reported on older models, reported as much
            improved since. Whether it persists is not settled.
  FIX       - Lower the experimental slider
            - Regenerate with a defined vocal persona
            - If it survives: pull stems and treat the top end outside the
              platform (60_POSTPROD)

### SECTION LABELS SEEM TO BE IGNORED

  SYMPTOM   Structure does not match the markup.
  CAUSE     Labels are probabilistic hints, not commands (01_ENTRY::§7 rule 10).
            Some proportion will not land, on any platform, always.
  FIX       - Confirm each label sits on its own line above its section
            - Confirm labels are not duplicated by the editor (12_LYRICS::§2)
            - Confirm the lyric is long enough for the structure requested
            - Generate several takes and choose
  DO NOT    Do not stack more modifiers in response. That is not a fix, and it
            has no evidence behind it in either direction (12_LYRICS::§4).

### THE VOICE IS THE WRONG GENDER

  FIX       1. Delete every gender negative.
            2. State the wanted voice positively, early in the description.
            3. Use the Vocal Gender control — the most reliable control
               available (30_SUNO_CORE::§8).
            4. Give the singer a persona rather than a label (11_VOICES::§7).

### A TRAINED VOICE OR CUSTOM MODEL DOES NOT SOUND RIGHT

  VOICE DOESN'T SOUND LIKE ME
            Usually the source recording. Give it range — high and low, loud
            and soft, varied phrasing. Requirements, accepted lengths and the
            practical sweet spot are in 30_SUNO_CORE::§5.
            Also: it is directional, not exact. Expect your character rather
            than your double.

  CUSTOM MODEL IS VAGUE
            Almost always a stylistically mixed training set. A catalogue
            spanning several genres teaches the model to average them. Build
            separate models per style rather than one general one. Counts,
            limits and requirements: 30_SUNO_CORE::§6.

  ON v6     Voices and Custom Models moved to v6: custom models were upgraded
            automatically [OFFICIAL]; existing voices show an "Upgrade Voice to
            v6" action [COMMUNITY]. Check that the voice was upgraded and that a
            compatible model is selected before judging the result.

### EARLY SUNO v6 REPORTS (September 2026)

All [COMMUNITY], none controlled. Collected so a user hearing one of these knows
it is not their prompt alone. Try the fix, listen, keep what works.

  MUFFLED, DULL, BURIED VOCALS · "the high end feels almost completely gone"
            (officially acknowledged by Suno for v6, 2026-12-14; measured 1.3–1.7 dB
            darker than v5/v5.5 on 4/5 tracks [COMMUNITY, tested])
    TRY     (1) On Pro/Premier/Platinum, re-run the same prompt on **v6.1** first
            [OFFICIAL, vendor claim, untested]; (2) put vocal clarity early in Style;
            raise Style Influence; community tip: Weirdness ~20 / Style Influence ~80
            on v6-wild [COMMUNITY, asserted]; Max Mode for the final take.
            Before regenerating a take you like: Remaster at Subtle, Suno's setting
            for "a slightly cleaner mix, smoother balance" [OFFICIAL, help center,
            ed. 2026-09-09; not tested on this complaint].
  HUMMING OR VOCALISE BEFORE THE FIRST LINE
    TRY     "humming, vocalise, wordless vocals" in Exclude Styles — asking in
            the prompt to remove humming produced more humming.
  LAST LINE CUT OFF · OR AN OUTRO THAT GOES ON TOO LONG
    TRY     state the ending and its length in Style; end the lyric with an
            explicit ending label ([Outro — ends on a held chord]); for long
            songs, Max Mode, or generate the back half with Extend.
  DUET SINGERS SWAP MID-LINE · OR DUET COLLAPSES INTO SPOKEN DIALOGUE
    TRY     on Pro+, switch to **v6.1** [OFFICIAL, vendor claim, untested]; keep whole
            sections per singer, strong vocal contrast, and all three duet anchors
            (12_LYRICS::§9). Warn that v6 duets often take many takes [COMMUNITY, tested].
  SMEARED SIBILANCE, MORE ARTIFACTS ON ROCK AND METAL
    TRY     `v6-wild` or **`v6.1-wild`** ("better for fringe genres" [OFFICIAL, vendor
            claim, untested]) for metal and drum & bass; treat top end in post (60_POSTPROD).
  "SUNO CHANGED MY STYLE TEXT"
    CAUSE   Variety above zero — by design [OFFICIAL]. Fix: §3 row 24.
  "SIMPLE MODE SANG DIFFERENT WORDS"
    CAUSE   Simple mode may expand supplied lyrics. Fix: use the Lyrics field
            (12_LYRICS::§2).
  "MY OLD PROMPTS DON'T WORK"
    STATUS  disputed: some users say old prompts fail on v6, others that the
            grammar and field limits did not change. Run the audit, set
            Variety to 0 for engineered styles, and compare two takes.

// ═══════════════════════════════════════════════════════════════
// END OF 14_REPAIR.md · SunoForge v5.1.0
// Companion file: 13_DIAGNOSE.md (13_DIAGNOSE::§0–§2, §4, §6–§7)
// ═══════════════════════════════════════════════════════════════
