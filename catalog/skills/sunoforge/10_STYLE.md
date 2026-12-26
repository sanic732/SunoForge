# SUNOFORGE v5.1.0 — STYLE CRAFT

## §1 · THE SIX-LAYER FRAMEWORK

A Style prompt is not an adjective pile; it answers six questions. Consider all six, then write a layered sentence or a scene (§11, PAINT A SCENE) that implies multiple layers at once. Leave intentionally open questions open; skipping one by accident hands that choice to the model.

| Layer | Name | Core Question |
|---|---|---|
| **Layer 1** | **GENRE** | What tradition is this? |
| **Layer 2** | **MOOD** | What does it feel like? |
| **Layer 3** | **INSTRUMENTATION** | What carries the sound? |
| **Layer 4** | **VOCAL** | Who is singing, and how? |
| **Layer 5** | **STRUCTURE** | How does it unfold? |
| **Layer 6** | **PRODUCTION** | What room was it recorded in? |

### LAYER 1 · GENRE — load-bearing, goes first

- **Format:** `[subgenre]` or `[subgenre] meets [subgenre]` for hybrids.
- **Ceiling:** Usually two genres; a third tends to read as noise [COMMUNITY].
- **Rule:** A subgenre beats its parent genre unless the broad sound is the point.
- **Weighting:** Opening words carry the most weight [COMMUNITY, consistent across independent guides; no controlled test, none on v6]. The model commits to whatever comes first before reading the rest. Method: §3 TIME & PLACE.

Read the genre as intended, not its loudest cliché. Both model and assistant drift toward famous stereotypes; for regional or intimate genres, write the authentic form and block the cliché via tempo and instruments:

- **Odessa / Ukrainian chanson:** ~95–100 BPM, courtyard guitar, bandura, tsymbaly, sopilka, accordion; storytelling voice. NOT émigré-restaurant (Brighton Beach) swing: no fast klezmer/cabaret bounce, nothing near 118+ BPM.
- **"Nothing Else Matters"-style ballad, soft choir:** Chamber ballad: fingerpicked clean guitar, close vocal, strings or soft choir, room reverb. NOT stadium rock: no distorted wall, arena reverb, or big drum fills.

If ambiguous, offer the authentic form first and the famous cliché as the contrasting second variant, never the reverse.

### LAYER 2 · MOOD & ENERGY — one or two compatible words

Pick one or two coexisting moods. Contradictory pairs average out into flatness [COMMUNITY]—unless the contradiction is the point (e.g., a sad banger), where you name it explicitly as a contrast rather than a blend. Method: §4.

- **Works:** `brooding + introspective` · **Averages out:** `dark + euphoric`

### LAYER 3 · INSTRUMENTATION — two or three hero instruments plus texture

Genre already implies a rhythm section; naming defaults wastes words. Name only what makes this track distinct, specifying *how* it is played rather than the bare object. Method: §5. Descriptors: 21_INSTRUMENTS::§1; mix/sound words: 20_VOCAB.

### LAYER 4 · VOCAL — gender, character, delivery, and how it changes

State gender unless the user wants the voice open—then note it will vary across takes [COMMUNITY]. On Suno, the Vocal Gender control beats any prompt wording (30_SUNO_CORE::§8). On Lyria, use a vocal profile (§6). Method: §6. Biographies: 11_VOICES::§7.

### LAYER 5 · STRUCTURE — usually not in the Style field

- **Suno:** Put structure in Lyrics, not Style—*except* when form *is* the genre (twelve-bar blues, AABA jazz standard, call-and-response gospel arrangement), where you name the form in Style. Method: 12_LYRICS.
- **Lyria 4 and 3.5:** Put structure inside the prompt via arrowed section tags (`[Intro] -> [Verse 1] -> [Chorus]`) or timestamp ranges (`[0:00 - 0:10] Intro: …`) [OFFICIAL]. Details: 50_GOOGLE_LYRIA::§4.
- **ElevenMusic:** Structure lives in the section editor or composition plan (51_ELEVEN_COMPARE::§1).

### LAYER 6 · PRODUCTION — the closing phrase

Era, mix character, and recording space. Numbers go here as ordinary prose: tempo, key, stereo width, compression character. Method: §9.

