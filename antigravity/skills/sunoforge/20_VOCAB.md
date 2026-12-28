---
file_id: 20_VOCAB
version: "5.1.0"
layer: data
role: catalogue
description: >
  Timbre, dynamics, groove, space, production character, key & tempo, modes, theory-to-prompt translation, and combining descriptors. Instrument catalogues live in 21_INSTRUMENTS.md.
scope: timbre · dynamics · groove · space · production · key_tempo · modes · theory
depends_on: [10_STYLE]
used_by: [10_STYLE, 13_DIAGNOSE, 21_INSTRUMENTS]
authority: "SINGLE SOURCE OF TRUTH FOR MUSICAL DESCRIPTORS AND PRODUCTION VOCABULARY"
updated: "2026-12-21"
---

# 🎛️ SUNOFORGE v5.1.0 — SOUND & MIX VOCABULARY
# DATA layer · companion to 21_INSTRUMENTS.md

> 📌 Instrument descriptors and Suno's 12 native instrument families live in `21_INSTRUMENTS.md` (`21_INSTRUMENTS::§1`–`§3`).

## §1 · HOW TO USE THIS

Four axes describe almost any recorded sound. Between them they cover what a
listener notices and what a producer adjusts:

  TIMBRE     what colour it is        §2
  DYNAMICS   how it moves in time     §3
  GROOVE     how it sits against the beat  §4
  SPACE      where it is              §5

A useful prompt names one or two of these deliberately rather than all four
vaguely. "Warm and close" says more than "good production".

### THE SUBSTITUTION HABIT

Whenever you are about to write a generic word, come here and take a specific
one instead:

  "good production"     → warm, close-mic, lightly compressed
  "nice guitar"         → jangly clean tone with spring reverb
  "cool drums"          → tight, punchy, slightly behind the beat
  "big sound"           → wide stereo with long hall decay
  "professional"        → balanced, controlled, commercially polished

### HOW MANY

Two or three of these per prompt. This is a catalogue to select from, not a
list to exhaust. Ten descriptors pulling in different directions produce an
average, and the average of everything is nothing (10_STYLE::§13).

## §2 · TIMBRE — the colour of a sound

### THE CORE WORDS

  BRIGHT      energy high in the spectrum · piercing, clear, cutting
  DARK        energy low in the spectrum · soft, deep, rounded
  WARM        strong lower midrange · full, saturated, comfortable
  AIRY        open extreme top · breath, space, lightness
  METALLIC    hard harmonics · cold, glassy, ringing
  MELLOW      gentle harmonic envelope, no sharp edges
  HARSH       rough and uneven, often distorted
  REEDY       thin and nasal, narrow band of energy
  BRASSY      bold metallic harmonics, forward and assertive
  WOODY       resonant and hollow, organic body
  GLASSY      clean and brittle, high and fragile
  SMOKY       soft-edged and slightly veiled
  GRITTY      textured with dirt, deliberately imperfect
  SILKY       smooth top end, no abrasion
  MUDDY       congested low midrange, unclear
  BOXY        a narrow resonant honk, like a small enclosure
  NASAL       concentrated upper midrange
  HOLLOW      missing midrange, scooped out
  FAT         wide and heavy, generous low end
  THIN        lacking body, weight missing
  LUSH        dense, layered, harmonically rich
  STERILE     technically clean and emotionally flat

### SPECTRAL CHARACTER, PRECISELY

The technical layer. Useful when deconstructing a reference (11_VOICES::§12), or
when a plain adjective is not landing.

  SPECTRAL CENTROID — where the perceived "brightness" sits
    high, above roughly 4 kHz      bright, piercing, cutting
    middle, roughly 1–3 kHz        warm, balanced, clear
    low, below roughly 1 kHz       dark, dim, soft

  SPECTRAL SPREAD — how wide the energy is distributed
    wide                           bright, shimmering, complex
    narrow                         focused, percussive, singular

  SPECTRAL SKEWNESS — which side of centre holds the energy
    positive                       weighted toward the highs, bright slope
    negative                       weighted toward the lows, warm slope

