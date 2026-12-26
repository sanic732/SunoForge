---
file_id: 22_GENRES
version: "5.1.0"
layer: data
role: catalogue
description: >
  Core genre recipes (§1–§2), hybrid recipes (§3), and Suno native 21-family Genres & 10-group Lyric Themes catalog plus regional genre words from Suno's v6.1 Genre Wheel (§4, verified 2026-12-21) — essential because Suno MCP exposes no genre list.
scope: genres · recipes · hybrids · suno_native_genres · lyric_themes
depends_on: [10_STYLE, 30_SUNO_CORE]
used_by: [01_ENTRY, 10_STYLE, 23_PRESETS, 24_BLANKS]
authority: "SINGLE SOURCE OF TRUTH FOR GENRE RECIPES, HYBRIDS AND SUNO NATIVE GENRE CATALOG"
updated: "2026-12-21"
---

# 🎸 SUNOFORGE v5.1.0 — GENRES & CORE RECIPES
# DATA layer · <=40 KB module · includes Suno native genres (2026-12-21)

> 📌 **Why this file exists.** Suno's MCP server does not expose a genre picker endpoint. Read `22_GENRES::§2` for worked recipes, `22_GENRES::§3` for hybrids, or `22_GENRES::§4` for Suno's 21 native genre families and 10 lyric-theme groups.

## §1 · HOW TO READ A RECIPE

Each recipe carries five things:

  STYLE       a complete, ready-to-paste Style description, six layers
              assembled (10_STYLE::§1). This is the part that matters.
  LYRICS      a section skeleton to fill with your own words (12_LYRICS). A skeleton
              that ends in [Outro] or [Fade Out] is a whole song: for a part that
              will be extended, end it on its last full section instead — an
              ending before a seam can leave a gap (31_SUNO_STUDIO::§7 JOINS AND SEAMS)
  SETTINGS    tempo and key as specific starting values, plus which slider
              posture to use — by name, not by number
  EXCLUDE     which ready list to start from, plus anything specific to this
              recipe
  NOTES       what to change first, and what breaks it

### WHY SLIDERS AND EXCLUDE LISTS ARE REFERENCES

Slider ranges by goal and by genre are in **30_SUNO_CORE::§8**; ready exclude
vocabularies by target genre are in **30_SUNO_CORE::§3**. A recipe names a posture —
*"genre-faithful"* — and the numbers are read from that one place. Why one place:
19_WHY::§3.

### SLIDER POSTURES, BY NAME

  GENRE-FAITHFUL      low experimentation, high literalness — recreate a
                      recognised sound accurately
  BALANCED            middle of both — the default for most work
  EXPERIMENTAL        high experimentation, lower literalness — for hybrids
                      and deliberate strangeness
  EXTENDING           lower experimentation than the base track

  Numbers for each: 30_SUNO_CORE::§8.

### ON SUNO v6, TWO SETTINGS FOR EVERY RECIPE

  VARIETY 0     a recipe is an engineered Style; above zero, v6 rewrites it
                before generating [OFFICIAL] (30_SUNO_CORE::§4)
  MAX MODE      worth offering for anything past two minutes or meant for release,
                at twice the credits — on only when the user names it [OFFICIAL]. EXPERIMENTAL posture → consider v6-wild.

### WHAT IS NOT IN THESE RECIPES

No quality-mode tags, no separator lines, no bracketed parameters, no
per-section style reminders repeated down the page. Those were in the previous
edition, none of them did anything, and the reasons are in 01_ENTRY::§2 and
14_REPAIR::§3.

## §2 · CORE GENRE RECIPES

### EDM · FESTIVAL MAIN STAGE

STYLE
```
peak-time festival EDM, euphoric and relentless, massive supersaw lead stack
over a sidechained synth bass with layered white-noise risers, airy female
vocal chops rather than a sung lead, wide stereo festival PA polish,
128 BPM, F minor
```

LYRICS
```
[Intro]
[Instrumental]

[Build]

[Drop]
[Instrumental]

[Breakdown]
(vocal chop hook, wordless)

[Build]

[Drop]
[Instrumental]

[Outro]
[Fade Out]
```

SETTINGS   128 BPM · F minor · balanced posture
EXCLUDE    start from the pop/radio list, 30_SUNO_CORE::§3; add acoustic guitar,
           folk fingerpicking, live drum kit
NOTES      The drop is instrumental. Putting a sung lead over it is the most
           common way this recipe fails — the vocal and the lead fight for the
           same space. Keep words in the breakdown, chops in the drop.

### POP · MODERN RADIO

