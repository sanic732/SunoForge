---
file_id: 21_INSTRUMENTS
version: "5.1.0"
layer: data
role: catalogue
description: >
  Instrument descriptors (§1), flat instrument names (§2), and Suno native 12-family Instruments & Vocal/Spin controls (§3, verified 2026-12-21) — essential because Suno MCP exposes no instrument list.
scope: instruments · instrument_descriptors · suno_native_instruments · spin_vocal_mood_controls
depends_on: [10_STYLE, 20_VOCAB]
used_by: [10_STYLE, 13_DIAGNOSE, 22_GENRES, 20_VOCAB]
authority: "SINGLE SOURCE OF TRUTH FOR INSTRUMENT VOCABULARY AND SUNO NATIVE INSTRUMENT CATALOG"
updated: "2026-12-21"
---

# 🎹 SUNOFORGE v5.1.0 — INSTRUMENTS CATALOGUE
# DATA layer · <=40 KB module · includes Suno native instruments (2026-12-21)

> 📌 **Why this file exists.** Suno's MCP server does not expose an instrument picker. Use `21_INSTRUMENTS::§1` for how to describe tone/playing style, `21_INSTRUMENTS::§2` for clean instrument names, and `21_INSTRUMENTS::§3` for Suno's 12 native instrument families and Spin vocal/atmosphere axes.

## §1 · INSTRUMENT DESCRIPTORS — the catalogue

The instrument name is a category. The adjective is the record. Method for
choosing between these: 10_STYLE::§5.

### GUITARS, ELECTRIC

  jangly clean tone                       1960s pop, indie
  overdriven amp crunch                   hard rock
  heavy downtuned palm-muted riffing      metal
  shimmering clean arpeggios              post-rock, shoegaze
  tape-saturated wall of distortion       grunge, shoegaze
  gritty slide in open tuning             delta blues
  twangy single-coil with spring reverb   country, surf
  fuzzy psychedelic wah                   psych rock
  chiming twelve-string                   jangle pop
  tremolo-picked guitar wall             black metal, shoegaze
  muted funk chops on the offbeat         funk, disco
  ringing harmonics over an open chord    ambient, math rock
  swampy tremolo                          southern gothic, noir
  scratchy post-punk angularity           post-punk

### GUITARS, ACOUSTIC

  warm nylon-string fingerpicking         folk, bossa nova
  bright steel-string strumming           singer-songwriter
  percussive body-hit playing             modern acoustic
  close-miked and intimate                bedroom folk
  resonator slide                         blues, americana
  twelve-string shimmer                   1970s folk rock
  travis-picked alternating bass          country, folk

### PIANO AND KEYBOARDS

  intimate close-miked grand              ballad, chamber
  bright hammered upright                 honky-tonk, ragtime
  dusty detuned upright                   lo-fi, saloon
  felted piano, soft and muted            modern neoclassical
  warm electric piano with tremolo        neo-soul, jazz
  bright reedy electric piano             1960s and 70s pop
  dusty sampled electric piano            lo-fi hip-hop
  prepared piano, damped and percussive   experimental
  cascading concert grand                 romantic, cinematic

### ORGANS

  swirling drawbar organ through a rotary speaker   rock, gospel
  church pipe organ, enormous and sustained          sacred, gothic
  cheap combo organ, thin and buzzing                garage rock
  warm pumping gospel organ                          soul, gospel

### SYNTHESISERS

  lush analog bass, round and warm        synthwave, funk
  crystalline digital bells               1980s pop, city pop
  supersaw lead stack                      trance, EDM
  squelching resonant acid line            acid house
  detuned pad with a slow attack           ambient, dream pop
  gritty bitcrushed lead                   chiptune, hyperpop
  wide unison brass stab                   synthwave, disco
  breathy vocal-like formant pad           ambient, cinematic
  arpeggiated sequence, tight and driving  synthwave, Berlin school
  tape-warped mellotron strings            prog rock, cinematic
  glassy FM electric piano                 1980s ballad