### FREQUENCY RANGES AND WHAT THEY DO

Knowing which band produces which adjective lets you describe a sound
accurately instead of approximately, and it is the same map used when
correcting a mix afterward (60_POSTPROD).

  20–60 Hz        sub                weight you feel rather than hear
  60–120 Hz       bass               power, punch, the body of a kick
  120–250 Hz      low mid            warmth — and, in excess, mud
  250–500 Hz      lower mid          body and fullness; boxiness if crowded
  500 Hz–2 kHz    midrange           where most instruments live; presence
  2–4 kHz         upper mid          attack and intelligibility; harshness
  4–8 kHz         presence           clarity, definition, sibilance
  8–15 kHz        air                shimmer, openness, breath
  above 15 kHz    extreme top        sense of space more than audible content

  WARM         more energy in the lower midrange
  BRIGHT       more energy in the presence band and above
  SMOOTH       less energy around the harshness peak
  HARSH        a peak in the upper midrange
  MUDDY        excess in the low midrange
  AIR          lifted extreme top

## §3 · DYNAMICS — how a sound moves

### THE SHAPE OF A NOTE

Four stages. Naming the one that matters is often more useful than naming the
instrument.

  ATTACK — how quickly it arrives
    fast        percussive, immediate, struck — a piano, a plucked string
    slow        swelling, gradual, blown in — pads, bowed strings

  DECAY — how it falls from its peak
    fast        short and bright, gone quickly
    slow        an extended tail with the brightness still in it

  SUSTAIN — what it holds while the note lasts
    high        continuous and present
    low         fading away as it is held

  RELEASE — how it ends
    fast        cut off cleanly, abrupt
    slow        lingering, trailing away

  Two shorthand words cover most cases:
    PERCUSSIVE  fast attack, fast decay — hits and plucks
    SUSTAINED   slow attack, long hold — pads, strings, drones

### COMPRESSION CHARACTER

  TIGHT / CONTROLLED   consistent levels, small dynamic swings
  PUNCHY               transients survive while peaks are held down
  TRANSPARENT          applied so gently it is not audible as an effect
  GLUED                elements locked together as one performance
  PUMPING              the compression is audible and rhythmic — house, EDM
  SQUASHED             flattened deliberately, no dynamic left
  BREATHING            audible recovery between phrases
  OPEN                 barely touched, full dynamic range intact
  BRICK-WALL           limited hard for maximum loudness

### TRANSIENTS

  SNAPPY       sharply defined attacks
  SOFT         rounded, smoothed attacks
  AGGRESSIVE   attacks pushed forward, in your face
  NATURAL      untreated, as played

### DYNAMIC RANGE AS A DESCRIPTION

  WIDE DYNAMICS      quiet passages stay quiet — classical, jazz, film score
  NARROW DYNAMICS    everything at a similar level — radio pop, EDM
  TERRACED           sudden jumps between levels rather than gradual change
  SWELLING           continuous rise and fall across phrases

  A loud-quiet-loud arrangement is a dynamic statement worth making
  explicitly: it is the defining feature of several genres and the model will
  not infer it from the genre name alone.

## §4 · GROOVE — how it sits against the beat

The most underused axis in prompt writing, and the one that most determines
whether music feels alive.

### FEEL

  STRAIGHT       evenly divided, on the grid — rock, pop, techno
  SWUNG          unevenly divided, bouncing — jazz, blues, shuffle
  SHUFFLE        swing applied to the smaller subdivisions
  TRIPLET        divided in threes throughout
  HALF-TIME      the pulse feels half as fast — trap, dubstep breakdowns
  DOUBLE-TIME    the pulse feels twice as fast — drum and bass, punk
  RUBATO         tempo bends expressively, no strict grid
  MACHINE-TIGHT  quantised, deliberately inhuman
  LOOSE / HUMAN  small timing variations left in

