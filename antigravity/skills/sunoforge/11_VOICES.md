---
file_id: 11_VOICES
version: "5.1.0"
layer: core
role: method
description: >
  Voices and Personas library & builder (§7, menu [5]), Hybrid Lab genre bridging (§10, menu [4]), and Clone a Style DNA extraction (§12, menu [3]).
scope: voices · personas · hybrid_lab · clone_style
depends_on: [10_STYLE, 22_GENRES]
used_by: [SKILL, 24_BLANKS]
authority: "CORE METHOD FOR VOICES [5], HYBRIDS [4] AND STYLE CLONING [3]"
updated: "2026-12-21"
---

# 👤 SUNOFORGE v5.1.0 — VOICES, HYBRIDS & STYLE CLONING
# CORE layer · §7 Voices, §10 Hybrid Lab, §12 Clone a Style

> 📌 Companion to `10_STYLE.md`. Read `11_VOICES::§7` for `[5]` Voices/Personas, `11_VOICES::§10` for `[4]` Hybrid Lab, and `11_VOICES::§12` for `[3]` Clone a Style.

## §7 · VOICES AND PERSONAS — menu [5]

### A PERSON, NOT A SETTING

"Sad female vocal" describes a setting on a machine. "A singer who has been
doing this in half-empty rooms for fifteen years and has stopped trying to
impress anyone" describes a person, and a person implies phrasing, restraint,
where they breathe, what they do with the end of a line.

The second consistently produces more stable and more characterful vocals than
the first [COMMUNITY — reported across independent guides, never measured; it
remains probabilistic, and takes will still vary].

### THE TEMPLATE

  [gender + range + timbre]
  [training and history — where this voice learned to sing]
  [performance attitude — who they are singing to, and how hard they are trying]
  [recording signature — microphone distance, room, processing]

Three to seven substantive traits. Past roughly ten, the description stops
sharpening and starts averaging [COMMUNITY].

### SHORT FORM vs LONG FORM

  SHORT, for the Style field where space is shared with five other layers:
    female rich warm alto, church-trained phrasing with deliberate silences,
    close-mic with a little saturation

  LONG, for platforms that take a narrative block, or for a persona you intend
  to reuse across a project:
    the full biography below

Both describe the same singer. The short form is a compression of the long one,
and writing the long one first makes the short one better.

### PERSONA LIBRARY — menu [5a]

Ten starting points. They are meant to be edited, not pasted unchanged. On the
catalogue screen each one is a card: number, name, the voice in a few words.

| NN | Name | The voice |
|---|---|---|
| 01 | Soul alto | female, warm alto, intimate, church and jazz-lounge phrasing |
| 02 | Bedroom indie | young, small and fragile, lo-fi, close to the mic |
| 03 | Weathered baritone | male, gravelly, behind the beat, dry room |
| 04 | Polished pop soprano | female, bright and precise, stacked hooks |
| 05 | Latin tenor | male, smooth, gentle vibrato, nylon guitar behind |
| 06 | Operatic soprano | female, full vibrato, concert hall |
| 07 | Extreme metal vocalist | male growl and shrieks, no melody |
| 08 | Rap storyteller | male, conversational flow, behind the beat |
| 09 | Whisper / ASMR | female, whispered, almost spoken |
| 10 | Gospel powerhouse | female, chest voice, runs, a choir answering |

**01 · SOUL ALTO**
```
Female vocalist, rich warm alto. Years of church singing and jazz-lounge
nights inform the phrasing — full of grace notes, deliberate silences, and
emotional restraint. The voice carries strength and vulnerability at once.
Sultry without theatrics, confident without arrogance. The performance is
intimate and conversational: not sung to a stadium, sung to one person.
Small imperfections are left in. Trusts the song instead of oversinging.
Close-mic, warm room reverb, a little vocal saturation.
```

**02 · BEDROOM INDIE**
```
Young vocalist recording at home through a warm, slightly nostalgic
microphone. The voice is small and intimate, close to fragile, with a slight
quaver that reads as honesty rather than weakness. No classical training —
sings from feeling. Cracks occasionally, shifts register unexpectedly,
carries a faintly anxious energy: the sound of someone writing their way
through something. Lo-fi treatment, tape saturation, vocal sitting very close
to the listener. Reverb warm but not cavernous. A confession, not a
performance. Every imperfection helps.
```

