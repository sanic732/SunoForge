# SUNOFORGE v5.1.0 — GENRES & CORE RECIPES

## §1 · HOW TO READ A RECIPE

Each recipe provides five elements (the hybrids of §3 have no Excl):
- **Style:** Complete, ready-to-paste six-layer Style prompt (10_STYLE::§1).
- **Form:** Lyrics-box section skeleton to fill with your words (12_LYRICS). Put each `|`-separated group onto its own blank-line-separated block; stack adjacent `[Tag]` items on consecutive lines. Skeletons ending in `[Outro]` or `[Fade Out]` are complete songs; when extending a clip, end on its last full section instead—ending tags before a seam can leave a gap (31_SUNO_STUDIO::§7 JOINS AND SEAMS).
- **Cfg:** Starting BPM, key, and named slider posture (numeric ranges in **30_SUNO_CORE::§8**).
- **Excl:** Base exclude list name from **30_SUNO_CORE::§3** plus recipe-specific additions.
- **Tip:** Defining mechanic, first adjustment, and failure mode.

### SLIDER POSTURES & SUNO v6 RULES
- **Postures (30_SUNO_CORE::§8):** `genre-faithful` (low experimentation, high literalness—accurate recreation); `balanced` (midrange default); `experimental` (high experimentation, lower literalness—hybrids/strangeness; consider `v6-wild`); `extending` (lower experimentation than base track). Where a recipe's posture and the genre row of 30_SUNO_CORE::§8 differ, start from the posture.
- **VARIETY 0:** Every recipe is an engineered Style; above zero, v6 rewrites it before generating [OFFICIAL] (30_SUNO_CORE::§4).
- **MAX MODE:** Worth offering past two minutes or for release at twice the credits—enable only when the user names it [OFFICIAL].
- **Omitted clutter:** No quality-mode tags, separator lines, bracketed parameters, or repeated per-section style reminders; none worked (01_ENTRY::§2, 14_REPAIR::§3).

## §2 · CORE GENRE RECIPES

### EDM · FESTIVAL MAIN STAGE
- **Style:** `peak-time festival EDM, euphoric and relentless, massive supersaw lead stack over a sidechained synth bass with layered white-noise risers, airy female vocal chops rather than a sung lead, wide stereo festival PA polish, 128 BPM, F minor`
- **Form:** `[Intro] [Instrumental] | [Build] | [Drop] [Instrumental] | [Breakdown] (vocal chop hook, wordless) | [Build] | [Drop] [Instrumental] | [Outro] [Fade Out]`
- **Cfg:** 128 BPM · F minor · balanced | **Excl:** pop/radio + acoustic guitar, folk fingerpicking, live drum kit | **Tip:** Keep the drop instrumental—a sung lead fights the supersaw stack for space. Put words in `[Breakdown]`, chops in `[Drop]`.

### POP · MODERN RADIO
- **Style:** `modern radio pop, bright and confident, plucked synth hooks over punchy electronic drums and a warm round bass, female lead with a clear belted chorus and a close conversational verse, glossy contemporary mix, 118 BPM, C major`
- **Form:** `[Intro] [Hook first] | [Verse 1] | [Pre-Chorus] | [Chorus] | [Verse 2] | [Pre-Chorus] | [Chorus] | [Bridge — stripped to voice and one instrument] | [Final Chorus] | [Outro]`
- **Cfg:** 118 BPM · C major · genre-faithful | **Excl:** pop/radio | **Tip:** Verse-to-chorus contrast drives the recipe; keep verses sparse even if they feel empty while writing so the chorus has room to lift.