### DRUMS, ACOUSTIC

  tight punchy kit, close-miked           pop, rock
  roomy kit with natural ambience         classic rock, indie
  brushed drums, relaxed shuffle          jazz, lounge
  gated snare, enormous and abrupt        1980s rock and pop
  dry deadened kit, no ring               1970s funk and soul
  crashing loose jazz kit                 bebop, free jazz
  double-kick blast beats                 extreme metal
  marching field drums                    cinematic, martial
  hand percussion, congas and shakers     latin, afrobeat
  taiko drums, enormous and slow          trailer, cinematic
  timpani rolls under the orchestra       symphonic
  tambourine on the backbeat              1960s pop, gospel

### DRUMS, PROGRAMMED

  deep 808 kick with crisp hi-hat rolls   trap
  four-on-the-floor drum machine          house, techno
  chopped breakbeat loop                  drum and bass, jungle
  dusty boom-bap, lightly swung           lo-fi hip-hop
  minimal electronic clicks and pops      IDM, minimal
  slowed Memphis cowbell pattern          drift phonk
  log drum bassline                        amapiano
  reversed snare fills             modern pop
  handclaps and finger snaps in place of a snare   soul, indie pop

### BASS

  round warm sub                          lo-fi, chill
  distorted 808 sub                       trap, phonk
  funky slap, tight in the pocket         funk, disco
  walking upright                         jazz, swing
  sidechained synth bass, pumping         house, EDM
  gritty overdriven bass guitar           grunge, stoner rock
  rumbling modulated reese                drum and bass, dubstep
  melodic picked bass high in the mix     post-punk, new wave
  fretless bass, sliding between notes    jazz fusion, 1980s ballad
  tuba or sousaphone as the bass          new orleans brass

### STRINGS

  sweeping cinematic swells               trailer, epic
  intimate string quartet, close-miked    chamber, indie
  haunting solo violin with heavy vibrato folk, cinematic
  dark cello drone                        ambient, horror
  pizzicato strings, plucked and playful  comedy, light cinematic
  tremolo strings, trembling and tense    suspense
  full tutti with brass                   symphonic
  fiddle, driving and rhythmic            celtic, bluegrass
  sul ponticello, glassy and scraping     avant-garde, horror

### BRASS AND WIND

  smoky tenor saxophone, club tone        jazz, noir
  bright mariachi trumpet                 latin
  muted trumpet, cool and restrained      cool jazz
  aggressive brass stabs                  funk, soul, EDM
  mournful harmonica                      blues, folk
  celtic tin whistle                      folk
  low brass swells, ominous               cinematic
  clarinet, liquid and agile              klezmer, swing, classical
  flute, breathy and close                folk, ambient, jazz
  bagpipes, droning and martial           celtic, cinematic
  french horn, noble and distant          orchestral, pastoral

### WORDS FROM SUNO'S OWN v6.1 PRESETS

Short phrases Suno itself writes in its Genre Wheel Style lines [OFFICIAL wording,
2026-12-21]. They name the sound, so they work like the descriptors above.

  clipped kick · muted kick · rim-click snare    drums, dry and close
  dry snare · cracking snare · brushed cajón     drums
  chopped amen breaks · dusty breakbeats         jungle, drum and bass, boom-bap
  rolling log drums                              amapiano
  sliding 808 sub-bass · distorted 808s          trap, drill, phonk
  rubbery synth bass · elastic sub-bass          funk, electro, future funk
  sub-heavy reese bass · galloping bass          drum and bass · metal
  rolling offbeat bass                           trance, psytrance
  organ bubbles · bubbling hammond organ         reggae, rocksteady
  skanking guitar chops · clean offbeat guitar chops  reggae, ska
  bright highlife guitar                         highlife, afropop
  tremolo electric guitar                        enka, trot, surf
  bottleneck slide guitar · twangy telecaster riffs  blues · country
  glassy arpeggiators · glassy synth plucks      synthwave, melodic techno
  pulse wave bass                                chiptune
  grand piano ostinato · harp glissandi          cinematic
  qanun flourishes                               arabic, turkish
  upright bass pizzicato · mandolin chop · rolling banjo  jazz · bluegrass
  clavinet stabs · talkbox accents               funk, g-funk
  bright marimba plucks                          tropical house, afropop

