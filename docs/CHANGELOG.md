# Changelog

---

## 5.1.0 for Google Antigravity, a corrected build — 2026-12-28

- **A song can be ordered before your songs were loaded.** Until now the key on the card with the price did nothing if "Load from Suno" had never been pressed; no
  credits were spent. The key "Look in Songs" on the same card works then too.
- **An order is followed to its end when the Pult was closed meanwhile.** Opened again, the card waits for the same order and shows both takes; nothing is sent a second time.
- The titles of the Pult and of the cards are in English, as the plugin starts.

The archive keeps its name, `SunoForge_v5.1.0_Antigravity_Plugin.zip`; replace the folder of the plugin and restart Antigravity.

## 5.1.0 for Google Antigravity — 2026-12-28

**A plugin for Antigravity, new.** `SunoForge_v5.1.0_Antigravity_Plugin.zip`, also the folder `antigravity/`. The reference of the full Claude
plugin, and in the Antigravity app the **Pult (beta)**, a panel beside the chat, instead of the page SunoForge:
- your songs with their covers, playlists, workspaces, voices, images, balance and prices, loaded through the Suno connector you
  added to Antigravity and kept on your computer, so that they are there at once the next time;
- Suno's own player, in the Pult and on a card in the chat: no credits, no second sign-in;
- a song, a cover, an extension, speech or a sound after a card with the price; the editor, Suno's listener, 939 genres;
- **My Lyria**, one form for Google Lyria, which is one model in the Gemini app, Flow Music and the Gemini API: copy the prompt
  for the first two, or make the song from the Pult with Google's tool `gemini-api` and your own key, after a card with Google's
  price; the song lies in `Music/SunoForge` and plays in the Pult. Under a Suno song, "For another generator" names Lyria once
  and puts the prompt into this form;
- six languages. It starts in English; the chat and the Pult follow the last choice together, made in either of them.

In the terminal `agy` there are no panels: menus, lists and prices come as text.

