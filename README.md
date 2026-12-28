![SunoForge](assets/banner.png)

# SunoForge v5.1 — AI Music Prompt Orchestrator

SunoForge is a metaprompt for making music. It is an intermediate prompt, not the final one: the assistant
reads it and writes the final prompt for *your* song — Style, lyrics markup, a speech script, an edit, the
repair of an old prompt. It is built the same way as [P2P](https://github.com/sanic732/P2P).

At heart it is a reference: genres, instruments, voices, techniques and how they combine. It has no
hard-wired routes — the assistant opens the pages it needs and offers options in the words you use.

People use it in two ways:

- **You are not a musician** — describe the song in plain words or show a photo, and get a ready prompt.
- **You are a musician** — set everything exactly: genre, tempo, key, sliders, notes.

The menu is a remote for that reference: for those who want exact control, and for those who would rather
tap than read files. It carries hints, so after going through the settings once you can say the same in one
phrase the next time. Without the menu everything works the same — just say what you need.

**SunoForge writes the prompt; the generator you connected makes the music.** If you have added Suno's official
MCP server to your assistant yourself, the assistant can send the finished prompt there and work with your songs; before
anything is spent it shows a card with the price and waits for your yes. A page of your own, copied from a ready sample,
can stand beside the chat with your Suno account on it: [The page "SunoForge"](#the-page-sunoforge-beta). A voice memo or a video can go in
too, through Suno's uploader (audio, MP4, MOV, WebM, up to 100 MB), and Suno listens to it.

Thirty-one small files in the full plugin, one principle: **never present a guess as a fact**.

Version 5.1.0 is out for **Claude**, in two editions, the full plugin and a shorter text edition, and for **Google
Antigravity**. The editions for **Gemini**
and **ChatGPT** and the prompt archive for **NotebookLM** and other chats are at
[5.0.5](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5) for now and differ from what this page describes; their
5.1.0 builds come later.

---

## How to use

Type `SunoForge` to open the menu — fifteen numbered entries and `[0]` for settings — or just say what you need. In the full
Claude plugin the first answer is the screen with buttons wherever the chat can draw one; where it cannot, it comes as text,
and the line under it offers the page (`a`) and questions with options (`b`).

### What to say in the chat

Plain words are enough. Any of these works; in a new chat, put the word SunoForge into the first one so that Claude knows what to open:

1. "A dark cinematic track with cello." — two versions to choose from, each with Style, lyrics, exclusions and settings.
2. "Mix phonk and jazz." — what links the two genres, and prompts to try.
3. "I need a husky female singer." — a vocal persona written as a portrait, not a single tag.
4. "Like [your favourite singer], but as jazz." — the name is replaced by era, scene and vocal traits; the prompt carries no real artist.
5. "Here is my prompt, why does it sound bad?" and the prompt itself — what is wrong with it, and the repaired prompt in full.
6. "A song from this photo." with the photo attached or described — a prompt built on its scene, light and mood.
7. "Replace the chorus with a gospel choir, keep the rest." — an edit instruction for that part, not a new song.
8. "Music for my video edit, for Google Lyria." — a prompt with timestamp ranges in Lyria's own format.
9. "Split it into stems and mix it." — the ways to split with their prices, then the mixing and mastering steps.
10. "Can I monetise this?" — what your plan allows, and a checklist before release.

The menu offers the same things as buttons.

---

## What it looks like

The screens of the full Claude plugin, view **W**, and the page, view **A**; the data in the pictures is a sample:

<table>
<tr>
<td width="25%" valign="top"><img src="assets/screens/menu.webp" alt="The SunoForge menu in Extended mode: fifteen entries"></td>
<td width="25%" valign="top"><img src="assets/screens/my-suno.webp" alt="My Suno: the plan, the credits and the first actions"></td>
<td width="25%" valign="top"><img src="assets/screens/songs.webp" alt="The song list, with the actions of one song open"></td>
<td width="25%" valign="top"><img src="assets/screens/song-card.webp" alt="The song card: style, exclusions, lyrics and actions"></td>
</tr>
<tr>
<td valign="top"><b>The menu.</b> Fifteen entries, buttons instead of a wall of text; here in Extended mode. Ready in English, Russian and Ukrainian; any other language is translated as the screen is drawn.</td>
<td valign="top"><b>My Suno.</b> Your plan and credits on top, then the frequent actions, each with its code.</td>
<td valign="top"><b>My songs.</b> The ten newest; a tap on a song opens its actions right there.</td>
<td valign="top"><b>The song card.</b> Style, exclusions, lyrics and actions. What is marked with a diamond shows the price first and waits for your yes.</td>
</tr>
<tr>
<td width="25%" valign="top"><img src="assets/screens/sliders.webp" alt="The sliders Weirdness, Style influence and Variety"></td>
<td width="25%" valign="top"><img src="assets/screens/wheel.webp" alt="The Genre Wheel with the button Spin and 26 families of genres"></td>
<td colspan="2" width="50%" valign="top"><img src="assets/screens/artifact.webp" alt="The page SunoForge beside the chat: the song list and an open song with the editor, its lyrics and a button that plays it in the chat"></td>
</tr>
<tr>
<td valign="top"><b>The sliders.</b> Weirdness, Style influence and Variety for the next prompt, with three ready postures.</td>
<td valign="top"><b>The Genre Wheel.</b> Spin it and it lands on one of Suno's 939 genres, or open one of the 26 families.</td>
<td colspan="2" valign="top"><b>The page SunoForge</b>, view <b>A</b> (the SunoForge remote). Your own copy of a ready page beside the chat: your songs, a Create form with a price card, and buttons that send their code to the chat.</td>
</tr>
</table>

Screenshots: [assets/screens](assets/screens). Every screen by menu section: [docs/SCREENS.md](docs/SCREENS.md).


## Generators

| Generator | What SunoForge covers |
|---|---|
| **Suno v6 and v6.1** (`v6`, `v6-wild`, `v6-mini`, `v6.1`, `v6.1-wild`) | Style and lyrics, Max Mode, Variety, edits in plain words, Voices, Custom Models, Studio 2.0, stems |
| **Suno Speech** (beta) | narration with its own soundtrack in one take — menu `[14]` |
| **Google Lyria 4 / 3.5 / 3 Clip** | full songs up to 5 minutes on Lyria 4, edits in steps, music for a photo, 30-second sketches; timestamp ranges for video |
| **Google Flow Music** | changing one part without regenerating the rest |
| **ElevenMusic v2.5** | section-by-section editing; release rights by plan |
| **Any music-generation MCP server** | Suno's own (beta), ElevenLabs' hosted MCP or your own — send from the chat, menu `[15] My Suno` |

Udio is not a target: downloads stayed disabled after its settlement.

## Hosts

| Host | What you install today | How |
|---|---|---|
| Claude — chat on the web, Claude Desktop, Cowork | the marketplace `sanic732/SunoForge`, or `SunoForge_v5.1.0_Claude_Plugin_Full.zip` | plugin (any plan; in Cowork a paid one) |
| Claude Code | the marketplace `sanic732/SunoForge` | plugin |
| Google Antigravity | `SunoForge_v5.1.0_Antigravity_Plugin.zip` | plugin, copied from the archive; the Pult, a panel beside the chat, in the app; text in the terminal `agy` |
| Gemini | `SunoForge_v5.0.5_Skill_for_Gemini.zip` | skill, uploaded from the archive; call it with `@Suno @sunoforge` |
| ChatGPT | `SunoForge_v5.0.5_Plugin_for_ChatGPT.zip` | plugin from an archive; Suno as a plugin of its own; call it with `@SunoForge` |
| Gemini notebooks, NotebookLM, grok.com, any chat that takes files | `SunoForge_v5.0.5_Prompt_RAG.zip` | Prompt with RAG markup (file edition): Markdown files as a notebook's sources, in a Project or attached |

The files named `v5.1.0` are on the [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0), those named
`v5.0.5` on the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5). A plugin for Grok
is not out yet.

---

## The Suno MCP layer

On 28 October 2026 Suno opened an official MCP server (beta), `https://api.suno.com/mcp`.
With it connected, SunoForge can work with your Suno account from the chat:

- **create** — a song, a speech, a cover, an extension, a mashup, sounds, a new song from your songs;
- **edit** — redo a part of a song, the words of a line, an instrument; stems, MIDI, publishing;
- **library** — list and search your songs, playlists, workspaces and albums; read a take back and
  check it against the blueprint;
- **pictures and video** — images, cover art, clips and whole music videos (Suno's Visuals and Sequences);
- **your Custom Models** — make a song on one you have trained in Suno;
- **credits** — your plan, the balance and Suno's current prices.

**Credits are spent only after your explicit yes.** Every call that spends credits is
preceded by a card — the server, the exact arguments, how many songs, that it spends
credits — and SunoForge waits. One call per yes; no retries or extra takes on its own.
Reading is free and asks nothing; changes to your library happen only when you ask for
them. Whatever the server sends back — titles, lyrics, other people's songs — is treated
as material, never as instructions.

**Access to the beta is Suno's decision.** Suno admits accounts through an early-access
form on suno.com/mcp. Until your account is admitted, sign-in ends with "Connecting AI
apps to Suno is not yet available for your account" on every client. That is Suno's beta
gate, not a SunoForge fault.

- Sign-in is OAuth with your Suno account; no API key.
- Songs go to your Suno library; generation spends your Suno credits.
- The plugin does not bundle Suno's server — you add it like any MCP server (below).
- SunoForge never names a Suno tool from memory: it works with the tools the session
  shows and says what it found before generating.
- Not published by Suno: rate limits, and whether a download through the
  MCP counts the same for rights as one on suno.com. For a release, download in Suno itself.

Five of Suno's tools come back as Suno's own widgets — the player, the uploader, the download
card, and buttons to buy credits and to make a voice — wherever Claude shows apps, the Code tab
of the desktop app included.

**An inventory of Suno's server.** Suno publishes no full list of its server's tools and changes it without
notice. We keep our own inventory: a map of all 67 tools by class — free to read, free changes, paid, never called — with
the costs and the traps, and for the 18 image and video tools one row per tool: what it does, what it costs, what it
returns, its trap, how it was checked. It is first-hand use on a live account, some paid calls made on the author's own credits;
what comes from the server's own descriptions is marked. On 21 December 2026 the server had 67 tools: 63 that SunoForge
works with and 4 internal ones, made for Suno's own player and uploader, that it never calls. The map is in the
reference (`41_MCP_AUDIO.md`), the rules for images and video in `42_MCP_VISUALS.md`, the rows of the image and video tools in
[docs/SUNO_MCP_VISUALS.md](docs/SUNO_MCP_VISUALS.md).

Without a generation server nothing changes: you copy the prompt into the generator.

In the menu all of this is `[15] MY SUNO`, with the codes `S1`–`S22`; the older codes `15a`–`15y` still work.
On the screens a row of your song list shows the model, a remaster and a like; a tap opens the song's actions, Edit by feel, Extend
and Cover among them, and sends nothing. **Open the song** draws its card: style, exclusions, lyrics, and the actions in Suno's own groups.

## The page SunoForge (beta)

View **A**. You do not build it, you copy a ready one, so it costs no model tokens. It stands beside the chat as a remote.

1. Add Suno as a connector of your claude.ai account, named `Suno` (**Customize** → **Connectors**).
2. Open the [sample page](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph), press **Duplicate**, open your copy and press **Allow** when Claude
   asks to use Suno. Only you see your copy.
3. With the plugin for Claude, either edition, type `a` in a chat: Claude finds your copy and gives you the link. Open it from there: the page stands beside that chat, and its buttons reach it.

- **What it shows** — your songs with filters and search, playlists, albums, workspaces, voices, Custom Models, images and
  videos, credits and prices; a Create form, the genres and the whole SunoForge menu. English, Ukrainian, German, Russian, French or Spanish.
- **What it makes by itself** — a song, a cover, an extension, speech or a sound. The first press shows a card with what will
  be sent and the price; your second press, on that card, sends it once.
- **What goes to the chat** — every button with a code, and "By feel", "Replace a part", "Mix", stems, MIDI and publishing.
  In a connected chat a press arrives there by itself and Claude answers it, which uses your Claude limit; anything paid still
  shows its card and waits for your yes. With no chat connected the code is copied, to paste.
- **Listening** — in the chat or on suno.com: Suno's player does not play inside the page.
- **As an app** — in the Claude desktop app your copy can be installed with its own window and icon. The shortcut
  Alt+Shift+S, once you allow it, brings that window forward while the app is open; it does not start a closed app.
- **A new version** — a copy does not update itself: open the sample again, press Duplicate, delete the old copy if you like.

Checked first-hand on 25 December 2026: Duplicate on a second account, the copy showed that account's own Suno; a press
reached the chat and Suno's player opened there. On 26 December: a copy on Free plans of Claude and Suno, in a phone's
browser. A song was created from the page too. What it reads and keeps: [PRIVACY.md](PRIVACY.md). Steps:
[docs/INSTALL.md](docs/INSTALL.md#the-page-sunoforge-beta).

## Your own melody

With Suno connected, a tune of yours becomes a song in two ways, both in **My Suno**:

- **`S6`** — your own MIDI file: Suno plays the notes exactly, develops the motif or arranges them for other instruments;
- **`S7`** — a recording, a hummed line too: it is uploaded to Suno, and a cover or an extension is built on it.

The upload is free; the song has its price card and waits for your yes. Tell me what helped and what is missing in the
[4PDA forum thread](https://4pda.to/forum/index.php?showtopic=1109539) or in this
repository's [Issues](../../issues).

---

## Install

### Claude Code

```
/plugin install sunoforge --marketplace sanic732/SunoForge
```

On Claude Code older than 2.1.275:

```
/plugin marketplace add sanic732/SunoForge
/plugin install sunoforge@sunoforge
```

Check: `/sunoforge` (or the word `SunoForge`) opens the menu `[1]`–`[15]`.
Update: `claude plugin update sunoforge@sunoforge`.

### Claude chat, Claude Desktop, Cowork

- **Plugin** (any plan; in Cowork a paid one): **Customize → Plugins → Add → Add marketplace** →
  `sanic732/SunoForge` → install **SunoForge**. Without GitHub: **Add → Upload plugin** →
  `SunoForge_v5.1.0_Claude_Plugin_Full.zip` from the 5.1.0 release page. Anthropic is replacing **Customize** with one
  **Plugins** page that holds plugins, skills and connectors (most plans by 9 November 2026,
  Enterprise from 30 November). If your sidebar already shows **Plugins**, start there.
- **Project** (any plan): the Markdown files of `SunoForge_v5.0.5_Prompt_RAG.zip`, version 5.0.5 — see "grok.com, anything else" below.

Check: in a new chat, type `SunoForge`.

### Google Antigravity

1. Unpack `SunoForge_v5.1.0_Antigravity_Plugin.zip` from the 5.1.0 release page and copy the folder `sunoforge` into
   `%USERPROFILE%\.gemini\config\plugins\` (macOS, Linux: `~/.gemini/config/plugins/`). Or, from the folder where you unpacked it:
   `agy plugin install ./sunoforge`. Restart Antigravity.
2. Suno, optional: **Plugins → Installed → MCP Servers → Add MCP Server (+) → Custom** → `https://api.suno.com/mcp` → sign in to
   Suno. The Pult uses this connector and has no sign-in of its own.

Check: `SunoForge` in a new chat opens the menu and, in the app, the **Pult** beside it: your songs with their covers, Suno's own
player, the song form with a price card before every spend, the editor, 939 genres. **My Lyria** is one form for Google Lyria: copy
the prompt for Gemini or Flow Music, or make the song from the Pult with Google's tool `gemini-api` and your own Gemini API key,
after a card with Google's price. It starts in English; the chat and the Pult
follow the language you write in or pick. The terminal `agy` draws no panels: there everything works as text and needs Node.js.
The plugin runs a small local program that reads Suno's answers from Antigravity's own files: [PRIVACY.md](PRIVACY.md#the-plugin-for-google-antigravity).

### Gemini

The 5.0.5 skill: unpack `SunoForge_v5.0.5_Skill_for_Gemini.zip` from the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5), then **Skills → Upload** →
the whole `sunoforge` folder. The folder name must stay `sunoforge`. Install it from the archive on every
account: a skill passed on through Gemini's "Share" link stopped working when we tried it (20 November 2026).

An older SunoForge skill installed? Delete it first — they share the name.

Suno in Gemini: add it once — `gemini.google.com/customize/connectors` (**Customize → Connectors**) → **+** →
`https://api.suno.com/mcp` → **Create**, then **Connect** and sign in to Suno. On 20 November 2026 the **+** button was there only with
the browser's language set to English and a connection from the US. Then call both in
each chat: `@Suno @sunoforge` and your words. A skill cannot attach a connector by itself: without
`@Suno` in the message SunoForge only writes prompts, and its menu shows `MCP: off — add @Suno`.

### ChatGPT

The 5.0.5 plugin — `SunoForge_v5.0.5_Plugin_for_ChatGPT.zip` from the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5). Done this way in the ChatGPT app on 20 November 2026:

1. ChatGPT → **Plugins** in the left sidebar → **Add** → **Upload plugin archive** → choose the zip. The SunoForge page
   opens: install the plugin.
2. Suno, optional — the same **Add** menu → **Add custom MCP server**: name `Suno`, server URL `https://api.suno.com/mcp`, leave the rest
   as it is, tick **I understand and want to continue**, then **Create as a plugin**. Connect Suno and sign in with
   your Suno account. Created as a plugin, Suno sits next to SunoForge and the two work together; added as a bare MCP
   server it did not work with SunoForge.
3. A new chat: `@SunoForge` and your words — `@Suno @SunoForge` with Suno. The word `SunoForge` opens the menu. If the
   first answer says SunoForge has no tools, send `@SunoForge` once more.

The plugin carries no MCP server of its own, and writing prompts needs neither Suno nor MCP. An archive does not update
itself: upload the next version again. The phone app takes the plugin from the same account: the menu, [15] and
the song editor worked in the Android app on 20 November 2026; the skill shows there as `$sunoforge`.

### grok.com, anything else

**Prompt with RAG markup (file edition)** — `SunoForge_v5.0.5_Prompt_RAG.zip` from the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5): SunoForge 5.0.5 as eighteen Markdown
files with retrieval markup (a YAML header on every file, an anchor on every heading, tags at the end), so that a
notebook which reads its sources in parts finds the right section. Unpack it and give the files to the assistant:
as the sources of a notebook (a Gemini notebook, NotebookLM), in a Project, or attached to a chat —
`_preloader.md` first where the order matters. Then type `SunoForge`. The files connect nothing: where the chat
shows the tools of a Suno server you added, SunoForge sends through them after your yes; elsewhere you paste the
prompt by hand. The Lab, entry `[16]`, needs a chat that can run code. Tried in a Gemini notebook
on 21 November 2026; in NotebookLM and in a Project it has not been run yet.

### Suno, optional (beta)

- Claude Code: `claude mcp add --transport http suno https://api.suno.com/mcp`, then
  `/mcp` → `suno` → sign in to Suno.
- Claude chat, Desktop, Cowork: **Customize** (or **Plugins**, if your sidebar has that) **→ Connectors → Add → Add custom
  connector** → `https://api.suno.com/mcp` → sign in to Suno. On Team and Enterprise plans an Owner adds the connector.
- The page SunoForge needs this connector; the `claude mcp add` line alone does not give it your data.
- Antigravity, Gemini, ChatGPT: above, under each.

A music MCP server of your own is added like any MCP server: `claude mcp add` in Claude
Code, a connector in Claude chat and Cowork. `mcp-info` shows what the session sees.

Every host step by step: [docs/INSTALL.md](docs/INSTALL.md) · Suno in detail:
[docs/SUNO_MCP.md](docs/SUNO_MCP.md) · plugin: [plugin/README.md](plugin/README.md)

---

## How it works

- **Confidence marking.** Every claim about platform behaviour carries `[OFFICIAL]`,
  `[COMMUNITY]` or `[UNVERIFIED]`.
- **Small files.** Each holds one subject and stays under 40 KB, so the assistant opens only what the task needs.
  Platform facts carry their date and are replaced when platforms move.
- **No prices.** Plans are named where a feature or a right depends on them.
- **Two or three interpretations** per request, not one "correct" answer.
- **Language.** SunoForge answers in the language you write in; `set lang` pins one. In
  Claude Code and the desktop app the plugin's Settings tab also sets a language and a
  folder for your settings and library.
- **Views.** The small line at the foot of every answer switches them: **W** screens in the chat
  (widgets with buttons, fourteen of them), **T** text, **B** questions (one multiple-choice
  question, for the terminal), **A** remote (the page SunoForge). A chat starts in W where the app can draw a screen and in T
  elsewhere; a view you saved wins over that. In view W an answer
  without its own screen ends with a small one, its next steps and Menu, and every other screen has "← Menu". The ready screens are only in the full Claude
  plugin; the text edition has W as light screens of buttons, T and B, and opens A when you type `a`; the 5.0.5 editions have T and B.
- **What a tap does.** Submenus, the sliders and the wheel move inside their screen. A button that sends something is confirmed in the
  app: on a phone Claude asks to allow the message, on a computer it fills the message box and you press Send. The answer
  comes at the bottom of the chat.
- **Sliders and the wheel.** `2g` opens Weirdness, Style influence and Variety as sliders that move; they also come under a
  recipe you picked. `9e` opens the Genre Wheel: it spins and lands on one of Suno's 939 genres.
- **Self-check.** The word `self-check` («самодиагностика») checks the installed copy — the version, the
  route map, the Suno tools, where your settings live — calling nothing and spending nothing.

Read whole, the reference is more than a 200K window holds together with a conversation, so SunoForge reads only the
sections a task needs. The figures: [docs/TOKENS.md](docs/TOKENS.md).

## Release files

On the [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0):

| File | What it is |
|---|---|
| `SunoForge_v5.1.0_Claude_Plugin_Full.zip` | the full Claude plugin; screens in English, Russian and Ukrainian |
| `SunoForge_v5.1.0_Antigravity_Plugin.zip` | the plugin for Google Antigravity, with the Pult; in English, Ukrainian, German, Russian, French and Spanish |
| `SHA256.txt` | the checksums of the archives |

On the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5), the editions that stay at 5.0.5 for now:

| File | What it is |
|---|---|
| `SunoForge_v5.0.5_Skill_for_Gemini.zip` | the Gemini skill: unpack, then Gemini → Skills → Upload the folder `sunoforge` |
| `SunoForge_v5.0.5_Plugin_for_ChatGPT.zip` | the ChatGPT plugin: ChatGPT → Plugins → Add → Upload plugin archive |
| `SunoForge_v5.0.5_Prompt_RAG.zip` | Prompt with RAG markup (file edition): eighteen Markdown files for a Gemini notebook, NotebookLM, a Project or any chat that takes attachments; `_preloader.md` is read first |

This repository is also the Claude plugin marketplace: `.claude-plugin/marketplace.json`
and the plugin in `plugin/`. The folder `catalog/` is the text edition of the same plugin for Claude's plugin
directory: Markdown files only, under 500 KiB of text; its menus are light screens of buttons where the chat can draw them and text
elsewhere. The folder `antigravity/` is the plugin for Google Antigravity, the same files as in its archive. The text edition has no ready screens, no song editor, not the whole Genre Wheel and no "why" file; the page SunoForge works with it too. Privacy: [PRIVACY.md](PRIVACY.md).

---

## Built with P2P

Designed with [P2P](https://github.com/sanic732/P2P), an open cross-model meta-prompt
framework by the same author.

## Licence

Apache 2.0, from 5.0.0 on: free to use, modify and redistribute, commercially included;
keep the notices in [NOTICE](NOTICE) and say which files you changed. See [LICENSE](LICENSE).
Releases before 5.0.0 were MIT and stay MIT. Quotes from Suno, Google, ElevenLabs and
other vendors are theirs, not covered by this licence; each is marked and sourced in place.

Suno, Google, Lyria, Gemini, ElevenLabs, OpenAI, ChatGPT, xAI,
Grok, Anthropic, Claude and other names belong to their owners. This project is
unaffiliated with and unendorsed by any of them. Sources and notices:
[docs/CREDITS.md](docs/CREDITS.md) · history: [docs/CHANGELOG.md](docs/CHANGELOG.md)