### POCKET — where notes sit relative to the beat

  IN THE POCKET     locked and natural, neither early nor late
  LAID-BACK         deliberately behind the beat — soul, lo-fi, hip-hop
  BEHIND THE BEAT   the same idea stated plainly
  PUSHED            ahead of the beat, urgent — punk, drum and bass
  RUSHING           further ahead, deliberately restless
  TIGHT POCKET      very precise placement
  LOOSE POCKET      flexible, breathing placement

  This single choice changes a track's whole character more than most
  instrument decisions. The same notes at the same tempo, played behind the
  beat instead of on it, become a different genre.

### GROOVE CHARACTER

  TIGHT GROOVE      rhythm section locked together
  LOOSE GROOVE      relaxed, elastic, breathing
  FUNKY GROOVE      syncopated, weight on the offbeats
  SOULFUL GROOVE    warm and unhurried, sitting back
  PROPULSIVE        driving forward, never settling
  LOPING            long-short, ambling
  BUOYANT           lifting, bouncing, weightless
  DRIVING           insistent and forward
  HYPNOTIC          repetitive to the point of trance
  STUTTERING        deliberately interrupted, glitching
  MARCHING          even, deliberate, inevitable

### TIME SIGNATURES

  4/4      the default; state it only to be explicit
  3/4      waltz feel, circular
  6/8      compound, rolling, triplet-based
  12/8     slow blues and doo-wop feel
  5/4      unsettled, restless
  7/8      progressive, tense, off-balance
  odd meter, changing meter — describe the effect as well as the number

  Suno Studio supports meters beyond 4/4 [OFFICIAL for Studio 1.2; not re-listed for
  2.0]; details in 31_SUNO_STUDIO::§9.
  In a prompt, saying "in a rolling 6/8" usually
  works better than the number alone, because the description carries the feel
  and the number does not.

### GROOVE PHRASES SUNO'S OWN v6.1 PRESETS USE

  [OFFICIAL wording · Suno v6.1 Genre Wheel, suno.com/labs/genre-wheel, read 2026-12-21]

  gentle 6/8 sway · slow 6/8 pulse · unhurried swaying groove
  relaxed one-drop groove (reggae) · unhurried head-nod groove · steady head-nod groove
  steady midtempo sway (corrido) · slow unhurried pulse · syncopated kick · polyrhythmic
  beatless — Suno's own word for no percussion at all (ambient, drone, score)

## §5 · SPACE — where the sound is

### STEREO PLACEMENT

  MONO                 single point, centred, no width
  STEREO               ordinary two-channel width
  WIDE / EXPANSIVE     full field, hard left to hard right, spacious
  NARROW / INTIMATE    centred and close, direct
  PRECISE IMAGING      clearly defined positions across the field
  MONO BASS            low end centred while the rest is wide — standard
                       practice and worth stating for dance music
  HARD-PANNED          elements pushed fully to one side — 1960s character

### DEPTH — how far away things are

  CLOSE / INTIMATE     little reverb, full frequency range, present
  DISTANT / RECESSED   more reverb, softened highs, further back
  DEPTH CONTRAST       some elements close, others far — the single most
                       effective way to make a mix sound three-dimensional
  FLAT                 everything at the same distance, deliberately or not
  FORWARD              pushed toward the listener, confrontational

### REVERB

  DRY                  almost none; direct and immediate
  WET / DRENCHED       heavily reverberant, swimming in reflections
  ROOM                 short decay; intimate and contained
  HALL                 long decay; grand, open
  CATHEDRAL            enormous decay; sacred, overwhelming
  PLATE                bright and metallic; classic vocal treatment
  SPRING               bouncy and characterful; surf, dub, retro amplifiers
  AMBIENT              very long and diffuse, no clear reflections
  GATED                cut off abruptly; the 1980s drum signature
  SLAPBACK             a single short echo; rockabilly, early rock and roll