### WHERE PARAMETERS GO

Write all parameters as natural prose inside Style:

- **DO:** `92 BPM, D minor, heavily compressed, wide stereo field`
- **AVOID:** `[BPM: 92] [Key: D minor] [compression: heavy] [wide stereo field]`

No covered platform documents bracketed parameter syntax, and no controlled test shows an effect [COMMUNITY]. Despite legacy guides, square brackets have documented jobs only as section labels (Suno's Lyrics field, 12_LYRICS; Lyria 4 / 3.5 prompts), as prose production cues on Suno v6.1 (12_LYRICS::§4) and as Lyria timestamp ranges (50_GOOGLE_LYRIA::§4). Legacy bracket repair: 14_REPAIR::§3.

## §2 · ONE FRAMEWORK, THREE VENDOR GUIDES

Three vendor prompt guides map directly onto our six layers (`Genre + Mood + Instrumentation + Vocal + Structure + Production`):

- **GOOGLE, Lyria prompt guide (4 / 3.5 / Clip) [OFFICIAL]:** "Lead your prompt with the primary genre" (with era) → instruments and how they sound together → numeric "Tempo (BPM)" and "Key and Scale" → mood → vocal profile (gender, range, timbre) → structure (section tags or timestamps) → lyrics under `Lyrics:`.
- **ELEVENLABS, Eleven Music best practices [OFFICIAL, https://elevenlabs.io/docs/overview/capabilities/music/best-practices]:** "A prompt answers five questions, whether you intend it to or not: genre, mood, instrumentation, tempo, and production era." Quoted guidance: 51_ELEVEN_COMPARE::§1.
- **SUNO, v6 / v6.1 [OFFICIAL]:** Natural-language musician brief in Style (genre, era, instruments, vocal, production, prose BPM/key), with structure and `[bracket]` cues in Lyrics.

**WHAT AGREES:** Genre + era first, named instruments, mood, vocal (gender/range/character), numeric tempo and key, and structure separated from sonic description. Vendors agree on ingredients and front-loading genre; subsequent ordering is stylistic.

**WHAT DIFFERS (packaging, not substance):**
- Google puts structure *inside* the prompt (tags/ranges); Suno keeps it in Lyrics.
- ElevenLabs treats production era as a dial that can turn mid-song; we place production as the closing Layer 6 signature.
- Google places mood after tempo; we put it second. Both work once genre is front-loaded.

### WHICH SHAPE PER TARGET

- **SUNO:** Six layers in 1–2 Style sentences (or a scene). Structure in Lyrics. Prose `"92 BPM, D minor"` in Layer 6 [OFFICIAL wording in Suno Genre Wheel; adherence COMMUNITY]. Set Variety to 0 if the sentence was engineered (30_SUNO_CORE::§4).
- **LYRIA 4 / 3.5:** Google's order: genre + era first, instruments (with production words folded in), `"at 92 BPM, in D minor"`, mood, vocal profile + language, section tags or timestamp ranges, then `Lyrics:` with matching section tags [OFFICIAL]. Details: 50_GOOGLE_LYRIA::§3–§5.
- **ELEVENMUSIC:** Answer the five questions, then narrate the arrangement in order (`"start with just…, then bring in…"`); studio language steers the mix [OFFICIAL]. Details: 51_ELEVEN_COMPARE::§1.

**TEMPO:** When tempo matters, give numeric BPM on every platform, adding a feel phrase when numbers fall short (`"a slow, swaying pace at 72 BPM"`). Words-only tempo still works; the repair engine keeps the feel words and appends the number (14_REPAIR::§3 row 11).

## §3 · TIME & PLACE — Layer 1 in practice · menu [2a]

A bare genre is a category. Era + place + scene specifies an actual recording—implying room acoustics, gear, mix aesthetic, and cultural code in the same word budget [COMMUNITY].

### THE SUBSTITUTION TABLE

| Generic | Time & Place Replacement | Generic | Time & Place Replacement |
|---|---|---|---|
| heavy metal | 1980s LA Sunset Strip glam metal | country | 1970s Nashville outlaw country |
| electronic | late-90s Bristol trip-hop | reggae | 1970s Kingston roots reggae |
| hip hop | 1994 East Coast boom bap, MPC60 texture | soul | late-60s Memphis soul |
| rock | mid-90s Seattle grunge | disco | late-70s Studio 54 disco |
| jazz | 1959 New York cool jazz | trap | 2015 Atlanta trap |
| pop | early-2000s Scandinavian pop | synthwave | 2018 retrowave, neon city |
| lo-fi | 2020s Bandcamp bedroom lo-fi | phonk | 2022 drift phonk, slowed and distorted |
| folk | late-60s Laurel Canyon folk | house | late-80s Chicago acid house |
| punk | 1977 London punk | techno | peak-time 2015 Berlin techno |
| R&B | mid-90s Atlanta R&B | garage | early-2000s UK garage |
| ambient | early-90s Warp Records ambient | funk | 1970s New Orleans funk |

### CONSTRUCTION

`[decade or era] + [city or region] + [scene or subculture] + [core genre]`

Two sharp anchors beat four vague ones. `"1977 London punk"` uses three. `"Peak-time Berlin techno"` drops the decade because `"peak-time"` carries the function.

### ONE IDEA, THREE PLACEMENTS

One brief lands in distinct sonic worlds depending on intent, which is why we offer variants rather than one answer (01_ENTRY::§3):

- **"a sad song":** `early-2000s Reykjavík post-rock` (vast) · `late-night Tokyo lo-fi hip-hop` (background) · `mid-90s Manchester Britpop ballad` (sung at someone)
- **"something energetic to dance to":** `peak-time 2015 Berlin techno` · `early-2000s Parisian French house` · `late-80s Chicago acid house`
- **"epic, cinematic":** `2010s Hollywood trailer orchestral` · `late-70s Italian giallo score` · `2020s dark fantasy cinematic`

### WHEN TO SKIP IT

Skip decades when the subgenre already encodes its era (`"1980s synthwave"` wastes words):

`synthwave` · `vaporwave` · `city pop` · `boom bap` · `drift phonk` · `dungeon synth` — pair the name directly with texture descriptors.

### THE FAILURE MODE

Time & Place fails when era and instruments collide unintentionally. `"1959 New York cool jazz with heavy 808 sub bass"` asks for two incompatible recordings, forcing the model to drop one. Intentional collisions need a hybrid bridge (11_VOICES::§10).

## §4 · MOOD & ENERGY — Layer 2 · menu [2a]

### THE PALETTE

| Mood | Meaning | Mood | Meaning |
|---|---|---|---|
| **uplifting** | positive, lifting | **aggressive** | confrontational |
| **melancholic** | sad, contemplative | **playful** | light, teasing |
| **haunting** | eerie, lingering | **bittersweet** | two feelings at once |
| **dark** | gloomy, ominous | **triumphant** | victorious |
| **joyful** | happy, celebratory | **somber** | grave |
| **nostalgic** | wistful, backward-looking | **intimate** | close, personal |
| **romantic** | tender | **defiant** | rebellious |
| **intense** | powerful, dramatic | **vulnerable** | exposed |
| **dreamy** | ethereal, floating | **sultry** | sensual |
| **peaceful** | calm, unhurried | **brooding** | heavy and inward |
| **anxious** | tense, unsettled | **introspective** | self-examining |
| **euphoric** | blissful, ecstatic | **weary** | tired but still going |
| **mysterious** | enigmatic | **reverent** | awed, devotional |

### ENERGY, AS PROSE

Write energy as natural prose, never bracketed tags:

- **DO:** `low energy, barely moving` — **AVOID:** `[Energy: Low]`
- **DO:** `steady mid-tempo drive` — **AVOID:** `[Energy: Medium]`
- **DO:** `full-force, everything at once` — **AVOID:** `[Energy: High]`
- **DO:** `builds from near-silence to a wall` — **AVOID:** `[Energy: Low->High]`

State rising arcs explicitly; dynamic trajectories cannot be inferred from genre alone.

### WORDS THAT LOOK LIKE MOODS AND ARE NOT

`cool` · `nice` · `great` · `beautiful` · `amazing` · `wonderful` · `good` · `vibey`

Every genre claims these; they carry zero musical information and waste prompt weight [COMMUNITY]. `"Epic"` is borderline: specific in trailer/cinematic work, empty elsewhere—use `"intense"` or `"triumphant"` outside cinematic scoring.

### SEPARATE FROM MOOD: WORDS THAT DEGRADE AUDIO

Words naming audio defects tend to summon them. The list: **13_DIAGNOSE::§4**.

## §5 · INSTRUMENTATION — Layer 3 · menu [2b]

### HERO INSTRUMENTS

A hero instrument is what a listener names first when describing the track. Pick two, occasionally three; genre implies the supporting rhythm section.

- **AVOID:** `piano, drums, bass, guitar, synth, pads, strings` — Seven equal claims give no focal point, yielding a generic full arrangement [COMMUNITY].
- **DO:** `overdriven Rhodes, brushed drums, upright bass` — Three instruments, clear sonic lead.

### NAME THE PLAYING, NOT THE OBJECT

Bare instrument names span wide timbral ranges; playing-style and tone adjectives narrow the record:

- **guitar:** `jangly clean Fender tone` · `heavy downtuned palm-muted riffs` · `gritty slide in open tuning`
- **piano:** `intimate close-mic grand` · `dusty lo-fi electric piano`
- **drums:** `tight punchy acoustic kit` · `brushed, relaxed shuffle`
- **bass:** `deep upright, walking line`

Full genre-mapped catalogue (guitars, keys, drums, bass, strings, brass, winds): **21_INSTRUMENTS::§1**.

### TEXTURE

One capture-texture phrase outperforms adding a fourth instrument:

`tape-saturated` · `vinyl crackle` · `digital and clean` · `gritty and unprocessed` · `analog warmth` · `plate-verb sheen` · `close and dry` · `washed in room`

### THE ARITHMETIC

2–3 hero instruments + 1 playing-style adjective each + 1 texture word = 5–7 words carrying nearly the entire sonic identity while leaving budget for the other five layers.

## §6 · VOCAL DIRECTION — Layer 4 · menu [2c]

### THE FOUR PARTS

1. **GENDER:** Stated explicitly, always.
2. **RANGE:** `soprano`, `alto`, `tenor`, `baritone`, `bass`.
3. **CHARACTER:** Timbre and vocal wear.
4. **DELIVERY:** Phrasing style and mic/room space.

Examples:
- `female alto, warm and slightly smoky, conversational phrasing, close-mic`
- `male baritone, gravelly and worn, half-spoken, dry room`
- `boy soprano, unforced clarity, cathedral reverb behind it`

### GENDER IS NOT OPTIONAL

Omitting gender causes random switching across takes [COMMUNITY]. State gender positively. Negative phrasing (`no male vocals`) puts the unwanted token in context and often triggers the opposite [COMMUNITY, widely reproduced]:

- **DO:** `solo female vocalist, breathy soprano, intimate delivery`
- **AVOID:** `no male vocals, female singer preferred`

- **Suno:** Pair the dedicated **Vocal Gender** selector (30_SUNO_CORE::§8) with positive Style prose, and use Exclude Styles cleanly (30_SUNO_CORE::§3). Vocal character prose alters *delivery*, not recurring singer identity—for consistent singer identity across songs, use Suno Voices (30_SUNO_CORE::§5 [COMMUNITY, tested]). Never stack gender negatives or legacy bracketed voice tags; they fight the native selector.
- **Lyria:** Adapt one of Google's five vocal profiles [OFFICIAL], e.g.: `"Female Alto: Rich, warm, and husky lower range. Smoky timbre with a soulful, resonant chest voice."` (Google's Lyria prompt guide, CC BY 4.0: https://aistudio.google.com/docs/lyria-prompt-guide.md). Full five: 50_GOOGLE_LYRIA::§5.

### VOCAL ARC — how the voice changes across the track

Direct the voice to evolve across the track rather than staying static [OFFICIAL for Lyria 3 Pro]:

- `starts guarded and close, opens up through the second half, ends almost shouted`
- `confident throughout, then drops to nearly a whisper for the final lines`
- `grows quieter and calmer toward the end`

- **Lyria:** Pairs naturally with timestamp ranges (50_GOOGLE_LYRIA::§4); the 3.5 guide omits this example, so treat it as worth testing rather than guaranteed.
- **ElevenLabs:** Documents mid-song evolution for production era, which `"can turn mid-song"` [OFFICIAL].
- **Suno:** Express vocal evolution per section in Lyrics rather than Style (12_LYRICS::§6, delivery direction). Per-line delivery shapes a line; vocal arcs shape the song.

### VOCAL WORDS FROM SUNO'S OWN v6.1 PRESETS

Native Style phrasing from Suno's presets [OFFICIAL wording · Suno v6.1 Genre Wheel, suno.com/labs/genre-wheel, read 2026-12-21] (shows words are native, not how strictly v6.1 follows them):

- **Language:** `clear french diction` · `clear hindi diction` · `clear indonesian diction` — place `"clear {language} diction"` beside gender and range: `"female alto, warm chest voice, clear Indonesian diction, close-mic"`.
- **Texture:** `raw unedited vocals` · `gentle understated vocals` · `theatrical vocals`
- **Layering:** `whispered doubles` · `wide harmonies` · `lush vocal stacks` · `gang vocals`
- **Placement:** `panned ad-libs` · `subtle autotune` · `smooth legato phrasing` · `melismas`

A Wheel phrase is one Layer 4 detail, not a full voice—still name gender and range first.

### WHAT VOCAL DESCRIPTION CANNOT DO

Prompts are directional and cannot clone a named living singer: blocked on Lyria [OFFICIAL], mapped to `"similar styles"` on Suno [COMMUNITY: interface message], and a licensing issue everywhere (sound-alike translation: 11_VOICES::§12; legal rules: 61_LEGAL). To sing in your own voice on Suno, use its dedicated consent-gated feature (30_SUNO_CORE::§5; menu [5e]).

## §8 · STRUCTURE — Layer 5, and where it actually goes

Structure usually belongs outside Style:

| Platform | Where Structure Goes | Reference |
|---|---|---|
| **SUNO** | Section labels in the Lyrics field | 12_LYRICS |
| **LYRIA** | Section tags or `[0:00 - 0:10]` ranges in the prompt [OFFICIAL] | 50_GOOGLE_LYRIA::§4 |
| **FLOW** | Built section-by-section in the interface | 50_GOOGLE_LYRIA::§7 |
| **ELEVEN** | Narrated in order in prompt, then edited per section | 51_ELEVEN_COMPARE::§1 |

### THE EXCEPTION: WHEN FORM IS GENRE

Name form in Style (near Layer 1) *only* when the form defines the tradition:

`twelve-bar blues form` · `AABA jazz standard form` · `call-and-response gospel arrangement` · `strophic folk ballad, same melody every verse` · `four-on-the-floor with a long build and a single drop`

### WHY THIS SPLIT MATTERS

Describing full arrangements in Style wastes high-weight front-end tokens on structure the model already reads from Lyrics, pushing genre and vocal anchors backward. Long-track drift over 3–4+ minutes is a failure-mode issue handled in **14_REPAIR::§5**.

## §9 · PRODUCTION SIGNATURE — Layer 6 · menu [2e]

Layer 6 defines what the recording sounds like as a physical object—tape, room, console, and year rather than notes.

### ENVIRONMENT PRESETS

- **POLISHED STUDIO MASTER:** `clean and balanced, wide stereo, modern commercial polish`
- **LO-FI DEMO TAPE:** `tape saturation, hiss, warm analog degradation, narrow stereo, a little wow and flutter`
- **BEDROOM RECORDING:** `close-mic, dry, minimal reverb, small space, honest and unfixed`
- **LIVE CONCERT:** `stage reverb, crowd presence, natural room, instruments bleeding into each other's microphones`
- **FESTIVAL PA:** `enormous low end, wide stereo, outdoor decay, punchy transients`
- **VINTAGE ANALOG STUDIO:** `tape warmth, valve compression, round and forgiving, 1970s aesthetic`
- **1980s LARGE-FORMAT CONSOLE:** `bright and punchy, gated snare sheen, wide and clean`
- **1970s SOUTHERN SOUL ROOM:** `tight groove, ribbon-microphone warmth, vintage stereo spread`
- **CATHEDRAL OR LARGE HALL:** `long decay, distant choir, ethereal, everything swimming`
- **UNDERGROUND CLUB:** `heavy bass in a small room, close and sweaty, loud monitors, gritty`
- **MODERN TRAP POLISH:** `pumping sidechain, deep sub, crisp highs, wide top end`

### MIX CHARACTER, IN ONE PHRASE

Translating listener feel ("warmer", "brighter", "bigger") into studio mix terms:

| Listener Goal | Production Phrase |
|---|---|
| **warm** | `analog saturation, tape warmth, vinyl crackle` |
| **polished** | `clean mix, balanced dynamics, bright and commercial` |
| **raw** | `unprocessed, distorted, gritty, left rough` |
| **spacious** | `ambient, wide pads, reverb-forward, ethereal` |
| **punchy** | `tight low end, fast transients, in your face` |
| **cinematic** | `wide field, orchestral dynamics, deep front-to-back` |
| **minimal** | `sparse, space between everything, nothing added` |

Spatial, stereo, depth, and reverb-decay vocabulary: **20_VOCAB**.

### TEMPO AND KEY GO HERE

Write both as prose numbers on every covered platform: `92 BPM, D minor` [OFFICIAL for Lyria and ElevenMusic; OFFICIAL wording on Suno Genre Wheel, adherence COMMUNITY]. Add groove feel when count alone isn't enough: `unhurried, with a heavy backbeat, 92 BPM`. Genre-suited keys/tempos: **20_VOCAB**.

## §11 · ATMOSPHERE AND SCENE

### PAINT A SCENE, NOT A SPEC SHEET

- **TECHNICAL:** `melancholic, acoustic guitar, female vocal, reverb`
- **SCENE:** `someone playing guitar alone on a wet rooftop at three in the morning, city lights smeared through the water`

Both target the same track, but situations imply tempo, dynamics, register, and space simultaneously [COMMUNITY — reported consistently]. Vendors endorse it directly: Suno's v6 example is `"Make a song that feels like midnight on a rooftop"`, and ElevenLabs notes `"High-level prompts like 'ad for a sneaker brand'… are often enough"` [OFFICIAL].

### ERA AND VISUAL AESTHETIC

`neon city at night, synthwave` · `sepia Laurel Canyon sunset, 1970s folk` · `cyberpunk rain, reflected signage` · `torchlit stone halls, medieval fantasy` · `1940s detective noir, smoke and venetian blinds` · `abandoned industrial decay, post-Soviet winter`

### AMBIENT SOUND

Request environmental sound in prose inside Style, never as bracketed sound tags ([UNVERIFIED], same parametric family as §1; repair in 14_REPAIR::§3):

- **DO:** `with rain and distant thunder under the intro` · `a room with people in it — glasses, low conversation`
- **AVOID:** Bracketed parametric sound tags. (Section-level crowd/applause cues belong in Lyrics: 12_LYRICS::§11.)

### IMAGE TO SOUND

On platforms accepting image/video references—Lyria 3.5 (up to 10 images) and Suno v6 (images and video) [OFFICIAL; 50_GOOGLE_LYRIA::§6, 31_SUNO_STUDIO::§7]—translate visual cues explicitly into musical consequences (useful whenever someone asks for "darker" or "brighter" sound):

| Visual Cue | Musical Consequence |
|---|---|
| **dark, night** | minor key, low tempo, sparse, air and reverb |
| **bright daylight** | major key, up-tempo, dry, present |
| **forest, water, stone** | acoustic instruments, natural room, organic |
| **neon, glass, traffic** | synthetic, sequenced, urban, modern polish |
| **open water, horizon** | slow, wide, unhurried, long decays |
| **a crowd of people** | up-tempo, rhythmic, live-sounding |
| **faded photograph** | vintage instruments, tape warmth, nostalgic |
| **rain and fog** | melancholic, reverb-forward, intimate |

## §13 · ASSEMBLY

### ORDER OF OPERATIONS

1. **Genre via Time & Place** (§3)
2. **Mood**, 1–2 words (§4)
3. **2–3 hero instruments + playing style + texture** (§5)
4. **Vocal:** gender, range, character, delivery (§6)
5. **Structure** → Lyrics field / platform tags (§8 → 12_LYRICS)
6. **Production signature + tempo + key** (§9)

Read back in one breath: if it does not describe a single believable record, a layer is missing or two layers are fighting.

### WORKED EXAMPLE · SUNO

**Brief:** `"something about leaving home, but not sad exactly"`
- **L1:** `late-60s Laurel Canyon folk` · **L2:** `bittersweet, unhurried` · **L3:** `fingerpicked nylon-string guitar, brushed drums, distant pedal steel` · **L4:** `female alto, unpolished, close and conversational` · **L5:** verses + repeated chorus, no bridge (in Lyrics) · **L6:** `warm analog tape, dry and close, 78 BPM, G major`

```text
late-60s Laurel Canyon folk, bittersweet and unhurried, fingerpicked
nylon-string guitar with brushed drums and distant pedal steel, female alto,
unpolished and conversational, close-mic, warm analog tape, dry room,
78 BPM, G major
```

### THE SAME BRIEF · LYRIA 4 / 3.5

Google's order (production folded into instruments, structure in-prompt; custom lyrics follow under `Lyrics:` with matching tags per 50_GOOGLE_LYRIA::§5):

```text
Late-1960s Californian canyon folk, bittersweet and unhurried. Fingerpicked
nylon-string guitar, brushed drums and a distant pedal steel, warm and close.
A relaxed walking pace at 78 BPM, in G major. Female Alto: unpolished and
conversational, recorded very close, singing in English.
[Intro] -> [Verse 1] -> [Chorus] -> [Verse 2] -> [Chorus] -> [Outro]
```

### THE SAME BRIEF · ELEVENMUSIC

Five questions answered, arrangement narrated chronologically:

```text
Late-1960s Laurel Canyon folk, bittersweet and unhurried, 78 BPM in G major.
Start with just a fingerpicked nylon-string guitar, bring in brushed drums on the
first chorus, then a distant pedal steel. A female alto, unpolished and close.
Warm analog tape, dry room.
```

### LENGTH DISCIPLINE

Front-loading beats word count [COMMUNITY — universal consensus across independent sources]: order first, length second. Version-specific character limits and Suno length-preference debates live in **30_SUNO_CORE::§2**.

Version-independent rule: past roughly ten competing Style descriptors, they start contradicting each other (`"specific"` != `"short"`—for Suno v6.1, Suno encourages longer, detailed instructions when targeting specific song sections via `[bracket]` cues; 30_SUNO_CORE::§2 [OFFICIAL, vendor claim, untested]). Cut any word that does not change the sound in your head.

### VARIANTS, NOT ANSWERS

Deliver two distinct readings per brief by default, three on request (01_ENTRY::§3). Hold Layers 2, 4, and 5 steady while swapping Layer 1 to build genuinely different records from the same emotional intent:

- **A:** `late-60s Laurel Canyon folk` — straightforward reading
- **B:** `early-90s slowcore` — same feeling, more space, more weight
- **C:** `1970s Nashville outlaw country` — same story, told by someone harder

## §14 · CHECKLIST

Before any Style prompt goes out:

- [ ] Genre is a subgenre anchored by era or scene, placed first
- [ ] Two genres at most
- [ ] One or two coexisting moods
- [ ] Two or three hero instruments, each with a playing-style word
- [ ] One recording-texture word
- [ ] Vocal gender stated positively; range and character present
- [ ] Zero gender negatives anywhere
- [ ] Structure in Lyrics (or platform structure tags), not Style—unless form *is* the genre
- [ ] Production signature closes the prompt
- [ ] Numeric BPM (plus feel phrase where helpful) and key named (§9)
- [ ] On Suno: Variety set to 0 if the Style sentence was engineered (30_SUNO_CORE::§4)
- [ ] Zero bracketed parameters—every number and setting written as prose
- [ ] No named living artists
- [ ] Reads aloud in one breath as a believable record

If a user-supplied prompt fails any item above, route it to an audit (menu [12], engine in **13_DIAGNOSE**).