It has a local program of its own: one readable file, `server/pult-server.mjs`, without libraries of other authors. What it reads and keeps is in [PRIVACY.md](../PRIVACY.md#the-plugin-for-google-antigravity).
A remaster ordered from the Pult was made live, with one payment, and so was a song from its Create form; a song ordered in My Lyria, macOS and Linux
were not tried yet. The editions for Claude are unchanged.

## 5.1.0 — 2026-12-26

**Four views in the full Claude plugin.** Where the chat can draw a screen, the first answer is the screen, as before;
where it cannot, the chat starts in text, and one line under the answer offers the rest. The views are **W** (screens in the chat) · **T** (text) · **B** (questions) · **A** (the SunoForge remote: the page SunoForge). The
text edition has W as light screens of buttons, T and B, and opens A when you type `a`. A view you saved wins.

**The page SunoForge (beta), view A.** A page of your own with your Suno account on it, beside the chat as a remote. It
is not built from the plugin: you open a [ready sample](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph), press Duplicate and allow your copy to use Suno,
which costs no model tokens. One page in English, Ukrainian, German, Russian, French and Spanish: songs, playlists, albums, workspaces, voices, Custom
Models, images, videos, credits and prices, a Create form, an editor of a song on its track, Suno's listener, the genres and the whole menu.
- It reads Suno through your own connector, the one of your claude.ai account named `Suno`, after you allow it.
- It makes a song, a cover, an extension, speech or a sound: a card with what is sent and the price first, one send on your
  second press. It cannot publish, delete or change your library.
- In both Claude editions, `a` finds your copy and gives you its link; the link also stands under the main screen. Opened from
  there the page stands beside the chat, and a press on it arrives there as a comment sent to Claude and is answered like a
  typed code; anything paid keeps its price card and your yes. With no chat beside it the code is copied.
- In the Claude desktop app your copy can be installed as an app. A copy does not update itself: duplicate the sample again.
- Checked first-hand on 25 December 2026: Duplicate on a second account, and a press reaching the chat;
  on 26 December a copy on Free plans of Claude and Suno, in a phone's browser. A song was created from the page too.

**The song list and the song card — screens of the full Claude plugin.** A row shows the model, a remaster and a like; a tap
opens the song's actions and sends nothing; Edit by feel, Extend and Cover are among them. The new card, `song.html`, holds a
song's style, exclusions, lyrics and actions, in groups as in Suno: Remix, Edit, Publish and download, Manage. The main screen
has a field to describe the song, opens its sections in place and switches Simple and Extended without a message.

**Sliders that move — a screen of the full Claude plugin.** `2g` opens Weirdness, Style influence and Variety as sliders, with three
ready postures and one button that takes the values into the next prompt. The same screen comes under a recipe, a preset or a
Wheel genre you picked, and such a pick now brings one ready blueprint at once.

**A Genre Wheel that spins — a screen of the full Claude plugin.** `9e` opens it: the wheel turns in place and lands on one of
Suno's 939 genres, and the 26 families are buttons below it.

**Every answer has a way on.** In the screen view an answer without a screen of its own ends with a small screen: the next
steps and Menu. "← Menu" stands on every other screen too, so there is no need to scroll back to the first message. A switch of the
mode, Simple or Extended, is answered with one line. With the sliders, the wheel and the one-section screen there are fourteen screens in each
language.

**A typed section number draws that section only — a screen of the full Claude plugin.** Once the whole menu is in the chat,
`5` or `menu 5` draws a small screen with that section's entries (about 2,400 characters printed instead of 14,700). The
whole menu is printed for `menu` and for the first answer, and never twice in a row.

**The screens, looked through picture by picture (checked first-hand, 25 December 2026).** The chosen tab and the main
button are marked again, every slider shows its track, rows no longer touch each other, folded lyrics end on a whole line,
and `7l` is drawn so that it cannot be read as `71` (a typed `71` opens it too).

**A tap is confirmed in the app.** On a phone Claude asks you to allow the message; on a computer the tap fills the message box
and you press Send. The answer comes at the bottom of the chat.

**Corrected in the texts, both editions.**
- `audio_influence`: only a new song ties it to a voice. In a cover, an extension or a mashup it sets the likeness to the
  source song.
- Suno's song menu is described as it was on 24 December 2026, "Open in Studio" and "Open in Editor" included.
- Spin is listed among the things only the Suno app can do.
- A bare call, with no words of yours beside it, is answered in the language of your earlier messages, or else in the
  one the host is set to; English comes last.

**Suno v6.1 and Lyria 4.** SunoForge now writes for `v6.1` and `v6.1-wild` next to `v6`, `v6-wild` and `v6-mini`; `v6`
stays the default. Google Lyria 4 is covered beside 3.5: songs from 45 seconds to 5 minutes, edits in steps, its API.
Where a limit is not published — the longest song on v6.1, for one — SunoForge says so and does not guess.

**The whole Genre Wheel — in the full Claude plugin.** All 939 genres of Suno's own Genre Wheel, in 26 families, from regional styles to
microgenres, each with Suno's own sound words. Name one, spin the wheel, or pick a family and a number, and SunoForge turns it into a
full prompt (`9e`).

**More of Suno from the chat — `[15] My Suno`.** The codes now run from `S1` to `S22`:
- **Images, covers, clips and music videos** — Suno's Visuals and Sequences, `S16`–`S19`. The exact price is asked from
  Suno first, at no cost, and shown on the card.
- **Albums — `S20`**, to look through. **Custom Models — `S21`**: a song on a model you have trained in Suno.
- **Current prices — `S22`**, read from Suno.
- **Your own question to Suno's listener** about a take: `12b`, free.
- The older codes `15a`–`15y` still work.
SunoForge knows 63 of the server's tools, as of 21 December 2026. Four more belong to Suno's own player and uploader, and
it never calls them. As before, nothing is spent without a card and your yes.

**A Suno song for another generator.** Take a finished song of yours and get its prompt for the others: `8b` with the song's
number for all of them, `7a`, `7b`, `7g`, `7i` or `7l` for one. The lyrics stay word for word.

**Suno Studio, by its chat bar.** `13b` holds requests ready to paste there, for the browser, on the plans that have Studio.

**Small files instead of big ones.** The fourteen reference files became twenty-nine in the full plugin, none over 40 KB, so the
assistant opens only what your task needs. All commands now live in one of them, `commands.md`.

**Two generators fewer, and no local models.** Stable Audio, MiniMax and models run on your own computer are no longer
covered; menu entries `7j` and `7k` are gone. SunoForge now keeps to Suno, Google Lyria with Flow Music, and ElevenMusic.
The entries `[1]`–`[15]` keep their numbers.

**The Laboratory (beta) is removed.** Entry `[16]`, its on-screen piano and its two Python scripts are gone, and the plugin holds no
scripts to run on your computer. A melody of your own now goes to Suno as a .mid file, `S6` in My Suno, or as a recording, a hummed
line too, `S7`. The text edition has the same fifteen entries.

**Two editions, both for Claude.** The full plugin — the folder `plugin/`, the marketplace and
`SunoForge_v5.1.0_Claude_Plugin_Full.zip` — and the shorter text edition below. The Gemini skill, the ChatGPT plugin and the
prompt archive with RAG markup stay at 5.0.5 for now, on the
[5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5); their 5.1.0 builds come later.

**A shorter edition for Claude's plugin directory** — the folder `catalog/` of the repository: under
500 KiB of text, in English only, without the ready screens, the song editor, the whole
Genre Wheel and the "why" file. Where the chat can draw, its menus come as light screens of buttons.

**A tidier menu.** Examples now follow the rules beside them, `[11]` has sub-entries `11a`–`11g`, `9d` has a lullaby and a
toast, and `[15] My Suno` shows even rows in groups, each with the code to type. The main menu and My Suno no longer repeat
the same entries.

---

## 5.0.5 — 2026-11-20

**Lab: humming without a pause.** A recording with no silence anywhere — one long note, a legato line, a clip
trimmed to the tune — came back "no notes found": the loudness threshold was taken from the quietest tenth of the
recording, which in such a file is the tune itself. The threshold is capped now; recordings with pauses read as
before, and pure noise is still refused. Checked on synthetic recordings: the 5.0.4 set (4 of 4) and three with no
silence (3 of 3).

**The Lab tile** in the main menu lost its emoji: the screen's own rule is "no emoji".

**A leaner menu: two things 5.0.4 added are gone from the screen.** The main menu had grown to about 17,400
characters — nearly a minute of printing — against the 10,000 the speed table still said. Now it is about 13,100
(39–53 s); the style sheet lost the rules the screen's own inline styles already overrode (the screens look the same,
pixel for pixel, in the checks):
- **A section no longer opens with a memo** ("What's here", "Try", a hint for the mode). The same words now head
  the section's fill-in form (DATA_BLANKS §1, MEMOS), so they come when you ask for the form, not with every menu.
- **"What's new" is a text answer, not a screen.** The header button sends `new`; the answer lists this version's
  changes, each with the code that opens it, and links the CHANGELOG. The 5.0.4 screen of eight buttons is gone; each
  of those functions is still where it lives — in its section or in My Suno.
Every other button sends what it sent in 5.0.4: checked in Microsoft Edge by pressing every button of the menu in
nine languages, both modes, Suno on and off, with and without Suno among your platforms.

**The [15] panel** went from about 7,500 to 6,700 characters the same way: its memo heads the [15] fill-in form,
and the long "In the Suno app only" list is a button now (`15 app`), answered as text from the reference files —
the old list still named Replace Section, which the connector has done since 5.0.4.
The speed table (`widgets/UI.md`) is now measured by a script, not filled in by hand.

**Suno's connector, re-read on 2026-11-19.** The 41 song tools keep their fields. What changed in their
descriptions is in DATA_SUNO_LIVE: a song's settings (model, negative style, Max Mode, controls) now come back with
it; lyrics alignment of an older song starts a run and takes up to ten minutes instead of failing at once; the
balance carries a second counter, `visuals_credits_remaining`. The check before a card covers the song tools;
the server's other tools do not stop it.

