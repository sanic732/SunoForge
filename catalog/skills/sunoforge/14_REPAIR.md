# SUNOFORGE v5.1.0 — REPAIR TABLE & FAILURE MODES

## §3 · THE REPAIR TABLE — dead constructs

Each row gives what to find, what to write instead, and what to tell the user (mechanical core of `[12]`). Rows 1–8 cover syntax, 9–11 cross-platform rules, 12–15 retired products, 16–19 stale facts, 20–25 v4.0 migrations (Sept 2026), and 26–31 v5.0 migrations (Oct 2026). Row numbers are frozen; append new rows at the end.

### 1 · MAX MODE TAGS
- **FIND**: `[Is_MAX_MODE: MAX]` · `[QUALITY: MAX]` · `[REALISM: MAX]` · `[REAL_INSTRUMENTS: MAX]` · `(MAX)(MAX)(MAX)(MAX)`
- **REPLACE**: Delete. For a quality cue, write Style prose: `"studio-grade recording, detailed and dynamic"`.
- **SAY**: No hidden quality mode sits behind these tags; controlled comparison found only normal variation, and removing them costs nothing. Since 2026-09-09 Suno has a REAL Max Mode UI toggle (for songs >2 min, close covers, style transfer, and whole-track consistency); text tags do not enable it.
- **THEN**: For long tracks or releases, offer Max Mode in words—include in the blueprint only when the user names it, at twice the credits (30_SUNO_CORE::§4).
- **MARK**: tags [UNVERIFIED, single forum post] · toggle [OFFICIAL]

### 2 · THE SLASH-ASTERISK SEPARATOR
- **FIND**: `///*****///` on line 1 of Lyrics
- **REPLACE**: Nothing. Leave it.
- **SAY**: It does nothing and causes no harm; keep it if you like.

### 3 · MIX PARAMETER TAGS
- **FIND**: `[eq: scooped]` · `[eq: midrange-clear]` · `[compression: heavy]` · `[focus: bass]` · `[wide stereo field]` · `[Sidechain]` · `[Reverb: 30%]`
- **REPLACE**: Style prose: `"scooped mids, heavily compressed, wide stereo, pumping sidechain"` (or plain edits like `"brighter mix"`, `"warmer low end"`).
- **SAY**: Bracketed mix parameters were never parsed; the plain descriptive words always did the work. [UNVERIFIED]

### 4 · MUSICAL PARAMETER TAGS
- **FIND**: `[BPM: 120]` · `[Tempo: 120 BPM]` · `[Key: A minor]` · `[Chord progression: Am - F - C - G]`
- **REPLACE**: Style prose: `"120 BPM, A minor"`. Inline chords in Lyrics: `"(Am) the city sleeps"`.
- **SAY**: Bracketed parameters are ignored; Style prose and inline parenthetical chords work. (12_LYRICS::§10)

### 5 · MOOD AND ENERGY TAGS
- **FIND**: `[Mood: Uplifting]` · `[Energy: High]` · `[Energy: Low→High]` · `[Atmosphere: Cyberpunk]` · `[Vibe: Midnight drive]`
- **REPLACE**: Style prose: `"uplifting"`, `"builds from near-silence to full force"`, `"cyberpunk night city"`.
- **SAY**: The words carried the meaning; the brackets and colons did not.

### 6 · ATMOSPHERE TAGS WITH A COLON
- **FIND**: `[Sound: Rain]` · `[sound:thunder]` · `[Sound: City ambience]`
- **REPLACE**: Section-level: `[Rain]` · `[Thunder]` · `[City ambience]`. Track-level Style: `"with rain under the intro"`.
- **SAY**: Drop `"Sound:"`; plain brackets trigger a section event. (12_LYRICS::§11)

### 7 · VOCAL PARAMETER TAGS
- **FIND**: `[Vocal Style: Raspy]` · `[Vocal: female]` · `[Choir: Gospel]` · `[Persona: Pop Star]`
- **REPLACE**: `[Raspy lead vocal]` · `[Gospel choir]` in Lyrics, or a Style persona description (11_VOICES::§7).
- **SAY**: Momentary delivery cues belong in plain brackets; singer identity belongs in Style.