STYLE
```
modern radio pop, bright and confident, plucked synth hooks over punchy
electronic drums and a warm round bass, female lead with a clear belted
chorus and a close conversational verse, glossy contemporary mix,
118 BPM, C major
```

LYRICS
```
[Intro]
[Hook first]

[Verse 1]

[Pre-Chorus]

[Chorus]

[Verse 2]

[Pre-Chorus]

[Chorus]

[Bridge — stripped to voice and one instrument]

[Final Chorus]

[Outro]
```

SETTINGS   118 BPM · C major · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3
NOTES      The verse-to-chorus contrast is the whole recipe. If the verse is
           already full, the chorus has nowhere to go. Keep the verse sparse
           even when it feels too empty while you are writing it.

### TRAP

STYLE
```
2015 Atlanta trap, dark and unhurried, deep 808 sub with rolling triplet
hi-hats and an eerie minor synth motif, male baritone with a tuned
conversational flow, heavy modern low-end polish, 140 BPM at a half-time
feel, D minor
```

LYRICS
```
[Intro]

[Verse 1]
(hey)
(uh)

[Hook]

[Verse 2]
(yeah)

[Hook]

[Bridge]
[Beat switch]

[Hook]

[Outro]
```

SETTINGS   140 BPM, half-time feel · D minor · balanced posture
EXCLUDE    hip-hop/trap list, 30_SUNO_CORE::§3
NOTES      140 with a half-time feel sounds slower than 90 straight — say the
           feel as well as the number (20_VOCAB::§8). Ad-libs go in the gaps
           between lines, not on top of them (12_LYRICS::§7).

### GRUNGE · ALT-ROCK

STYLE
```
mid-90s Seattle grunge, brooding and worn out, tape-saturated distorted
guitar wall with a bass carrying the melody underneath, male gravelly
baritone, close-miked and unpolished, raw independent-label production,
92 BPM, E minor
```

LYRICS
```
[Intro]

[Verse 1 — quiet, guitar barely moving]

[Chorus — full distortion]

[Verse 2]

[Chorus]

[Guitar Solo]

[Bridge — stripped to voice and one guitar]

[Final Chorus]

[Outro]
```

SETTINGS   92 BPM · E minor · balanced posture
EXCLUDE    rock/metal list, 30_SUNO_CORE::§3; add autotune, polished pop
           production
NOTES      The quiet-loud contrast is the genre. Mark the verse as quiet
           explicitly — left alone, the model plays the verse at chorus
           volume and the song has no shape.

### METAL · MODERN HEAVY

STYLE
```
modern melodic death metal, furious and cold, downtuned palm-muted riffing
over double-kick drums with a tremolo-picked lead line above, male harsh
growl with clean sung choruses, dense and brutally compressed modern metal
mix, 168 BPM, D minor
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]
[Growl]

[Pre-Chorus]

[Chorus]
[Clean vocal]

[Verse 2]
[Growl]

[Chorus]
[Clean vocal]

[Guitar Solo]

[Breakdown]

[Final Chorus]
[Clean vocal]

[Outro]
```

SETTINGS   168 BPM · D minor · genre-faithful posture
EXCLUDE    rock/metal list, 30_SUNO_CORE::§3
NOTES      Alternating harsh and clean is what makes this genre legible.
           Label the switch on every section — it is the one thing the model
           will not infer.

### COUNTRY · OUTLAW

STYLE
```
1970s Nashville outlaw country, warm and unhurried, twangy Telecaster with
spring reverb alongside pedal steel and a plain acoustic strum, male warm
baritone with a slight drawl and a storyteller's phrasing, vintage analog
studio warmth, 104 BPM, G major
```

LYRICS
```
[Intro]

[Verse 1]

[Chorus]

[Verse 2]

[Chorus]

[Bridge]

[Final Chorus]

[Outro]
```

SETTINGS   104 BPM · G major · genre-faithful posture
EXCLUDE    country list, 30_SUNO_CORE::§3
NOTES      Country is a lyric-first genre. The structure is deliberately
           plain because the words carry it. Write a story with a turn in the
           last verse and this recipe works with no other changes.

### LO-FI HIP-HOP

STYLE
```
late-night Tokyo lo-fi hip-hop, mellow and unhurried, dusty jazz piano
samples over a soft swung boom-bap break with a warm sub underneath and
vinyl crackle across everything, no vocals, intimate bedroom production,
74 BPM, A minor
```

LYRICS
```
[Intro]
[Instrumental]

[Theme A]

[Theme B]

[Break]

[Theme A]

[Outro]
[Fade Out]
```