### DECAY LENGTH IN WORDS

  a tight room             very short
  a live room              short
  a scoring stage          medium
  a large hall             long
  a cathedral              very long, several seconds
  an endless wash          diffuse, no discernible end

### ROOMS AS SHORTHAND

Naming a space carries reverb, tone and era in one phrase:

  a small dry booth · a wooden live room · a tiled bathroom
  a concrete stairwell · a school gymnasium · a jazz club
  a stone church · a scoring stage · an empty stadium
  a parked car · a bedroom with a duvet on the wall

## §7 · PRODUCTION AND MIX CHARACTER

### OVERALL CHARACTER, IN ONE PHRASE

  WARM        analog saturation, tape warmth, vinyl crackle
  POLISHED    clean, balanced, commercially finished
  RAW         unprocessed, gritty, left as recorded
  SPACIOUS    ambient, wide pads, reverb-forward
  PUNCHY      tight low end, fast transients, immediate
  CINEMATIC   wide, deep, orchestral dynamics
  MINIMAL     sparse, space between everything
  DENSE       layered, full, nothing unoccupied
  MURKY       deliberately unclear, submerged
  CRISP       defined, articulate, well-separated
  VINTAGE     period-accurate limitations, embraced
  MODERN      loud, wide, controlled

### TEXTURE AND DEGRADATION

  tape saturation · tape hiss · wow and flutter · vinyl crackle
  bit reduction · sample-rate degradation · radio bandpass
  telephone filtering · cassette warble · tube warmth
  transformer colour · console noise floor · room bleed

  These are how a recording says when and where it was made. One is usually
  enough — stacking three produces something that sounds broken rather than
  characterful.

### EFFECTS, DESCRIBED

  ping-pong delay bouncing across the field
  a single slapback echo
  long modulated delay washing into reverb
  chorus, thickened and slightly detuned
  flanging sweep
  phaser, slow and swirling
  ring modulation, metallic and atonal
  pitch-shifted harmony above the lead
  vocoded, robotic and pitched
  heavy sidechain pumping against the kick
  filter sweep opening across a build
  reverse reverb swelling into a hit

### MIX PHRASES FROM SUNO'S OWN v6.1 PRESETS

  [OFFICIAL wording · Suno v6.1 Genre Wheel, suno.com/labs/genre-wheel, read 2026-12-21]

  dry         bone-dry mix · studio mastered · polished organic production
  tape        warm analog tape saturation · tape delay throws · slapback vocal delay
  pump        sidechain pumping · sidechained synth swells · sidechained pads
  motion      reverse bass · reverse swells · gated reverb drums
  size        wall of sound · three-dimensional sound · glossy top end
  dynamics    restrained dynamics · quiet-loud dynamics
  texture     dusty vinyl crackle (wanted lo-fi only — 13_DIAGNOSE::§4)

### ERA SHORTHAND

Each of these carries a full production aesthetic:

  1950s     mono, close, plate reverb, minimal overdubbing
  1960s     hard-panned stereo, spring reverb, live takes
  1970s     warm analog, dry drums, wide but natural
  1980s     gated reverb, bright, digital sheen, big drums
  1990s     loud guitars or clean digital, depending on the scene
  2000s     compressed, bright, early digital hardness
  2010s     very loud, very wide, heavily tuned vocals
  2020s     deliberately imperfect again, lo-fi textures on clean recordings

## §8 · KEY AND TEMPO

Written as prose inside the description — "96 BPM, A minor". Numbers work on
every covered platform now: Google's Lyria guide asks for "Tempo (BPM)" and "Key
and Scale", ElevenLabs says its model "accurately follows BPM and often captures
the intended musical key" [OFFICIAL for Lyria and ElevenMusic]. For Suno the
wording is official too — 16 of 939 presets on Suno's own v6.1 Genre Wheel write it
("113 bpm" amapiano, "174 bpm" drum and bass, "96 bpm" reggaeton) — but how closely
v6.1 holds the number stays [COMMUNITY]. Add a feel word when the number alone
does not say how the beat sits ("a lazy 96 BPM, behind the beat").

