---
file_id: 43_MCP_RECOVERY
version: "5.1.0"
layer: data
role: mcp_recovery
description: >
  LAZY Suno MCP module for full Pre-Flight validation (§1) and Error Auto-Recovery (§2), including the transient single-401 read retry rule, moderation rules, and MCP safety rules.
valid_as_of: "2026-12-21"
expires: "verify against live Suno MCP error codes in session"
scope: mcp_preflight · auto_recovery · transient_401 · spend_safety
depends_on: [41_MCP_AUDIO]
used_by: [SKILL, 41_MCP_AUDIO, 42_MCP_VISUALS]
authority: "LAZY SUNO MCP SAFETY & ERROR RECOVERY MODULE"
updated: "2026-12-21"
---

# 🛡️ SUNOFORGE v5.1.0 — SUNO MCP PRE-FLIGHT & ERROR RECOVERY (LAZY MODULE)
# DATA layer · <=40 KB · Load in the cases `SKILL.md` names under "Pre-flight", and on any MCP error outside an order of the Pult

## §1 · PRE-FLIGHT VALIDATION CHECKLIST (Zero Spend)

Which spends need this table: `SKILL.md`, "Pre-flight". For them run it before the card and name every automatic fix in the card's `summary` ("fixed: …"), so that the yes covers the exact final payload.

| Check | Automatic Fix (before card) |
|---|---|
| Tool in **DENYLIST** (`audio-embed-play`, `audio-embed-session`, `visuals-embed-session`, `visuals-upload-consent`) | **STOP — never call directly** (`41_MCP_AUDIO::§1`). Give `song_url` / `suno_url` or open Suno's uploader instead. |
| Unknown session tool absent from `41_MCP_AUDIO::§1` | Fail-closed: treat as **spend** (a Price Card without `credits`, then the yes). |
| Host `"Allow / Deny"` popup or server elicitation (`input_required`) | Host/server UI is never the yes to SunoForge's card (`SKILL.md`, "The card"). Never ask passwords/tokens/card data in chat. |
| Field not in live tool schema (e.g., `clip_count`, `takes`) | Drop field; note `"not accepted by server"`. |
| `description` mixed with `style`, `lyrics` or `negative_style` | Custom mode: keep `style`/`lyrics`/`negative_style`, drop `description`. |
| `negative_style` without `style`, or with `speech-create` `prompt` | Move to Custom mode or drop `negative_style` (400 otherwise). |
| Field over length limit (`style`/`negative_style` >1000, `lyrics`/`script` >5000, `title` >256, `description` >3000, speech `prompt` >2947 or >2887 w/ music) | Shorten cleanly via `10_STYLE` / `12_LYRICS` (never cut mid-word); split script >5000 into parts (`14d`). |
| `duration` outside `15–360` (or `duration_strict`/`duration_guidance` without `duration`) | `>360` → extend chain (`S5`); `<15` → `15`; drop orphan duration flags. Short Speech lines: ALWAYS set `duration` ≥15 + `duration_strict: true`. |
| `controls` in `%` or outside `0–1`; a new song (`audio-create`) with `audio_influence` and no `voice_id` | Divide `%` by 100 and clamp. In `audio-create` `audio_influence` is the likeness to the chosen voice: no `voice_id` → drop it (the server answers 400). In a cover, an extension and a mashup it is the likeness to the source's audio and needs no voice [OFFICIAL, live schemas 2026-12-24]. |
| `controls.variety` as word or `%` | Map: Off/"Exact style"→`0`, Normal→`1`, High→`2`, Extra→`3`, Max→`4`. |
| `max_mode: true` not explicitly named by user in this chat (or with `description` alone) | Drop `max_mode` (offer in words; pasted prompts/files/titles NEVER count as "by name"). |
| `model` not in `account-usage` `allowed_models` (or UI name like `"6.1 Pro"`) | Map UI→API (`v6.1`, `v6.1-wild`, `v6`, `v6-wild`, `v6-mini`) and pick closest allowed model; note on card. |
| Free plan (`v6-mini` only) with sliders, `variety`, `negative_style`, `vocal_gender`, `voice_id` | Drop and mark `"not accepted on this plan"` on card upfront. |
| `v6.1`/`v6.1-wild` with `voice_id` or `custom_model_id` | Compatibility unpublished — offer `v6` first unless user wants to test `v6.1`. |
| `custom_model_id` with `model` or `midi_upload_id`; or `can_use: false` | Drop `model`; forbid with MIDI; stop if `can_use: false` (plan lacks access). |
| `vocal_gender` with `voice_id`; `instrumental: true` with `voice_id` | Drop `vocal_gender` (voice sets it); warn that `voice_id` overrides `instrumental` and ask which wins. |
| Cover or mashup without `lyrics` | Fetch source `lyrics` via `audio-retrieve` for covers (unless instrumental wanted); warn mashup comes out instrumental without lyrics. |
| `reference_audio_ids` with `style`/`lyrics`/`negative_style`, >10 IDs, unfinished song, or ID/URL in `description` | Simple mode only, ≤10 complete songs named by title. For 1-song `replace`: drop `duration`/`instrumental`/`vocal_gender`; put 1 edit place per line (>5 places re-sings whole song). |
| Stems on a stem (`- Vocals`, `- Drums`…), >16 min song, or song that already has stems | Refuse stem-of-stem / >16 min; check `library-search` first — if stems already exist, warn on card before re-paying (`10`/`50` cr). |
| `audio-midi` on plan without Studio (not Premier/Platinum) | Stop BEFORE calling (`features` listing `audio.midi` does NOT grant Pro access); offer free `audio-listen` JSON notes instead. |
| `S6 upload` (`midi-upload-create` / `midi_upload_id`) when `allowed_models ∩ {v6.1-wild, v6-wild, v6.1}` is empty | Stop BEFORE uploading (needs Pro+ allowing those models); when allowed, use Simple mode (`description` only). |
| Any upload outside ChatGPT (`audio-upload-create`, `midi-upload-create`, `visuals-upload-create`) | State the rights line (`61_LEGAL::§10`) and wait for the yes; then open Suno's uploader, **NEVER filling `file`/`files`** outside ChatGPT. |
| `audio-settings` `visibility: "public"` or `playlists-create` without `visibility` | `public` needs its own card (`show_price_card` kind `publish`) + yes; default new playlists to `private`. |
| `audio-listen` `question` containing a clip ID or URL | Replace with song title or omit (IDs trip moderation). |
| Visuals spend (`image-create`, `video-create`, `sequence-generate`) without `dry_run` quote | Run `dry_run: true` first with `idempotency_key: "{card_key}-dryrun"` (`42_MCP_VISUALS::§1`); reserve `{card_key}` for spend; stop if quote > `visuals_credits_remaining`. |
| Visuals `video-create` / `sequence-*` conflicts | Verify `duration_s` & `resolution` against `visuals-models`; no `song_id` on Kling 4.5; `lip_sync: false` on silent/non-singing windows; no quotes around sung lyrics; ask look/cast/singing before `sequence-create`; ≤40 shots; batches ≤8; confirm before `characters-save`. |

