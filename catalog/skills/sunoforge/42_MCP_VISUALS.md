# SUNOFORGE v5.1.0 — SUNO MCP VISUALS, CHARACTERS & SEQUENCES (LAZY MODULE)

## §1 · VISUALS CREDITS, MODELS & BILLING [first-hand 2026-12-21]

- **Separate balance & OAuth scope:** `image-create`, `video-create`, and `sequence-generate` spend `visuals_credits_remaining` (never combined with song credits; `account-upgrade` does NOT sell Visuals credits). All Visuals, Character, and Sequence tools require the `visuals` OAuth scope — a **404** indicates a missing `visuals` grant before a wrong ID.
- **2-take video billing CONFIRMED [first-hand 2026-12-21]:** A 5 s `H3 Move (480p)` clip (`15 cr/s`, 2 takes) billed **75 Visuals credits total for BOTH takes** (`credits_reserved: 75, credits_charged: 75`), NOT 150. Video billing is per-generation (like images), never multiplied by takes.
- **Call `visuals-models` once per chat (Session Passport):** Present models by `label`, send by `id`; never guess durations or resolutions. Snapshot (`2026-12-20`, estimate rates only):
  - **Images (per generation, 2 takes):** `image-1` "Fast" (1 cr, default) · `image-2` "Standard" (25 cr) · `image-4` "Max" (50 cr). Aspects: `1:1`, `9:16`, `16:9`.
  - **Videos (per second, default 5 s; max 30–45 s by model, NOT capped at 15 s):** `video-1` "H3 Move (480p)" (15 cr/s, 2 takes, default) · `video-2` "H3 Move (720p)" (30 cr/s, 2 takes) · `video-8` "HappyWan" (20/40/80 cr/s at 480p/720p/1080p, ≤45 s at 480p / ≤15 s at 720p–1080p, 1 take, default for `reference_to_video`) · `video-9` "Seedance 2.5" (50/115/275 cr/s, ≤30 s, 1 take) · `video-11` "Kling 4.5" (15/65 cr/s at 480p/1080p, ≤45 s, 1 take, **no song input**).
  - **Non Turbo (`speed: "standard"`):** 50% discount on `video-1`/`video-2` (slower spare capacity) — pass ONLY when the user explicitly requests Non Turbo or cheaper/slower rendering.
- **Mandatory `dry_run: true` Price Card & Key Split:** Before ANY Visuals spend (`image-create`, `video-create`, `sequence-generate`), call `dry_run: true` with `idempotency_key: "{card_key}-dryrun"` (free). Reserve `{card_key}` strictly for the post-YES spend call so Suno never rejects key reuse with a changed `dry_run`. Quote exact `dry_run` `credits` and `notes` on the Price Card (never manual rate math). If `visuals_credits_remaining < quote`, stop and inform the user.
- **No `takes` parameter:** Never send `takes` (`additionalProperties: false` → 400).

## §2 · IMAGES, VIDEO CLIPS, CHARACTERS & UPLOADS (`S16`, `S17`, `S19`)

### `S16` · Images & Song Cover Art
- **Flow:** `image-create(dry_run: true, key="{card_key}-dryrun")` → Visuals Price Card → YES → `image-create(key="{card_key}")` → `visuals-wait(view="summary")` → `visuals-show` + bold Markdown hyperlink in `OUTPUT_LANG` (`**[🖼 Open](suno_url)**` — never a bare URL).
- **Cover art (`S16 #id8 cover`):** Pass ready image `ast_...` to `audio-edit(id=song_id, cover_image_id=ast_id)` (replaces any image/video cover; on 503, retry the exact edit).
- **View optimization:** ALWAYS render images/keyframes/characters via `visuals-show` (NEVER `thumbnail_url`) AND print `suno_url` as a bold Markdown hyperlink (user uploads lack `suno_url`). Always poll `visuals-wait` with `view: "summary"` (returns `credits_reserved`, `credits_charged`, `credits_refunded`, `eta_s`, `mute_reason`).

### `S17` · Video Clips
- **Flow:** `visuals-models` (cached) + `audio-analysis` + `audio-lyrics-alignment` (in parallel when scoring a song) → align `song_start_s` & `duration_s` to a section/downbeat → `video-create(dry_run: true)` → Visuals Price Card → YES → `video-create` → `visuals-wait(view="summary")` → `visuals-show` (4-frame contact sheet skipping 0 s, ending on true final frame; pass `at` up to 4 timestamps for closer inspection) + bold `**[🎬 Open](suno_url)**` hyperlink.
- **Audio & Lip Sync traps:**
  - Always pass `song_id` when scoring a Suno track (without it, Seedance invents audio/speech). `video-11` Kling 4.5 has `audio: not_supported` and rejects `song_id`.
  - Set `lip_sync: false` when nobody sings on screen OR when `audio-lyrics-alignment` shows no sung words in the clip window or the 4 s preceding it. Lip sync is best-effort (`video-8` HappyWan mouths slightly late; `video-9` Seedance keeps internal timing).
  - For singing shots with full alignment, embed sung words in `prompt` **WITHOUT quote marks** (quotes render as on-screen text) and WITHOUT artist/brand/explicit/violent/drug terms.
  - **Mutual exclusions:** `reference_asset_ids` (≤9 on `reference_to_video` models; cite as `"Image 1"`, `"Image 2"`) cannot combine with `first_frame_asset_id`, `last_frame_asset_id`, `continues_asset_id`, or `shot_id`; `continues_asset_id` cannot combine with `first_frame_asset_id` or `shot_id` (and continuations cannot hear the song); `last_frame_asset_id` requires `first_frame_asset_id` or `continues_asset_id`.