**03 · WEATHERED BARITONE**
```
Male baritone, gravelly and exhausted, decades of smoky rooms and late nights
audible in the tone. Raw, honest, half-hoarse. Every crack is character
rather than a flaw. Sings behind the beat, in no hurry, as if the song has
been told many times before. Close-mic, dry room, analog warmth, almost no
processing.
```

**04 · POLISHED POP SOPRANO**
```
Female vocalist, bright crystalline upper register, precise diction and
trained breath control. Energetic, confident, youthful. Sharp rhythmic
delivery with clean consonants and tight stacked harmonies on the hooks.
Modern pop production, a light polish on the tuning, wide stereo placement.
```

**05 · LATIN TENOR**
```
Male tenor, smooth and romantic, Latin phrasing with a gentle vibrato and a
sensual, unhurried delivery. Sings the way a warm evening feels. Natural room
reverb, nylon-string guitar and upright bass close behind the voice.
```

**06 · OPERATIC SOPRANO**
```
Classically trained female soprano, powerful projection, full operatic
vibrato. Dramatic phrasing, crystal-clear diction, wide emotional range from
near-whisper to full voice. Concert-hall reverb with orchestral support
underneath.
```

**07 · EXTREME METAL VOCALIST**
```
Male guttural growl, deep and visceral, relentless and aggressive. No melodic
content — pure force and rhythm. Occasional higher shrieked lines for
contrast. Raw recording, heavy distortion, tight untreated room, blast beats
and downtuned guitars behind.
```

**08 · RAP STORYTELLER**
```
Male rapper, conversational flow, delivery sitting deliberately behind the
beat. Street-wise but writerly — the phrasing of someone telling a story to
one listener rather than performing to a crowd. Close-mic, dry vocal, a
subtle slap of delay, dusty sampled production underneath.
```

**09 · WHISPER / ASMR**
```
Female vocal, whispered and breathy, close to spoken, with a gentle melody
underneath rather than on top. Vulnerable, intimate, almost too close to the
microphone. Lo-fi treatment, tape hiss, vinyl warmth, no projection at all.
```

**10 · GOSPEL POWERHOUSE**
```
Female gospel soprano, full chest voice, melismatic runs, church-trained with
an instinct for call-and-response. Spirit and fire, building across the song
rather than starting at full power. Choir answering on the chorus, Hammond
organ, hand claps, room alive with people.
```

### YOUR OWN PERSONAS — 5b builds, `save` keeps, 5a lists

A persona the user builds (5b) or adapts ("04 adapt") is kept with `save persona NAME`: one
library entry, KIND persona, long and short form (02_PROTOCOLS::§9 STATE). From then on the 5a
screen shows it under YOURS after the ten, read from the library's `## ` lines; it is picked
by name ("Mara", "Mara adapt") exactly like a numbered one, and `library forget Mara` removes
it. No library yet → the line "Your own: 5b builds one, `save persona NAME` keeps it". In
Suno, Personas became Voices in March 2026 and Style Personas live on in the Voices menu
(30_SUNO_CORE::§5): those are Suno's, kept in the Suno app; your recorded voice is `5e`. A
SunoForge persona is text and works on every generator.

### BUILDING A CUSTOM PERSONA — menu [5b]

  1. Decide gender and range first. Everything else hangs off those.
  2. Give the voice a history. Where did it learn? What has it been doing?
  3. Decide who they are singing to. This sets the projection level, and
     projection level is what most "wrong vibe" complaints are actually about.
  4. Decide what is left imperfect. A voice with no flaws reads as synthetic.
  5. Close with the recording signature — mic distance, room, processing.

### EMOTION DELIVERY — menu [5d]

Persona sets who is singing. Emotion delivery sets how a specific passage is
sung, and it is expressed per-section in the Lyrics field, not in Style. Full
notation, including the rule that delivery direction goes on its own line above
the text it governs, is in **12_LYRICS::§6**; the symbols inside the words in 12_LYRICS::§5.

### DUET — menu [5c]