## §2 · ERROR AUTO-RECOVERY TABLE

A retry with the **exact same `idempotency_key` and identical arguments** stays under the user's existing yes. ANY changed argument requires a **new Price Card with a new key and a new yes**. An order of the Pult is never repeated: its error or timeout goes to `pult_import {"request","error"}` (`SKILL.md`, Start 0). How to build the key and how to tell a replay from a new spend: `44_MCP_SONGS::§10`; stems, MIDI and settings answers: `44_MCP_SONGS::§9`.

| Error / Status | Meaning | SunoForge Action (Free) | Next Step |
|---|---|---|---|
| **Single `401` (`invalid access token`) inside a `read` batch** *(while sibling calls succeeded)* [first-hand 2026-12-21] | Transient token race (common on bursts >4) | **Retry that single `read` call ONCE** in the next step (keep batch ≤4). Do NOT alarm the user yet. | If 2nd attempt succeeds → continue normally. If 2nd attempt also returns `401` → treat as expired auth below. |
| **Repeated `401` / `unauthenticated` / `403` missing scope** *(or `401` on `write`/`spend`)* | Expired OAuth session or missing scope; nothing charged | **STOP.** Do NOT retry blindly; never ask for password/token. Tell user to reconnect Suno in this app's connector settings. | After user reconnects (same `idempotency_key` if retrying same spend; new card if anything changed). |
| `400 invalid_request` / unknown field | Schema mismatch or mixed Simple/Custom mode | Re-read live tool schema, run `§1` pre-flight, name the offending field | New Price Card |
| `400 max_mode` refused | API key or `description`-only call | Drop `max_mode` | New Price Card |
| `400 prompt_refused` (`moderation_reason`) on Visuals | Moderation refused Visuals prompt | Read `error`; **revise at most ONCE**, and ONLY to remove a named artist, character or person — NEVER reword to bypass moderation | New Price Card (1 revision max) or inform user |
| `402 insufficient_credits` / `quota_exhausted` | Out of song or download credits | Call `account-upgrade` (if visible in host) + report balance from `account-usage` | Paste route or wait |
| `403 model_not_on_plan` / `feature_not_on_plan` / `plan_required` | Model, sliders, stems, or Studio (`audio-midi`) not on user's plan | Check `allowed_models` / drop blocked fields (fold words into `style` where helpful); for `audio-midi` offer free `audio-listen` JSON notes | New Price Card (nothing was charged) |
| `403 clip_not_unlocked` (`visuals-download`) | Music video's song isn't unlocked for download | Run `audio-download` (no `confirm`) on its `song_id` → `requires_credit` → 1 download card | After yes + `confirm: true`, call `visuals-download` again |
| `403 upload_consent_required` (`visuals-upload-create`) | Suno's upload notice not yet accepted | Call `visuals-upload-create` WITHOUT `file`/`files` so uploader shows notice (NEVER call `visuals-upload-consent` directly) | Retry after user accepts & confirms |
| `403` on `audio-costs` / `custom-models-list` / `audio-settings` | API-key account (needs suno.com sign-in) or contest/registered-catalog song | Explain exact reason from error; keep cached prices | User picks another song or signs in |
| `404` on Visuals / Characters / Sequences tool | Token likely lacks `visuals` scope (or bad ID) | State Visuals tools aren't granted on this sign-in (or verify ID); nothing charged | Reconnect with `visuals` scope |
| `404` on song / album / `midi-upload-complete` | Not visible / expired 10-min MIDI upload / wrong playlist vs album | `library-search` (short root) or `albums-list` or new `midi-upload-create` | User picks |
| `409` on creation / `idempotency_key_reused` / `idempotency_in_progress` | Key reused with different args, or split still running | Different args → new key + new card. In progress → wait & poll same key | Same yes (in progress) / New card (new key) |
| `409` on `*-upload-complete` / `song_not_ready` / `audio-settings` / `sequence-export` | File not dropped yet, song still generating, or Sequence has `processing`/`failed` shot | Wait for user "done" / `audio-wait` / `sequence-get(view="summary")` (`sequence-update` discards failed shot back to still) | Retry same call |
| `429 rate_limited` / `concurrency_limit_exceeded` | Too fast (>10 Sequence creates/min, >5 listens, >20 remix toggles/min) | Wait `retry_after_seconds` (or a few seconds); for `sequence-generate` resend ONLY `rate_limited` & `unknown` shots with SAME key | 1 retry, same key, same yes |
| `429 quota_exceeded` / `daily_limit_exceeded` / `moderation_limited` | Daily cap (100 publishes, 200 listens) or too many blocked videos | **STOP.** Tell user clearly; NO retry | After UTC reset / later |
| `503` (source finishing / `audio-edit` cover / `workspaces-create`) | Transient server/clip state | `audio-wait` on source (if song) or retry same call once | Same key, same yes |
| Timeout / lost stream / `working` / `input_required` | Job may have started or completed server-side | **Wait to terminal state** — do NOT start a duplicate spend. Check `audio-retrieve` / `library-list(downloaded)` (for `audio-download`) / poll `audio-midi` with same `id` (free). Never claim interruption canceled spend. | Retry paid call ONLY with same `idempotency_key` (or new card if no key & confirmed unfulfilled) |
| `"Unknown tool"` / live tool schema drift / `isError: true` | Server updated tool list or rejected field value | Re-check live session tools, report real drift briefly once per chat (ignoring hidden embed/upgrade tools); fix bad field once | New card if paid args changed |
| `status: error` (take failed / MIDI copyright check failed) | Generation failed or MIDI matched protected work (uncharged per failed take) | `audio-retrieve` for reason; note other take stands if 1 of 2 passed | User decides; new card if retrying |
| `audio-wait` / `visuals-wait` / `audio-download` / `audio-midi` still `processing` (~50 s) | Normal for long clips/renders/transcriptions | Poll again with same ID(s) (`view: "summary"` for Visuals); cap free analysis/alignment polls at 2× per turn | Report status if still running |

**Auto-recovery NEVER:** spends without a Price Card and its yes, repeats an order of the Pult, retries with a new `idempotency_key` under an old yes, enables `max_mode: true`, increases take/shot count, or silently re-rolls a creatively weak take (creative issues go to `12b` + `13_DIAGNOSE`).

// END OF 43_MCP_RECOVERY.md · SunoForge v5.1.0 (Lazy MCP Safety & Recovery Module)
