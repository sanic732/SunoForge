# SUNOFORGE v5.1.0 — LYRICS & MARKUP

## §1 · THE BRACKET RULE

Breaking this rule ruins the most tracks. One exception: inline chord symbols (§10).

### ( ) ROUND BRACKETS ARE SUNG
Everything inside `( )` is performed as audio — backing vocal, echo, or answering voice [COMMUNITY, widespread practice; no controlled v6/v6.1 test found as of 2026-12 — verify on your take].
- DO: `(I'm still here)` (soft echo behind lead) · `(Yeah!) (Ooh-whoa)` (sung ad-libs) · `(never again)` (answering phrase)
- DO NOT: `(say this in a spoken voice)` · `(play the guitar softly here)` — the model sings the literal instruction words.

If you do not want to hear it sung, do not put it in round brackets.

### [ ] SQUARE BRACKETS ARE NOT SUNG
Square brackets carry direction: section boundary, singer identity, or vocal delivery.
- DO: `[Chorus]` (structure) · `[Guitar Solo]` (instrumental passage) · `[Spoken word]` (lines below spoken) · `[Whisper]` (lines below whispered)

### WHAT SQUARE BRACKETS ARE NOT FOR
Brackets carry **structure and performance direction**, never **measurements or mix settings**.
- DO: `[Bridge]` · `[Whisper]` · `[Guitar Solo]` · `[Spoken word]` · `[Final Chorus]`
- DO NOT: `[BPM: 120]` · `[Key: A minor]` · `[Reverb: 30%]` · `[eq: scooped]` · `[Mood: Uplifting]` · `[Energy: Low->High]` · `[Chord progression: Am - F - C - G]`

Parametric `[parameter: value]` syntax was never parsed by any covered platform [UNVERIFIED — no vendor documentation or controlled test showing an effect]. Measurements belong in the Style field as prose, or inline for chords (§10). Repair procedure: `14_REPAIR::§3`. ("Whisper" directs a singer; "Reverb: 30%" addresses a non-existent mixing desk.)

### THE SPOKEN WORD COROLLARY
- DO:
  ```
  [Spoken word]
  The city never asked me to stay.
  ```
- DO NOT: `(say this next part as spoken word)` — produces a backing vocal singing those exact words.

## §2 · TWO PATHS — EDITOR VS MARKUP