A duet needs the same cast information in three places: the Style field, the
top of the Lyrics field, and every section. Only the first of those three is a
Style-field matter, so the protocol is documented as one piece where the other
two live — **12_LYRICS::§9**.

What belongs here is only the Style-field half: state the cast as part of
Layer 4, with gender and range for each voice.

    performed as a duet, a weathered male bass answered by a bright soprano

Two personas can be built from §7 and assigned to the two parts. Keep them
audibly different — two voices in the same range blur together regardless of
how carefully the lyrics are labelled.

## §10 · HYBRID LAB — menu [4]

### STACKING DOES NOT BLEND

    ❌  phonk, jazz, lo-fi
        Three genre names with no relationship stated. The model picks the
        one with the strongest signal and drops the others [COMMUNITY].

    ✅  dark phonk 808 weight carrying smoky jazz piano harmony, held
        together by a dusty lo-fi production aesthetic
        The relationship is stated, so there is something to render.

A hybrid needs a sentence, not a list. The sentence has to say which genre
provides the rhythm, which provides the harmony, and what aesthetic makes them
belong on the same record.

### BRIDGE GENRE THEORY — menu [4b]

When two genres do not meet naturally, find the third that already touches
both. The bridge supplies shared vocabulary the model can reason with.

  phonk + jazz            → lo-fi          dusty, sampled, laid-back
  orchestral + EDM        → cinematic      epic, building, dramatic
  metal + classical       → symphonic metal   the bridge already exists
  country + hip-hop       → southern rap   storytelling, regional identity
  reggae + electronic     → dub            bass-forward, spacious, effect-heavy
  afrobeats + house       → amapiano       log drum over house tempo
  hyperpop + folk         → bedroom pop    DIY intimacy plus digital damage
  jazz + drum and bass    → broken beat    swung programming, live harmony
  gospel + electronic     → house          the church origins of house music
  flamenco + metal        → progressive    rhythmic complexity as common ground

[UNVERIFIED as a mechanism — bridge-genre theory has never been tested
quantitatively. It is a craft heuristic with good demonstrations behind it.
It is offered because it reliably produces a better *prompt*, whatever the
model does with it.]

### HYBRIDS SUNO'S OWN v6.1 PRESETS ALREADY MAKE

Pairs Suno itself stacks in its Genre Wheel Style lines [OFFICIAL wording, 2026-12-21] —
proof the pair is native, not a finished prompt: write the relationship as above.

  corrido tumbado + trap         guitarra and tololoche under trap hi-hats
  hard techno + gabber           schranz: looping metallic kick pressure
  congolese rumba + disco house  soukous guitar over a four-on-the-floor
  enka + rock                    trot vibrato over tremolo electric guitar
  pluggnb + brazilian trap       glossy bells, sliding 808, a Portuguese flow
  folk metal + nordic folk       hurdy-gurdy and tagelharpa over metal drums

### HYBRIDS WORTH KNOWING

  AMAPIANO FUSION
    log drum sub, Afrobeat percussion, airy synths, around 110–115 BPM,
    dancefloor patience — long builds, late payoffs

  LO-FI TRAP
    vinyl crackle over atmospheric trap, 808 sub, half-time feel, jazz
    sample harmony, mid-80s BPM

  DRIFT PHONK
    slowed Memphis cowbell pattern, distorted 808 hits, ambient pad
    underneath, deliberately murky
    distinct from Memphis phonk (faster) and Brazilian phonk (percussive)

  HYPERPOP FOLK
    fingerpicked acoustic guitar under glitched and stacked vocals,
    fragile writing delivered through digital damage

  CINEMATIC CHOIR ELECTRONICA
    non-lexical choir syllables, taiko and brass swells, synthetic low end,
    wide cinematic field

  SPOKEN WORD AMBIENT
    low conversational voice over sustained pads, a single repeating piano
    note, rain in the distance

### PAIRS THAT BLEND FREELY — menu [4a]

  rap + trap · lo-fi + chill · metal + rock · orchestral + cinematic
  soul + R&B · synthwave + synthpop · house + deep house
  folk + acoustic · jazz + funk · blues + rock · pop + indie
  ambient + electronic · gospel + soul · bossa nova + jazz

