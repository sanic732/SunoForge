---
file_id: 42_MCP_VISUALS
version: "5.1.0"
layer: data
role: mcp_visuals
description: >
  LAZY Suno MCP module for Visuals, Characters & Sequences (S16-S19, cover_image_id): separate Visuals credit balance, first-hand 2-take video billing, dry_run key split, visuals-show & view=summary rules, character search, and Sequence short-shot/join mechanics.
valid_as_of: "2026-12-21"
expires: "verify Visuals models and rates via visuals-models in session"
scope: mcp_visuals · images · video_clips · characters · sequences · dry_run · visuals_billing
depends_on: [41_MCP_AUDIO, 31_SUNO_STUDIO]
used_by: [SKILL, 40_MCP_BLANKS, 41_MCP_AUDIO]
authority: "LAZY SUNO MCP VISUALS MODULE — LOAD ONLY ON S16–S19 OR cover_image_id"
updated: "2026-12-21"
---

# 🎬 SUNOFORGE v5.1.0 — SUNO MCP VISUALS, CHARACTERS & SEQUENCES (LAZY MODULE)
# DATA layer · <=40 KB · Load ONLY for S16–S19, cover art, video clips, or music video Sequences

## §1 · VISUALS CREDITS, MODELS & BILLING [first-hand 2026-12-21]

- **Separate credit balance & scope:** `image-create`, `video-create` and `sequence-generate` spend `visuals_credits_remaining` (NEVER added to song credits; `account-upgrade` does NOT sell Visuals credits). Every Visuals/Character/Sequence tool requires the `visuals` OAuth scope — a **404** means missing `visuals` grant before it means a wrong ID.
- **2-take video billing CONFIRMED [first-hand 2026-12-21]:** a 5 s `H3 Move (480p)` generation (`15 cr/s`, 2 takes) charged **75 Visuals credits total for BOTH takes** (`credits_reserved: 75, credits_charged: 75`), NOT 150. Video billing is per-generation (like images), not multiplied by takes.
- **Always call `visuals-models` once per chat (Session Passport):** name models to the user by `label`, send by `id`. Never guess durations/resolutions. Snapshot (`2026-12-20`, rates are estimates only):
  - **Images (per generation, 2 takes):** `image-1` "Fast" (1 cr, default) · `image-2` "Standard" (25 cr) · `image-4` "Max" (50 cr). Aspects: `1:1`, `9:16`, `16:9`.
  - **Videos (per second, default 5 s; max 30–45 s by model, NOT capped at 15 s):** `video-1` "H3 Move (480p)" (15 cr/s, 2 takes, default) · `video-2` "H3 Move (720p)" (30 cr/s, 2 takes) · `video-8` "HappyWan" (20/40/80 cr/s at 480p/720p/1080p, ≤45 s at 480p / ≤15 s at 720p–1080p, 1 take, default for `reference_to_video`) · `video-9` "Seedance 2.5" (50/115/275 cr/s, ≤30 s, 1 take) · `video-11` "Kling 4.5" (15/65 cr/s at 480p/1080p, ≤45 s, 1 take, **no song input**).
  - **Non Turbo (`speed: "standard"`):** 50% discount on `video-1`/`video-2` (slower spare capacity) — pass ONLY when the user explicitly asks for Non Turbo / cheaper & slower.
- **Mandatory `dry_run: true` Price Card & Key Split:** before ANY Visuals spend (`image-create`, `video-create`, `sequence-generate`), call with `dry_run: true` using `idempotency_key: "{card_key}-dryrun"` (free). Reserve `{card_key}` strictly for the post-yes spend call so Suno never rejects key reuse with changed `dry_run`. The card is `show_price_card` with `kind: visuals`, `key` = `{card_key}`, `remaining` = `visuals_credits_remaining`, the exact `dry_run` `credits` (never rate math) and its `notes` in `summary`; the calls of a batch card carry `{card_key}-1`, `{card_key}-2` … If `visuals_credits_remaining < quote`, stop and inform the user.
- **No `takes` field:** never send `takes` (schema `additionalProperties: false` → 400).