SETTINGS   74 BPM · A minor · balanced posture
EXCLUDE    lo-fi/chill list, 30_SUNO_CORE::§3
NOTES      Usually instrumental. If you want a voice, make it whispered and
           low in the mix — a present lead vocal turns this into a different
           genre entirely. Nothing should ask for attention.

VARIATION — with a vocal
```
…as above, with a whispered female vocal sitting low and close, almost
spoken, barely above the piano
```

### CINEMATIC · TRAILER

STYLE
```
modern trailer orchestral, dark and heroic, sweeping string swells with
enormous taiko percussion and brass rising underneath, a wordless choir
singing open vowels rather than lyrics, wide and deep cinematic mix,
100 BPM, E minor
```

LYRICS
```
[Intro]
[Instrumental]

[Build]

[Theme]
[Choir]

[Breakdown — solo cello and harp]

[Build]

[Final Theme]
[Choir]

[Outro]
```

SETTINGS   100 BPM · E minor · genre-faithful posture
EXCLUDE    cinematic/epic list, 30_SUNO_CORE::§3
NOTES      "Wordless choir on open vowels" is doing important work — ask for
           a choir without it and you get lyrics you did not write. Consider
           Lyria for orchestral material with timestamps (50_GOOGLE_LYRIA::§4).

### GOSPEL

STYLE
```
late-60s Memphis gospel, joyful and rising, swirling drawbar organ through
a rotary speaker with hand claps and a live rhythm section, powerful female
soprano with melismatic runs answered by a full choir, warm church room
sound, 96 BPM, B♭ major
```

LYRICS
```
[Intro]

[Verse 1]

[Pre-Chorus]

[Chorus]
[Gospel choir]

[Verse 2]

[Chorus]
[Gospel choir]

[Bridge]
[Spoken word]

[Final Chorus]
[Gospel choir]

[Outro]
```

SETTINGS   96 BPM · B♭ major · genre-faithful posture
EXCLUDE    gospel list, 30_SUNO_CORE::§3
NOTES      Gospel builds. Starting at full power leaves nowhere to go — the
           first chorus should be smaller than the last. Call-and-response
           between the lead and the choir is the defining feature; write the
           lyric so the choir has something to answer.

### R&B · NEO-SOUL

STYLE
```
late-90s neo-soul, warm and intimate, electric piano with a tremolo over a
laid-back drum pocket and a melodic fretless bass, female alto singing
conversationally with layered harmonies on the hook, warm analog mix with
plenty of space, 88 BPM, E♭ major
```

LYRICS
```
[Intro]

[Verse 1]

[Chorus]
[Stacked harmonies]

[Verse 2]

[Chorus]
[Stacked harmonies]

[Bridge]

[Chorus]

[Outro]
```

SETTINGS   88 BPM · E♭ major · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add electronic drums, autotune
NOTES      The pocket is the genre. "Laid-back", "behind the beat" — say it
           explicitly (20_VOCAB::§4). Played straight, this becomes ordinary
           pop with a Rhodes.

### FOLK · SINGER-SONGWRITER

STYLE
```
early-70s British folk revival, austere and wintry, fingerpicked steel-string
guitar with a bowed double bass underneath and a fiddle entering only in the
last verse, female voice pure and unornamented, recorded live in a cold stone
room, 74 BPM, D minor
```

LYRICS
```
[Intro]

[Verse 1]

[Chorus]

[Verse 2]

[Chorus]

[Verse 3]

[Final Chorus]

[Outro]
```

SETTINGS   74 BPM · D minor · genre-faithful posture
EXCLUDE    folk/acoustic list, 30_SUNO_CORE::§3
NOTES      No bridge. Folk often uses a third verse where pop would put a
           bridge, and the difference is audible. Arrangement should stay
           almost empty until the last chorus.

### JAZZ · SMALL GROUP

STYLE
```
1959 New York cool jazz, smoky and restrained, muted trumpet and brushed
drums over a walking upright bass with sparse comping piano, no vocals,
warm mono-leaning room recording with the band in one space, 132 BPM with a
medium swing, B♭ major
```

LYRICS
```
[Intro]
[Instrumental]

[Head]

[Trumpet Solo]

[Piano Interlude]

[Head]

[Outro]
```

SETTINGS   132 BPM, medium swing · B♭ major · genre-faithful posture
EXCLUDE    jazz list, 30_SUNO_CORE::§3
NOTES      "Medium swing" matters more than the tempo number. A vocal
           version works — ask for a crooned close-miked delivery and add
           verses around the head.

### PUNK