### TRAP
- **Style:** `2015 Atlanta trap, dark and unhurried, deep 808 sub with rolling triplet hi-hats and an eerie minor synth motif, male baritone with a tuned conversational flow, heavy modern low-end polish, 140 BPM at a half-time feel, D minor`
- **Form:** `[Intro] | [Verse 1] (hey) (uh) | [Hook] | [Verse 2] (yeah) | [Hook] | [Bridge] [Beat switch] | [Hook] | [Outro]`
- **Cfg:** 140 BPM, half-time feel · D minor · balanced | **Excl:** hip-hop/trap | **Tip:** 140 half-time feels slower than 90 straight—state both number and feel (20_VOCAB::§8). Place ad-libs in line gaps, not over lines (12_LYRICS::§7).

### GRUNGE · ALT-ROCK
- **Style:** `mid-90s Seattle grunge, brooding and worn out, tape-saturated distorted guitar wall with a bass carrying the melody underneath, male gravelly baritone, close-miked and unpolished, raw independent-label production, 92 BPM, E minor`
- **Form:** `[Intro] | [Verse 1 — quiet, guitar barely moving] | [Chorus — full distortion] | [Verse 2] | [Chorus] | [Guitar Solo] | [Bridge — stripped to voice and one guitar] | [Final Chorus] | [Outro]`
- **Cfg:** 92 BPM · E minor · balanced | **Excl:** rock/metal + autotune, polished pop production | **Tip:** Quiet-loud contrast is the genre; mark verses quiet explicitly or the model plays them at chorus volume and flattens song shape.

### METAL · MODERN HEAVY
- **Style:** `modern melodic death metal, furious and cold, downtuned palm-muted riffing over double-kick drums with a tremolo-picked lead line above, male harsh growl with clean sung choruses, dense and brutally compressed modern metal mix, 168 BPM, D minor`
- **Form:** `[Intro] [Instrumental] | [Verse 1] [Growl] | [Pre-Chorus] | [Chorus] [Clean vocal] | [Verse 2] [Growl] | [Chorus] [Clean vocal] | [Guitar Solo] | [Breakdown] | [Final Chorus] [Clean vocal] | [Outro]`
- **Cfg:** 168 BPM · D minor · genre-faithful | **Excl:** rock/metal | **Tip:** Alternating harsh and clean vocals makes this genre legible; label `[Growl]` and `[Clean vocal]` on every section—the model will not infer the switch.

### COUNTRY · OUTLAW
- **Style:** `1970s Nashville outlaw country, warm and unhurried, twangy Telecaster with spring reverb alongside pedal steel and a plain acoustic strum, male warm baritone with a slight drawl and a storyteller's phrasing, vintage analog studio warmth, 104 BPM, G major`
- **Form:** `[Intro] | [Verse 1] | [Chorus] | [Verse 2] | [Chorus] | [Bridge] | [Final Chorus] | [Outro]`
- **Cfg:** 104 BPM · G major · genre-faithful | **Excl:** country | **Tip:** Lyric-first genre; plain structure lets words carry it. Write a story with a narrative turn in the final verse.

### LO-FI HIP-HOP
- **Style:** `late-night Tokyo lo-fi hip-hop, mellow and unhurried, dusty jazz piano samples over a soft swung boom-bap break with a warm sub underneath and vinyl crackle across everything, no vocals, intimate bedroom production, 74 BPM, A minor` (Vocal variation: `…as above, with a whispered female vocal sitting low and close, almost spoken, barely above the piano`)
- **Form:** `[Intro] [Instrumental] | [Theme A] | [Theme B] | [Break] | [Theme A] | [Outro] [Fade Out]`
- **Cfg:** 74 BPM · A minor · balanced | **Excl:** lo-fi/chill | **Tip:** Usually instrumental; nothing should demand attention. Keep any added vocal whispered and low—a forward lead changes the genre.

### CINEMATIC · TRAILER
- **Style:** `modern trailer orchestral, dark and heroic, sweeping string swells with enormous taiko percussion and brass rising underneath, a wordless choir singing open vowels rather than lyrics, wide and deep cinematic mix, 100 BPM, E minor`
- **Form:** `[Intro] [Instrumental] | [Build] | [Theme] [Choir] | [Breakdown — solo cello and harp] | [Build] | [Final Theme] [Choir] | [Outro]`
- **Cfg:** 100 BPM · E minor · genre-faithful | **Excl:** cinematic/epic | **Tip:** "Wordless choir singing open vowels" prevents hallucinated lyrics. Consider Lyria for timestamped orchestral cues (50_GOOGLE_LYRIA::§4).

