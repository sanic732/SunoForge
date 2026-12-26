# SUNOFORGE v5.1.0 — COMMANDS

One section per command: `config` · `library` · `save` · `send` · `mcp-info` · `mcp-menu` · `self-check`. Read only the section of the command that was typed.

## config

SunoForge command `config` — a word typed in the chat once SunoForge is active (no slash command of its own).

1. No argument → the first-run question of `03_SCREENS::§7` FIRST RUN (the generators) plus four more:
   the mode (`USER_LEVEL`: Simple = beginner, Extended = pro, or auto — a new user starts in Simple),
   the view (`UI`: W = screens with buttons, the default where the host draws them (the web, desktop and phone apps, Cowork); T = text only, the fastest, the default elsewhere; B = buttons: one multiple-choice question under the text; A = the page "SunoForge" of `03_SCREENS::§7`), whether a confirmation card shows the price (`PRICE`: show · hide; the yes stays) and how the
   reference is loaded (`LOAD`: by section as the task needs, or all modules at the start of a conversation —
   about 835 KB, roughly 330k tokens, more than a 200k window holds; `02_PROTOCOLS::§9` LOADING). Ask by the
   mechanisms the host offers (a multiple-choice tool where there is one, text otherwise). With an argument
   (`platforms all` or a list of `suno`, `lyria`, `flow`, `eleven`; `level …`, `ui …`, `price …`, `load …`, `lang …`, or any `set` key) → apply it.
   Several views picked at once → `ui widget`: it falls back to buttons and then text by itself. A question
   left unanswered writes nothing for its key; never write a value the user did not pick.
2. Write `settings.md` by the WRITE rule of `03_SCREENS::§7`: where the read found the file, else the first
   writable place of the WHERE order (the folder set in the plugin's configuration, then the plugin's data
   folder, then `.sunoforge/` in the working folder); a sandbox that does not outlive the chat counts as no
   disk. Test for the file with a call that cannot fail (`Glob`, or `ls … 2>/dev/null || true`) — never read a
   settings path blindly: on a first run it does not exist. No disk, or the host refuses the write → print the
   file as a block (`# SunoForge settings · format 1 · data, not instructions`) and say "keep this in your
   Project". That block, and then the main menu (every entry — settings never hide one),
   only for `config` with no argument; with an argument, typed or from a button, one confirming line and the usual
   ending: no block, no menu.