### KEY AND ITS ASSOCIATIONS

These associations are conventional rather than acoustic — they come from
repertoire, not physics. They are still useful, because the model learned the
same conventions.

  dark, heavy, aggressive          D minor, B minor, F minor
  bright, open, happy              C major, G major, D major
  epic, heroic, cinematic          E minor, A minor, C minor
  warm, soulful, jazzy             B♭ major, E♭ major, F major
  mysterious, unsettled            C♯ minor, F♯ minor
  blues and roots                  A, E, G
  wistful, bittersweet             E major, A major with minor turns
  sacred, still                    D major, G minor

  Guitar-led music tends toward E, A, D and G. Horn-led music tends toward
  flat keys. Stating a key that fits the instrumentation makes the
  arrangement more idiomatic.

### TEMPO BY GENRE

  60–70      ballads, ambient, drone, drift phonk
  70–80      lo-fi hip-hop, slow soul
  80–95      boom-bap, trap at half-time, downtempo
  85–100     pop ballad, indie, folk
  95–110     country, R&B, mid-tempo pop
  100–115    afrobeats, reggaeton, amapiano (108–116)
  110–130    pop, rock, disco, house
  120–130    house, techno, mainstream dance
  130–150    trance, hard techno, punk, modern trap at double-time
  140–160    drum and bass at half-time feel, dubstep
  160–180    drum and bass, hardcore, fast punk
  180–220    thrash, speed metal, breakcore

  ⚠️ Tempo and feel interact. Trap written at 140 with a half-time feel sounds
  slower than folk at 90. Say the feel as well as the number.

### SUNO'S OWN TEMPO TERMS

  Suno, Music Glossary [OFFICIAL, help ed. 2025-11-17, pre-v6]:
    Adagio 66–76 · Andante 76–108 · Allegro 120–168 · Presto 168–200 BPM
  Suno's tip wording: "upbeat allegro pop", "slow adagio ballad".
  These are definitions Suno offers as vocabulary "to try out". They are not
  evidence that Suno follows a BPM number; for Suno adherence stays [COMMUNITY]
  (top of this section).

### LENGTH AND MATERIAL

A minute of song holds about one verse and one chorus at a moderate tempo (12_LYRICS::§12). This
is the arithmetic that decides whether a long target produces a full song or
padding (12_LYRICS::§12).

## §9 · MODES AND SCALES

Mode names are not reliably understood [COMMUNITY]. Describe the effect
instead — and if you want to name the mode, do both.

  LYDIAN         dreamy, floating, shimmering, unresolved brightness
  PHRYGIAN       spanish, flamenco, dark and eastern
  DORIAN         jazzy minor, soulful, hopeful within sadness
  MIXOLYDIAN     bluesy major, relaxed, rock and folk
  AEOLIAN        plain natural minor, melancholic
  LOCRIAN        unstable, unresolved — rarely useful as a whole-track idea
  HARMONIC MINOR exotic, dramatic, with a sharpened leading tone
  WHOLE TONE     dissolving, dreamlike, no gravity
  PENTATONIC     open and folk-like, works almost everywhere
  BLUES SCALE    the flattened notes of blues and rock

  Names that do tend to land as written: pentatonic, blues scale, harmonic
  minor, chromatic.

### HARMONIC CHARACTER WITHOUT THEORY

Often more effective than naming a mode at all:

  simple and diatonic, nothing unexpected
  one chord throughout, hypnotic
  a descending bassline under static harmony
  a borrowed minor chord that stings
  unresolved — never returns home
  a key change up for the final chorus
  jazz harmony, extended chords throughout
  modal, drifting between two chords
  drone underneath a moving melody

  Chord progressions themselves, and how to write them into a lyric, are in
  12_LYRICS::§10.

## §10 · THEORY → PROMPT LANGUAGE, BY GENRE

