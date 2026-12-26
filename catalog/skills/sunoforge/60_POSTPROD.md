# SUNOFORGE v5.1.0 — AFTER THE TAKE (POST-PRODUCTION)

## §1 · SHOULD YOU PROCESS THIS AT ALL?

Generated audio usually arrives already mastered (limited, balanced, loud); running a full mastering chain over it crushes dynamics.

- **Leave alone**: Listener-ready takes, quiet beds under video voiceover, or rough sketches.
- **Process only when**: Matching recorded audio or other tracks in a mix; fixing audible defects (sibilance, resonance, low-mid mud); matching cut-take levels; hitting a delivery spec (`§9`); or rebalancing stems (`§4`).
- **Order of preference**: **1. Prompt** (`10_STYLE`) -> **2. Platform editor** (`§6`) -> **3. DAW**.

## §2 · THE MASTERING CHAIN

Order: `de-ess -> glue compress -> saturate -> EQ -> limit`. Starting values `[COMMUNITY]` apply to stems or unmastered buses; on already-mastered audio, skip Stages 2 and 5 (`§3`).

| Step | Target & Starting Parameters `[COMMUNITY]` | Warning |
| :--- | :--- | :--- |
| **1. De-ess** | 3–7 kHz; ~-3 dB threshold; ~2 dB peak GR (de-esser or dynamic EQ). | Always first on vocals; compressing first amplifies harsh sibilance. |
| **2. Glue Compress** | Transparent bus/FET; 2:1–4:1; ~0.1 s release (longer on slow tracks); 1–3 dB GR. | Cohesion, not volume. >3 dB GR signals an upstream balance flaw. |
| **3. Saturate** | Tape, transformer, or console colour; low drive; subtle 2–4 kHz definition lift. | Optional; warms clinical digital renders. Skip on already warm/lo-fi takes. |
| **4. Surgical EQ** | Parametric EQ (`20_VOCAB::§2`): HPF 30–40 Hz; +2 to +3 dB @ 50–70 Hz (warmth); -1 to -2 dB @ 80–120 Hz (mud); +1 to +2 dB @ ~8 kHz (air). | Place **after** saturation to tame new harmonics. Cut narrow, boost wide. |
| **5. Limit** | True-peak lookahead limiter; **-1.0 dBTP** ceiling (headroom for lossy codecs, never -0.1). | Needing >3–4 dB GR means Stage 2 is off. Never re-limit a brickwalled file. |

## §3 · WHAT NOT TO DO

- **Double mastering**: Solid-block waveforms are already limited; work from stems (`§4`) or narrow corrective EQ only.
- **Over-compression**: Generated vocals have steady levels; heavy compression makes phrasing robotic.
- **Delay-based widening**: Cancels in mono (phones, club subs, broadcast). Use Mid/Side or multiband widening **>300 Hz only** (<=50–60% `[COMMUNITY]`) and check mono.
- **EQing bad arrangements**: Masked registers need regeneration with distinct instruments/registers (`10_STYLE::§5`), not EQ trades.
- **Premature mastering**: Process last; upstream edits invalidate bus settings.

## §4 · STEMS

Prefer built-in platform separation; use external tools only for external audio, offline/bulk runs, missing tiers, or model character. Unison parts in one register cannot be separated—generate them separately.

| Scope | Stems, Access & Tier Rules | Cleanup Essentials |
| :--- | :--- | :--- |
| **Suno Get Stems** (`31_SUNO_STUDIO::§10` `[13a]`, `41_MCP_AUDIO::§3`) | June 2026 overhaul ("cleaner, crisper, free from artifacts" `[OFFICIAL]`; whether the model redraws a stem or filters it is not known). **2 stems** (Vocals + Instrumental: 10 credits through the connector, 20 in the app) or **12 stems** (50 credits); stem MIDI free on Premier/Platinum (`S6 … midi`). | Library items; all stems of 1 song count as 1 song download—split only release picks. |
| **ElevenLabs** (`51_ELEVEN_COMPARE::§1`) `[OFFICIAL]` | API `POST /v1/music/stem-separation` (`two_stems_v1` \| `six_stems_v1` default, ZIP, `sign_with_c2pa`); ElevenCreative UI (2/4/6, paid); ElevenMusic Stem Splitter (up to 6: vocals, drums, bass, guitar, piano, other; 10 s–5 min; Free 5/day, Pro 500/mo). | Remove the echo left in a stem with a de-reverb tool before adding your own. |
| **Pre-Mix Cleanup** `[COMMUNITY]` | Any separated multitrack. | `§5`: cut to make room before anything is boosted. |