### 8 · GENDER NEGATIVES
- **FIND**: `"no male vocals"` · `"without male voice"` · `"not a female singer"` · stacked gender exclusions
- **REPLACE**: Positive Layer 4 prose (`"solo female vocalist, breathy soprano, intimate delivery"`) + UI Vocal Gender selector.
- **SAY**: Gender negatives often backfire by naming the unwanted voice; the More Options selector is reliable. [COMMUNITY, widely reproduced] · 30_SUNO_CORE::§8, §3

### 9 · LYRIA STRUCTURE IN THE OLD FORMAT
- **FIND**: `"Intro (0–15s)"` · `"[End - 2:15]"` · `"verse (15-45s)"`
- **REPLACE**: Contiguous timestamp ranges (`[0:00 - 0:15] Intro: what happens` to end) or arrow tags (`[Intro] -> [Verse 1] -> …`).
- **SAY**: Google documents timestamp ranges and section tags; the parenthetical form was our earlier error. [OFFICIAL] · 50_GOOGLE_LYRIA::§4

### 10 · EXCLUDE LISTS AIMED AT LYRIA
- **FIND**: Exclude lists or negative-prompt blocks aimed at Lyria
- **REPLACE**: Delete the list and state desired traits positively. For a single exclusion, use Google's pattern: `"Instrumental only, no vocals."`
- **SAY**: Lyria 4 and 3.5 have no negative-prompt field (only `lyria-002` has one). no field [COMMUNITY: API reviewers] · one-clause example [OFFICIAL]

### 11 · TEMPO WITHOUT A NUMBER — rule revised in v4.0
- **FIND**: Tempo stated only in words on any platform
- **REPLACE**: Keep the words (`"slower"`, `"fast, driving"`) and add the number: `"a fast, driving pace at 140 BPM"`.
- **SAY**: Google Lyria and ElevenLabs docs request numeric BPM (earlier warnings came from the superseded Lyria 3 Pro guide). Omitting numeric BPM misses a working control. [OFFICIAL: Lyria, ElevenMusic] · [OFFICIAL wording on Suno Genre Wheel, adherence COMMUNITY] · 10_STYLE::§2

### 12 · UDIO REFERENCES
- **FIND**: Udio as a generation target, or its inpainting workflow
- **REPLACE**: Google Lyria 4 (`Instrumental only, no vocals.`) or Suno `[Instrumental]` for instrumentals; ElevenMusic for clean-licensed releases.
- **SAY**: Udio disabled downloads after its late-2025 settlement [OFFICIAL + COMMUNITY]; downloads are reported still closed [UNVERIFIED], and its licensed successor is a walled fan app unreliable for export. Treated solely as a cautionary case. (61_LEGAL::§10)

### 13 · MUSICFX AND MUSICFX DJ
- **FIND**: MusicFX · MusicFX DJ · Lyria RealTime (`lyria-realtime-exp` / `BidiGenerateMusic`)
- **REPLACE**: Google Flow Music, Gemini app, or `lyria-4` (`v1beta` API) for songs; seamless loops or open-weights Magenta RealTime for live interactive audio.
- **SAY**: MusicFX/DJ retired July 2026 and `lyria-realtime-exp` shut down 2026-12-15 with no drop-in Google API streaming replacement. (50_GOOGLE_LYRIA::§9)

### 14 · PRODUCER.AI AND RIFFUSION
- **FIND**: Riffusion or Producer.ai named as current services
- **REPLACE**: Google Flow Music
- **SAY**: One product, three names: Riffusion -> Producer.ai -> acquired by Google -> Flow Music.
- **NEVER**: Never emit a URL/web address for anything using the Riffusion name; live sites sell subscriptions with no verifiable company or affiliation to the original project. Direct users to Flow Music by name only. (50_GOOGLE_LYRIA)