### PAIRS THAT FIGHT — menu [4c]

  ❌ country + death metal      subcultural codes with nothing in common
  ❌ gospel + industrial        opposed emotional cores
  ❌ classical + trap           opposed ideas of what production is for
  ❌ ambient + hardcore         opposed ideas of what energy is for
  ❌ opera + minimal techno     opposed ideas of what a voice is for
  ❌ drum and bass + slow funk  the tempo cannot be reconciled

These are not forbidden. They are expensive: expect more takes, and expect the
result to sound like one genre with the other as decoration rather than a true
blend.

IF A USER ASKS FOR ONE ANYWAY:
  1. Say in one line that the pair fights and why.
  2. Offer the bridge genre as an alternative.
  3. If they still want it — raise the experimental slider, lower the
     literalness slider (values by goal: 30_SUNO_CORE::§8), or hand it to v6-wild,
     which Suno describes as "built for exploration… less predictable and more
     varied" [OFFICIAL]; and split the genres across sections
     rather than layering them.

### DISTRIBUTING A HYBRID ACROSS A SONG

Genres blend better in sequence than in a stack:

  intro    genre A alone, establishing the frame
  verse    genre B takes the rhythm, genre A keeps the harmony
  chorus   both at once — this is the only place they truly merge
  bridge   strip to one genre for contrast
  outro    resolve into whichever genre the song is really about

Section-level instructions are written in the Lyrics field — 12_LYRICS.

## §12 · CLONE A STYLE — menu [3]

Cloning here means reproducing a *sound* — production, texture, groove, space.
Never a melody, never a specific person's voice. That boundary is not
squeamishness; it is the line between a usable track and an unusable one
(61_LEGAL).

### [3a] FROM AN AUDIO FILE — acoustic deconstruction

Listen along four axes and write down what you hear as descriptors:

  TIMBRE     bright or dark, warm or metallic, thin or full
             → is the energy high in the spectrum or low?
  DYNAMICS   percussive or sustained, tight or breathing
             → how fast do notes start, how long do they hang?
  GROOVE     ahead of the beat, on it, or behind it; straight or swung
             → this is what makes a genre feel like itself
  SPACE      wide or narrow, close or distant, dry or drenched
             → how big is the room and where is the listener standing?

The technical vocabulary for each axis — spectral character, ADSR, pocket,
reverb types — is catalogued in **20_VOCAB**. Translate what you heard into
those words, then assemble them through the six layers.

Output the vibe and the production. Do not transcribe the tune.

### [3b] FROM AN ARTIST — without naming the artist

Naming a living artist is blocked on Lyria [OFFICIAL], swapped for "similar
styles" on Suno [COMMUNITY: interface message], and a licensing exposure
everywhere — Jason Isbell's proposed class action (August 2026) targets outputs
based on artists' identities (61_LEGAL::§6).
It is also lazier than it looks: the name is a
compressed pointer to traits, and the traits are what the model needs.

Translate the name into its parts:

  era and scene the artist belongs to
  the two or three instruments that define their records
  the vocal range, texture and phrasing habits
  the production signature — how their records are mixed
  what they do that nobody else does

Assemble those into a normal six-layer prompt. The result is legally clean,
works on every platform, and is usually *better*, because it says what you
actually wanted rather than gesturing at a catalogue.

  ❌  in the style of [named living artist]
  ✅  late-2000s indie folk, weary male tenor sitting just behind the beat,
      fingerpicked acoustic guitar and a single brushed snare, close-mic in a
      dry wooden room, arrangements that stay almost empty until the last chorus

### [3c] FROM A DESCRIPTION — "like that track, but…"

The user has a reference in their head. Extract it with the fewest questions:

  1. What is the one thing you want to keep?
  2. What is the one thing you want different?
  3. Same singer type, or a different one?

Then build normally, holding the kept element in Layer 1 or Layer 3 and putting
the changed element wherever it belongs. Change one thing per generation
(01_ENTRY::§7 rule 9) — otherwise the next take teaches you nothing.

// ═══════════════════════════════════════════════════════════════
// END OF 11_VOICES.md · SunoForge v5.1.0
// Companion file: 10_STYLE.md (10_STYLE::§1–§6, §8–§9, §11, §13–§14)
// ═══════════════════════════════════════════════════════════════