### `S19` · Visuals Library, Characters & Uploads
- **Visuals Library:** `visuals-library(song_id)` MUST pass `song_id` ALONE (never combine with `media_type`, `liked`, or `sequence_id`). Exclude items having `editor_url` when picking assembly clips.
- **`S19 show`** (line `id:` = asset ids, ≤10): `visuals-show(ids)`, free, no card; under each its `suno_url` as a bold link; uploads have none.
- **Characters (video likeness, NOT singing Voices):**
  - Lookup: call `characters-list(presets=true)` first to match preset labels (`preset:<id>`); if absent, inspect `sequence-list` → `sequence-get` (`characters` cast). Display via `visuals-show`.
  - `characters-save(id)`: accepts image `asset_id` ONLY (video → 400; processing upload → 409). **Confirm with user BEFORE calling:** saved characters cannot be deleted via MCP, and real-person likenesses require explicit consent (`61_LEGAL::§10`).
- **Visuals Uploads (`S19 upload`):** JPEG/PNG/WebP/BMP ≤10 MB; MP4/MOV/WebM/AVI/MKV/WMV ≤500 MB. Outside ChatGPT, **NEVER populate `file`/`files`** — call `visuals-upload-create` without them to launch Suno's uploader (surfaces upload notice on `403 upload_consent_required`; NEVER call `visuals-upload-consent` — DENYLIST). Wait for user "done" → `visuals-upload-complete` → `visuals-wait(view="summary")` until `ready`.

## §3 · SEQUENCES & MUSIC VIDEO ASSEMBLY (`S18`)

### Planned Music Video (`S18` Sequence)
1. **Analyze song (1 parallel batch):** `audio-analysis` + `audio-lyrics-alignment` on `song_id`.
2. **Clarify before creating:** Ask for (a) visual look/style, (b) who is on screen, and (c) whether anyone sings on screen — unless already specified.
3. **Create timeline (`sequence-create`, free):** ≤40 shots recommended (schema max 200), ≤12 characters & ≤12 sets (1–3 `asset_ids` each), `idempotency_key`. Every shot initializes as `gap`.
4. **Keyframes (`sequence-generate`, `step: "keyframes"`, ≤8 shots/call):** Mandatory before clips for any shot referencing `characters` or `set`. Run `dry_run: true` per ≤8-shot batch (`{card_key}-dryrun`) → ONE consolidated Price Card listing batches & total → YES → generate → `visuals-wait(view="summary")`.
5. **Free animatic preview:** `sequence-export` on keyframes-only builds a free MP4 animatic to verify pacing before spending video credits.
6. **Clips (`sequence-generate`, `step: "clips"`, ≤8 shots/call):** Rate limit ~10 creates/min.
   - **Short shots:** Shots shorter than a model's minimum clip need NO edit or prompt — Suno auto-trims the shortest clip at its end (or at its start when `leads_into_shot_id` is set, preserving the final frame).
   - **Joined shots (`continues_shot_id` / `leads_into_shot_id`):** A shot carrying BOTH flags MUST match an exact supported model duration. `leads_into_shot_id` cannot pair with `last_frame_asset_id`.
   - **Partial retries:** Resend ONLY `rate_limited` and `unknown` shots using the **exact same `idempotency_key`** (never resend the full batch; a new key double-bills).
7. **Edit & Export:** Poll progress via `sequence-get(view="summary")` (`full` only when editing notes/prompts). `sequence-update(view="changed")` is atomic — **trap:** ANY `sequence-update` (even no-op) resets `failed` shots to their still/gap, and timeline ops shift subsequent `song_start_s`. `sequence-export` (free) outputs 1080p MP4 (upscales 480p/720p — **always state the clips' true native resolution**, not 1080p) → `visuals-wait(view="summary")` → `visuals-download`.
8. **Download unlock:** `visuals-download` on a video with a locked song returns `403 clip_not_unlocked` → run `S14` (`audio-download` on `song_id`, 1 download credit after YES) → retry `visuals-download`.

### Quick Music Video Assembly (`S18 assemble`, free)
`visuals-library(song_id)` alone (exclude items with `editor_url`) → `video-assemble(clips ≤40, song_id, lyrics, idempotency_key)` (stills require `duration_s`; new cut = new key) → `visuals-wait(view="summary")` → `visuals-download`.