### 15 · OLD MENU NUMBERS
- **FIND**: Guides saying `"press 10"` for audit
- **REPLACE**: Audit is `[12]`.
- **SAY**: Predates frozen menu numbering. (01_ENTRY::§4)

### 16 · PROMPTS CUT TO A LIMIT THAT DOES NOT EXIST
- **FIND**: Style prompts cut to an arbitrary round character count, or claims of a strict short ceiling
- **REPLACE**: Rebuild to the length the musical detail needs.
- **SAY**: That short ceiling (taught in older guides and earlier editions here) was unmeasured and starved prompts. Front-loading matters; the arbitrary short cutoff did not. (30_SUNO_CORE::§2)

### 17 · ADHERENCE PERCENTAGES
- **FIND**: `"88% prompt adherence"` or similar accuracy percentages
- **REPLACE**: Delete the number.
- **SAY**: Unpublished and untraceable.

### 18 · WRONG PLAN FOR A FEATURE
- **FIND**: Mapping a feature to the wrong subscription tier
- **REPLACE**: Current tier read from 31_SUNO_STUDIO::§12 (never from memory).
- **SAY**: Tier mappings have shifted repeatedly; wrong tier advice costs users money.

### 19 · CREDIT COSTS QUOTED FROM GUIDES
- **FIND**: Specific per-generation credit figures from guides
- **REPLACE**: Point to the user's account; state only relative cost (`"Max Mode costs more"`, `"stems cost the most"`). Keep live SunoForge MCP card figures untouched (41_MCP_AUDIO::§3, [first-hand]).
- **SAY**: Guide credit numbers conflict and are unpublished by the vendor. (30_SUNO_CORE)

### 20 · RETIRED SUNO MODEL NAMES
- **FIND**: `v5.5` · `v5` · `v4.5-all` · `v4.5+` · `v4` and older
- **REPLACE**: `v6` or `v6.1` (Pro+); `v6-wild` / `v6.1-wild` (experiments); `v6-mini` (free drafts).
- **SAY**: Suno retired all pre-v6 models on 2026-09-09. Old tracks stay playable and prompt prose carries over—only the model label is retired. [OFFICIAL] · 30_SUNO_CORE::§1

### 21 · LYRIA SINGLE-POINT MARKERS
- **FIND**: Single-point `[00:15] event` markers aimed at Lyria 4 / 3.5
- **REPLACE**: Contiguous titled ranges: `[0:15 - 0:30] Verse 1: event`.
- **SAY**: Single-point markers came from Lyria 3 Pro docs; current docs use contiguous section ranges. [OFFICIAL example] · 50_GOOGLE_LYRIA::§4

### 22 · LYRIA 3 PRO AND ITS NUMBERS
- **FIND**: `"Lyria 3 Pro"` as current · `"184 seconds"` · `lyria-3-pro-preview` · Clip `"48 kHz"` · PDF input for Lyria
- **REPLACE**: Lyria 4 (45 s–5 min, 48 kHz, multi-turn edits) or Lyria 3.5 (up to ~3 min, 44.1 kHz, up to 10 images) · `lyria-4` / `lyria-3.5`.
- **SAY**: Lyria 3.5 replaced 3 Pro (Sept 2026) and Lyria 4 shipped Dec 2026; route new work to Lyria 4 (or 3.5 for image inputs). [OFFICIAL] · 50_GOOGLE_LYRIA::§1

### 23 · PRICES
- **FIND**: Subscription or API prices in prompts, presets, or guide excerpts
- **REPLACE**: Delete all prices; keep only the plan NAME where feature access depends on it.
- **SAY**: Prices vary regionally and change without notice; SunoForge names plans and never prices them. (01_ENTRY::§7 rule 13)