### GOSPEL
- **Style:** `late-60s Memphis gospel, joyful and rising, swirling drawbar organ through a rotary speaker with hand claps and a live rhythm section, powerful female soprano with melismatic runs answered by a full choir, warm church room sound, 96 BPM, B♭ major`
- **Form:** `[Intro] | [Verse 1] | [Pre-Chorus] | [Chorus] [Gospel choir] | [Verse 2] | [Chorus] [Gospel choir] | [Bridge] [Spoken word] | [Final Chorus] [Gospel choir] | [Outro]`
- **Cfg:** 96 BPM · B♭ major · genre-faithful | **Excl:** gospel | **Tip:** Gospel builds—keep the first chorus smaller than the last. Write lyrics for lead-and-choir call-and-response.

### R&B · NEO-SOUL
- **Style:** `late-90s neo-soul, warm and intimate, electric piano with a tremolo over a laid-back drum pocket and a melodic fretless bass, female alto singing conversationally with layered harmonies on the hook, warm analog mix with plenty of space, 88 BPM, E♭ major`
- **Form:** `[Intro] | [Verse 1] | [Chorus] [Stacked harmonies] | [Verse 2] | [Chorus] [Stacked harmonies] | [Bridge] | [Chorus] | [Outro]`
- **Cfg:** 88 BPM · E♭ major · genre-faithful | **Excl:** pop/radio + electronic drums, autotune | **Tip:** The pocket is the genre—state "laid-back" or "behind the beat" explicitly (20_VOCAB::§4), or straight timing turns it into Rhodes pop.

### FOLK · SINGER-SONGWRITER
- **Style:** `early-70s British folk revival, austere and wintry, fingerpicked steel-string guitar with a bowed double bass underneath and a fiddle entering only in the last verse, female voice pure and unornamented, recorded live in a cold stone room, 74 BPM, D minor`
- **Form:** `[Intro] | [Verse 1] | [Chorus] | [Verse 2] | [Chorus] | [Verse 3] | [Final Chorus] | [Outro]`
- **Cfg:** 74 BPM · D minor · genre-faithful | **Excl:** folk/acoustic | **Tip:** Omit the bridge; folk uses a third verse instead, and the difference is audible. Keep arrangement almost empty until `[Final Chorus]`.

### JAZZ · SMALL GROUP
- **Style:** `1959 New York cool jazz, smoky and restrained, muted trumpet and brushed drums over a walking upright bass with sparse comping piano, no vocals, warm mono-leaning room recording with the band in one space, 132 BPM with a medium swing, B♭ major`
- **Form:** `[Intro] [Instrumental] | [Head] | [Trumpet Solo] | [Piano Interlude] | [Head] | [Outro]`
- **Cfg:** 132 BPM, medium swing · B♭ major · genre-faithful | **Excl:** jazz | **Tip:** "Medium swing" matters more than BPM. For vocals, request crooned close-miked delivery and add verses around `[Head]`.

### PUNK
- **Style:** `1977 London punk, furious and joyful, three chords of overdriven guitar with a bass locked to the root and a drummer slightly ahead of the beat, male shouted vocal, barely in tune and entirely committed, raw single-take production, 176 BPM, A major`
- **Form:** `[Intro] | [Verse 1] | [Chorus] | [Verse 2] | [Chorus] | [Verse 3] | [Chorus] | [Outro]`
- **Cfg:** 176 BPM · A major · balanced | **Excl:** rock/metal + polished production, layered harmonies | **Tip:** "Slightly ahead of the beat" captures punk in five words (20_VOCAB::§4). Keep under two minutes; skip any bridge.