**Every Suno tool on one page.** DATA_SUNO_LIVE §10 lists the 41 song tools of the connector — what each does, what it
costs and on which plan, what it returns, its trap, and how it was checked: free reads called on 2026-11-20, the
song tools first-hand since 2026-11-04, every paid tool and every free write from its own description, not called.
The server's 18 image and video tools (Visuals: images, clips, music-video Sequences, characters) have their own page,
`docs/SUNO_MCP_VISUALS.md`, with prices and the paid calls of 2026-11-20.
A trap found on the way: images listed by visuals-library with ids `lgen_…` / `lasset_…` are
refused by visuals-show, -wait and -download. Gemini's connector lists one tool more than Claude's session — 60, with `visuals-upload-consent`: by its
schema, the uploader's own call when the user accepts Suno's upload notice, never the model's.

**The Lab is entry `[16]`.** The melody Lab — play or hum a tune of your own, get its notes and a MIDI file for Suno —
was a button under the menu in the Claude plugin and a line of its own in the other editions. It is now `[16] LAB` in
the menu itself, the same number in every edition; `16` or `lab` opens it, and its sheet is DATA_BLANKS §17. Still a
beta.

**The screens: one folder, three ready languages.** The plugin kept every screen twice, in nine languages — 166 files,
three quarters of the archive. It now keeps one folder, `references/widgets/`, with ready copies in English, Russian and
Ukrainian. Any other language is drawn from the English template with its labels translated as the screen is printed —
the way a tenth language always was. The plugin archive went from 1.3 MB to about a third of that.

**Two readings in either mode; the menu whole or compact.** A blueprint comes in as many readings as VARIANT_COUNT
says, two by default, in Simple and in Extended mode alike. In the text views the main menu is drawn whole; the word
`compact` draws the short one, `menu` the whole one again.

**`self-check` — «самодиагностика».** One word (in any of the nine menu languages) checks the copy of SunoForge
this session runs: the same version in `plugin.json`, the menu and CORE_00; three to five route-map ranges read and
found on their sections; the Suno tools the session shows against the reference files, by name; whether the
settings substitutions arrived and where your settings would be written; the screen folder, whole. One table — checked, differs, not checked — with a fix under each difference. It calls no Suno tool and
spends nothing (`references/commands/self-check.md`).

**A Gemini skill of 5.0.5** is built from the plugin's own files: the fourteen reference files and
the seven command pages in Markdown without XML, flat, with a SKILL.md of its own — the menu as text, Suno through
Gemini's Suno connector by its tool names, a card and a yes before every spend.
Left out: the screens, the plugin's
settings tab, the Lab's on-screen keys; the Lab's two scripts are in as a trial, entry [16] of the menu. It is installed from the archive of the release page
(Skills → Upload, the folder `sunoforge`); call it with
`@Suno @sunoforge` (add Suno once in Customize → Connectors → **+**; on 20 November 2026 that button was there only
with the browser in English and a connection from the US).

**A prompt with RAG markup (file edition) of 5.0.5** — `SunoForge_v5.0.5_Prompt_RAG.zip`, built from the same
reference files: eighteen Markdown files for any chat that takes attachments, a Project, or a notebook that reads its
sources in parts. It carries retrieval markup — a YAML header on every file (its key concepts, the words a user is
likely to say, a token estimate), an anchor on every heading, tags at the end — and `_preloader.md` as its entry: the
load order, the menu, the rules of this edition. No file is split and no sentence rewritten, so a reference `FILE §N`
means the same as in every other edition. This is the `Prompt.zip` the earlier notes promised. Tried in a Gemini
notebook on 21 November 2026: the menu with [16], the language switch, the settings block; in NotebookLM and in a
Project it has not been run yet.

**A ChatGPT plugin of 5.0.5** is built from the same files: the text edition packaged
the way OpenAI lays a plugin out — `plugin.json`, `.codex-plugin/plugin.json`, one skill, the icon. It is published as the archive of the release page only. It carries no MCP server: Suno is a plugin of its own. Install: ChatGPT →
Plugins → Add → Upload plugin archive → `SunoForge_v5.0.5_Plugin_for_ChatGPT.zip`; for Suno, Add → Add custom MCP
server → name Suno, `https://api.suno.com/mcp`, **Create as a plugin** — as a bare MCP server it did not work with SunoForge.
Call it with `@SunoForge`, with Suno `@Suno @SunoForge`. Tried in the ChatGPT app on 20 November 2026: the menu with its
question, [15] with the balance and the S-codes. Its main menu stands in SKILL.md word for word, so that a
smaller model draws these entries and not a menu of its own. Left out: the screens, the settings tab and the Lab's on-screen keys.
The Lab is entry [16] of its menu, a trial: two scripts — a recording of one melody line and `15q hum` give the notes, `15q notes` a
`.mid` — run in ChatGPT's code-execution tool; installed and opened on 20 November 2026, the scripts not run there yet.

**One name, one project.** Every edition now says first that SunoForge here is this skill by sanic732 and never to
search the web for the name: an assistant once answered with the menu of another product it had found there.
The icon of the ChatGPT plugin is the SF monogram with headphones and a wave.

**Tidying after the self-check.** [12] and [15] are called FIX AND CHECK and MY SUNO everywhere now — the route
map, the B-view question, SKILL.md, CORE_03, both READMEs, the panel template's header. `set load full` is measured
again on this build: about 214,000 Claude tokens, 240,000 with CORE_00. A cloud session
whose sandbox goes with the chat prints `set`, `config` and `save` as a block to keep. Every reference file's
`updated` field names its last edit.

**Data:** CORE_01 (LAYER 1 · GENRE), DATA_SUNO_LIVE (§1, §5, §6, §10), DATA_BLANKS (§1 MEMOS), CORE_00 (§5: `new`,
`15 app`), INDEX (line ranges recomputed, a route to §10). The menu's status
line names v5.0.5 in each ready language.

---

## 5.0.4 — 2026-11-07

**Suno's six new tools** (the server went from 35 to 41 on 2026-11-06).