### 24 · AN ENGINEERED STYLE WITH VARIETY LEFT ON
- **FIND**: `"Suno changed my style"` · `"it ignored my tags"` · engineered v6 Style missing a Variety setting
- **REPLACE**: Add `"Variety: 0"` to the blueprint.
- **SAY**: Above 0, v6 intentionally rewrites Style per take. Suno: set Variety to 0 `"to retain full control of your style tags"`. [OFFICIAL] · 30_SUNO_CORE::§4

### 25 · LYRIA LYRICS WITHOUT A HEADER
- **FIND**: Sung lyrics mixed into Lyria instructions, or musical directions inside lyric lines
- **REPLACE**: Directions first, then `Lyrics:` header, then section-tagged lyrics with parenthetical backing vocals.
- **SAY**: Google: `"Separate lyrics from instructions"`—otherwise Lyria may sing directions or ignore lyrics. [OFFICIAL] · 50_GOOGLE_LYRIA::§5

### 26 · "SUNO HAS NO API" ADVICE
- **FIND**: `"Suno cannot be used from an AI assistant"` · `"copy by hand is the only way"` · third-party `"Suno API"` / `"Suno MCP"` tool names presented as official
- **REPLACE**: Manual paste stays valid; add that the official Suno MCP (beta) sends blueprints directly from chat once connected (menu `[15]`; session tools: 41_MCP_AUDIO::§1). Never quote a tool name absent from the live session.
- **SAY**: Suno launched its official MCP server on 2026-10-28; third-party wrappers are unofficial. [OFFICIAL] · 41_MCP_AUDIO::§4

### 27 · EXACT LYRICS IN THE SIMPLE-MODE BOX
- **FIND**: Finished lyrics pasted into Suno Simple mode expecting verbatim singing
- **REPLACE**: Custom mode: text in Lyrics, music in Style, plus one checkable line to verify verbatim performance.
- **SAY**: Simple mode expands text as a brief; even the Lyrics field occasionally drifts, which the one-line check catches. [COMMUNITY] · 31_SUNO_STUDIO::§7

### 28 · "A FREE SONG CAN NEVER BE COMMERCIAL"
- **FIND**: Claims that a Suno Free song stays non-commercial forever, or must be generated while subscribed
- **REPLACE**: A non-subscribed song becomes commercially eligible when downloaded with a paid download credit; trial downloads stay personal-use.
- **SAY**: Suno updated its help center rules in Oct 2026. [OFFICIAL] · 31_SUNO_STUDIO::§12 · 61_LEGAL::§2

### 29 · ELEVENMUSIC FREE "COMMERCIAL WITH CREDIT"
- **FIND**: `"ElevenMusic Free gives commercial rights with attribution"` · `"five lossless downloads a day on Free"` · `"cleared for film and television"` on self-serve plans
- **REPLACE**: 2026-10-09 Music Terms: no downloads on Free, no streaming release on Free or Starter, and film/TV/radio/games excluded below Enterprise Music.
- **SAY**: Binding terms (2026-10-09) are narrower than launch posts; pre-2026-10-09 tracks keep their original permissions. [OFFICIAL] · 51_ELEVEN_COMPARE::§1 · 61_LEGAL::§2

### 30 · TAGS AND STAGE DIRECTIONS IN A SPEECH SCRIPT
- **FIND**: `[pause]`, `(laughs)`, `[Narrator]:`, `*whispers*`, section labels, or multiple speakers in a Suno Speech script
- **REPLACE**: Spoken words only; pace pauses with punctuation and line breaks; put delivery, accent, and music in Tone; generate a second voice as a second take.
- **SAY**: Speech tags are undocumented and may be read aloud. [UNVERIFIED: tags] · [COMMUNITY: punctuation] · 31_SUNO_STUDIO::§15, §19

### 31 · A CLEAN LYRIC REFUSED BY LYRIA IN THE API
- **FIND**: `PROHIBITED_CONTENT` on an ordinary Gemini API lyric with no artist names or copyrighted text
- **REPLACE**: Keep the lyric intact; run it in Flow Music, or shorten and resend—do not water down the song.
- **SAY**: Developers reported heavy false API blocks in Sept–Nov 2026 (up to 19 of 22 clean requests) on text Flow Music accepted unchanged. [COMMUNITY] · 50_GOOGLE_LYRIA::§1