STYLE
```
1977 London punk, furious and joyful, three chords of overdriven guitar
with a bass locked to the root and a drummer slightly ahead of the beat,
male shouted vocal, barely in tune and entirely committed, raw single-take
production, 176 BPM, A major
```

LYRICS
```
[Intro]

[Verse 1]

[Chorus]

[Verse 2]

[Chorus]

[Verse 3]

[Chorus]

[Outro]
```

SETTINGS   176 BPM · A major · balanced posture
EXCLUDE    rock/metal list, 30_SUNO_CORE::§3; add polished production, layered
           harmonies
NOTES      "Slightly ahead of the beat" is the genre in four words
           (20_VOCAB::§4). Under two minutes. Resist adding a bridge.

### SYNTHWAVE

STYLE
```
2018 retrowave, nostalgic and driving, a wide analog bass sequence under
gated drums with a bright detuned lead and shimmering pads, male vocal with
a distant reverberant delivery, glossy neon 1980s production, 112 BPM,
D minor
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]

[Chorus]

[Verse 2]

[Chorus]

[Solo]

[Final Chorus]

[Outro]
[Fade Out]
```

SETTINGS   112 BPM · D minor · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add acoustic instruments, modern
           trap drums
NOTES      Works well instrumental — drop the vocal sections and extend the
           solo. The era is inside the genre name, so no additional decade
           is needed (10_STYLE::§3).

### AMBIENT · LONG-FORM

STYLE
```
early-90s Warp Records ambient, still and unresolved, sustained analog pads
with very slow attacks over a low drone, a distant filtered piano figure
returning every few bars, no percussion and no vocals, enormous diffuse
reverb, extremely slow, A minor
```

LYRICS
```
[Intro]
[Instrumental]

[Theme A]

[Theme B]

[Theme A]

[Outro]
[Fade Out]
```

SETTINGS   no fixed tempo · A minor · balanced posture
EXCLUDE    ambient/sleep list, 30_SUNO_CORE::§3
NOTES      "Unresolved" is the important word — without it the model writes
           toward an ending, which is wrong for something meant to loop or
           sit under a scene. For long instrumentals, use Suno `[Instrumental]` or Lyria 4 `Instrumental only, no vocals.`
           (50_GOOGLE_LYRIA::§3, 51_ELEVEN_COMPARE::§4).

### HOUSE · DEEP

STYLE
```
late-90s deep house, warm and patient, a four-on-the-floor kick under a
filtered chord stab and a round sub bass, soulful female vocal appearing in
short phrases rather than verses, warm analog club mix, 122 BPM, A minor
```

LYRICS
```
[Intro]
[Instrumental]

[Build]

[Verse]

[Hook]

[Break]

[Hook]

[Outro]
[Fade Out]
```

SETTINGS   122 BPM · A minor · balanced posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add acoustic guitar, live drum kit
NOTES      House vocals are fragments, not songs. Writing full verses turns
           this into dance-pop. Long intro and outro are structural — they
           exist so a DJ can mix in and out.

### TECHNO

STYLE
```
peak-time Berlin techno, relentless and industrial, machine-tight drum
programming with a single evolving metallic drone and a filtered hi-hat
pattern, no vocals, dry unforgiving club mix, 134 BPM, F minor
```

LYRICS
```
[Intro]
[Instrumental]

[Build]

[Theme A]

[Breakdown]

[Build]

[Theme A]

[Outro]
```

SETTINGS   134 BPM · F minor · experimental posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add melody, chord progression,
           vocals, acoustic instruments
NOTES      Excluding "melody" is deliberate and unusual. Techno is texture
           and repetition; a tune makes it something else. Change should
           happen through filtering, not through new material.

### DRUM AND BASS · LIQUID

STYLE
```
liquid drum and bass, weightless and warm, chopped breakbeats at high tempo
over a rolling sub with lush pads and a distant piano, soft female vocal
floating high above the rhythm, wide open modern mix, 174 BPM, E minor
```

LYRICS
```
[Intro]
[Instrumental]

[Build]

[Drop]

[Verse]

[Drop]

[Breakdown]

[Drop]

[Outro]
```

SETTINGS   174 BPM · E minor · balanced posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add half-time feel, trap hi-hats
NOTES      The bass sits at half the drum tempo, which is what makes it feel
           calm at 174. Saying "rolling" rather than "fast" for the sub keeps
           the two layers apart.

### BASS MUSIC · DUBSTEP

STYLE
```
modern dubstep, heavy and mechanical, a modulated wobble bass under
half-time drums with metallic percussion and a sparse minor motif, no lead
vocal, enormous low end with a hard aggressive mix, 140 BPM at a half-time
feel, G minor
```