### SYNTHWAVE
- **Style:** `2018 retrowave, nostalgic and driving, a wide analog bass sequence under gated drums with a bright detuned lead and shimmering pads, male vocal with a distant reverberant delivery, glossy neon 1980s production, 112 BPM, D minor`
- **Form:** `[Intro] [Instrumental] | [Verse 1] | [Chorus] | [Verse 2] | [Chorus] | [Solo] | [Final Chorus] | [Outro] [Fade Out]`
- **Cfg:** 112 BPM · D minor · genre-faithful | **Excl:** pop/radio + acoustic instruments, modern trap drums | **Tip:** Works well instrumental—drop vocal sections and extend `[Solo]`. Era is baked into `retrowave` (10_STYLE::§3).

### AMBIENT · LONG-FORM
- **Style:** `early-90s Warp Records ambient, still and unresolved, sustained analog pads with very slow attacks over a low drone, a distant filtered piano figure returning every few bars, no percussion and no vocals, enormous diffuse reverb, extremely slow, A minor`
- **Form:** `[Intro] [Instrumental] | [Theme A] | [Theme B] | [Theme A] | [Outro] [Fade Out]`
- **Cfg:** no fixed tempo · A minor · balanced | **Excl:** ambient/sleep | **Tip:** "Unresolved" prevents writing toward a cadence for loops/underscore. For long instrumentals, use Suno `[Instrumental]` or Lyria 4 `Instrumental only, no vocals.` (50_GOOGLE_LYRIA::§3, 51_ELEVEN_COMPARE::§4).

### HOUSE · DEEP
- **Style:** `late-90s deep house, warm and patient, a four-on-the-floor kick under a filtered chord stab and a round sub bass, soulful female vocal appearing in short phrases rather than verses, warm analog club mix, 122 BPM, A minor`
- **Form:** `[Intro] [Instrumental] | [Build] | [Verse] | [Hook] | [Break] | [Hook] | [Outro] [Fade Out]`
- **Cfg:** 122 BPM · A minor · balanced | **Excl:** pop/radio + acoustic guitar, live drum kit | **Tip:** House vocals are short fragments; full verses turn it into dance-pop. Long intros/outros are structural for DJ mixing.

### TECHNO
- **Style:** `peak-time Berlin techno, relentless and industrial, machine-tight drum programming with a single evolving metallic drone and a filtered hi-hat pattern, no vocals, dry unforgiving club mix, 134 BPM, F minor`
- **Form:** `[Intro] [Instrumental] | [Build] | [Theme A] | [Breakdown] | [Build] | [Theme A] | [Outro]`
- **Cfg:** 134 BPM · F minor · experimental | **Excl:** pop/radio + melody, chord progression, vocals, acoustic instruments | **Tip:** Deliberately exclude `melody` and `chord progression`: techno is texture, repetition, and filter evolution rather than tunes.

### DRUM AND BASS · LIQUID
- **Style:** `liquid drum and bass, weightless and warm, chopped breakbeats at high tempo over a rolling sub with lush pads and a distant piano, soft female vocal floating high above the rhythm, wide open modern mix, 174 BPM, E minor`
- **Form:** `[Intro] [Instrumental] | [Build] | [Drop] | [Verse] | [Drop] | [Breakdown] | [Drop] | [Outro]`
- **Cfg:** 174 BPM · E minor · balanced | **Excl:** pop/radio + half-time feel, trap hi-hats | **Tip:** Sub sits at half drum tempo, making 174 BPM feel calm; calling the sub "rolling" rather than "fast" separates both layers.

### BASS MUSIC · DUBSTEP
- **Style:** `modern dubstep, heavy and mechanical, a modulated wobble bass under half-time drums with metallic percussion and a sparse minor motif, no lead vocal, enormous low end with a hard aggressive mix, 140 BPM at a half-time feel, G minor`
- **Form:** `[Intro] [Instrumental] | [Build] | [Drop] | [Breakdown] | [Build] | [Drop] | [Outro]`
- **Cfg:** 140 BPM, half-time feel · G minor · balanced | **Excl:** pop/radio + acoustic instruments, gentle, orchestral strings | **Tip:** Everything serves `[Drop]`; stretch `[Build]` longer than feels comfortable because dubstep tension relies on anticipation.