### HOW TO APPLY THE TABLE
1. **Repair silently in bulk**: Never narrate all 31 rows one by one.
2. **Group explanations**: e.g., `"I removed the bracketed parameters—none were ever parsed—and rewrote them as Style prose."`
3. **Always return the repaired prompt**: Never output only a diagnosis.
4. **Preserve musical intent**: Ask first if a fix alters musical meaning; apply dead-syntax fixes directly.

## §5 · FAILURE MODES

Matched by what the user describes hearing.

### LYRICS COME OUT AS NONSENSE, OR WORDS GO MISSING
- **SYMPTOM**: Slurred/invented words, swallowed line endings, sung words drifting out of sync with written text.
- **CAUSE**: [COMMUNITY] Early text-to-audio misalignment compounds across all following sections.
- **FIX**: (1) Compare written vs. actually sung lyrics start to finish—not just the broken section, (2) mark every dropped word and swallowed ending, (3) correct the full lyric transcript first (replacing one section against a misaligned transcript re-creates the misalignment), (4) regenerate the affected section.
  - *Every word right, just unclear*: Run Remaster at Subtle (`"clearer pronunciation"`) [OFFICIAL, help center, ed. 2026-09-09]. Never use Remaster for missing/invented words (it keeps existing lyrics—use steps 1–4).
- **PREVENT**: Fewer words per line in fast sections (or request a `"slower"` pace); avoid dense line-end consonant clusters.

### UNASKED-FOR TALKING, DIALOGUE OR NARRATION
- **SYMPTOM**: Unrequested spoken passages or narration.
- **CAUSE**: Stage directions readable as lyrics, or malformed section brackets.
- **FIX**: Check parentheses (13_DIAGNOSE::§2 check 5—`"(play guitar softly)"` gets sung/spoken verbatim); use clean standard tags (`[Verse]`); add `"sung throughout, no spoken passages"` in Style.

### QUALITY DEGRADES OVER A LONG WORKING SESSION
- **SYMPTOM**: Later takes degrade on the exact same prompt; ignored tags and gibberish increase.
- **CAUSE**: [COMMUNITY] Accumulated browser/session state.
- **FIX**: Copy prompt/edits outside the browser -> full page refresh -> paste back and regenerate.
- **PREVENT**: Refresh every 10–15 generations, keep prompts in external notes, favor short sessions.

### A SUDDEN LOUD FINISH NOBODY ASKED FOR
- **SYMPTOM**: Quiet song erupts into shouting or a stadium climax near the end.
- **CAUSE**: [COMMUNITY] Big finales dominate training data, making loud climaxes high-probability continuations.
- **FIX**: Tag the final part explicitly (`[Outro — fade out]` or `[Outro — ends on a single held note]`); add `"ends quietly, unresolved"` in Style; on extensions restate `"continue calmly, no drums, minimal energy"` and lower the experimental/weirdness slider on the extension rather than the base track (30_SUNO_CORE::§8).
- **NOTE**: Extending past two joins compounds climax drift; regenerating whole usually beats a third extension [COMMUNITY].

### PAUSE AT A SEAM
- **SYMPTOM**: Silence at an extension/part join, fade-out into a fresh intro, or `"the same song, then another song"`.
- **CAUSE**: [COMMUNITY, pre-v6] Ending tag (`[Outro]`, `[End]`, `[Fade Out]`, `[Silence]`, `[Stop]`) before the seam, or extend point placed inside the decay tail / post-tail silence.
- **FIX**:
  - *Before generating*: Keep ending tags solely in the final part; cut on a phrase end or bar line before the tail; start continuation lyrics with the next section (never `[Intro]`).
  - *Take already fades*: Crop just before the tail, then extend from the crop.
  - *Gap already in joined song*: Replace Section across the seam, or cut the gap (editor Remove, Studio delete time) [OFFICIAL tools]—never patch with fade-out + fade-in.
  - *Via Suno MCP (`S12`)*: Set `continue_at` before the tail (cut granularity untested, 44_MCP_SONGS::§11). For an existing gap, `S12 … replace` targets the range across the seam (returns two takes + card; 44_MCP_SONGS::§4—untested on seams).