LYRICS
```
[Intro]
[Instrumental]

[Build]

[Drop]

[Breakdown]

[Build]

[Drop]

[Outro]
```

SETTINGS   140 BPM, half-time feel · G minor · balanced posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add acoustic instruments, gentle,
           orchestral strings
NOTES      Everything serves the drop. The build should be longer than feels
           comfortable — dubstep tension is mostly anticipation.

### REGGAE · ROOTS

STYLE
```
1970s Kingston roots reggae, spacious and unhurried, offbeat guitar skank
over a deep melodic bass with a dry drum kit and dub delays on the snare,
male voice with close harmony answers, warm vintage analog mix, 76 BPM,
A minor
```

LYRICS
```
[Intro]

[Verse 1]

[Chorus]
[Harmonies]

[Verse 2]

[Chorus]
[Harmonies]

[Bridge]

[Chorus]

[Outro]
[Fade Out]
```

SETTINGS   76 BPM · A minor · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add electronic drums, distorted
           guitar, autotune
NOTES      The bass carries the melody and the guitar carries the rhythm —
           the reverse of most genres. Say so explicitly or you get rock
           played slowly.

### AFROBEAT

STYLE
```
1970s Lagos afrobeat, insistent and communal, interlocking clean guitar
figures with a full horn section and dense layered percussion over a
melodic bass, male lead with a group answering in chant, live room
recording with the whole band together, 112 BPM, E minor
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]

[Chorus]
[Chant vocals]

[Instrumental]
[Saxophone Solo]

[Verse 2]

[Chorus]
[Chant vocals]

[Outro]
```

SETTINGS   112 BPM · E minor · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add electronic drums, synthesiser
NOTES      Long instrumental sections are structural, not filler. The groove
           is the song. Resist shortening the solo.

### LATIN · SALSA

STYLE
```
1970s New York salsa, jubilant and hot, montuno piano over clave percussion
with a punchy brass section and a driving bass tumbao, male lead with a
call-and-response chorus, bright live band recording, 180 BPM, D minor
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]

[Chorus]
[Chant vocals]

[Verse 2]

[Chorus]
[Chant vocals]

[Instrumental]
[Brass Section]

[Chorus]
[Chant vocals]

[Outro]
```

SETTINGS   180 BPM · D minor · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add electronic drums, distorted
           guitar
NOTES      Naming the clave is what makes this genuinely salsa rather than
           generic Latin pop. The final section traditionally opens up into
           call-and-response — leave room for it.

### DISCO · FUNK

STYLE
```
late-70s Studio 54 disco, euphoric and glossy, four-on-the-floor drums with
a slap bass line and muted rhythm guitar chops under sweeping strings,
female lead with full stacked backing vocals, wide warm vintage mix,
120 BPM, F♯ minor
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]

[Pre-Chorus]

[Chorus]
[Stacked harmonies]

[Verse 2]

[Chorus]
[Stacked harmonies]

[Break — bass and drums only]

[Final Chorus]
[Stacked harmonies]

[Outro]
[Fade Out]
```

SETTINGS   120 BPM · F♯ minor · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add electronic drums, autotune,
           trap hi-hats
NOTES      The stripped break before the final chorus is the genre's
           signature move. Fade the outro — disco records almost never end
           cleanly.

### DREAM POP · SHOEGAZE

STYLE
```
early-90s shoegaze, blissful and submerged, a wall of reverb-drenched
tremolo guitars over a simple driving drum pattern with a melodic bass
beneath, female vocal buried in the mix as another texture rather than a
lead, enormous washed-out production, 128 BPM, D major
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]

[Chorus]

[Verse 2]

[Chorus]

[Instrumental]

[Final Chorus]

[Outro]
[Fade Out]
```

SETTINGS   128 BPM · D major · experimental posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add clear vocals, dry mix, close-mic
NOTES      "Buried in the mix" contradicts every other recipe here and is
           correct for this one. If the words are intelligible, it is not
           shoegaze.

### K-POP

STYLE
```
contemporary K-pop, bright and maximal, plucked synth hooks over a hard
electronic beat with a section that switches to a half-time rap passage,
female group vocal alternating a belted lead with tight stacked harmonies,
extremely polished wide modern mix, 124 BPM, B minor
```

LYRICS
```
[Intro]
[Hook first]

[Verse 1]

[Pre-Chorus]

[Chorus]
[Stacked harmonies]

[Verse 2]
[Rap]

[Pre-Chorus]

[Chorus]
[Stacked harmonies]

[Bridge]

[Beat switch]

[Final Chorus]
[Stacked harmonies]

[Outro]
```