### VOICE AS AN INSTRUMENT

  wordless choir on open vowels           cinematic
  gospel choir answering the lead         gospel, soul
  four-part close harmony                 doo-wop, barbershop
  layered breathy vocal pad               dream pop, ambient
  chopped and pitched vocal samples       house, future bass
  throat singing, low and overtone-rich   world, cinematic
  spoken crowd chant                      anthem, stadium

### INSTRUMENTS THAT CARRY A PLACE WITH THEM

Naming one of these does more genre work than an adjective can, because each
arrives with a tradition attached.

  sitar, tabla                    indian classical, psychedelic
  koto, shakuhachi                japanese traditional
  guzheng, erhu                   chinese traditional
  oud, qanun, ney                 middle eastern
  balalaika, bayan accordion      slavic folk
  bouzouki                        greek
  kora, ngoni                     west african
  mbira, marimba, balafon         african
  steel pan                       caribbean
  charango, pan flute             andean
  didgeridoo                      australian
  bandoneón                       tango
  banjo, dobro, washboard         appalachian, old-time
  hurdy-gurdy, nyckelharpa        medieval, nordic folk
  gamelan                         indonesian
  duduk                           armenian, cinematic grief

  Added from Suno's own v6.1 Genre Wheel presets [OFFICIAL wording, 2026-12-21]:

  requinto, bajo sexto, tololoche, regional mexican (corrido,
    guitarrón, vihuela              norteño, mariachi)
  viola caipira, cavaquinho,      brazilian (sertanejo, samba,
    cuíca, pandeiro, tantã          pagode)
  güira, güiro, tambora,          dominican, colombian, salsa
    guacharaca, timbales
  kendang, ketipung, suling       indonesian dangdut
  đàn tranh · haegeum             vietnamese · korean
  sarangi, tanpura drone, dholak, north and south indian
    manjira, shehnai, thavil, dotara
  bağlama, kanun (= qanun), zurna, darbuka, turkish, arabic
    riq
  tagelharpa                      nordic dark folk
  low whistle, concertina         celtic, irish
  talking drum, shekere           west african

  ⚠️ These carry cultural weight, not just a timbre. Use them because the
  music belongs there, not as decoration.

## §2 · INSTRUMENT NAMES — a flat reference

For recall. Combine with a descriptor from 21_INSTRUMENTS::§1 before use — a bare name is a
category, not a sound.

  KEYS        piano · upright piano · grand piano · felted piano · electric
              piano · rhodes · wurlitzer · clavinet · harpsichord ·
              celesta · organ · hammond organ · pipe organ · combo organ ·
              accordion · melodica · mellotron · synthesiser · analog synth ·
              modular synth · pad · arpeggiator · lead synth · sub bass

  GUITARS     acoustic guitar · nylon-string · twelve-string · electric
              guitar · hollow-body · resonator · lap steel · pedal steel ·
              baritone guitar · bass guitar · upright bass · fretless bass ·
              synth bass · ukulele · banjo · mandolin · dobro · sitar

  DRUMS       drum kit · kick · snare · hi-hat · ride · crash · toms ·
              brushes · drum machine · 808 · 909 · breakbeat · taiko ·
              timpani · congas · bongos · djembe · cajón · tambourine ·
              shaker · cowbell · handclaps · finger snaps · woodblock ·
              triangle · gong · marimba · vibraphone · glockenspiel ·
              darbuka · riq · dholak · frame drum · talking drum ·
              pandeiro · cuíca · güira · timbales · kendang

  STRINGS     violin · viola · cello · double bass · string section ·
              string quartet · harp · fiddle · erhu · guzheng · koto · oud ·
              bağlama · kanun · sarangi · tagelharpa · cavaquinho ·
              viola caipira · đàn tranh · haegeum · bajo sexto · tololoche

  BRASS       trumpet · cornet · flugelhorn · trombone · tuba · french horn ·
              brass section · sousaphone

  WOODWIND    flute · piccolo · clarinet · bass clarinet · oboe · cor
              anglais · bassoon · saxophone · soprano sax · alto sax ·
              tenor sax · baritone sax · recorder · tin whistle · pan flute ·
              shakuhachi · duduk · harmonica · bagpipes · didgeridoo ·
              suling · zurna · shehnai · ney · low whistle · bamboo flute

  VOICE       lead vocal · backing vocals · choir · gospel choir · chamber
              choir · spoken word · rap · scat · throat singing · whistling ·
              humming · vocoder · talkbox

  ELECTRONIC  sampler · turntable scratch · field recording · white noise
              riser · sub drop · impact hit · reverse cymbal · tape stop ·
              vinyl crackle · foley

  Whether these appear as words in a Style description or as bracketed
  section labels in a Lyrics field depends on the field, not the instrument —
  10_STYLE::§5 and 12_LYRICS::§3.