### REGGAE · ROOTS
- **Style:** `1970s Kingston roots reggae, spacious and unhurried, offbeat guitar skank over a deep melodic bass with a dry drum kit and dub delays on the snare, male voice with close harmony answers, warm vintage analog mix, 76 BPM, A minor`
- **Form:** `[Intro] | [Verse 1] | [Chorus] [Harmonies] | [Verse 2] | [Chorus] [Harmonies] | [Bridge] | [Chorus] | [Outro] [Fade Out]`
- **Cfg:** 76 BPM · A minor · genre-faithful | **Excl:** pop/radio + electronic drums, distorted guitar, autotune | **Tip:** Bass carries melody while guitar plays offbeat rhythm—the reverse of rock. State both explicitly or you get slow rock.

### AFROBEAT
- **Style:** `1970s Lagos afrobeat, insistent and communal, interlocking clean guitar figures with a full horn section and dense layered percussion over a melodic bass, male lead with a group answering in chant, live room recording with the whole band together, 112 BPM, E minor`
- **Form:** `[Intro] [Instrumental] | [Verse 1] | [Chorus] [Chant vocals] | [Instrumental] [Saxophone Solo] | [Verse 2] | [Chorus] [Chant vocals] | [Outro]`
- **Cfg:** 112 BPM · E minor · genre-faithful | **Excl:** pop/radio + electronic drums, synthesiser | **Tip:** Extended instrumental sections are structural, not filler—the groove is the song. Do not shorten `[Saxophone Solo]`.

### LATIN · SALSA
- **Style:** `1970s New York salsa, jubilant and hot, montuno piano over clave percussion with a punchy brass section and a driving bass tumbao, male lead with a call-and-response chorus, bright live band recording, 180 BPM, D minor`
- **Form:** `[Intro] [Instrumental] | [Verse 1] | [Chorus] [Chant vocals] | [Verse 2] | [Chorus] [Chant vocals] | [Instrumental] [Brass Section] | [Chorus] [Chant vocals] | [Outro]`
- **Cfg:** 180 BPM · D minor · genre-faithful | **Excl:** pop/radio + electronic drums, distorted guitar | **Tip:** Naming `clave`, `montuno`, and `tumbao` yields genuine salsa over generic Latin pop; leave room in the final chorus for call-and-response.

### DISCO · FUNK
- **Style:** `late-70s Studio 54 disco, euphoric and glossy, four-on-the-floor drums with a slap bass line and muted rhythm guitar chops under sweeping strings, female lead with full stacked backing vocals, wide warm vintage mix, 120 BPM, F♯ minor`
- **Form:** `[Intro] [Instrumental] | [Verse 1] | [Pre-Chorus] | [Chorus] [Stacked harmonies] | [Verse 2] | [Chorus] [Stacked harmonies] | [Break — bass and drums only] | [Final Chorus] [Stacked harmonies] | [Outro] [Fade Out]`
- **Cfg:** 120 BPM · F♯ minor · genre-faithful | **Excl:** pop/radio + electronic drums, autotune, trap hi-hats | **Tip:** Stripped bass-and-drums break before `[Final Chorus]` is disco's signature move. Always fade the outro—disco rarely ends cold.

### DREAM POP · SHOEGAZE
- **Style:** `early-90s shoegaze, blissful and submerged, a wall of reverb-drenched tremolo guitars over a simple driving drum pattern with a melodic bass beneath, female vocal buried in the mix as another texture rather than a lead, enormous washed-out production, 128 BPM, D major`
- **Form:** `[Intro] [Instrumental] | [Verse 1] | [Chorus] | [Verse 2] | [Chorus] | [Instrumental] | [Final Chorus] | [Outro] [Fade Out]`
- **Cfg:** 128 BPM · D major · experimental | **Excl:** pop/radio + clear vocals, dry mix, close-mic | **Tip:** "Buried in the mix" contradicts normal pop rules and is essential here—if lyrics are crisp and intelligible, it is not shoegaze.