SETTINGS   124 BPM · B minor · genre-faithful posture
EXCLUDE    pop/radio list, 30_SUNO_CORE::§3; add lo-fi, raw production
NOTES      The genre's signature is sudden section changes — a rap passage
           and a beat switch inside a pop song. Mark both explicitly. More
           sections than a Western pop track by design.

### BLUES

STYLE
```
1950s Chicago electric blues, hot and close, overdriven guitar with wailing
harmonica over a shuffling rhythm section and walking bass, male voice
cracked and shouting, a single microphone in a small hard room, 96 BPM with
a heavy shuffle, E major
```

LYRICS
```
[Intro]

[Verse 1]

[Verse 2]

[Guitar Solo]

[Verse 3]

[Harmonica Solo]

[Verse 4]

[Outro]
```

SETTINGS   96 BPM, shuffle · E major · genre-faithful posture
EXCLUDE    jazz list, 30_SUNO_CORE::§3; add polished production, synthesiser
NOTES      No chorus. Blues repeats the first line of each verse — write it
           that way and the form does the rest. Twelve-bar structure:
           12_LYRICS::§10.

### ORCHESTRAL · CONCERT

STYLE
```
late-romantic orchestral, sweeping and tragic, full string section carrying
a long melodic line with woodwind answers and restrained brass, no
percussion beyond timpani, no vocals, recorded in a large concert hall from
the audience's perspective, slow, C minor
```

LYRICS
```
[Intro]

[Theme A]

[Development]

[Theme B]

[Development]

[Theme A]

[Coda]
```

SETTINGS   slow, no fixed tempo · C minor · genre-faithful posture
EXCLUDE    cinematic/epic list, 30_SUNO_CORE::§3; add drums, electronic
           instruments, modern production
NOTES      Naming the period does more than naming the instruments —
           baroque, classical, romantic and modernist orchestras sound
           entirely different. Consider Lyria for orchestral work
           (51_ELEVEN_COMPARE::§4).

## §3 · HYBRID RECIPES

Method behind these — bridge genres, narrative blending, what refuses to
combine — is 11_VOICES::§10.

### AMAPIANO FUSION

STYLE
```
amapiano meeting modern electronic, spacious and patient, a log drum
bassline under shaker-driven percussion with airy synth chords floating
above, female vocal singing short repeated hooks rather than verses, warm
wide contemporary mix, 112 BPM, A minor
```

LYRICS
```
[Intro]
[Instrumental]

[Hook]

[Verse]

[Hook]

[Break — percussion only]

[Hook]

[Outro]
```

SETTINGS   112 BPM · A minor · balanced posture
NOTES      The tempo band is narrow and it matters — outside roughly 108–116
           this stops sounding like amapiano. Long builds, late payoffs;
           resist a Western-style drop.

### LO-FI TRAP

STYLE
```
lo-fi trap, hazy and weightless, vinyl crackle and dusty jazz sample
harmony over an 808 sub with soft hi-hats at a half-time feel, female
breathy vocal sitting low and close, warm degraded bedroom production,
84 BPM, D minor
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]

[Hook]

[Verse 2]

[Hook]

[Bridge — vocal and 808 only]

[Hook]

[Outro]
[Fade Out]
```

SETTINGS   84 BPM, half-time feel · D minor · balanced posture
NOTES      Bridge genre is the production aesthetic, not the rhythm. The
           dust holds the two halves together — remove the crackle and it
           becomes plain trap.

### DRIFT PHONK

STYLE
```
drift phonk, murky and ominous, a slowed Memphis cowbell pattern with
heavily distorted 808 hits and an ambient pad underneath, male whispered
and pitched-down delivery, deliberately overloaded and lo-fi, 64 BPM,
B minor
```

LYRICS
```
[Intro]
[Instrumental]

[Verse 1]

[Drop]

[Verse 2]

[Drop]

[Outro]
```

SETTINGS   64 BPM · B minor · balanced posture
NOTES      Distinct from Memphis phonk, which is faster, and Brazilian
           phonk, which is percussive. Naming the variant matters. The
           distortion is the point — do not ask for a clean mix.

### HYPERPOP FOLK

STYLE
```
bedroom folk pulled through hyperpop, fragile and chaotic at once,
fingerpicked acoustic guitar under pitch-shifted stacked vocal layers and
bursts of digital distortion, female voice small and untrained at the
centre of it, deliberately overloaded DIY production, 104 BPM, F major
```