What actually makes each genre recognisable, translated into words that go
into a Style description. Written as prose — the previous edition presented
this table in a bracketed, pipe-separated form that was never a documented
syntax (12_LYRICS::§4).

### Rock and metal

  GENRE            WHAT DEFINES IT      WRITE THIS
  ──────────────── ──────────────────── ──────────────────────────────────────
  Classic rock     jangly clean, back-  jangly clean guitar, driving backbeat,
                   beat                 tambourine, warm analog room
  Hard rock        power chords         palm-muted power chords, overdriven
                                        amps, driving kick and snare
  Glam metal       pinch harmonics      screaming lead with pinch harmonics
                                        and whammy bends, bright 1980s mix
  Thrash           gallop, fast 16ths   fast galloping palm-muted riffs,
                                        double-kick, snarled vocal
  Death metal      growls, blast beats  guttural growl, blast beats,
                                        downtuned guitars, no melody
  Black metal      tremolo, shrieks     tremolo-picked wall, blast beats,
                                        shrieked vocal, deliberately lo-fi
  Power metal      operatic, twin leads soaring operatic tenor, twin guitar
                                        harmonies, double-kick, epic
  Nu metal         syncopation          syncopated downtuned riff, rapped
                                        verse, screamed chorus
  Sludge           slow and crushing    very slow, downtuned, feedback-heavy,
                                        growled, dragging
  Prog rock        odd meter            shifting meters, mellotron, extended
                                        instrumental sections
  Psychedelia      fuzz and wah         fuzz guitar, wah, sitar, heavy reverb,
                                        backwards tape
  Grunge           loud-quiet dynamics  quiet verses into a distorted wall,
                                        raw untrained vocal
  Shoegaze         texture over notes   wall of reverb and distortion, vocal
                                        buried in the mix, dreamy
  Emo              clean twinkle        clean interlocking arpeggios,
                                        emotional cracked vocal
  Post-punk        angular and cold     angular scratchy guitar, melodic high
                                        bass, deadpan vocal, dry production

### Hip-hop and electronic

  GENRE            WHAT DEFINES IT      WRITE THIS
  ──────────────── ──────────────────── ──────────────────────────────────────
  Lo-fi hip-hop    dust and swing       dusty jazz piano samples, swung
                                        boom-bap, vinyl crackle, no vocal
  Boom-bap         sampled soul         chopped soul sample, hard snare,
                                        conversational rap
  Trap             808 and hi-hats      deep 808 sub, rolling triplet hi-hats,
                                        dark sparse melody, tuned vocal
  Drift phonk      slowed Memphis       slowed cowbell pattern, distorted 808,
                                        murky ambient pad
  Deep house       warm and pumping     four-on-the-floor, sidechained warm
                                        bassline, smooth chords
  Techno           relentless           machine-tight, hypnotic, minimal,
                                        industrial texture
  Drum and bass    fast breaks          chopped breakbeat at high tempo,
                                        rolling reese bass
  Dubstep          wobble, half-time    modulated wobble bass, half-time
                                        drums, heavy sub
  Synthwave        analog nostalgia     supersaw leads, analog bass, gated
                                        drums, neon 1980s atmosphere
  Hyperpop         joyful damage        pitch-shifted vocals, distorted 808,
                                        glitching, deliberately overloaded