### K-POP
- **Style:** `contemporary K-pop, bright and maximal, plucked synth hooks over a hard electronic beat with a section that switches to a half-time rap passage, female group vocal alternating a belted lead with tight stacked harmonies, extremely polished wide modern mix, 124 BPM, B minor`
- **Form:** `[Intro] [Hook first] | [Verse 1] | [Pre-Chorus] | [Chorus] [Stacked harmonies] | [Verse 2] [Rap] | [Pre-Chorus] | [Chorus] [Stacked harmonies] | [Bridge] | [Beat switch] | [Final Chorus] [Stacked harmonies] | [Outro]`
- **Cfg:** 124 BPM · B minor · genre-faithful | **Excl:** pop/radio + lo-fi, raw production | **Tip:** Sudden section contrast (`[Rap]` verse + `[Beat switch]` inside pop) is the signature; mark both explicitly. Higher section count than Western pop is intentional.

### BLUES
- **Style:** `1950s Chicago electric blues, hot and close, overdriven guitar with wailing harmonica over a shuffling rhythm section and walking bass, male voice cracked and shouting, a single microphone in a small hard room, 96 BPM with a heavy shuffle, E major`
- **Form:** `[Intro] | [Verse 1] | [Verse 2] | [Guitar Solo] | [Verse 3] | [Harmonica Solo] | [Verse 4] | [Outro]`
- **Cfg:** 96 BPM, shuffle · E major · genre-faithful | **Excl:** jazz + polished production, synthesiser | **Tip:** No chorus—blues repeats the first line of each verse (AAB twelve-bar structure: 12_LYRICS::§10). Write the lyric to match and the form locks in.

### ORCHESTRAL · CONCERT
- **Style:** `late-romantic orchestral, sweeping and tragic, full string section carrying a long melodic line with woodwind answers and restrained brass, no percussion beyond timpani, no vocals, recorded in a large concert hall from the audience's perspective, slow, C minor`
- **Form:** `[Intro] | [Theme A] | [Development] | [Theme B] | [Development] | [Theme A] | [Coda]`
- **Cfg:** slow, no fixed tempo · C minor · genre-faithful | **Excl:** cinematic/epic + drums, electronic instruments, modern production | **Tip:** Naming period (`baroque`, `classical`, `late-romantic`, `modernist`) shapes ensemble sound more than instrument lists. Consider Lyria for orchestral work (51_ELEVEN_COMPARE::§4).

## §3 · HYBRID RECIPES

Blending mechanics—bridge genres, narrative blending, and incompatible pairs—live in 11_VOICES::§10.

### AMAPIANO FUSION
- **Style:** `amapiano meeting modern electronic, spacious and patient, a log drum bassline under shaker-driven percussion with airy synth chords floating above, female vocal singing short repeated hooks rather than verses, warm wide contemporary mix, 112 BPM, A minor`
- **Form:** `[Intro] [Instrumental] | [Hook] | [Verse] | [Hook] | [Break — percussion only] | [Hook] | [Outro]`
- **Cfg:** 112 BPM · A minor · balanced | **Tip:** Keep tempo strictly inside ~108–116 BPM or it stops feeling like amapiano. Use long builds and late payoffs; avoid Western EDM drops.

### LO-FI TRAP
- **Style:** `lo-fi trap, hazy and weightless, vinyl crackle and dusty jazz sample harmony over an 808 sub with soft hi-hats at a half-time feel, female breathy vocal sitting low and close, warm degraded bedroom production, 84 BPM, D minor`
- **Form:** `[Intro] [Instrumental] | [Verse 1] | [Hook] | [Verse 2] | [Hook] | [Bridge — vocal and 808 only] | [Hook] | [Outro] [Fade Out]`
- **Cfg:** 84 BPM, half-time feel · D minor · balanced | **Tip:** Production aesthetic is the bridge: vinyl dust and bedroom degradation bind jazz harmony to the 808; remove crackle and it becomes plain trap.