LYRICS
```
[Intro — acoustic guitar alone]

[Verse 1]

[Pre-Chorus]

[Chorus — full glitched layers]

[Verse 2]

[Chorus]

[Bridge — acoustic and raw vocal only]

[Final Chorus]

[Outro]
```

SETTINGS   104 BPM · F major · experimental posture
NOTES      The bridge genre is bedroom production — both halves are
           intimate and homemade. The contrast only works if the quiet parts
           are genuinely quiet.

### CINEMATIC CHOIR ELECTRONICA

STYLE
```
cinematic orchestral crossed with modern electronic, vast and severe,
wordless choir over taiko and brass swells with a synthetic sub and a
pulsing sequence underneath, no lead vocal, enormous wide hybrid mix,
90 BPM, C minor
```

LYRICS
```
[Intro]
[Instrumental]

[Build]

[Theme]
[Choir]

[Breakdown]

[Build]

[Final Theme]
[Choir]

[Outro]
```

SETTINGS   90 BPM · C minor · genre-faithful posture
NOTES      Bridge is the shared sense of scale. Keep the electronic elements
           low and wide so they support the orchestra rather than compete.

### SPOKEN WORD AMBIENT

STYLE
```
ambient bed for spoken word, still and nocturnal, sustained pads with a
single piano note returning every few bars and distant rain underneath,
a low male speaking voice, unhurried and close, intimate bedroom recording,
very slow, no fixed pulse, D minor
```

LYRICS
```
[Intro]
[Rain]

[Spoken word]

[Interlude]

[Spoken word]

[Outro]
[Fade Out]
```

SETTINGS   no fixed tempo · D minor · balanced posture
NOTES      Write for speech, not for song — sentence rhythm, sparing rhyme,
           shorter than feels right (12_LYRICS::§8). Flow Music suits this well
           if you want to build it in passes (50_GOOGLE_LYRIA::§7).

## §4 · SUNO NATIVE GENRES & LYRIC THEMES CATALOG (first-hand 2026-12-21)

[first-hand 2026-12-21, Suno mobile app v6.1 / Spin native picker]
Because Suno's MCP server exposes NO genre-list or theme-list endpoint, keep these exact native
categories and subgenres here to pick verified Suno vocabulary directly
(and combine any entry with era + location + production texture per 10_STYLE::§3).

### 21 NATIVE SUNO GENRE FAMILIES & SUBGENRES
- **Pop:** Dance Pop · Indie Pop · Synth-Pop · K-Pop · J-Pop · Anime · Dream Pop · Bedroom Pop
- **Rock:** Pop Rock · Alternative Rock · Hard Rock · Indie Rock · Grunge · Soft Rock · Classic Rock · Psychedelic Rock · Garage Rock
- **Cinematic:** Orchestral · Epic · Musical Theater · Soundtrack · Trailer · Medieval
- **Electronic:** House · EDM · Industrial · Breakbeat · Electro · Techno · Deep House · Synthwave · Dubstep · UK Garage
- **Hip-Hop:** Rap · Trap · Boom Bap · Melodic Rap · Pop Rap · Phonk · Drill · G-Funk
- **Folk:** Acoustic · Folk Rock · Indie Folk · Country Folk / Ballad · Singer-Songwriter · Polka
- **Ambient:** Drone · Downtempo · Meditation · Soundscape
- **R&B:** Soul · Funk · Alternative R&B · Neo-Soul
- **Metal:** Heavy Metal · Nu-Metal · Metalcore · Symphonic Metal · Death Metal · Power Metal
- **Gospel:** Worship · Christian · Hymns
- **Latin:** Dembow · Latin Pop · Reggaeton · Cumbia · Brazilian Funk · Flamenco · Corrido · Sertanejo · Bossa Nova · Salsa
- **Jazz:** Swing · Smooth Jazz · Jazz Fusion · Lounge / Cool Jazz
- **Country:** Country Pop · Country Rock · Americana · Bluegrass · Outlaw Country
- **Classical:** Minimalism · Waltz · Opera · Neoclassical · Baroque
- **Lo-fi:** Lo-fi Hip-Hop · Chillhop · Lo-fi Jazz
- **Punk:** Emo · Pop Punk · Post-Punk · Post-Hardcore
- **Reggae:** Dub · Dancehall · Ska · Roots Reggae
- **Disco:** Nu-Disco · Disco House · Italo-Disco
- **Blues:** Blues Rock · Delta Blues · Chicago Blues
- **Afrobeats:** Afropop · Amapiano · Highlife · Afro-House
- **World:** Arabic · Turkish · Bollywood · Balkan · Dangdut · Celtic · Klezmer