Suno rebuilt its lyrics editor in July 2026 [OFFICIAL], adding a labelling tool: "Song structure labels: Add labels like 'Verse' and 'Outro' to organize your lyrics tell Suno how you want the song to flow" [OFFICIAL, https://suno.com/release-notes]. Both paths remain live.

### PATH A · LABELS PLACED WITH THE WEB EDITOR
- **When:** Composing on Suno web with the current editor.
- **You supply:** Lyrics separated by blank lines, plus structure labels via the editor's label tool.
- **Editor adds:** Label placement UI, writing-voice profiles, plain-language editing, rhyme/reference suggestions, autosave (`30_SUNO_CORE::§11`). Storage format is undocumented — inspect the field afterward; if labels are missing, type them via Path B.
- **Still manual:** In-text performance notation (§5), delivery direction (§6), and duet speaker labels (§9).

### PATH B · YOU PLACE THE LABELS
- **When:** Suno MCP/API, mobile app, pasting external lyrics, non-Suno platforms, or needing exact control.
- **You supply:** Fully marked-up lyrics. Everything from §3 onward assumes Path B unless noted.

### WHICH TO CHOOSE
- Browser writing, standard song shape -> Path A, then adjust
- Unusual structure or strict section boundaries -> Path B
- Duet, spoken word, heavy performance notation, or automation -> Path B
- Google Lyria 4 / 3.5 -> Path B travels (§14)
- Flow Music or ElevenMusic -> see §14

**Never double-label:** Do not combine typed `[Verse]` tags with the editor's label tool on the same section. Overlapping structures confuse the model. Check the field after pasting.

### SUNO v6: SIMPLE MODE VS EXACT LYRICS
[COMMUNITY] Suno v6 Simple mode (single prompt box) can expand given lyrics instead of singing them verbatim. For exact wording, always use the full form's Lyrics field.

### PATH C · EDITING AFTER THE FACT (Suno v6)
[OFFICIAL] v6 can "Update a single lyric without rebuilding the entire song" (e.g., "Change the lyric from 'love' to 'light'"). Specify section, exact words, and what must stay (`31_SUNO_STUDIO::§7`). Audit the full track afterward — cross-section bleed is untested publicly [COMMUNITY].

## §3 · SECTION LABELS — THE CATALOGUE

### MAIN STRUCTURE
- `[Intro]` — sets palette before vocals enter
- `[Verse]` / `[Verse 1]` `[Verse 2]` `[Verse 3]` — narrative; lower energy than chorus
- `[Pre-Chorus]` — rising lift, short lines
- `[Chorus]` — hook and emotional peak
- `[Post-Chorus]` — hook extension (chants, chops, response figure)
- `[Bridge]` — contrast (if it sounds like another verse, it failed)
- `[Final Chorus]` — climax, usually bigger
- `[Outro]` — exit; leave room for it
- `[Hook]` — standalone memorable phrase
- `[Refrain]` — repeated line inside verses rather than a full chorus

### ENERGY AND DYNAMICS
- `[Build]` / `[Build-Up]` — rising tension
- `[Drop]` — energy release
- `[Breakdown]` — stripped back, breathing room
- `[Break]` — short pause for contrast
- `[Instrumental]` — no vocals
- `[Solo]` / `[Guitar Solo]` / `[Sax Solo]` / `[Piano Interlude]`
- `[Interlude]` — passage between sections
- `[Fade In]` / `[Fade Out]` — use `[Fade Out]` ONLY on the final part; before a seam it can prematurely end the song (`31_SUNO_STUDIO::§7`)
- `[Beat switch]` — rhythm changes here
- `[Emotional release]` — payoff moment
- `[Band drop-out]` — arrangement strips away, usually before `[Final Chorus]`

### SHAPE AND REPETITION
- `[Hook first]` — open with hook instead of verse
- `[Hook Loop]` — seamless loop hook for short-form video
- `[Chorus x2]` — repeat section
- `[Callback]` — return to earlier melodic idea

### QUALIFIED SECTIONS
Short prose qualifiers describe section character (structure, not numeric parameters):
`[Outro — big finish]` · `[Outro — fade out]` (final part only, never before an extension) · `[Bridge — half time]` · `[Chorus — a cappella]` · `[Verse — stripped to voice and guitar]`

### PLACEMENT RULES
1. Own line, immediately above the governed text.
2. Label every section; unlabelled sections dissolve structure first [COMMUNITY].
3. Place `[Chorus]` above *each* chorus, not once at the top.
4. Put a blank line between sections [COMMUNITY].
5. Labels are hints, not guarantees (`01_ENTRY::§7` rule 10); generate multiple takes.

## §4 · LABEL DENSITY — THREE STYLES RATED

### 1. PLAIN (System Default)
```
[Chorus]
We rise above the storm
```
- **Status:** `[COMMUNITY, well supported]`. Plain structural labels + rich Style prose is the consensus approach. Suno's web editor inserts plain labels ("Verse", "Outro" — release notes 2026-07-09 `[OFFICIAL, pre-v6]`; v4.5 help article 404s). On v6, non-plain markup relies on community evidence; on **v6.1**, Suno officially recommends `[bracket]` production cues.

### 2. ENRICHED · PRODUCTION CUES (Official on v6.1)
```
[Chorus — female lead, belted, full arrangement, stacked harmonies]
We rise above the storm
```
- **Status:** **v6.1 — `[OFFICIAL, vendor claim, untested]`** (Suno blog/help 2026-12-14, verified 2026-12-20): Suno calls these **`[bracket]` production cues** ("put it in brackets and v6.1 will adhere better than any model before", "including better duets"). Always use square brackets `[ ]`, never `( )`. **v6 — `[COMMUNITY, unmeasured]`**.
- **When to use:** When a section must differ audibly from the global Style field (e.g., a whispered bridge in a loud rock track).
- **Avoid:** Repeating identical cues (`full arrangement, stacked harmonies`) on every section, which dilutes contrast.

### 3. PIPE STACKED
```
[Chorus | 90s grunge | belted male]
We rise above the storm
```
- **Status:** `[COMMUNITY, disputed]`. Never documented by Suno. Some 2026 guides praise it; others find plain labels equal; commercial v6 tag lists (SiliconSense, seen 2026-11-05) combine it with colon tags (`[Structure: Build-up | Rolling Toms]`) without tests. Claims that pipe stacking is "deprecated and causes artifacts" or that ">3–4 modifiers cause hissing/clipping" lack controlled reproduction and are withdrawn.
- **Policy:** Do not emit by default, do not strip from user prompts unasked, and state the lack of primary evidence neutrally if asked.

### SECTION-LEVEL STYLE RESTATEMENT
Restating genre/production in late labels (`[Final Chorus — belted, distorted guitar wall, raw and unpolished]`, aka "say everything twice" `[COMMUNITY, asserted]`) is harmless craft, NOT a verified cure for "2-minute degradation" `[UNVERIFIED]`. For long-track consistency, Suno recommends Max Mode (`30_SUNO_CORE::§4`); see `14_REPAIR::§5`. Core rule across all three styles: a label's job is to state how *this* section differs from the previous one, not repeat the Style field.

## §5 · PERFORMANCE NOTATION — SYMBOLS IN TEXT

Marks inside sung words that alter syllable delivery `[COMMUNITY — widely used, undocumented]`:

| Symbol | Effect | Example |
|---|---|---|
| `~` | Hold note with pitch movement / vibrato | `ho~me` · `free~dom~` |
| `-` | Stretch or syllabify word | `al-most` · `G-A-L-A-X-Y` |
| `ALL CAPS` | Louder, harder emphasis on whole word | `WE RISE together` |
| `1 CAP vowel` | RU/UK word-stress override only | the word in its own script, one stressed vowel as a capital |
| `" "` | Spoken, whispered, set apart | `"you were never there"` |
| `...` | Sustain (more dots = longer hold) | `fading......................` |
| `/` | Alternative reading, not sung | `soft / broken` |

### CAPITALS
Limit to **1–3 capitalised words per section** (`WE RISE together`, `NEVER coming back`). All-caps lines (`WE RISE TOGETHER NOW`) flatten emphasis.

### RUSSIAN AND UKRAINIAN LYRICS (STRESS & DICTION)
- Name language in English Style prose (`sung in Russian`, `native Ukrainian female vocal, clear diction`).
- **Do NOT mark stress by default:** small v6 tests are mixed (4/4 right with/without marks `[COMMUNITY, syntx.ai]`; baseline 16/20 stress right, 7/20 long words syllabified `[COMMUNITY, DTF]`).
- Mark **only** misstressed words using one capital vowel `[COMMUNITY, asserted: works often, not always]`. Combining acute `U+0301` vs capitals and UK/mixed-language stress are untested.
- On Pro+, prefer **v6.1** ("Words across languages are pronounced more accurately and clearly" `[OFFICIAL, vendor claim, untested]`).
- To fix one mispronounced line on Web: try **Edit Lyrics** (2026-12-07) before Replace Section (`31_SUNO_STUDIO::§7`).

### STRETCHING VOWELS & SCREAMS
More letters = longer, heavier commitment (`goo-o-o-odbye` = held breaking note; `AAAAAH` = scream). Pair with a delivery label:
```
[Scream]
AAAAAH WE WILL NEVER BOW
```

### SUSTAIN AND DRONE
```
[Vocal drone]
(deep resonant)
whispers......................
```
Ellipsis length sets hold duration. `(deep resonant)` is sung as drone texture rather than read as prose — consistent with §1.

### SCOPE LIMIT
Notation shapes syllables, not passages. For passage-level changes use §6 delivery labels; for song-wide vocal arcs use Style prose on Lyria (`10_STYLE::§6`) or per-section delivery lines on Suno (§6).

## §6 · DELIVERY AND EMOTION

### DELIVERY STYLE
`[Whisper]` (intimate/ambient) · `[Spoken word]` (speech) · `[Rap]` (rhythmic) · `[Chant vocals]` · `[Crowd-style vocals]` (stadium) · `[Harmonies]` · `[Stacked harmonies]` · `[Falsetto]` · `[Belting]` · `[Growl]` · `[Crooning]` (smooth/vintage) · `[Operatic]` · `[Scat]` · `[Screaming]` · `[Anthemic chorus]` · `[Raspy lead vocal]` · `[Cinematic vocal pacing]` (unhurried/dramatic) · `[Spoken word verse]`

### VOCAL TREATMENT (Qualitative Only — No Numbers)
`[Reverb heavy]` · `[Echoing vocals]` · `[Delay]` · `[AutoTune]` · `[No AutoTune]` · `[Distorted vocals]` · `[Filtered vocals]` · `[Telephone effect]` · `[Vocoder]` · `[Tape-saturated vocal]` · `[Harmonized chorus]`

### CHORAL
`[Choir]` · `[Gospel choir]` · `[SATB]` (soprano/alto/tenor/bass — reserve for choruses; song-wide SATB kills contrast `[COMMUNITY]`).

### EMOTION PLACEMENT RULE
Place emotion on **its own line immediately above the governed lyric**, never buried inside a multi-modifier section tag `[COMMUNITY]`:
```
[Crying voice]
Why did you leave me standing there
```

### EMOTION CATALOGUE
`[Crying voice]` · `[Angry tone]` · `[Mocking laughter]` · `[Vulnerable]` · `[Defiant]` · `[Sultry]` · `[Joyful]` · `[Melancholic]` · `[Intimate]` · `[Exhausted]` · `[Tender]` · `[Bitter]` · `[Pleading]` · `[Resigned]` · `[Triumphant]`

### EMOTIONAL WHIPLASH
Juxtaposing conflicting cues on adjacent lines creates dramatic breaks (use once per song max; thrice is a tic):
```
[Spoken word crying]
Why did you leave me
[Laughter]
```

### DELIVERY VS PERSONA
**Persona** (who sings) lives once in Style (`11_VOICES::§7`). **Delivery** (how this passage is sung) lives in Lyrics. Never repeat persona in every section label.

## §7 · AD-LIBS AND BACKING VOCALS

### SUNG BACKING — Round Brackets `( )`
```
Running through the city lights
(hey)
Nothing ever slows me down
(uh, uh)
```
Performed as a background vocal arrangement.

### DIRECTION — Square Brackets `[ ]`
`[adlib hey]` · `[adlib uh]` — requests ad-lib flavour without forcing exact phrasing.

### COMMON AD-LIBS & PLACEMENT
- **Vocabulary:** `hey` · `yeah` · `whoa` · `uh` · `ayy` · `ok` · `woo` · `come on` · `let's go` · `boom` · `clap` · `brr` · `skrrt`
- **Placement:** Put on its **own line** in phrasing gaps between lyrics. End-of-line ad-libs collide with the lead vocal.
- **Answering phrases:** Echoing key words (`I said I'd never call again` / `(never again)`) is the cleanest way to make choruses sound arranged.
- **Budget:** 2–4 ad-libs per verse builds groove; 10 clutters the lead.

## §8 · SPOKEN WORD

### FORMS
- **Basic:**
  ```
  [Spoken word]
  There was a time this street had a different name.
  ```
- **Characterised `[COMMUNITY]`:**
  ```
  [Spoken word — weathered narrator, low and gravelly, unhurried]
  There was a time this street had a different name.
  ```

### USE CASES
- **Intro:** Sets scene before mood locks in.
- **Bridge:** Maximum contrast in a sung track.
- **Outro:** Ends on a thought rather than a chord.
- **Whole track:** Spoken poetry over music bed. For pure narration/stories/ads without singing, use **Suno Speech** (`31_SUNO_STUDIO::§19`, menu `[14]`).

### WRITING FOR SPEECH VS RAP
- Write sentence rhythm, not strict metre (metrical lines get sung).
- Avoid heavy rhyme (turns into accidental rap).
- Write fewer words: speech takes longer than sung melody without sustained notes.
- Punctuate deliberately: `,` = breath, `.` = beat of silence.
- **Distinction:** `[Spoken word]` = conversational, unpitched, free timing. `[Rap]` = beat-locked rhythmic delivery. Mixing label and writing style causes "wrong vocal" failures.

## §9 · DUET AND MULTI-VOICE — MENU [5c]

Requires **three anchors** `[COMMUNITY]`.
- **v6 WARNING:** Duets on v6 frequently collapse into spoken dialogue (~1/60 clean sung takes `[COMMUNITY, tested]`; 100 failed tries reported `[COMMUNITY, asserted]`). On Pro+, prefer **v6.1** ("the two voices will pick up where they are supposed to" `[OFFICIAL, vendor claim, untested]`) and warn users to expect multiple takes.

### THE THREE ANCHORS
1. **Anchor 1 — Style field (`10_STYLE::§6`):** `a duet between a male baritone and a female alto, trading verses`
2. **Anchor 2 — Top of Lyrics field (no colons, per §1):** `[Male and female duet]`
3. **Anchor 3 — Every section header:**
   ```
   [Verse 1]
   [Male]
   I left the door open behind me

   [Chorus]
   [Both]
   And neither of us said a word

   [Verse 2]
   [Female]
   I counted every hour that you didn't call
   ```

### STABILITY, HARMONY & CAST LIMITS
- **Whole sections per singer:** Line-by-line switching inside a verse blurs voices into one hybrid singer `[COMMUNITY]`. Only alternate lines if dramatic call-and-response justifies heavy rerolling.
- **`[Both]` vs Harmony:** `[Both]` yields unison/together, not harmony. Put harmony instructions in Style (`chorus sung in harmony with the female voice above the male`) and keep `[Both]` short in Lyrics.
- **Voice count:** Up to 3 voices works with 3 anchors + whole sections. For 4+, use choir tags (§6).
- **Character names:** `[Ana and Mikhail duet]` in Lyrics + `Ana, a female alto; Mikhail, a male baritone` in Style helps readability and separation, but explicit gender/range words do the real work.

## §10 · CHORDS

### INLINE ROUND BRACKETS `[COMMUNITY]`
Place chord symbols in `( )` immediately before the syllable where harmony changes:
```
(Am) The city sleeps at night (F) beneath the silver moon
(C) Only the wind is singing (G) its age-old song
```
*Fallback:* If a take sings the chord letters aloud, remove inline chords and state harmony as prose in Style (`10_STYLE::§9`). Never use parametric square brackets (`[Chord progression: Am - F - C - G]`, `[Key: A minor]`, `[Tempo: 120 BPM]`).

### CORE PROGRESSIONS
- `I–V–vi–IV` (`C G Am F`) — universal pop
- `vi–IV–I–V` (`Am F C G`) — pop minor entry, sadder
- `I–vi–IV–V` (`C Am F G`) — 1950s/early 60s
- `vi–V–IV–I` (`Am G F C`) — descending modern melancholy
- `I–IV–V` (`C F G`) — blues / early rock
- `ii–V–I` (`Dm G C`) — jazz cadence
- `I–iii–IV–iv` (`C Em F Fm`) — borrowed minor IV sting
- `i–VII–VI–VII` (`Am G F G`) — folk-modal, circular

### GENRE DEFAULTS
- **Pop/Rock:** `I–V–vi–IV` rotations
- **Ballad:** `vi–IV–I–V`, slow harmonic rhythm (1 chord/bar)
- **Trap/Hip-Hop:** `i–VI–III–VII` minor or 2-chord loop
- **EDM:** `i–III–VI–VII`; 1-chord drop
- **Jazz:** `ii–V–I` with 7ths/9ths
- **Blues:** 12-bar (`I I I I · IV IV I I · V IV I V`)
- **Gospel:** `I–IV` with passing chords + heavy plagal cadence
- **Country:** `I–IV–V` with `IV–I` turnaround
- **Folk:** `i–VII–VI–VII` or drone + moving upper voice
- **Cinematic:** `i–VI`, `i–III`; slow, heavy, minimal changes

### HARMONIC DENSITY
Over-specifying chords constrains generative melody. Prefer **Light** (key + feel in Style only) or **Firm** (inline chords on `[Chorus]` only, verses open) over chord-by-chord full songs.

## §11 · ATMOSPHERE AT SECTION LEVEL

Global ambience goes in Style (`10_STYLE::§11`); point-in-time events go here in plain `[ ]` (NEVER parametric `[Sound: Rain]` or `[sound:thunder]`):

- **Environmental:** `[Rain]` · `[Thunder]` · `[Wind]` · `[Ocean waves]` · `[Birds chirping]` · `[Forest]` · `[Fire crackling]` · `[City ambience]`
- **People/Crowds:** `[Applause]` · `[Cheering]` · `[Crowd noise]` · `[Distant chanting]` · `[Stadium ambience]` · `[Clapping]` · `[Audience laughing]` · `[Whistling]`
- **Mechanical:** `[Phone ringing]` · `[Static]` · `[Record scratch]` · `[Beeping]` · `[Bell]`
- **Structural Effects:**
  - `[Silence]` — full stop (never place at the end of a part to be extended; leaves a seam gap `[COMMUNITY]`)
  - `[Fade]` — volume down
  - `[Stop]` — abrupt cut
  - `[Drum fill]` — section transition
  - `[Crossfade]` — smooth transition `[UNVERIFIED: undocumented by Suno, untested on v6 — verify by ear]`

### LIVE RECORDING BOOKENDS
Framing `[Intro]` with `[Stadium ambience]` + `[Distant chanting]` and `[Outro]` with `[Crowd noise]` + `[Applause]` sells a live recording far better than "live" in Style alone.

## §12 · STRUCTURE TEMPLATES

Starting shapes — customize them to avoid generic phrasing:
- **Pop:** `[Intro] -> [Verse 1] -> [Pre-Chorus] -> [Chorus] -> [Verse 2] -> [Pre-Chorus] -> [Chorus] -> [Bridge] -> [Final Chorus] -> [Outro]`
- **Rock:** `[Intro] -> [Verse 1] -> [Chorus] -> [Verse 2] -> [Chorus] -> [Guitar Solo] -> [Bridge] -> [Final Chorus] -> [Outro]`
- **EDM:** `[Intro] -> [Build] -> [Drop] -> [Breakdown] -> [Build] -> [Drop] -> [Outro]`
- **Hip-Hop:** `[Intro] -> [Verse 1] -> [Hook] -> [Verse 2] -> [Hook] -> [Verse 3] -> [Hook] -> [Outro]`
- **Ballad:** `[Intro] -> [Verse 1] -> [Verse 2] -> [Chorus] -> [Verse 3] -> [Chorus] -> [Bridge] -> [Final Chorus] -> [Outro]`
- **Cinematic:** `[Intro] -> [Verse] -> [Build] -> [Chorus] -> [Bridge] -> [Final Chorus] -> [Outro]`
- **Instrumental:** `[Intro] -> [Theme A] -> [Theme B] -> [Development] -> [Theme A] -> [Coda]`
- **Short-Form (<1 min):** `[Hook first] -> [Verse — four lines] -> [Hook Loop]`

### LENGTH MATCHING
~1 minute at moderate tempo = 1 verse + 1 chorus. Too few lyrics for a long target causes padding, drift, or early cuts.
- **Suno:** v6 reaches 8 minutes in one generation (v6.1 max length unpublished); Suno recommends Max Mode past 2 minutes (`30_SUNO_CORE::§4`).
- **Lyria:** Lyria 4 runs 45 s–5 min; Lyria 3.5 up to ~3 min (`50_GOOGLE_LYRIA::§1`).
- **Rule:** Set target length and supply matching word count.

## §13 · THE TOP OF THE LYRICS FIELD

### CLEAN TEMPLATE
```
[Male and female duet]

[Intro]
[Rain]

[Verse 1]
[Male]
first line
second line
```
*(Include cast tag only for multi-voice tracks.)*

### WHAT TO OMIT
- **No parametric header blocks:** Never open with `[BPM: 120] | [Genre: 90s grunge] | [Key: A minor]`, `[Mood: ...]`, or `[Energy: ...]`. Put all of those in Style (`10_STYLE`).
- **`///*****///` separator:** Mythical "quality mode" trigger `[UNVERIFIED — 01_ENTRY::§2]`. Harmless; leave if user likes it, never add or endorse it.

### INSTRUMENTAL TRACKS
Use structural/arrangement tags in Lyrics *plus* the UI Instrumental toggle (toggle alone occasionally leaks vocals `[COMMUNITY]`):
```
[Intro]
[Instrumental]

[Theme A]
[Piano Interlude]

[Build]

[Theme B]
[Guitar Solo]
```

## §14 · OTHER PLATFORMS

- **Transfers from Suno:** Own-line `[Section]` labels, `( )` backing vocals/ad-libs, blank lines between sections.
- **Suno-only:** Stretched vowels, `~`, CAPS syllable stress, bracketed `[Delivery]` lines above lyrics, web editor labels, Exclude Styles.

### GOOGLE LYRIA 4 / 3.5 `[OFFICIAL]`
Place lyrics inside the prompt beneath a `Lyrics:` header with tagged sections (`[Intro]`, `[Verse 1]`, `[Chorus]`) and `( )` for backing vocals/echoes/ad-libs. Optionally sketch structure above with arrows (`[Intro] -> [Verse 1] -> [Chorus]`) or timestamp ranges, or describe the story for auto-lyrics. Match prompt language to lyric language (`50_GOOGLE_LYRIA::§4–§5`).

### ELEVENMUSIC (`music_v2_5`) `[OFFICIAL, 51_ELEVEN_COMPARE::§1]`
- **Text prompts:** Prose timing cues (`lyrics begin at 15 seconds`, `instrumental only after 1:45`). State vocal language explicitly (defaults to prompt language/English; RU/UK, stress marks, and mixed-language tracks undocumented).
- **Composition plans (`chunks[].text`, <=30 chunks / 10 min):**
  - `[Verse 1]` / `[Chorus]` section names (1–100 chars).
  - `(hmmm hmmm)` / `(ooh)` / `(yeah)` / `(ah ah ah ah)` phonetic sounds **ONLY** — putting delivery or breaks in `( )` is an official error.
  - `{guitar solo}` / `{scratching}` / `{instrumental break}` short inline cues (`{whisper}`, `{belted}`, `{choir}`, `{beat drop}` are UNDOCUMENTED — put delivery in English `positive_styles`, e.g., `whispered`, `belted`, `ethereal choir`, or `spoken voiceover` + `negative_styles: ["singing"]`).
- **UI vs API trap:** ElevenCreative UI uses `[energetic guitar solo]` / `[drum fill]` for instrumentals; API plans use `{...}`. Per-section duet speaker tags are undocumented.

### GOOGLE FLOW MUSIC
Sections are built and replaced directly in the UI (`50_GOOGLE_LYRIA::§7`).

### UNIVERSAL CRAFT PRINCIPLES
1. Each section must differ audibly from the preceding one.
2. Passage-specific emotional direction beats a static global mood.
3. Word count must match target duration.

## §15 · CHECKLIST

- [ ] Nothing in `( )` you do not want sung aloud (phonetic sounds only on ElevenMusic API)
- [ ] Nothing in `[ ]` that is a measurement, colon parameter, or mix setting
- [ ] Every section labelled on its own line above its text, separated by blank lines
- [ ] Section labels express local contrast rather than repeating Style prose
- [ ] Emotion cues sit on their own line right above the governed lyric
- [ ] ALL CAPS limited to 1–3 words per section; RU/UK 1-CAP vowel used only to fix verified misstress
- [ ] Ad-libs placed on separate lines in phrasing gaps (2–4/verse max)
- [ ] Duets: all 3 anchors present, whole sections per singer (prefer Suno v6.1 over v6)
- [ ] Chords inline in `( )` before target syllables, or omitted in favour of Style prose
- [ ] No parametric header block at top of Lyrics
- [ ] Word count matches target duration
- [ ] Suno Web: inspected field after using editor labels (no double-labelling)
- [ ] Suno v6 exact lyrics placed in full Lyrics field, never Simple-mode box
- [ ] Lyria: `Lyrics:` header precedes tagged sections
- [ ] Suno Speech: zero labels/tags in Script; delivery placed in Tone (`31_SUNO_STUDIO::§19`)
