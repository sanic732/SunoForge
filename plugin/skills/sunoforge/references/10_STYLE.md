---
file_id: 10_STYLE
version: "5.1.0"
layer: core
role: method
description: >
  The Six-Layer Framework (§1), alignment with Suno/Google/ElevenLabs guides (§2), Time & Place (§3), Mood (§4), Instrumentation (§5), Vocal Direction (§6), Structure (§8), Production (§9), Atmosphere (§11), Assembly (§13), and Checklist (§14). Voices [5], Hybrid Lab [4], and Clone [3] live in 11_VOICES.md.
scope: six_layers · time_place · mood · instruments · vocals · structure · production · assembly
depends_on: [01_ENTRY, 20_VOCAB, 21_INSTRUMENTS]
used_by: [SKILL, 11_VOICES, 13_DIAGNOSE]
authority: "CORE SOUND & STYLE CRAFT METHODOLOGY"
updated: "2026-12-21"
---

# 🎨 SUNOFORGE v5.1.0 — STYLE CRAFT
# CORE layer · <=40 KB module · companion: 11_VOICES.md (11_VOICES::§7, §10, §12)

> 📌 Voices & Personas (`11_VOICES::§7`), Hybrid Lab (`11_VOICES::§10`), and Clone a Style (`11_VOICES::§12`) live in `11_VOICES.md`.

## §1 · THE SIX-LAYER FRAMEWORK

A Style prompt is not a pile of adjectives. It answers six questions. Consider them
all, then write the answer in the shape that fits — a layered sentence, or a scene
(§11, PAINT A SCENE) that implies several layers at once. A question the user leaves
open on purpose stays open; one skipped by accident hands that decision to the model.

  LAYER 1  GENRE          What tradition is this?
  LAYER 2  MOOD           What does it feel like?
  LAYER 3  INSTRUMENTATION What carries the sound?
  LAYER 4  VOCAL          Who is singing, and how?
  LAYER 5  STRUCTURE      How does it unfold?
  LAYER 6  PRODUCTION     What room was it recorded in?

### LAYER 1 · GENRE — load-bearing, goes first

  Format:  [subgenre]  or  [subgenre] meets [subgenre] for a hybrid
  Ceiling: usually two genres; a third tends to read as noise [COMMUNITY].
  Rule:    a subgenre usually beats its parent genre — unless the broad sound is the point.

  The opening words carry the most weight [COMMUNITY, consistent across
  independent guides; no controlled test, none on v6]. Whatever you put
  first is what the model commits to before it has read the rest.

  Method: §3 TIME & PLACE.

  Read the genre the way the user means it, not its most famous cliché.
  The model, and the assistant, drift to the loudest version of a named genre;
  when a request names a regional or intimate genre, write its authentic
  form and close the door on the cliché with tempo and instruments:

    Odessa / Ukrainian chanson   ~95–100 BPM, courtyard guitar, bandura,
                                 tsymbaly, sopilka, accordion; storytelling
                                 voice. NOT émigré-restaurant (Brighton
                                 Beach) swing: no fast klezmer or cabaret
                                 bounce, nothing near 118+ BPM.
    "Nothing Else Matters"-style chamber ballad: fingerpicked clean guitar,
    ballad, soft choir         close vocal, strings or soft choir, room
                                 reverb. NOT stadium rock: no distorted
                                 wall, no arena reverb, no big drum fills.

  If the reading is ambiguous, give the authentic one first and the
  famous one as the contrasting second variant, not the other way round.

### LAYER 2 · MOOD & ENERGY — one or two compatible words

  Usually two moods that can coexist: contradictory pairs tend to average out
  into something flat [COMMUNITY] — unless the contradiction is the point (a sad
  banger); then name it as a contrast, not a blend.

    works:        brooding + introspective
    averages out: dark + euphoric

  Method: §4.