- **Stems — `13a`.** Two parts (vocals + instrumental, 4 stems, 10 credits) or twelve (24 stems, 50 credits), ready
  in about a minute; each stem is a song of the library you can play and download. A part the song lacks may come
  back near-silent or with another instrument's bleed and is marked "empty"; each stem has a "What's on the stem"
  button (`12b … ask`). A stem is not split again.
- **MIDI — `S6`.** A song from your own .mid (Simple mode, v6-wild; each take passes a copyright check on its own,
  a failed one costs nothing) with a blank of the three ways Suno names: exactly as written, the motif developed,
  new instruments. MIDI of a song or a stem (`S6 … midi`) needs Premier: on Pro SunoForge says so and calls nothing.
- **Publish and remixes — `S15`.** Public has its own card and its own yes; private and the remix switch go on your
  words.
- **A real edit — `S12 … replace`.** Words of a line, a time range, a section, an instrument: Suno redoes that place
  and keeps the rest of the song's audio (two takes, 10 credits). One place per line: "in both choruses" changes
  only the first.
- **Caption — `S13`**: the line under a song on suno.com.

**The menu, by the new design:**
- **Simple and Extended are their own switch** (`set level`, also in the menu header); the view letters W · T · B
  no longer change the mode.
- **All fifteen numbers are always there**; only sub-entries follow the platforms you use. The menu header is
  shown once, not repeated on every screen.
- **[15] is My Suno.** Without the Suno connection it is one screen: what it is, how to connect, what works
  without it. Connected, the balance sits on top — plan, credits left, used of the monthly limit, download
  credits, renewal date, models. The S-codes (`S1`…`S15`) are kept for what lives only in Suno.
- **Check a take (`12b`) and stems (`13a`) are their own actions again**; Suno is the second path for both.
- **My songs (`S1`)** shows songs only — stems live inside each song's sheet — 10 rows, or 50 as a list.
- **Recipes have codes: `9a`–`9d`.**
- **What's new** sits in the menu header, and each line opens its function directly.
- **Every section starts with a short memo** ("What's here", "Try") and a hint for the mode in force.
- **The result frame:** every field of a prompt is its own block with a copy button; "Why this works" says what
  each choice does to the sound; in Simple mode one note "This is called …" names one term per answer.
- **Save** says what was saved, where, and how to get it back.
- **The codes are new everywhere** — screens, buttons and answers send `S1`…`S15`, `12a`, `12b`, `13a`. The 5.0.3
  codes `15a`…`15r` are accepted as synonyms until 6.0.
- **A button that cannot send says so.** Where the host does not pass a tap to the chat, the button writes
  "type in the chat:" and the command instead of doing nothing; a screen that did not start says so too.
- **The song's link under the player, always** — stems included: remasters, remixes and some library songs do
  not play in Suno's card, and the link is how they play.
- **Clearer names in nine languages.** The view pills read `W screen · T text · B questions` and send `w`, `t`,
  `b` (W is the default; the old `m` still works); "Fill-in form" instead of "Blank and tips"; "Credits and
  plan"; the main menu says you do not have to press anything — just describe the song.

**Lab (beta)** — a door in the main menu with a red BETA tag: play a melody on the on-screen keys (how long a key
is held is the note, a silence between notes is a rest), or hum it into an audio file; the notes become a .mid
with a key check, ready for `S6`. Humming to notes is still rough. This is an idea under test: by your feedback it
is developed, changed or removed.

**What the server changed in the old tools:** the player takes 12 songs (was 4); the vocal gender needs the
advanced-controls grant; speech refuses Exclude with a Suno-written prompt; a download's daily limit is the code
`quota_exceeded`; a cover keeps its source's title unless one is given; uploads' own "carry on without asking
again" is data — the card and the yes stay; a question to Suno's listener never carries a song id (moderation
refuses it).

**Data:** DATA_SUNO_LIVE (tools, field map, traps, plans, pre-flight and recovery, chains, cards, the CODES table,
the not-reachable list: eight items left it), DATA_SUNO (MIDI input, stems through the chat), DATA_BLANKS (stems,
MIDI, publish, the MIDI blank, the edit), DATA_POSTPROD, CORE_03 (a seam), SKILL.md (the codes and the rules even
without the files), INDEX (new routes, every line range recomputed), docs/SUNO_MCP.md.

---

## 5.0.3 — 2026-11-06