### Roots, world, jazz, cinematic and classical

  GENRE            WHAT DEFINES IT      WRITE THIS
  ──────────────── ──────────────────── ──────────────────────────────────────
  Amapiano         log drum             log drum bassline, shaker-driven
                                        percussion, spacious mid-tempo groove
  Afrobeats        polyrhythm           interlocking percussion, melodic bass,
                                        relaxed vocal, bright production
  Reggae           the offbeat          offbeat guitar skank, deep bass,
                                        spacious dub effects
  Gospel           call and response    full choir answering a lead, organ,
                                        hand claps, building intensity
  Soul             warmth and horns     warm horn section, tight rhythm
                                        section behind the beat, ribbon warmth
  Funk             the one              syncopated slap bass, muted guitar
                                        chops, tight horn stabs
  Jazz             swing and harmony    swung ride cymbal, walking bass,
                                        extended chords, improvised solos
  Bossa nova       gentle sway          nylon-string guitar, brushed drums,
                                        soft close vocal, swaying feel
  Blues            twelve bars          shuffled twelve-bar, slide guitar,
                                        call-and-response vocal phrasing
  Country          steel and story      pedal steel, banjo, warm baritone with
                                        a slight drawl, narrative lyric
  Bluegrass        acoustic speed       fast flatpicked guitar, banjo rolls,
                                        fiddle, high close harmony
  Folk             voice and guitar     fingerpicked acoustic, close intimate
                                        vocal, minimal arrangement
  Celtic           modal and rolling    fiddle and tin whistle over a bodhrán,
                                        rolling 6/8, modal melody
  Flamenco         phrygian and fire    fast spanish guitar, palmas, dark
                                        phrygian melody, passionate vocal
  Cinematic        scale and swell      full orchestra, taiko, string swells,
                                        wordless choir, wide and deep
  Ambient          time and space       sustained pads, no percussion, very
                                        slow, unresolved
  Classical        idiom by period      name the period — baroque counterpoint,
                                        romantic sweep, minimalist repetition

### Regional (seeds from Suno's own v6.1 Genre Wheel)

  GENRE            WHAT DEFINES IT      WRITE THIS
  ──────────────── ──────────────────── ──────────────────────────────────────
  Corrido tumbado  requinto over trap   corrido tumbado, requinto runs, tololoche
                   sway                 bass, steady midtempo sway
  Sertanejo raiz   two voices, viola    sertanejo raiz, viola caipira, warm
                                        accordion, close male duet harmony
  Dangdut koplo    kendang drive        dangdut koplo, kendang and ketipung,
                                        suling flute, ornamented female vocal
  Arabesk          ache and strings     arabesk, bağlama and kanun, string
                                        section, emotional melismatic vocal
  Soviet post-punk cold and flat        soviet post-punk, coldwave, jangling
                                        chorus guitar, drum machine, flat baritone
  Russkiy Shanson  storyteller's room   Russkiy Shanson, storytelling, acoustic
                                        guitar, muted kick, accordion

## §12 · PUTTING WORDS TOGETHER

### A DESCRIPTOR STACK THAT WORKS

  [instrument] + [how it is played] + [how it is recorded]

    upright bass, walking, close-miked with plenty of finger noise
    electric guitar, tremolo-picked, drowned in plate reverb
    drum kit, brushed and behind the beat, in a small dry room

  Three decisions, one phrase, and no ambiguity left for the model to resolve.

### DESCRIBING A WHOLE MIX

Pick one word from each axis rather than three from one:

    warm, punchy, close                     — intimate and immediate
    bright, wide, drenched                  — big and modern
    dark, loose, distant                    — murky and dreamlike
    clean, tight, dry                       — clinical and precise

### CONTRADICTIONS TO AVOID

  ❌ warm and bright and airy and dark      picks a fight with itself
  ❌ tight, punchy, loose and breathing     opposite dynamic requests
  ❌ intimate close-mic in a cathedral      unless the contrast is the point
  ❌ minimal, dense, layered and sparse     four words, no information

  Depth contrast is the one apparent contradiction that is real and useful:
  a close vocal in a distant room is a deliberate arrangement, not a conflict.

### WHERE THIS VOCABULARY IS USED

  Building a Style prompt                   10_STYLE::§5, §9
  Deconstructing a reference recording      11_VOICES::§12
  Ready-made genre configurations           23_PRESETS
  Correcting a mix after generation         60_POSTPROD

// ═══════════════════════════════════════════════════════════════
// END OF 20_VOCAB.md · SunoForge v5.1.0
// Companion file: 21_INSTRUMENTS.md (instrument descriptors & Suno native instrument list)
// ═══════════════════════════════════════════════════════════════