## §2 · IMAGES, VIDEO CLIPS, CHARACTERS & UPLOADS (`S16`, `S17`, `S19`)

### `S16` · Images & Song Cover Art
- Flow: `image-create(dry_run: true, key="{card_key}-dryrun")` → Visuals Price Card → YES → `image-create(key="{card_key}")` → `visuals-wait(view="summary")` → `visuals-show` + bold Markdown hyperlink in OUTPUT_LANG (`**[🖼 Открыть](suno_url)**` / `**[🖼 Open](suno_url)**` — never a bare raw URL).
- **Cover art (`S16 #id8 cover`):** pass ready image `ast_...` to `audio-edit(id=song_id, cover_image_id=ast_id)` (replaces any image or video cover; on 503 retry the same edit).
- **View optimization:** ALWAYS use `visuals-show` to display images/keyframes/characters to the user (NOT `thumbnail_url`) AND print each item's `suno_url` as a bold Markdown hyperlink (user uploads have no `suno_url`). Always pass `view: "summary"` to `visuals-wait` during polling (gives `credits_reserved`, `credits_charged`, `credits_refunded`, `eta_s`, `mute_reason`).

### `S17` · Video Clips
- Flow: `visuals-models` (cached) + `audio-analysis` + `audio-lyrics-alignment` (parallel if scoring a song!) → pick `song_start_s` & `duration_s` on a section/downbeat → `video-create(dry_run: true)` → Visuals Price Card → YES → `video-create` → `visuals-wait(view="summary")` → `visuals-show` (returns 4-frame contact sheet skipping 0 s and ending on real last frame; use `at` up to 4 timestamps for closer check) + bold `**[🎬 Open](suno_url)**` hyperlink.
- **Audio & Lip Sync traps:**
  - Always pass `song_id` whenever the user has a Suno song (without it, Seedance makes its own sound/speech). `video-11` Kling 4.5 has `audio: not_supported` — `video-create` refuses `song_id` on it.
  - Set `lip_sync: false` when nobody should sing OR when `audio-lyrics-alignment` has no sung words in the clip window or the 4 s before it. Lip sync is not guaranteed (`video-8` HappyWan mouths slightly behind; `video-9` Seedance keeps own timing).
  - For singing shots with complete alignment, include the sung words in `prompt` **WITHOUT quote marks** (quotes get rendered as on-screen text!) and WITHOUT artist/brand/explicit/violent/drug words.
  - Mutual exclusions: `reference_asset_ids` (≤9, `reference_to_video` models, cite as `"Image 1"`, `"Image 2"`) cannot mix with `first_frame_asset_id`/`last_frame_asset_id`/`continues_asset_id`/`shot_id`; `continues_asset_id` cannot mix with `first_frame_asset_id`/`shot_id` (and continuation doesn't hear the song); `last_frame_asset_id` requires `first_frame_asset_id` or `continues_asset_id`.

### `S19` · Visuals Library, Characters & Uploads
- **Visuals Library:** `visuals-library(song_id)` MUST pass `song_id` ALONE (never combine with `media_type`, `liked` or `sequence_id`). Exclude jobs with `editor_url` when picking clips for assembly.
- **Show (`S19 show`, with `id: <asset_id>` after it, up to ten, comma-separated):** `visuals-show(ids)` at once — free, no card, no library call. Under the picture each item's `suno_url` as a bold link in OUTPUT_LANG (`**[🖼 Open](suno_url)**`; uploads have none). A video comes back as four frames and also plays where the chat can play video.
- **Characters (video likeness, NOT singing Voices!):**
  - Finding a named character: call `characters-list(presets=true)` first and match preset labels (`preset:<id>`); if not found, check `sequence-list` → `sequence-get` (`characters` cast). Show with `visuals-show`.
  - `characters-save(id)`: image `asset_id` ONLY (video → 400; processing upload → 409). **Confirm with user BEFORE calling:** no MCP tool deletes a saved character, and real-person likeness requires explicit consent (`61_LEGAL::§9`).
- **Visuals Uploads (`S19 upload`):** JPEG/PNG/WebP/BMP ≤10 MB; MP4/MOV/WebM/AVI/MKV/WMV ≤500 MB. Outside ChatGPT **NEVER fill `file`/`files`** — call `visuals-upload-create` without them so Suno's uploader opens (shows Suno's upload notice if `403 upload_consent_required`; NEVER call `visuals-upload-consent` directly — DENYLIST!). Wait for user "done" → `visuals-upload-complete` → `visuals-wait(view="summary")` until `ready`.