### REGIONAL & NICHE GENRE WORDS — from Suno's own v6.1 Genre Wheel

[OFFICIAL wording · Suno v6.1 Genre Wheel, suno.com/labs/genre-wheel, read 2026-12-21]. Only words from the Wheel's Style lines are listed,
never its display titles ("Kvartirnik Acoustic", "Kino-808" and most other titles appear in no
Style line and are untested as prompt words). Rows with mismatched seeds were left out.
Use a word as the genre of Layer 1 and still build all six layers (10_STYLE::§13);
regional instruments: 21_INSTRUMENTS::§1; built-out examples: 23_PRESETS::§5, presets 46–60;
all 939 Wheel genres by family: lazy 25_WHEEL_ATLAS and 26_WHEEL_WORLD (`9e`).

- **Latin & Mexican:** corrido tumbado · sierreño · banda sinaloense · norteño · ranchera · cumbia villera · cumbia sonidera · cumbia peruana · vallenato · bachata · bolero · dembow dominicano · tango argentino · flamenco urbano · rumba flamenca · latin trap · perreo
- **Brazilian & Lusophone:** mpb · pagode · samba · forró · xote · piseiro · arrocha · sertanejo raiz · sertanejo universitário · funk carioca · baile funk · brazilian trap · kizomba · semba · zouk love · kompa · fado
- **African & Caribbean:** afro house · gqom · coupé-décalé · soukous · congolese rumba · bongo flava · afro-gospel · riddim · dub reggae · lovers rock · rocksteady · raggamuffin · calypso · shatta
- **MENA, Turkish & Balkan:** arabic pop · arabesk · türk halk müziği · turkish pop · persian pop · nasheed · sufi · manele · balkan folk
- **South & Southeast Asian:** qawwali · bhajan · punjabi · bollywood romantic ballad · dangdut koplo · pop melayu · indonesian pop ballad · thai country · vietnamese pop ballad
- **East Asian:** enka · trot · korean ballad · kayōkyoku · japanese city pop · mandopop · j-rock · visual kei · vocaloid [TM] · anime opening · j-core · kawaii future bass
- **Slavic & European:** russian chanson · Russkiy Shanson · russian rock · russian rap · russian post-punk · soviet post-punk · russian pop ballad · disco polo · hardbass · schlager · volkstümlicher schlager · discofox · levenslied · neue deutsche härte · deutschrock · french chanson · manouche jazz · nordic folk · italo disco · eurodance · eurobeat
- **Underground electronic:** dub techno · melodic techno · schranz · gabber · rawstyle · hardstyle · happy hardcore · speedcore · forest psytrance · psybient · neurofunk · liquid funk · jersey club · slap house · melbourne bounce · witch house · coldwave · minimal wave · electroclash · glitchcore · chillwave · future funk
- **Hip-hop, rock & heavy:** pluggnb · digicore · rage trap · emo rap · trap metal · horrorcore · uk drill · chicago drill · french drill · memphis rap · hyphy · crunk · midwest emo · screamo · sludge metal · post-metal · funeral doom metal · atmospheric black metal · nwobhm · krautrock · psychobilly · riot grrrl

### 10 NATIVE SUNO LYRIC THEME CATEGORIES (for `[1]` / `[6a]` brainstorming)
- **Love:** Crush · New Love · In Love · Soulmate · Forever Love · Toxic Love · Long Distance · Self-Love
- **Breakup:** Heartbreak · Betrayal · Jealousy · Ex · Missing You · Revenge · Second Chance · Moving On
- **Motivation:** Chasing Dreams · Hustle · Never Give Up · Finish Line · Comeback · Victory · Confidence
- **Party:** Dancing · Celebration · Young & Wild · Late Nights
- **Family:** Mom · Dad · Kids · Bedtime Story · Pets · Best Friends
- **Hard Times:** Overthinking · Loneliness · Grief · In Memory Of · Healing
- **Life:** Finding Yourself · Best Days · Life Is Good · Growing Up · Growing Old · Good Old Days · Hometown
- **Funny:** Diss Track · Silly · Characters & Fandom
- **Faith:** Prayer · Blessings · Hope · Grateful
- **Events & Seasons:** Birthday · Wedding · Hanukkah · Christmas · New Year · Autumn · Winter

// ═══════════════════════════════════════════════════════════════
// END OF 22_GENRES.md · SunoForge v5.1.0
// Companion file: 23_PRESETS.md (23_PRESETS::§4–§8 presets, scenarios, library)
// ═══════════════════════════════════════════════════════════════