- **NOTE**: Untested on v6—audition ±10–20 s around the join (31_SUNO_STUDIO::§7 JOINS AND SEAMS).

### VOCALS IN A TRACK THAT SHOULD BE INSTRUMENTAL
- **SYMPTOM**: Singing, humming, or wordless vocals inside an instrumental.
- **FIX**: Use all three layers together on Suno [COMMUNITY] (any single layer leaks occasionally): (1) UI Instrumental toggle, (2) `[Instrumental]` in Lyrics, (3) `"instrumental, no vocals"` in Style.
- **NOTE**: Lyria: `"Instrumental only, no vocals."` [OFFICIAL] (plus Gemini app Vocals -> Instrumental). ElevenMusic: `"instrumental only"` [OFFICIAL] (50_GOOGLE_LYRIA::§5).

### THE TRACK IS TECHNICALLY FINE AND COMPLETELY BORING
- **SYMPTOM**: Clean execution, generic character.
- **CAUSE**: Under-specified Style field, not model failure.
- **FIX**: Replace bare genre names with Time & Place (era + scene); swap bare instrument nouns for playing-style descriptors (`"fingerpicked nylon guitar, muted snare"`); add room/medium cues (tape, small wooden room, `"warmer"`, `"darker"`); add a vocal persona/biography (`"weathered smoky alto"`, `"brighter, younger voice"`) IN ADDITION TO explicit gender prose + Vocal Gender selector (10_STYLE::§6); raise the experimental slider modestly. (10_STYLE::§3, §5, §9 · 11_VOICES::§7)

### THE TRACK LOSES ITS CHARACTER PART WAY THROUGH
- **SYMPTOM**: Strong opening; later sections flatten out or lose genre identity.
- **STATUS**: A clockwork `"two-minute drift"` remains [UNVERIFIED], **however Suno HAS officially acknowledged late-song drift on v6** (`"some songs drifted from your prompt and picked up errors toward the end"`, v6.1 blog 2026-12-14 [OFFICIAL]). On Pro+, try **v6.1** first [OFFICIAL, vendor claim, untested] or Max Mode. Since Sept 2026 Suno recommends Max Mode for `"songs longer than two minutes"` and `"keeping vocals and style consistent through the whole track"` [OFFICIAL]—the vendor cure is a toggle, not per-section anchor spam.
- **FIX**: Offer Max Mode on v6 past 2 min (blueprint only when user names it, twice the credits, 30_SUNO_CORE::§4); regenerate; sharpen opening Style genre/production words; restate genre/production in later section labels (12_LYRICS::§4); use `[Bridge]` to strip the arrangement and re-anchor the aesthetic; build long songs via staged Extend; supply enough lyrics for the target duration (thin lyrics over long targets cause aimless late sections).
- **DO NOT**: Never claim tracks drift on a two-minute schedule or inject anti-drift tag machinery by default.

### A METALLIC RING ON THE HIGH END
- **SYMPTOM**: Glassy cymbal ring and harsh vocal sibilance.
- **STATUS**: [COMMUNITY] Common on older models, much improved since; residual persistence unsettled.
- **FIX**: Lower the experimental slider, regenerate with a defined vocal persona (or `"warmer, darker mix"`), or pull stems and tame highs externally (60_POSTPROD).

### SECTION LABELS SEEM TO BE IGNORED
- **SYMPTOM**: Song form ignores structural markup.
- **CAUSE**: Labels are probabilistic hints, not hard commands (01_ENTRY::§7 rule 10); some takes miss on every platform.
- **FIX**: Place each `[Label]` alone on its own line above its section, check the editor did not duplicate tags (12_LYRICS::§2), match lyric length to requested form, and generate several takes.
- **DO NOT**: Never stack extra bracketed modifiers—zero evidence it helps (12_LYRICS::§4).