## §3 · SEQUENCES & MUSIC VIDEO ASSEMBLY (`S18`)

### Planned Music Video (`S18` Sequence)
1. **Analyze song (1 parallel batch):** `audio-analysis + audio-lyrics-alignment` on `song_id`.
2. **Ask user before creating:** ask for (a) visual look/style, (b) who is on screen, and (c) whether anyone sings on screen — unless already stated.
3. **Create timeline (`sequence-create`, free):** ≤40 shots recommended (schema max 200), ≤12 characters & ≤12 sets (1–3 `asset_ids` each), `idempotency_key`. Every shot starts as `gap`.
4. **Keyframes (`sequence-generate`, `step: "keyframes"`, ≤8 shots/call):** mandatory before clips for any shot citing `characters` or `set`. Run `dry_run: true` per ≤8-shot batch (`{card_key}-dryrun`) → ONE Price Card listing all batches & total → YES → generate → `visuals-wait(view="summary")`.
5. **Free animatic preview:** `sequence-export` on keyframes-only produces a free MP4 animatic to verify pacing before spending video credits!
6. **Clips (`sequence-generate`, `step: "clips"`, ≤8 shots/call):** rate limit ~10 creates/min.
   - **Short shots:** a shot shorter than the model's shortest clip needs NO change and NO question — Suno automatically trims the shortest clip at its end (or at its start if `leads_into_shot_id` is set, preserving the last frame).
   - **Joined shots (`continues_shot_id` / `leads_into_shot_id`):** a shot with BOTH flags MUST use an exact supported model duration. `leads_into_shot_id` cannot pair with `last_frame_asset_id`.
   - **Partial retries:** resend ONLY `rate_limited` and `unknown` shots with the **exact same `idempotency_key`** (never resend the whole batch; a new key double-bills!).
7. **Edit & Export:** `sequence-get(view="summary")` to inspect progress (`full` only when editing notes/prompts); `sequence-update(view="changed")` is atomic (all-or-nothing) — **trap:** ANY `sequence-update` call (even no-op) discards `failed` shots back to their still/gap; ops shift later shots' `song_start_s`. `sequence-export` (free) outputs 1080p MP4 (upscales 480p/720p — **always tell the user the clips' actual resolution**, not 1080p!) → `visuals-wait(view="summary")` → `visuals-download`.
8. **Download unlock:** `visuals-download` on a music video whose song isn't unlocked returns `403 clip_not_unlocked` → run `S14` (`audio-download` on `song_id`, 1 download credit after yes) → call `visuals-download` again.

### Quick Music Video Assembly (`S18 assemble`, free)
`visuals-library(song_id)` alone (exclude jobs with `editor_url`) → `video-assemble(clips ≤40, song_id, lyrics, idempotency_key)` (stills require `duration_s`; new cut = new key) → `visuals-wait(view="summary")` → `visuals-download`.

// END OF 42_MCP_VISUALS.md · SunoForge v5.1.0 (Lazy Visuals MCP Module)