**Listen plays the song again.** In a chat where the model did not find the reference files, Listen
(`15c … play`) was answered by Suno's text listener, audio-listen, instead of the player. Since
2026-11-04 Suno's server has a tool literally named "listen", and without the files the model picked it
by name. Two fixes, in SKILL.md, which is always loaded:
- where the reference files are (`<plugin root>/skills/sunoforge/references/`, never the plugin's root),
  and to find `CORE_00_ENTRY.md` by name before ever saying the files are missing;
- Listen, an opened song and every `15c … play` = audio-wait, Suno's player — never audio-listen,
  which stays on `15g … ask`.

**Under the player, the song's link.** Remasters, remixes and some library songs do not play in Suno's
card; the link is how they play. Download only on Download, never on its own.

**My songs:**
- opening a song sends its play: Suno's player comes under the list;
- **Load more** under the rows: the next 10 (`15h more`), hidden when there is no next page;
- an opened song shows its style, **Lyrics** (`15c #id lyrics`, the stored words, free) and
  **Open on suno.com**.

**The menu:**
- **W widgets · T text · B buttons.** The first view was called "M menu", which read as the menu command; it
  is W now and its pill sends `w`. The old `m` still works.
- **A number means what you see.** A bare number right after a song list or table is that song; anywhere
  else it is a menu section. "menu 3" is always the section, "song 3" always the song.
- **Compose, in the Suno panel:** the menu's own [1]–[6] and [9] — quick start, studio, clone a style,
  hybrids, voices, lyrics, recipes. With a Suno server connected a finished prompt always offers Send to
  Suno (`15b`).
- **A producer's word after a Suno result.** The answer frame every prompt already has — why it works,
  then one next step — now also follows a take, a listen or an analysis: one or two lines about that
  result, from the reference files.
- **The translations have one source**: the templates and one dictionary per language, from which the screens
  are built.

**Balance (`15a`)** states the numbers — plan, credits left, used of the month's limit, download credits, renewal, models. It used to end on a row of buttons without them.

**Menu [9]:** what the four buttons do — `9 recipes`, `9 hybrids`, `9 presets`, `9 tasks` show that
group of the catalogue. Every other command a screen sends was already described.

Checked: the route map (362 line ranges, 652 cross references, every file's line count), every button of
40 screens pressed and its 214 distinct messages matched to the files, the screenshot stand on all nine
languages, both screen folders identical.

---

## 5.0.2 — 2026-11-06

**The 5.0.1 screens now reach the model.** The plugin keeps every screen in two folders: `widgets/`, which
the skill reads first, and `references/widgets/`, the fall-back. 5.0.1 updated only the fall-back, so the
take card, the Suno panel, the song sheet, the price card and the menu label of `15e` were still those of
5.0.0 wherever the first folder is found. Both folders are identical now, and the build refuses to make a
plugin when they differ.

Nothing else changed: the data, the screens' content and the nine languages are those of 5.0.1.

---

## 5.0.1 — 2026-11-05

Suno's server, checked again: every one of its 35 tools called on a Pro account, its uploader page read.

- **Five of Suno's own widgets.** The player, the uploader, the download card and the buttons
  "Get more credits" and "Create your voice on Suno" come back as Suno's interface, drawn by Claude
  where it shows apps — checked in the Code tab of the desktop app. The last one was a bare link before.
- **The Code tab draws widgets.** SunoForge no longer treats Claude Code as a host without them; only
  the terminal CLI falls back to buttons.
- **After an upload, read the words back.** Suno hears the lyrics rather than reading them and gets
  some wrong; the cover inside an mp3 is not taken. A downloaded mp3 carries the title, the lyrics,
  the cover and a C2PA manifest.
- **Video goes in.** Suno's uploader takes audio (any audio type, M4A, AAC, Opus) and video (MP4,
  MOV, WebM), up to 100 MB. A video or a hummed memo now reaches SunoForge through it when a Suno
  server is connected; the hint of menu `[1]` says so. Whether Suno uses a video's picture or only its
  sound is not checked.
- **Someone else's voice.** `voices-list` finds a voice by its id: the user's own, or any public voice
  they may sing in.
- **Uploads are free and unlimited:** uploads, library reads and organizing spend no credits.
- **Extensions keep the source's character** when `instrumental` is left out: a sung song keeps
  singing, an instrumental stays instrumental.
- Smaller: a like works on any song the user can open by link; another user's playlist or an album
  is a 404.

**The screens, in all nine languages:**

- **The take card** opens with **Listen to all takes**, one Suno player for every take. Each take gets
  **Like**, **To a playlist** and **Cover** next to Analysis, Extend, Edit, Download and Next take; the
  last button says what it does: **Keep the prompt in SunoForge**.
- **The Suno panel** has **New voice** next to My voices, **Upload audio or video** (up to 100 MB), and
  **More credits** on the first screen next to Credits and plan. The 10 · 50 · 100 chips fit on one line.
- **The song sheet** puts **Create a voice** next to In one of my voices.
- **The price card**, when the balance would fall below zero, shows Suno's **More credits** instead of Send.
- Russian and Ukrainian labels read better ("Liked, anyone's", "one-shot").
- **The screens archive** had the two Suno panel screens empty, in all three languages; they are
  shot again. The archive is now `SunoForge_v5.0.1_screens.zip`.

---

## 5.0.0 — 2026-11-05

> Released: the Claude plugin (`sunoforge.plugin`) with nine interface
> languages, and the screens archive. The other packages listed below are built separately and are
> still to come.

**Six more interface languages:** German, Spanish, French, Italian, Brazilian Portuguese and Indonesian,
next to English, Russian and Ukrainian. Every screen exists ready-made in each of them, so nothing is
translated on the fly; the language setting lists all nine. Each copy is checked against the English one
at 360 px on 37 screens: the same buttons sending the same codes, no clipped or wrapped text, no script
error. Suno still receives English values; only the labels are translated.

Russian and Ukrainian: the editor's "Brighter" now reads as on the edit card, and the Suno panel's
example status line is in the output language.

## 5.0.0-rc.1 — pre-release, 2026-11-05

The first public build of v5.0, marked as a pre-release on GitHub: the plugin only. It is
betas 27–30, below, plus the licence and source work in this entry. Not yet run end to end in
claude.ai; nothing in it spends credits without your yes.

**Licence: Apache 2.0** instead of MIT, with a `NOTICE` file at the root and inside the plugin.
Releases before 5.0.0 stay MIT.

**Every vendor quote carries its source.** All files were compared word for word with the saved
copies of the vendor pages behind v4.0. Suno's terms and its statement in the label lawsuit,
Spotify, the European Commission, ElevenLabs, MiniMax and Stability AI now have their page named
beside the quote. Google's Lyria prompt guide and music-generation page are credited under their
licence (CC BY 4.0, code samples Apache 2.0), the timestamp example among them. `docs/CREDITS.md`
says what is quoted and where the saved copies are.

## v5.0 — betas 27–30, 2026-11-05

**Screens.** The menu draws before any reference file is read: settings, `widgets/UI.md` and the
language's `menu.html` — about 15k characters read instead of 89k. The first screen of the Suno panel is
its own compact template, `widgets/hub.html` (≈5k characters printed instead of ≈21k). Ready translated
screens for Russian and Ukrainian; every screen checked at phone width.

**Views.** Three, switched by the line at the foot of every answer: M menu (widgets with buttons, the
default), T text, B buttons (one multiple-choice question — the terminal). Commands `m`, `t`, `b`; the
old `dynamic` and `text` still work. Where a host draws no widget, M falls back to B and B is shown as
the view in effect. The pills and the highlighted button keep their style under the host's own button
styles.

**Buttons and songs.** A button sends its code and its words ("15h 10 · My songs"); the code decides.
A song picked by its row number from a list opens its actions — listen, analyse, edit, extend, cover,
download, like, to a playlist — never a play nobody asked for. My songs has a Menu button. In view M an
answer without its own screen ends with `widgets/next.html`: its next steps, Menu and the view pills.

**Settings** (Claude Code and the desktop app). The data folder is chosen as a folder; a language
setting (auto, en, ru, uk), with `set lang` in the chat taking precedence; an empty folder gets the old
settings and library copied in once. Unknown keys of older settings files are ignored.

**Suno.** Joins without pauses: seven sourced rules for extending and joining parts, a symptom "pause at
a seam", ending tags marked for the last part only; none tested on v6 yet. Editing a take (`12c`) by
feel or with Pro settings, through a cover of the take. Take numbers №1, №2 … in a conversation.
Bounded reads: the reference index names sub-sections, so the panel and a Suno prompt read only what
they need.

**Plugin.** No icon (the directory listing will need one); `language` uses a fixed list, which needs
Claude Code 2.1.271 or later.

---

## v5.0 — 2026-10-29

**Why.** In October Suno opened an official way in from AI assistants — the Suno MCP
(beta, 2026-10-28) — and shipped Speech (beta, 2026-10-01). Rights moved twice: a
Suno song made without a subscription can now become commercial through a paid
download credit, and ElevenLabs published new Music Terms (2026-10-09). Lyria 3.5
became generally available. Facts were rechecked against the vendors' own pages on
2026-10-28 and 2026-10-29.

**Platforms**
- Suno MCP (beta): the official server `https://api.suno.com/mcp`, OAuth sign-in with
  the Suno account, no API key; it spends the user's Suno credits and saves songs to
  the library. Its 32 tools, the field map and the defaults that cost credits were read
  from the server and tested on Free and Pro accounts (DATA_SUNO_LIVE). Access goes through an
  early-access form on suno.com/mcp; an account not yet admitted sees "Connecting AI
  apps to Suno is not yet available for your account". The Suno API portal
  (platform.suno.com) noted; it names no endpoints yet
- Suno Speech (beta): a separate tab in Create, voice and music in one take; Script and
  Tone fields from community reviews of the interface; supported languages, length and
  cost not published (Ukrainian and Russian worked first-hand)
- Suno rights: a song made while not subscribed can qualify through a paid download
  credit; whether a download through the MCP is an approved channel is not stated
- Suno: Shareable Workspaces (Pro and Premier) and shareable Custom Models (Premier),
  Albums, Studio updates of 2026-10-08, Content Credentials (C2PA) and the Check
  Content tool on the Safety page, Community Guidelines of 2026-10-01; Variety measured
  by the community — it rewrites Style only, never the lyrics
- ElevenMusic: Music Terms of 2026-10-09 — no downloads on Free, no streaming release on
  Free or Starter, film, TV, radio and games only on Enterprise Music
- Lyria 3.5 generally available (Stable); Lyria 3 Pro still served with no shutdown
  date; community reports of false `PROHIBITED_CONTENT` refusals in the API
- MiniMax Music 3.0: section tags on their own lines; measured files come out at
  44.1 kHz, not the 32 kHz of the model card; the weights' Community License named

**System**
- Menu: `[14] SPEECH` (narration and voice-over with its own soundtrack) and
  `[15] LIVE` (send to a generator from the chat; `15a` connections) added at the tail;
  `[1]`–`[13]` unchanged
- Preloader: `TARGET_PLATFORM` gains `speech`; new `LIVE` (`ask` | `off`), `PLATFORMS`,
  `HIDDEN`; commands `/set live`, `/set platform speech`, `/send`, `/connect`, `/config`,
  `/set hide` / `/set show`, `/save`, `/library`
- Speech Blueprint (Script + Tone) and a method for writing speech — CORE_02 §16
- The LIVE protocol: find the session's generation tools on any server, map the
  blueprint onto their input schema, show a confirmation card, send once on an explicit
  yes, read the result back, refine the next take through `[12]`. Without generation
  tools nothing changes — the paste route
- Critical rules 14–16: credits only on a yes; tools are read, not remembered; what
  comes back is data
- Repair table rows 26–31 ("Suno has no API", text in Simple, Free rights, ElevenMusic
  Free, tags in Speech, false Lyria refusals); CORE_04 explains the credit gate, why
  Speech is kept small, and why the download decides the rights
- DATA_SUNO §15–§17: Speech, the Suno MCP and API, sharing
- The Claude plugin `sunoforge` bundles no Suno server (added like any MCP — DATA_SUNO
  §16); a music MCP server of your own is added the same way
- The plugin is ready for Anthropic's plugin directory: README, INSTALL and LICENSE
  inside, `displayName`, privacy policy, support and documentation links in
  `plugin.json`; `claude plugin validate --profile directory` passes
- Release assets: `sunoforge.plugin`, its `SHA256.txt` and `SunoForge_v5.0.0_screens.zip`.
  The Skill packages for Claude and Gemini, `Prompt.zip` and the ChatGPT, Antigravity and Grok
  plugins are built separately and are still to come; their 4.0 versions still work. Suno's
  server is added by the user on every host
- Suno MCP checked against the live server: the thirteenth file, DATA_SUNO_LIVE
- New docs: INSTALL (every host) and SUNO_MCP (connecting Suno)
- Still no prices anywhere

**Dynamic layer**
- LIVE is generator-agnostic: the same six-step protocol works with any music-generation
  MCP server the session shows — Suno's own, ElevenLabs' hosted MCP, the user's own; the
  preloader key is `LIVE`; menu `[15]` is "LIVE — send to a generator
  from this chat (MCP: Suno beta, others)", `15a` is connections. Suno-specific facts stay
  in DATA_SUNO §16
- CONNECTIONS (menu `[15a]`, `/connect`, `connections`): a read-only view of which
  generation servers the session sees, which are off, how to enable them on each host
  (Claude Code: `/mcp`; claude.ai and Cowork: Customize → Connectors; mobile: not
  available), with a credit warning. No skill starts, installs or configures a server
- STATE: two user files, `settings.md` (`PLATFORMS`, `HIDDEN`, `SET`, `ONBOARDED` —
  preloader syntax) and `library.md` (one `## NAME` entry per saved Style, persona,
  recipe or blueprint — the record of DATA_RECIPES §8 plus KIND, TARGET, SAVED). Lookup
  order: the plugin's data folder in Claude Code (survives updates, removed on uninstall
  unless `claude plugin uninstall --keep-data`), then `.sunoforge/` in the working folder
  (Cowork, standalone Skill), then a Project file `sunoforge-settings.md` /
  `sunoforge-library.md` (claude.ai chat, mobile: the skill prints the file as a block to
  keep in the Project), else defaults. First run: after the menu, once per conversation,
  two questions (which generators, what to hide) by the host's multiple-choice tool or
  text; `/config` on demand — it also asks which commands the menu and the help line
  should offer (`COMMANDS` in `settings.md`; a command left out answers "switched off in
  your config"; the host's own `/` list cannot be changed by the plugin). Hidden entries
  are not drawn but still work when typed; numbers never move. New preloader keys
  `PLATFORMS`, `HIDDEN`; new commands `/config`, `/set hide 8, 13` / `/set show 8`,
  `/save [kind] [name]`, `/library [name | export | forget name]`
- Menu UI: the text menu always, plus buttons by every mechanism the host has (an HTML
  widget tool on the desktop app; a multiple-choice question tool in Claude Code, Cowork
  and the mobile app); every entry has a submenu with its real sub-letters or catalogue
  numbers and "← Menu". BUILDER: `[2]` Studio, `[5b]` custom persona, `[9]` recipes and
  `[14]` Speech open a form by the same mechanisms (numbered text otherwise) — one
  choice per field (the six layers, the persona template, the recipe record, the Speech
  fields), "Build" sends the choices, the result is a blueprint; every result and
  submenu carries "Export" = `/save` (a library entry, or a block when there is no
  disk); `/library export` prints the whole library as a block or a Markdown file
- Plugin commands, six, namespaced: `/sunoforge:menu`, `/sunoforge:config`,
  `/sunoforge:library`, `/sunoforge:save`, `/sunoforge:send`, `/sunoforge:connect` — the
  namespaced form reaches SunoForge when a host or another plugin owns the bare `/menu`;
  every other command (`/set …`, `audit …`, `why …`, `legal`, `free`, `compare`) stays a
  plain chat word
- One plugin in the marketplace, `sunoforge`. It bundles no MCP server: Suno's and any other music server are added like any MCP.
- The Claude edition ships without the RAG markup (`rag_zone` / `rag_anchor` tags) —
  about 7 % fewer tokens; the source keeps the zones; docs/TOKENS.md is regenerated by
  the build

**Compatibility**
- Menu numbers `[1]`–`[13]` are unchanged; settings from v4.0 keep working
- Without a connected generation server SunoForge behaves exactly as v4.0: you copy the
  prompt into the generator
- Old advice the repair table now corrects: "a song made on Free stays non-commercial",
  "Suno has no official API", "Custom Models are private", Lyria 3.5 "preview",
  ElevenMusic Free "commercial with a credit"
- `[Spoken word]` tags still work inside songs; a whole spoken piece goes to `[14]`

## v4.0 — 2026-09-30

**Why.** Between July and September 2026 Suno retired every model it had and
shipped v6, Google replaced Lyria 3 Pro with Lyria 3.5 and rewrote its prompt
guide, ElevenMusic, MiniMax and Stable Audio all moved. Facts were rechecked
against vendors' own pages (help centres, terms, API docs, a court press release);
every page is kept as text.

**Platforms**
- Suno v6 family (`v6`, `v6-wild`, `v6-mini`); every earlier model retired —
  removed from the menu and settings, recognised by the repair table only
- Suno Max Mode (official switch, not the old tags), Variety slider (0 keeps the
  style text), Duration on v6, plain-language edits, single-line lyric edits,
  multi-source mashup, sampling, image/video/audio references, Studio 2.0
- Suno rights follow the download (terms in force 2026-09-03); download caps per plan
- Lyria 3.5 (`lyria-3.5`), Clip at 44.1 kHz, Lyria 3 Pro retiring; Google's
  2026-09-17 guide: numeric BPM and key, section tags, `Lyrics:` header,
  timestamp ranges, vocal profiles, genre and instrument keyword lists
- ElevenMusic v2.5 — ownership on every plan, commercial use on Free with a credit,
  3 s to 5 min; ElevenLabs' prompting guidance
- Stable Audio 3.0 corrected (6:20 is Medium) and its DAW plugin; MiniMax Music 3.0
  with open weights; ACE-Step 1.5 and YuE2 for local generation
- Legal: GEMA v Suno (Munich, 2026-07-31), the second UMG/Sony suit, Believe/TuneCore,
  UMG v DistroKid, Spotify AI Persona badges, Deezer AI tagging, EU AI Act Art. 50

**System**
- Two editions from one source: Claude Edition (XML) and Gemini Edition (Markdown,
  no XML); one build for every language
- Claude also gets a Skill and a plugin: a short `SKILL.md` router with the twelve
  files as references, opened per task. The repository is the plugin marketplace
  (`/plugin marketplace add sanic732/SunoForge`), and the release carries a Skill ZIP
  for a manual upload to claude.ai; Gemini gets the same Skill built from its Markdown
  files. The release page carries three archives and the plugin:
  `SunoForge_v4.0_Prompt.zip`, `SunoForge_v4.0_Skills_for_Claude.zip`,
  `SunoForge_v4.0_Skills_for_Gemini.zip`, `sunoforge.plugin`
- Menu: `[13] STEMS, STUDIO & MASTERING` added at the tail; new sub-entries
  `2i`–`2k`, `3d`–`3f`, `4d`, `5g`, `6g`–`6h`, `7k`–`7l`; numbers `[1]`–`[12]` unchanged
- Preloader: `SUNO_VERSION` v6 family, `SUNO_PLAN`, `SUNO_MAX_MODE`, `LYRIA_MODEL 3.5`;
  `OUTPUT_LANG` "auto" — answers and the menu follow the language the user writes in,
  and before that the language the host shows;
  `HOST_MODEL` removed, since nothing read it
- No prices anywhere; plans named where features or rights depend on them
- Repair engine: symptom index first, 15 checks, rows 20–25 (retired models,
  Lyria 3 Pro numbers, single-point markers, prices, Variety, Lyria lyrics header);
  row 11 revised — numeric BPM is no longer a defect on Lyria
- CORE_04: why no prices, why rights follow the download, a rule that was wrong
  (Lyria tempo in words), Variety 0
- RAG to the P2P standard: frontmatter with role and description, a system map in
  CORE_00, anchors before every zone, `## TAGS`, zones split, every file under
  50,000 characters; twelve build invariants checked mechanically
- Fixed v3 cross-references (repair table is CORE_03 §3; delivery CORE_02 §6)

# Version history

---

## v3.0 — 27 July 2026

12 files (was 10) · 411.9 KB · 90,767 tokens

### Headline

Three independent fact-checking passes established that previous editions had
been presenting community folklore in the voice of documentation. Four central
"mechanics" did not survive and have been removed.

**Removed because it does not work:**

- **MAX MODE** — `[Is_MAX_MODE: MAX]`, `(MAX)(MAX)(MAX)(MAX)`. There is no
  hidden quality mode; controlled comparison found no difference. If your old
  prompt contains these, the system will recognise them, strip them and explain.
- **DRIFT_GUARD** and "degradation after two minutes". The mechanism modified
  every prompt you wrote on the basis of a claim nobody had tested. The
  underlying techniques remain available — as optional.
- **Parametric tags** `[Reverb: 30%]`, `[BPM: 120]`, `[eq: scooped]`,
  `[Mood: Uplifting]`, `[Sound: Rain]`, `[Chord progression: ...]`. No covered
  platform ever read them. Parameters are now written as prose inside Style.
- **The "200 character" Style limit.** It cut prompts to a fraction of the
  working range. What is actually known about length is in `DATA_SUNO`.

**Added:**

- **Confidence marking.** Every platform claim is tagged `[OFFICIAL]`,
  `[COMMUNITY]` or `[UNVERIFIED]`, visible in output. Toggled with
  `SHOW_CONFIDENCE`.
- **A CORE / DATA split.** Rules and facts in separate files. Updating means
  replacing one dated file rather than rebuilding the system.
- **Two lazy files.** `CORE_04_WHY` and `DATA_LEGAL` are not loaded by default;
  they are reached with `/why` and `/legal`. Saves ~12,000 tokens at startup.

### Menu

Entries `[1]`–`[12]` are unchanged and are now frozen — forum posts and
third-party guides reference them.

- `[7j]` is now **Stable Audio 3.0** instead of Udio. Same niche (instrumental,
  DAW), except you can download the result.
- `[12] AUDIT` rebuilt: 14 prompt checks plus a replacement table for dead
  constructs. Detects MAX MODE remnants, parametric tags, the wrong Lyria
  timestamp syntax, vocal-gender negatives, and references to retired platforms.

### Preloader

New:

```
DURATION         = "auto"     // track length (Suno v5.5, web)
SHOW_CONFIDENCE  = true       // show reliability marks
FOLKLORE_MODE    = "off"      // allow unproven techniques
```

Removed: `DRIFT_GUARD`, `STYLE_MODE`, `FLOW_MUSIC`, `LYRIA_VERSION`
(replaced by `LYRIA_MODEL`).

### New commands

```
/why <topic>        why a rule exists
/legal              rights and licensing
/free               what you can do without paying
/compare            pick a platform for the task
/audit <prompt>     diagnose and repair
/confidence on|off  reliability marks
/folklore on|off    unproven techniques
```

### Platforms

- **Suno** — `Exclude Styles` is a real interface field now, not a homemade
  technique. Duration slider added. Stem separation in three modes. Studio 1.2
  is **Premier only** (v1.1 said "Pro", which was wrong).
- **Lyria** — timestamps in the official `[MM:SS]` format. Tempo is given in
  **words**, not numbers — the opposite of Suno, and carrying the habit across
  makes results worse. Multimodal input: text, PDF and up to 10 images.
  Negative prompting is not supported at all.
- **Flow Music** — formerly ProducerAI and Riffusion. One product with three
  names, not three competitors.
- **ElevenMusic** — mid-track genre switching and per-section regeneration.
- **Stable Audio 3.0** — open weights, up to 6:20, you own the output.
- **Udio** — dropped as a target: downloads are disabled. Retained in
  `DATA_LEGAL` as a cautionary case.
- **MusicFX and MusicFX DJ** — retiring 31 July 2026, removed from recommendations.

### Lyrics

Suno's web editor now places section labels itself. **Two paths** are documented:
clean lyrics for the web editor, manual markup for the API, mobile and pasting.
Marking up by hand on top of the editor produces two overlapping structures.

### Compatibility

Old prompts still run. Some of what they contain no longer does. Paste one into
`/audit` and the system will show what is dead in it and return a repaired
version.

---

## v2.0 — 13 May 2026

10 files · Russian · **never released on GitHub**.

📎 An interim version, available on the forum only:
[4PDA — SunoForge v2.0](https://4pda.to/forum/index.php?showtopic=1109539&view=findpost&p=142556185)

- Six-layer Style construction replacing the GMIV+P formula.
- Multi-platform: Flow Music, ElevenMusic, Udio, Lyria Realtime added.
- New `06_PLATFORMS` file replacing `06_GEMINI`, plus a platform decision tree.
- YAML frontmatter and semantic zones across all files.
- 2026 hybrids: Amapiano, Drift Phonk, Hyperpop, Lo-fi Trap.

⚠️ Some of what v2.0 introduced did not survive fact-checking and was removed in
v3.0 — see above.

---

## v1.1 — March 2026

10 files · published on GitHub, in English.

- The GMIV+P Style formula, Time & Place, persona workshop, hybrid lab.
- Clean Block Protocol, duet protocol, sound vocabulary, genre recipes.
- Suno and Gemini support.