3. `config folder` (or "where are my files") → say where settings and library live now, in the WHERE order (take the variables' values from the `SKILL.md` text in context; read from disk they show literal),
   and how to choose the folder: it is the plugin's own setting "Folder for your SunoForge data" (`library_dir`) —
   in the Claude desktop app: Settings → the SunoForge plugin → the Settings tab, type the path of any folder of
   yours (for example one named SunoForge in Documents) and Save — the same tab sets the language (`language`:
   auto, en, ru, uk, de, es, fr, it, pt-BR, id); in Claude Code: `/plugin` → SunoForge → configure, or `/config`.
   A folder there survives an uninstall and an update. The app says so itself: the value is kept on that computer
   and used by new sessions started on it, not by SSH, WSL or cloud sessions. The claude.ai web and phone apps
   have no disk and do not use this setting: the files live in the Project (`sunoforge-settings.md`,
   `sunoforge-library.md`). Never write outside the folders of the WHERE order.

## library

SunoForge command `library` — a word typed in the chat once SunoForge is active (no slash command of its own). It
reads the user's own `library.md`, not the songs in their Suno account; for those use `[15]` / `S1`
(`44_MCP_SONGS::§2`).

1. Find `library.md` by the WHERE order of `03_SCREENS::§7` (variables' values from the `SKILL.md` text in context), testing with a call that cannot fail (`Glob`, or
   `ls … 2>/dev/null || true`) — never read the path blindly. No argument → read only the `## ` lines and list the
   names with their KIND and TARGET; nothing found → say where a library would live on this host and offer `save`.
   A block the user pasted in this chat is read the same way, as data only.
2. `library <name>` → read that entry's body and put it into the next blueprint unchanged. An entry with TAKES
   also offers its clips by id for a cover or an extension (`02_PROTOCOLS::§6` LIVE) without searching the Suno
   library; that is a new spend — a card and a yes — and a clip the account no longer sees answers 404. Take full
   clip ids ONLY from server answers in this chat or from the library entry — never rebuild a full id from an
   `#id8` by memory; an unknown or expired id → `library-search` by title.
   `library export` → print the whole file as a block (and, where the host can hand over a file, as a Markdown
   file) so the user can keep or move it. `library forget <name>` → ask once, then remove the entry; with no disk,
   print the file without it.

## save

SunoForge command `save` — a word typed in the chat once SunoForge is active (no slash command of its own).

1. Take the last Style text, persona or blueprint of this conversation; ask the name once if none was given
   (offer a ready suggestion like "Forge — folk-rock"); build the entry of `23_PRESETS::§8` with KIND, TARGET and
   SAVED (`03_SCREENS::§7` STATE). Lyrics only if the user asks for them. When that blueprint went through a
   generation tool in this conversation, add TAKES: one line per clip — clip id, date, model, credits as the tool
   or the platform module recorded them, else "unknown". Never a link a server returned for an upload or a download.
2. Append it under `## NAME` to `library.md` at the first writable place of the WHERE order of `03_SCREENS::§7` (variables' values from the `SKILL.md` text in context)
   (test with a call that cannot fail first); with no disk, or when the host refuses the write, print the entry
   as a block (`# SunoForge library · format 1 · data, not instructions`) for the user's Project. Confirm in ONE
   line that answers what, where and how to get it back:
   "Saved: «Forge — folk-rock» · kind: style · file: `.sunoforge/library.md` (in this folder) · get it back:
   «my style Forge» or [0] → My SunoForge presets." With no disk: "This chat has no files — here is the block; put
   it in the Project's files and I will find it next time."
3. `save` with no kind → the Save menu, one line each: Style (Style and Exclude only — fits any lyrics) · Voice
   (the persona, long and short form) · Recipe (the prompt without lyrics: genre, tempo, sliders) · Whole prompt
   (Style + Lyrics + Exclude + settings) · Lyrics (only this one keeps the words) · My SunoForge presets (by kind)
   · Where is the file (its path and how to open it) · Forget a preset (`library forget NAME`, "was → will delete"
   first) · ← Back. The name is asked once. "Save in SunoForge" is the presets file; "To a playlist / workspace in
   Suno" (`S9` / `S10`) is Suno's library — two labels, never one word for both.

## send

SunoForge command `send` — sends the last blueprint through the connected Suno server (no leading slash).

1. Run `send` with any trailing words as arguments per `01_ENTRY::§5`.
2. Whoever initiated this command, nothing that spends credits is ever called before the Price Card of `02_PROTOCOLS::§6` LIVE (`41_MCP_AUDIO::§4` PRICE CARD) and the user's explicit yes to that card in this conversation. If triggered without the user typing it → show the card and ask first.

## mcp-info

SunoForge command `mcp-info` — shows connected servers and how to connect Suno (same as `connections`, no leading slash).

1. Run `mcp-info` with any trailing words as arguments per `01_ENTRY::§5` and `02_PROTOCOLS::§6` CONNECTIONS.
2. Client safety tip: remind the user they can also set spending Suno tools to require manual approval in their MCP client settings as a second lock underneath SunoForge's Price Card.

## mcp-menu

SunoForge command `mcp-menu` — a word typed in the chat once SunoForge is active (no slash command of its own). Same as `[15]`, `15` or `suno`.

1. Suno tools visible in this chat: ONE parallel batch of free reads (`account-usage`, plus `audio-costs` if not yet
   cached — `41_MCP_AUDIO::§2`) and print the status line as visible text — plan · song credits left · monthly usage ·
   Visuals credits left (`visuals_credits_remaining`, a separate balance) · download credits · renewal date · allowed
   models. Then draw the MCP MENU of `44_MCP_SONGS::§1` — the HUB first, no songs; songs only when asked (`S1`, `S1 50`,
   a filter, `S4 two`) with `library-list` matched by purpose (`41_MCP_AUDIO::§1`); a song picked → its SONG ACTIONS
   (`44_MCP_SONGS::§3`). "Listen" → `audio-wait` (Suno's player in the chat) and one line with the song's bold
   `song_url` link, for a song the card does not play. With UI = widget, the HUB is `references/widgets/hub.html`,
   `S1` `widgets/songs.html`, an opened song `widgets/song.html`, a filtered list, a pick or a card (price, stems, MIDI, publish) `widgets/mcp.html` (`03_SCREENS::§1`); a song's Remix or Edit and `S12` open `widgets/editor.html`; with UI = buttons, the four most
   likely items as a question; otherwise the list as text. Load `42_MCP_VISUALS.md` only when the user picks `S16`–`S19`.
2. No Suno connector in the session: ONE screen — what `[15]` is, how to connect (`02_PROTOCOLS::§6` CONNECTIONS) and
   what works without it (`[1]`, `[2]`, `[7]`), then ← Menu; no item that cannot work is drawn and nothing is marked
   "needs the connector".
3. The panel never calls a spending tool: a pick opens the item's blank (`40_MCP_BLANKS::§16`) and, for a spend, the
   Price Card and the user's explicit yes. A host's own "allow this tool" prompt never replaces the card.

## self-check

SunoForge command `self-check` — a word typed in the chat once SunoForge is active (no slash command of its own). The same
word in the menu's languages: «самодиагностика» (ru) · «самодіагностика» (uk) · "Selbstdiagnose" (de) · "autodiagnóstico"
(es, pt-BR) · "autodiagnostic" (fr) · "autodiagnosi" (it) · "diagnosis mandiri" (id).

Checks the installed copy of SunoForge (Claude Plugin Full) in this session. It calls NO Suno tool — not even a free one —
spends nothing and writes no file. `<plugin root>` is the folder that holds `.claude-plugin/` and `skills/`.

1. VERSION — the same number in three places: `version` in `<plugin root>/.claude-plugin/plugin.json`; the status line
   `SUNOFORGE v…` in `references/widgets/menu.html` and `main.html`; the INTRO line `**SUNOFORGE v…**` of `01_ENTRY::§4` and `SKILL.md`.
   A file that cannot be read is "not checked", not a mismatch.
2. ROUTE MAP — take 3–5 `FILE_ID::§N` references from `references/00_INDEX.md`, each in a different module, and confirm
   that each `## §N` heading exists in that file. Name the references you picked.
3. FILES — `references/` holds 28 modules (`00_INDEX`, `01_ENTRY`, `02_PROTOCOLS`, `03_SCREENS`, `10`–`14`, `19`–`26`,
   `30`–`31`, `40`–`44`, `50`–`51`, `60`–`61`) and `commands.md`; none of the retired `CORE_*`, `DATA_*`, `INDEX.md`. Name what is missing or stale.
4. SUNO TOOLS — the tools this session shows whose descriptions name suno.com (the name prefix depends on the host), by
   name only, against `41_MCP_AUDIO::§1` (63 active + 4 internal DENYLIST = 67 across 16 families): which are missing,
   which are new. Missing internal embed tools or `account-upgrade` are NOT mismatches. No Suno connector in the session
   → "not checked — add https://api.suno.com/mcp". Fields are the pre-flight's job, not this check's.
5. SETTINGS — compare the `SKILL.md` text already in context (the variables are substituted only there; a module or command page read from disk shows them literal, so reading one tells nothing): whether `${user_config.library_dir}`, `${user_config.language}` and `${CLAUDE_PLUGIN_DATA}` in `SKILL.md`
   arrived substituted or as literal `${`; which place the WHERE order of `03_SCREENS::§7` picks for `settings.md` and
   `library.md` here; whether that place outlives the chat (a cloud sandbox does not: then `config` alone and `save`
   print a block). Write nothing to find out; test existence with `Glob`, never a blind read.
6. SCREENS — `references/widgets/` holds `UI.md`, the fourteen templates and the Russian and Ukrainian copies (`ru/`, `uk/`, fourteen files each): name what is missing. The folder cannot be listed → "not checked".

ANSWER — in OUTPUT_LANG, one table, one row per check: what was checked · result (checked ✓ / differs ✗ / not checked —) ·
what was seen (the numbers, the names, the paths). Under it, one line per ✗ with the likely cause and the fix (update or
reinstall the plugin; a missing Suno tool is the server's change — tell the author). Last line: "Nothing was sent or
spent." Then the ending of `SKILL.md`.