## §5 · PROCESSING INDIVIDUAL STEMS `[COMMUNITY]`

- **Vocals:** de-ess -> compress 3:1–4:1 -> high-pass 80–100 Hz, cut mud at 200–400 Hz, lift 3–5 kHz -> reverb last (a separated vocal often still carries its old room).
- **Drums:** transient shaping -> parallel compression -> 60–80 Hz for the kick, 200 Hz down if boxy, 5–8 kHz up for the snare.
- **Bass:** high-pass 30–40 Hz -> firm compression -> saturation, so it is heard on small speakers; mono below ~120 Hz.
- **Melodic parts:** carve out the vocal's range, then pan or widen. Three good cuts beat any boost.

## §6 · EDITING ENVIRONMENTS

- **Suno Studio 2.0** (`31_SUNO_STUDIO::§9`): material made in Suno — MIDI, takes, effects, stems. Premier and Platinum.
- **Flow Music · ElevenMusic Composer** (`50_GOOGLE_LYRIA::§7`, `51_ELEVEN_COMPARE::§1`): change the music itself — another solo, a longer section — not the master.
- **A DAW:** recorded parts beside generated ones, exact automation, delivery to a specification. Hide a seam with a short constant-power crossfade on a beat or a drum hit.

## §7 · HANDING OFF TO A DAW

- **1. Export & archive**: Download lossless WAV mix, stems, dry versions, and MIDI immediately; archive untouched originals (prompts never reproduce identically).
- **2. Align & check mono**: Import stems at a shared start and sum to mono first to catch phase cancellation.
- **3. Gain-stage & bus**: Pull all faders down so summed stems do not clip the master bus, then group (drums, bass, harmony, lead, vocal).
- **4. Warp as live audio**: Expect baked room/reverb, off-bar cuts, and slight tempo drift; time-align before mixing.

## §8 · RESTORATION

Metallic ring: a narrow cut where it rings, though a new take usually beats the repair (`14_REPAIR::§5`) · chirps: regenerate the passage · a resonance: sweep a boost until it hurts, then cut there · clipping in the source: declip, rebuild headroom · hiss: gentle noise reduction · a hard cut at the end: fade, or extend and crossfade. Automated mastering on an already mastered take repeats the double-mastering fault (`§3`).

## §9 · LOUDNESS AND DELIVERY

Compare references at matched loudness `[COMMUNITY]`; pushing loud generations crushes punch for zero playback gain after streaming normalisation. Verify current platform specs and commercial rights (`61_LEGAL`, `31_SUNO_STUDIO::§12`, `51_ELEVEN_COMPARE::§3`).

| Target | Integrated LUFS `[COMMUNITY]` | True Peak | Notes |
| :--- | :--- | :--- | :--- |
| **Spotify / YouTube** | ~-14 LUFS | -1.0 dBTP | General normalised streaming; louder masters just get turned down. |
| **Apple / Podcasts** | ~-16 LUFS | -1.0 dBTP | Matches Apple Sound Check and spoken-word / VO beds; broadcast follows stricter spec. |
| **Club / DJ** | Louder (unnormalised) | -1.0 dBTP | Normalisation absent; keep <120 Hz mono and preserve kick transients. |
| **Vinyl / Archive** | Do not limit (headroom) | <= -1.0 dBTP | No brickwall limiting; mono bass, tamed sibilance, raw archive kept. |

- **Pre-flight**: Mono-safe, phone-checked, zero internal clipping, clean end fades, raw original archived, rights cleared (`61_LEGAL`).