## §3 · SUNO NATIVE INSTRUMENTS & SPIN VOCAL/MOOD CONTROLS (first-hand 2026-12-21)

[first-hand 2026-12-21, Suno mobile app v6.1 / Spin native picker]
Because Suno's MCP server exposes NO instrument-list or vocal-preset endpoint, keep these exact
native Suno instrument families and vocal/mood controls here for prompt building.

### 12 NATIVE SUNO INSTRUMENT FAMILIES & SUB-INSTRUMENTS
- **Piano / Keys:** Soft Piano · Electric Piano · Grand Piano · Upright Piano · Toy Piano · Harpsichord · Organ
- **Guitar:** Acoustic Guitar · Electric Guitar · Distorted Guitar · Classical Guitar · Steel Guitar · Ukulele · Banjo
- **Drums:** Drum Kit · Hi-Hats · Drum Machine · Claps · Drum Breaks · Marching Drums · Timpani
- **Bass:** Sub Bass · Bass Guitar · Synth Bass · 808 Bass · Upright / Double Bass
- **Synth:** Synth Pad · Synth Arpeggio · Synth Pluck · Analog Synth · Synth Lead · Turntable / Vinyl Scratch · 16-bit Chiptune Synth
- **Strings:** Orchestral Strings · Full Orchestra · Violin · Cello · Harp · String Quartet
- **Saxophone:** Tenor Saxophone · Baritone Saxophone · Alto Saxophone
- **Flute & Woodwinds:** Bansuri · Pan Flute · Piccolo · Concert Flute · Clarinet · Harmonica
- **Brass:** Trumpet · Muted Trumpet · Trombone · French Horn · Tuba · Brass / Horn Section
- **Percussion:** Shaker · Tambourine · Congas · Cowbell · Bongos · Steel Drums · Handpan
- **Bells & Mallets:** Marimba · Glockenspiel · Music Box · Chimes · Tubular Bells · Kalimba
- **World:** Accordion · Tabla · Harmonium · Oud · Dhol · Sitar · Guzheng · Erhu · Bagpipes

### NATIVE SUNO SPIN VOCAL & ATMOSPHERE CONTROLS (useful as prompt descriptors)
- **Voice Type:** Auto · Instrumental · Female · Male · Duet · Choir
- **Delivery / Pitch register axis:** Very Low · Low · Mid · High · Very High
- **Vocal Tone axis:** Soft · Smooth · Warm · Raspy · Gritty
- **2D Atmosphere XY Pad (Dark ↔ Bright × Calm ↔ Energetic):**
  - Calm + Dark → Anxious / Brooding · Calm + Center → Cozy / Balanced · Calm + Bright → Romantic / Warm
  - Energetic + Bright → Euphoric / Uplifting · Energetic + Dark → Intense / Driving

// ═══════════════════════════════════════════════════════════════
// END OF 21_INSTRUMENTS.md · SunoForge v5.1.0
// Companion file: 20_VOCAB.md (timbre, dynamics, groove, space, production, theory)
// ═══════════════════════════════════════════════════════════════