### DRIFT PHONK
- **Style:** `drift phonk, murky and ominous, a slowed Memphis cowbell pattern with heavily distorted 808 hits and an ambient pad underneath, male whispered and pitched-down delivery, deliberately overloaded and lo-fi, 64 BPM, B minor`
- **Form:** `[Intro] [Instrumental] | [Verse 1] | [Drop] | [Verse 2] | [Drop] | [Outro]`
- **Cfg:** 64 BPM · B minor · balanced | **Tip:** Name exact variant—`drift phonk` differs from faster Memphis phonk and percussive Brazilian phonk. Overload distortion is the point; never ask for a clean mix.

### HYPERPOP FOLK
- **Style:** `bedroom folk pulled through hyperpop, fragile and chaotic at once, fingerpicked acoustic guitar under pitch-shifted stacked vocal layers and bursts of digital distortion, female voice small and untrained at the centre of it, deliberately overloaded DIY production, 104 BPM, F major`
- **Form:** `[Intro — acoustic guitar alone] | [Verse 1] | [Pre-Chorus] | [Chorus — full glitched layers] | [Verse 2] | [Chorus] | [Bridge — acoustic and raw vocal only] | [Final Chorus] | [Outro]`
- **Cfg:** 104 BPM · F major · experimental | **Tip:** Bedroom DIY intimacy bridges both halves; contrast only works if acoustic sections stay genuinely quiet before glitched choruses erupt.

### CINEMATIC CHOIR ELECTRONICA
- **Style:** `cinematic orchestral crossed with modern electronic, vast and severe, wordless choir over taiko and brass swells with a synthetic sub and a pulsing sequence underneath, no lead vocal, enormous wide hybrid mix, 90 BPM, C minor`
- **Form:** `[Intro] [Instrumental] | [Build] | [Theme] [Choir] | [Breakdown] | [Build] | [Final Theme] [Choir] | [Outro]`
- **Cfg:** 90 BPM · C minor · genre-faithful | **Tip:** Shared monumental scale bridges the halves; keep synthetic sub and pulsing sequence low and wide so they support rather than compete with the orchestra.

### SPOKEN WORD AMBIENT
- **Style:** `ambient bed for spoken word, still and nocturnal, sustained pads with a single piano note returning every few bars and distant rain underneath, a low male speaking voice, unhurried and close, intimate bedroom recording, very slow, no fixed pulse, D minor`
- **Form:** `[Intro] [Rain] | [Spoken word] | [Interlude] | [Spoken word] | [Outro] [Fade Out]`
- **Cfg:** no fixed tempo · D minor · balanced | **Tip:** Write for speech, not song—sentence rhythm, sparing rhyme, shorter lines than expected (12_LYRICS::§8). Flow Music suits multi-pass building (50_GOOGLE_LYRIA::§7).

## §4 · SUNO NATIVE GENRES & LYRIC THEMES CATALOG (first-hand 2026-12-21)

[first-hand 2026-12-21, Suno mobile app v6.1 / Spin native picker] Suno's MCP server exposes NO genre-list or theme-list endpoint; pick verified vocabulary directly below and combine with era + location + production texture (10_STYLE::§3).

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
[OFFICIAL wording · Suno v6.1 Genre Wheel, suno.com/labs/genre-wheel, read 2026-12-21]. Lists only verified words from Wheel Style lines, never untested display titles ("Kvartirnik Acoustic", "Kino-808" appear in no Style line); rows with mismatched seeds omitted. Use as Layer 1 genre and build all six layers (10_STYLE::§13); regional instruments: 21_INSTRUMENTS::§1; built-out presets 46–60: 23_PRESETS::§5; all 939 Wheel genres are in the Full edition.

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