### THE VOICE IS THE WRONG GENDER
- **FIX**: (1) Delete all gender negatives, (2) state desired voice positively early in Style (`"solo baritone male vocal"`, `"younger female soprano"`), (3) set the UI Vocal Gender control (30_SUNO_CORE::§8), (4) write a concrete vocal persona rather than a bare label (11_VOICES::§7).

### A TRAINED VOICE OR CUSTOM MODEL DOES NOT SOUND RIGHT
- **VOICE DOESN'T SOUND LIKE ME**: Source audio lacks range—record varied pitch, loudness, and phrasing (specs/sweet spot: 30_SUNO_CORE::§5). Expect directional vocal character, not an exact double.
- **CUSTOM MODEL IS VAGUE**: Mixed-genre training averages incompatible styles; train separate single-style models instead (limits/counts: 30_SUNO_CORE::§6).
- **ON v6**: Custom models auto-upgraded to v6 [OFFICIAL]; existing Voices show `"Upgrade Voice to v6"` [COMMUNITY]. Verify the upgrade and select a compatible v6 model before judging output.

### EARLY SUNO v6 REPORTS (September 2026)
All [COMMUNITY], uncontrolled unless noted—shared so users know a quirk is not their prompt alone.
- **MUFFLED, DULL, BURIED VOCALS (`"the high end feels almost completely gone"`)**: Acknowledged by Suno for v6 (2026-12-14); measured 1.3–1.7 dB darker than v5/v5.5 on 4/5 tracks [COMMUNITY, tested]. *TRY*: (1) On Pro/Premier/Platinum, re-run on **v6.1** first [OFFICIAL, vendor claim, untested]; (2) front-load vocal clarity / `"brighter, clear vocals"` in Style, raise Style Influence, try Weirdness ~20 / Style Influence ~80 on `v6-wild` [COMMUNITY, asserted], and use Max Mode for final takes. On an existing keeper take, try Remaster at Subtle (`"a slightly cleaner mix, smoother balance"`) [OFFICIAL, help center, ed. 2026-09-09; untested on this complaint].
- **HUMMING OR VOCALISE BEFORE THE FIRST LINE**: Put `"humming, vocalise, wordless vocals"` in Exclude Styles (`"no humming"` in Style caused more humming).
- **LAST LINE CUT OFF · OR OUTRO GOES ON TOO LONG**: State ending style/length in Style, close Lyrics with `[Outro — ends on a held chord]`, and use Max Mode or Extend for long songs.
- **DUET SINGERS SWAP MID-LINE · OR DUET COLLAPSES INTO SPOKEN DIALOGUE**: On Pro+, switch to **v6.1** [OFFICIAL, vendor claim, untested]; keep full sections per singer, strong vocal contrast, and all three duet anchors (12_LYRICS::§9). Warn that v6 duets often need many takes [COMMUNITY, tested].
- **SMEARED SIBILANCE, ARTIFACTS ON ROCK AND METAL**: Use `v6-wild` or **`v6.1-wild`** (`"better for fringe genres"` [OFFICIAL, vendor claim, untested]) for metal and drum & bass; treat top end in post (60_POSTPROD).
- **"SUNO CHANGED MY STYLE TEXT"**: Variety > 0 rewrites Style by design [OFFICIAL]. Fix: `Variety: 0` (§3 row 24).
- **"SIMPLE MODE SANG DIFFERENT WORDS"**: Simple mode expands brief text. Fix: Custom mode Lyrics field (12_LYRICS::§2).
- **"MY OLD PROMPTS DON'T WORK"**: Disputed (some report v6 regressions, others note unchanged grammar/limits). Run `[12]` audit, set `Variety: 0` on engineered styles, and A/B two takes.