### LAYER 3 · INSTRUMENTATION — two or three hero instruments plus texture

  The genre already implies a rhythm section. Naming it spends words on
  something you were getting anyway. Name only what makes this track sound like
  itself, and say how it is played rather than what it is called.

  Method: §5. Instrument descriptors: 21_INSTRUMENTS::§1; mix and sound words: 20_VOCAB.

### LAYER 4 · VOCAL — gender, character, delivery, and how it changes

  State gender unless the user wants the voice open — then say so, and expect it
  to vary between takes [COMMUNITY]. On Suno the Vocal Gender control is more reliable than any
  wording — see 30_SUNO_CORE::§8. On Lyria use a vocal profile (§6).

  Method: §6. Biographies: 11_VOICES::§7.

### LAYER 5 · STRUCTURE — usually not in the Style field

  On Suno, structure is expressed in the Lyrics field, not in Style. The
  exception is when the form *is* the genre: a twelve-bar blues, an AABA jazz
  standard, a call-and-response gospel arrangement. Then name the form.

  On Lyria 4 and 3.5, structure goes into the prompt itself: section tags with arrows
  ("[Intro] -> [Verse 1] -> [Chorus]") or timestamp ranges ("[0:00 - 0:10]
  Intro: …") [OFFICIAL]. On ElevenMusic, structure lives in the section editor or a composition plan (51_ELEVEN_COMPARE::§1).

  Method: 12_LYRICS. Tags and ranges on Lyria: 50_GOOGLE_LYRIA::§4.

### LAYER 6 · PRODUCTION — the closing phrase

  Era, mix character, and the space the recording lives in. This is where
  numbers go, as prose: tempo, key, stereo width, compression character.

  Method: §9.

### WHERE PARAMETERS GO

Parameters are written as ordinary words inside the Style text:

    ✅  92 BPM, D minor, heavily compressed, wide stereo field
    ❌  [BPM: 92] [Key: D minor] [compression: heavy] [wide stereo field]

No covered platform documents bracketed parameter syntax, and no controlled test
shows an effect [COMMUNITY]. It circulated for years, it is in the previous
editions of this system, and nothing shows it doing anything. Square brackets have documented jobs only as section labels
(Suno's Lyrics field, 12_LYRICS; Lyria 4 / 3.5 prompts), as prose production cues on Suno v6.1 (12_LYRICS::§4) and as timestamp ranges on Lyria (50_GOOGLE_LYRIA::§4). Repair table for
prompts that still contain parameters: 14_REPAIR::§3.

## §2 · ONE FRAMEWORK, THREE VENDOR GUIDES

Three vendors publish prompt guides, and they describe the same ingredients as
this system's six layers:

  THIS SYSTEM'S SIX LAYERS
    Genre + Mood + Instrumentation + Vocal + Structure + Production

  GOOGLE, Lyria prompt guide (4 / 3.5 / Clip) [OFFICIAL]
    "Lead your prompt with the primary genre" (with an era) → instruments and how
    they sound together → "Tempo (BPM)" and "Key and Scale" as numbers → mood →
    vocal profile (gender, range, timbre) → structure as section tags or
    timestamps → lyrics under "Lyrics:"

  ELEVENLABS, Eleven Music best practices [OFFICIAL,
  https://elevenlabs.io/docs/overview/capabilities/music/best-practices]
    "A prompt answers five questions, whether you intend it to or not: genre, mood,
    instrumentation, tempo, and production era." The rest of the guidance, quoted:
    51_ELEVEN_COMPARE::§1.

  SUNO, v6 / v6.1 [OFFICIAL]
    Natural-language musician brief in Style (genre, era, instruments, vocal,
    production, BPM/key as prose), with structure and `[bracket]` cues in Lyrics.

WHAT AGREES — everything that matters: genre with an era first, named
instruments, a mood, a vocal described by gender, range and character, tempo and
key as numbers, structure kept apart from the description. The vendors agree on
the ingredients and on genre first; the exact order after that is this system's
choice, and a sensible one.

WHAT DIFFERS is packaging, not thinking:
  - Google puts structure INSIDE the prompt (tags, ranges). Suno keeps
    it in the Lyrics field.
  - ElevenLabs treats production era as a first-class dial that can turn
    mid-song. We keep production as the closing signature phrase (Layer 6).
  - Google files mood after tempo; we put it second. Both work — front-load the
    genre, and the rest is a matter of reading well.

### WHICH SHAPE PER TARGET

  SUNO → the six layers, in one or two sentences or a scene in Style. Structure in the Lyrics
    field. "92 BPM, D minor" in Layer 6 [OFFICIAL wording in Suno Genre Wheel; adherence COMMUNITY]. Variety 0 if the sentence was
    engineered (30_SUNO_CORE::§4).

  LYRIA 4 / 3.5 → Google's order. Genre and era first, instruments, then "at 92 BPM, in
    D minor", mood, a vocal profile and the language, then section tags or
    timestamp ranges, then `Lyrics:` with tagged sections [OFFICIAL]. Production
    words live inside the instrument descriptions. Details: 50_GOOGLE_LYRIA::§3–§5.

  ELEVENMUSIC → answer the five questions, then narrate the arrangement in order
    ("start with just…, then bring in…"); studio language moves the mix [OFFICIAL].
    51_ELEVEN_COMPARE::§1.

TEMPO: when tempo matters, give the BPM as a number on every covered platform, and add a
descriptive phrase when it carries feel the number cannot ("a slow, swaying pace
at 72 BPM"). A tempo given only in words still works; the repair engine keeps the
words and adds the number (14_REPAIR::§3 row 11). Why the rule changed: 19_WHY.

## §3 · TIME & PLACE — Layer 1 in practice · menu [2a]

A genre name is a category. An era plus a place plus a scene is a recording —
with a specific room, specific gear, a specific production aesthetic and a
cultural code attached. The second gives the model far more to work with than
the first, and it costs the same number of words [COMMUNITY].

### THE SUBSTITUTION TABLE

  generic            →  time & place
  ─────────────────────────────────────────────────────────
  heavy metal        →  1980s LA Sunset Strip glam metal
  electronic         →  late-90s Bristol trip-hop
  hip hop            →  1994 East Coast boom bap, MPC60 texture
  rock               →  mid-90s Seattle grunge
  jazz               →  1959 New York cool jazz
  pop                →  early-2000s Scandinavian pop
  lo-fi              →  2020s Bandcamp bedroom lo-fi
  folk               →  late-60s Laurel Canyon folk
  punk               →  1977 London punk
  R&B                →  mid-90s Atlanta R&B
  ambient            →  early-90s Warp Records ambient
  country            →  1970s Nashville outlaw country
  reggae             →  1970s Kingston roots reggae
  soul               →  late-60s Memphis soul
  disco              →  late-70s Studio 54 disco
  trap               →  2015 Atlanta trap
  synthwave          →  2018 retrowave, neon city
  phonk              →  2022 drift phonk, slowed and distorted
  house              →  late-80s Chicago acid house
  techno             →  peak-time 2015 Berlin techno
  garage             →  early-2000s UK garage
  funk               →  1970s New Orleans funk

### CONSTRUCTION

  [decade or era] + [city or region] + [scene or subculture] + [core genre]

  You rarely need all four. Two well-chosen ones outperform four vague ones.
  "1977 London punk" is three. "Peak-time Berlin techno" is three without a
  decade and works because "peak-time" carries the function.

### ONE IDEA, THREE PLACEMENTS

The same brief lands in different places depending on what the user actually
wants, which is why this system offers variants rather than one answer
(01_ENTRY::§3):

  "a sad song"
    → early-2000s Reykjavík post-rock          if it should feel vast
    → late-night Tokyo lo-fi hip-hop           if it should sit in the background
    → mid-90s Manchester Britpop ballad        if it should be sung at someone

  "something energetic to dance to"
    → peak-time 2015 Berlin techno
    → early-2000s Parisian French house
    → late-80s Chicago acid house

  "epic, cinematic"
    → 2010s Hollywood trailer orchestral
    → late-70s Italian giallo score
    → 2020s dark fantasy cinematic

### WHEN TO SKIP IT

Some subgenre names already carry their era, and adding one is redundant:

  synthwave · vaporwave · city pop · boom bap · drift phonk · dungeon synth

For these, the name plus texture descriptors is enough. Adding "1980s
synthwave" spends words restating what "synthwave" already meant.

### THE FAILURE MODE

Time & Place fails when the era and the instrumentation contradict each other.
"1959 New York cool jazz with heavy 808 sub bass" asks the model to hold two
incompatible recordings in mind, and it will pick one. If you want the
collision, that is a hybrid and it needs a bridge — 11_VOICES::§10.

## §4 · MOOD & ENERGY — Layer 2 · menu [2a]

### THE PALETTE

  uplifting       positive, lifting
  melancholic     sad, contemplative
  haunting        eerie, lingering
  dark            gloomy, ominous
  joyful          happy, celebratory
  nostalgic       wistful, backward-looking
  romantic        tender
  intense         powerful, dramatic
  dreamy          ethereal, floating
  peaceful        calm, unhurried
  anxious         tense, unsettled
  euphoric        blissful, ecstatic
  mysterious      enigmatic
  aggressive      confrontational
  playful         light, teasing
  bittersweet     two feelings at once
  triumphant      victorious
  somber          grave
  intimate        close, personal
  defiant         rebellious
  vulnerable      exposed
  sultry          sensual
  brooding        heavy and inward
  introspective   self-examining
  weary           tired but still going
  reverent        awed, devotional

### ENERGY, AS PROSE

Energy is a real dimension and it belongs in the prompt. It just does not
belong in brackets.

    ✅  low energy, barely moving          ❌  [Energy: Low]
    ✅  steady mid-tempo drive             ❌  [Energy: Medium]
    ✅  full-force, everything at once     ❌  [Energy: High]
    ✅  builds from near-silence to a wall ❌  [Energy: Low→High]

A rising arc is worth describing explicitly, because it is the one energy
statement the model cannot infer from genre alone.

### WORDS THAT LOOK LIKE MOODS AND ARE NOT

  cool · nice · great · beautiful · amazing · wonderful · good · vibey

These carry no musical information — every genre claims all of them. They spend
prompt weight and return nothing [COMMUNITY].

"Epic" is a borderline case: it means something specific for trailer and
cinematic work and almost nothing everywhere else. Outside those genres,
"intense" or "triumphant" says what "epic" was trying to say.

### SEPARATE FROM MOOD: WORDS THAT DEGRADE AUDIO

A different category of dangerous vocabulary exists — words that describe
defects and appear to summon them. That list is in 13_DIAGNOSE::§4.

## §5 · INSTRUMENTATION — Layer 3 · menu [2b]

### HERO INSTRUMENTS

A hero instrument is the one a listener would name if asked what the track
sounds like. Most arrangements have two, occasionally three. Everything else is
support, and support is implied by the genre.

    ❌  piano, drums, bass, guitar, synth, pads, strings
        Seven equal claims. The model cannot tell which matters, so it
        renders a generic full arrangement [COMMUNITY].

    ✅  overdriven Rhodes, brushed drums, upright bass
        Three, one of them clearly the character.

### NAME THE PLAYING, NOT THE OBJECT

The instrument name is a category with a wide range of possible sounds inside
it. The adjective is what narrows it.

    guitar    → jangly clean Fender tone
    guitar    → heavy downtuned palm-muted riffs
    guitar    → gritty slide in open tuning
    piano     → intimate close-mic grand
    piano     → dusty lo-fi electric piano
    drums     → tight punchy acoustic kit
    drums     → brushed, relaxed shuffle
    bass      → deep upright, walking line

Same word on the left, four different records on the right. The full catalogue —
guitars, keys, drums, bass, strings, brass and winds, with the genre each
descriptor belongs to — is in **21_INSTRUMENTS::§1**. Read it when picking instruments.

### TEXTURE

One texture word tells the model how the recording was captured, and it does
more work than a fourth instrument:

  tape-saturated · vinyl crackle · digital and clean · gritty and unprocessed
  analog warmth · plate-verb sheen · close and dry · washed in room

### THE ARITHMETIC

Two or three hero instruments, one playing-style adjective each, one texture
word. That is five to seven words carrying nearly all the sonic identity of the
track — and it leaves room for the other five layers.

## §6 · VOCAL DIRECTION — Layer 4 · menu [2c]

### THE FOUR PARTS

  1. GENDER      stated explicitly, always
  2. RANGE       soprano, alto, tenor, baritone, bass
  3. CHARACTER   the timbre and the wear on it
  4. DELIVERY    how it is sung, and into what microphone

    female alto, warm and slightly smoky, conversational phrasing, close-mic
    male baritone, gravelly and worn, half-spoken, dry room
    boy soprano, unforced clarity, cathedral reverb behind it

### GENDER IS NOT OPTIONAL

Leave gender out and the result changes between takes [COMMUNITY]. State it in
positive terms. Negative phrasing is unreliable here and sometimes produces the
opposite of what was asked, because naming a concept — even to exclude it —
puts it in front of the model [COMMUNITY, widely reproduced]:

    ✅  solo female vocalist, breathy soprano, intimate delivery
    ❌  no male vocals, female singer preferred

On Suno the interface has a dedicated Vocal Gender control, and it is more
reliable than any phrasing in either field. Use it and keep the Style text
positive (detailed vocal character changes delivery, not singer identity — for a
consistent recurring singer, use Suno Voices; 30_SUNO_CORE::§5 [COMMUNITY, tested]).
See 30_SUNO_CORE::§8 for the control and §3 for the Exclude Styles field.

On Lyria, start from one of Google's vocal profiles and adjust it [OFFICIAL]:
"Female Alto: Rich, warm, and husky lower range. Smoky timbre with a soulful,
resonant chest voice." (Google's Lyria prompt guide, CC BY 4.0:
https://aistudio.google.com/docs/lyria-prompt-guide.md) The full five: 50_GOOGLE_LYRIA::§5.

  Vocal gender: use the selector, phrase the vocal positively, never stack
  gender negatives. Stacked negatives and bracketed voice tags were workarounds
  for a selector that did not exist; they now only fight it.

### VOCAL ARC — how the voice changes across the track

Google's Lyria 3 Pro guide documented something earlier editions of this system
never covered [OFFICIAL for Lyria 3 Pro]: you can direct the voice to *change*
over the length of the track, not just describe a fixed setting.

    starts guarded and close, opens up through the second half, ends almost shouted
    confident throughout, then drops to nearly a whisper for the final lines
    grows quieter and calmer toward the end

On Lyria it pairs naturally with timestamp ranges (50_GOOGLE_LYRIA::§4); the 3.5 guide
does not repeat the example, so treat it as worth trying rather than guaranteed.
ElevenLabs documents the same idea for production era, which "can turn mid-song"
[OFFICIAL].
On Suno the same idea is expressed per-section in the Lyrics field rather than
in Style (12_LYRICS::§6, delivery direction). Same intent, different field.

This is the long-form relative of per-line emotion delivery. Emotion delivery
shapes a line; the vocal arc shapes the song.

### VOCAL WORDS FROM SUNO'S OWN v6.1 PRESETS

[OFFICIAL wording · Suno v6.1 Genre Wheel, suno.com/labs/genre-wheel, read 2026-12-21] — the wording Suno itself puts in Style;
it shows the words are native, not how strictly v6.1 follows them.

    language     clear french diction · clear hindi diction · clear indonesian diction
                 → write "clear {language} diction" next to gender and range:
                   "female alto, warm chest voice, clear Indonesian diction, close-mic"
    texture      raw unedited vocals · gentle understated vocals · theatrical vocals
    layering     whispered doubles · wide harmonies · lush vocal stacks · gang vocals
    placement    panned ad-libs · subtle autotune · smooth legato phrasing · melismas

A Wheel phrase is one Layer 4 detail, not a voice: still name gender and range first.

### WHAT VOCAL DESCRIPTION CANNOT DO

It cannot reproduce a specific person. It is directional. Asking for a named
living singer is blocked on Lyria [OFFICIAL], replaced with "similar styles" on
Suno [COMMUNITY: interface message], and a licensing problem everywhere — see
11_VOICES::§12 for how to get the *sound* without naming the person, and
61_LEGAL for why it matters.

For singing in your own voice, Suno has a dedicated feature with its own
requirements and consent step — 30_SUNO_CORE::§5. It is a platform feature, not a
prompting technique, which is why it is documented there and only referenced
here (menu [5e]).

## §8 · STRUCTURE — Layer 5, and where it actually goes

Structure is the one layer that usually does not belong in the Style field.

  ON SUNO      section labels in the Lyrics field          → 12_LYRICS
  ON LYRIA     section tags or `[0:00 - 0:10]` ranges in
               the prompt itself                           → 50_GOOGLE_LYRIA::§4 [OFFICIAL]
  ON FLOW      built section by section in the interface   → 50_GOOGLE_LYRIA::§7
  ON ELEVEN    narrated in order, then edited per section  → 51_ELEVEN_COMPARE::§1

### THE EXCEPTION: WHEN FORM IS GENRE

Some forms are so tied to a tradition that naming the form names the genre. In
those cases the form belongs in Style, in Layer 1's neighbourhood:

  twelve-bar blues form
  AABA jazz standard form
  call-and-response gospel arrangement
  strophic folk ballad, same melody every verse
  four-on-the-floor with a long build and a single drop

### WHY THIS SPLIT MATTERS

Describing the full arrangement inside Style is the most common way to waste a
prompt. It spends the highest-weight real estate on information the model will
take from the Lyrics field anyway, and it pushes the genre and vocal
descriptions further from the front, where they mattered.

Long-track consistency — what happens to arrangement and character over three
or four minutes, and what to do about it — is a failure-mode question rather
than a construction question. It is handled in **14_REPAIR::§5**.

## §9 · PRODUCTION SIGNATURE — Layer 6 · menu [2e]

The closing phrase of a Style prompt answers one question: what does this
recording sound like as an object? Not the notes — the tape, the room, the
console, the year.

### ENVIRONMENT PRESETS

  POLISHED STUDIO MASTER
    clean and balanced, wide stereo, modern commercial polish

  LO-FI DEMO TAPE
    tape saturation, hiss, warm analog degradation, narrow stereo,
    a little wow and flutter

  BEDROOM RECORDING
    close-mic, dry, minimal reverb, small space, honest and unfixed

  LIVE CONCERT
    stage reverb, crowd presence, natural room, instruments bleeding
    into each other's microphones

  FESTIVAL PA
    enormous low end, wide stereo, outdoor decay, punchy transients

  VINTAGE ANALOG STUDIO
    tape warmth, valve compression, round and forgiving, 1970s aesthetic

  1980s LARGE-FORMAT CONSOLE
    bright and punchy, gated snare sheen, wide and clean

  1970s SOUTHERN SOUL ROOM
    tight groove, ribbon-microphone warmth, vintage stereo spread

  CATHEDRAL OR LARGE HALL
    long decay, distant choir, ethereal, everything swimming

  UNDERGROUND CLUB
    heavy bass in a small room, close and sweaty, loud monitors, gritty

  MODERN TRAP POLISH
    pumping sidechain, deep sub, crisp highs, wide top end

### MIX CHARACTER, IN ONE PHRASE

  warm      analog saturation, tape warmth, vinyl crackle
  polished  clean mix, balanced dynamics, bright and commercial
  raw       unprocessed, distorted, gritty, left rough
  spacious  ambient, wide pads, reverb-forward, ethereal
  punchy    tight low end, fast transients, in your face
  cinematic wide field, orchestral dynamics, deep front-to-back
  minimal   sparse, space between everything, nothing added

Spatial vocabulary — stereo placement, depth, reverb types and decay lengths —
is catalogued in **20_VOCAB**, not repeated here.

### TEMPO AND KEY GO HERE

As numbers, in prose, on every covered platform: `92 BPM, D minor` [OFFICIAL for
Lyria and ElevenMusic; OFFICIAL wording on Suno Genre Wheel, adherence COMMUNITY]. Add a descriptive phrase when feel
matters more than the count: `unhurried, with a heavy backbeat, 92 BPM`.

Which keys and tempos suit which genres is reference material and lives in
**20_VOCAB**.

## §11 · ATMOSPHERE AND SCENE

### PAINT A SCENE, NOT A SPEC SHEET

  TECHNICAL   melancholic, acoustic guitar, female vocal, reverb
  SCENE       someone playing guitar alone on a wet rooftop at three in the
              morning, city lights smeared through the water

Both descriptions request the same track. The second gives the model a
situation, and situations imply tempo, dynamics, register and space all at once
[COMMUNITY — reported consistently]. Vendors now endorse it outright: Suno's own
v6 example is "Make a song that feels like midnight on a rooftop", and ElevenLabs
writes that "High-level prompts like "ad for a sneaker brand"… are often enough"
[OFFICIAL].

### ERA AND VISUAL AESTHETIC

  neon city at night, synthwave
  sepia Laurel Canyon sunset, 1970s folk
  cyberpunk rain, reflected signage
  torchlit stone halls, medieval fantasy
  1940s detective noir, smoke and venetian blinds
  abandoned industrial decay, post-Soviet winter

### AMBIENT SOUND

Environmental sound is requested in prose, inside the Style description:

    ✅  with rain and distant thunder under the intro
    ✅  a room with people in it — glasses, low conversation
    ❌  the same requests written as bracketed sound parameters

The bracketed form is a parametric tag. It was never a documented control
[UNVERIFIED] and belongs to the same family as the mix parameters in §1. If a
user brings a prompt containing them, the repair is mechanical — 14_REPAIR::§3.

Section-level atmosphere — a crowd on the intro, applause on the outro — is a
Lyrics-field matter and is covered in 12_LYRICS::§11.

### IMAGE TO SOUND

For platforms that accept image input — Lyria 3.5 takes up to 10 images, Suno v6
takes images and video as references [OFFICIAL; 50_GOOGLE_LYRIA::§6, 31_SUNO_STUDIO::§7] —
the translation is not automatic. Give the model the audio consequence of what is
in the picture:

  dark, night              → minor key, low tempo, sparse, air and reverb
  bright daylight          → major key, up-tempo, dry, present
  forest, water, stone     → acoustic instruments, natural room, organic
  neon, glass, traffic     → synthetic, sequenced, urban, modern polish
  open water, horizon      → slow, wide, unhurried, long decays
  a crowd of people        → up-tempo, rhythmic, live-sounding
  faded photograph         → vintage instruments, tape warmth, nostalgic
  rain and fog             → melancholic, reverb-forward, intimate

## §13 · ASSEMBLY

### ORDER OF OPERATIONS

  1  Genre via Time & Place              §3
  2  Mood, one or two words              §4
  3  Two or three hero instruments       §5
  4  Vocal: gender, range, character     §6
  5  Structure → the Lyrics field        §8 → 12_LYRICS
  6  Production signature + tempo + key  §9

Then read it back in one breath. If it does not describe a record you could
imagine hearing, a layer is missing or a layer is fighting another one.

### WORKED EXAMPLE · SUNO

  BRIEF: "something about leaving home, but not sad exactly"

  L1  late-60s Laurel Canyon folk
  L2  bittersweet, unhurried
  L3  fingerpicked nylon-string guitar, brushed drums, distant pedal steel
  L4  female alto, unpolished, close and conversational
  L5  → verses and a repeated chorus, no bridge (goes in Lyrics)
  L6  warm analog tape, dry and close, 78 BPM, G major

  ASSEMBLED:
```
late-60s Laurel Canyon folk, bittersweet and unhurried, fingerpicked
nylon-string guitar with brushed drums and distant pedal steel, female alto,
unpolished and conversational, close-mic, warm analog tape, dry room,
78 BPM, G major
```

### THE SAME BRIEF · LYRIA 4 / 3.5

Google's order, production folded into the instruments, structure inside the prompt:

```
Late-1960s Californian canyon folk, bittersweet and unhurried. Fingerpicked
nylon-string guitar, brushed drums and a distant pedal steel, warm and close.
A relaxed walking pace at 78 BPM, in G major. Female Alto: unpolished and
conversational, recorded very close, singing in English.
[Intro] -> [Verse 1] -> [Chorus] -> [Verse 2] -> [Chorus] -> [Outro]
```

Own lyrics would follow under `Lyrics:` with the same tags (50_GOOGLE_LYRIA::§5).

### THE SAME BRIEF · ELEVENMUSIC

The five questions answered, the arrangement narrated in order:

```
Late-1960s Laurel Canyon folk, bittersweet and unhurried, 78 BPM in G major.
Start with just a fingerpicked nylon-string guitar, bring in brushed drums on the
first chorus, then a distant pedal steel. A female alto, unpolished and close.
Warm analog tape, dry room.
```

### LENGTH DISCIPLINE

Front-loading matters more than word count [COMMUNITY — the one point every
independent source agrees on]. Order first, length second.

Field limits, the practical range where description still steers the result,
and the disagreement between sources about whether the current Suno model
prefers long or short prompts are all documented in **30_SUNO_CORE::§2**. They are
version-specific facts: read them there.

What is not version-specific: past roughly ten competing Style descriptors, they start
contradicting each other ("specific" ≠ "short" — for Suno v6.1, Suno encourages longer,
more detailed instructions when targeting specific song sections via `[bracket]` cues;
30_SUNO_CORE::§2 [OFFICIAL, vendor claim, untested]). Adding a word that does not change the sound in your
head does not change the sound coming out.

### VARIANTS, NOT ANSWERS

Deliver two or three readings of the brief, not one (01_ENTRY::§3). The layers
make this cheap: hold Layers 2, 4 and 5 steady and change Layer 1, and you have
a genuinely different record built from the same emotional intent.

  A  late-60s Laurel Canyon folk       the straightforward reading
  B  early-90s slowcore                the same feeling, more space, more weight
  C  1970s Nashville outlaw country    the same story, told by someone harder

## §14 · CHECKLIST

Before a Style prompt goes out:

  ☐ Genre is a subgenre with an era or a scene attached, and it is first
  ☐ Two genres at most
  ☐ One or two moods, and they can coexist
  ☐ Two or three hero instruments, each with a playing-style word
  ☐ One texture word
  ☐ Vocal gender stated positively; range and character present
  ☐ No gender negatives anywhere
  ☐ Structure is in the Lyrics field, not here — unless the form is the genre
  ☐ Production signature closes the prompt
  ☐ Tempo as a BPM number (plus a feel phrase where it helps), key named (§9)
  ☐ On Suno: Variety set to 0 if this sentence was engineered (30_SUNO_CORE::§4)
  ☐ Zero bracketed parameters — every number and setting is prose
  ☐ No named living artists
  ☐ Read aloud in one breath, it describes a record

If a prompt fails any of these and it came from a user rather than from this
system, that is an audit — menu [12], engine in 13_DIAGNOSE.

// ═══════════════════════════════════════════════════════════════
// END OF 10_STYLE.md · SunoForge v5.1.0
// Companion file: 11_VOICES.md (11_VOICES::§7 Voices, 11_VOICES::§10 Hybrid Lab, 11_VOICES::§12 Clone a Style)
// ═══════════════════════════════════════════════════════════════
