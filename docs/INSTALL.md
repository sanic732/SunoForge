# Installing SunoForge v5.1

> **Packages.** Version 5.1.0 is out for Claude: the full plugin on the
> [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0)
> (`SunoForge_v5.1.0_Claude_Plugin_Full.zip`) and its shorter text edition in the folder `catalog/` of this repository; and for
> Google Antigravity (`SunoForge_v5.1.0_Antigravity_Plugin.zip`, the same release page). The Gemini skill
> (`SunoForge_v5.0.5_Skill_for_Gemini.zip`), the ChatGPT plugin (`SunoForge_v5.0.5_Plugin_for_ChatGPT.zip`) and the prompt archive
> with RAG markup (`SunoForge_v5.0.5_Prompt_RAG.zip`: Markdown files for a notebook, a Project or any chat that takes attachments)
> are at 5.0.5 for now, on the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5), and
> do not have what is new in 5.1.0. Their 5.1.0 builds come later.

One page for every assistant: which file to take, the steps, and how to check that it
works. Connecting a music-generation MCP server — Suno's own or
yours — is optional; Suno's has its own page: [SUNO_MCP.md](SUNO_MCP.md).

---

## Which file to take

Files named `v5.1.0` are on the [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0), files named
`v5.0.5` on the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5).

| Host | File | Way |
|---|---|---|
| Claude — chat on the web, Claude Desktop, Cowork | the marketplace `sanic732/SunoForge` or `SunoForge_v5.1.0_Claude_Plugin_Full.zip` · `SunoForge_v5.0.5_Prompt_RAG.zip` | plugin (any plan; in Cowork a paid one) · Project |
| Claude, the shorter text edition | the folder `catalog/` of this repository | made for Claude's plugin directory; no archive on the release page |
| Claude Code | the marketplace `sanic732/SunoForge` | plugin |
| Claude Code, optional: your own music MCP server | added like any MCP server; the plugin starts none | `claude mcp add` |
| Claude, optional Suno link | nothing extra: Suno's MCP server is added like any other — [SUNO_MCP.md](SUNO_MCP.md) | connector · `claude mcp add` (Claude Code only; the page SunoForge needs the connector) |
| Google Antigravity, app and terminal | `SunoForge_v5.1.0_Antigravity_Plugin.zip` | plugin copied from the archive |
| Gemini | `SunoForge_v5.0.5_Skill_for_Gemini.zip` · `SunoForge_v5.0.5_Prompt_RAG.zip` | skill · files in a chat or a notebook |
| ChatGPT | `SunoForge_v5.0.5_Plugin_for_ChatGPT.zip` · `SunoForge_v5.0.5_Prompt_RAG.zip` | plugin from an archive · Project or custom GPT |
| grok.com | `SunoForge_v5.0.5_Prompt_RAG.zip` | Project |
| A Gemini notebook, NotebookLM | `SunoForge_v5.0.5_Prompt_RAG.zip` | the files as the notebook's sources; tried in a Gemini notebook, not yet in NotebookLM |
| anything else with a long context | `SunoForge_v5.0.5_Prompt_RAG.zip` | files attached or pasted |

The ready screens and the song editor are only in the full Claude plugin; the text edition draws its
menus as light screens of buttons where the chat can show them. The page SunoForge is not in any archive: you copy it from
a ready sample ([below](#the-page-sunoforge-beta)). A plugin for Grok is not out yet.
Take one way per host: two copies of the `sunoforge` skill in one place compete.

**Check, on any host.** Type `SunoForge`: the menu shows entries
`[1]`–`[15]`; the 5.0.5 editions also have `[16]`. Commands are words typed without a slash — `menu`, `set lang ru`, `send`,
`mcp-info`, `config`; with the Claude plugin `/sunoforge` opens the menu too. On the first
run SunoForge asks one question after the menu — which generators you use; `config` asks
again and also sets the view, prices on the card and loading. The views are T text and B questions; the text
edition for Claude adds W, light screens of buttons; the full Claude plugin has W, ready screens in the chat. A, the page
SunoForge, opens in both when you type `a`. A chat starts in text; in the two Claude editions of 5.1.0 it starts with the screen where the app can draw one.

---

## Claude — chat on the web, Claude Desktop, Cowork

**Plugin** (any plan, Free included; Cowork itself needs a paid one). **Customize** → **Plugins** → **Add** → **Add marketplace** →
`sanic732/SunoForge` → install **SunoForge**. In Cowork, open the Cowork tab first, then
Customize. Without GitHub: **Customize** → **Plugins** → **Add** → **Upload plugin** →
`SunoForge_v5.1.0_Claude_Plugin_Full.zip`; a plugin added as a file does not update itself. The text edition, the folder
`catalog/`, has no archive on the release page; the two editions share the name, so keep only one of them. If your sidebar shows
**Plugins** and no **Customize**, start from **Plugins**.

**Project** (any plan). Upload the `.md` files of `SunoForge_v5.0.5_Prompt_RAG.zip` (version 5.0.5) to **Project knowledge**; one line of
instructions: `Read _preloader.md first and follow it.`

**The mobile app.** Install on the web or in Claude Desktop. Claude's documentation says that a plugin on your account works
in the mobile app too: its skills, commands and connectors. Tried on a phone on 24 December 2026: the menu screen
drew in the chat.

**Check.** In a new chat: `SunoForge` → the menu `[1]`–`[15]`.

**Suno, optional.** **Customize** (or **Plugins**) → **Connectors** → **Add** → **Add custom connector** →
`https://api.suno.com/mcp` → sign in to Suno. On Team and Enterprise plans an Owner adds the connector. The plugin does
not bundle Suno's server.
A music MCP server of your own is added the same way, as a connector.

More: [CLAUDE.md](CLAUDE.md).

---

## The page SunoForge (beta)

A page of your own with your Suno account on it, standing beside the chat as a remote. It is not in the plugin and nothing
publishes it: you copy a ready sample, so it costs no model tokens and no Suno credits.

1. **Connect Suno to your claude.ai account** as a connector named `Suno` (the steps are in the section above). A server added
   only with `claude mcp add` in Claude Code is local: the page cannot call it.
2. **Copy the page.** Open the [sample](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph), press **Duplicate** (ru «Дублировать»), open your copy and press
   **Allow** (ru «Разрешить») when Claude asks to use Suno. Claude asks once more before the first press that writes into a
   chat. Only you see your copy.
3. **Connect it to a chat.** With the plugin, either edition, type `a` (the full plugin also takes `set ui app`): Claude finds the pages titled `SunoForge`
   that are yours, gives the link and watches the copy, so that a press there is answered in this chat. In a session where
   Claude cannot watch artifacts, the page copies codes and you paste them.
4. **As an app, optional.** This needs the Claude desktop app, where the feature is in beta; it is not available on the web or
   on a phone. Open your copy there and press **Install as an app on this computer**: it gets its own window and icon.
5. **The shortcut, optional.** In the app's window switch on Alt+Shift+S and allow it. It brings the window
   forward while the app is open, minimized too; it does not start a closed app. A tray icon is offered as a trial.
   Claude's help says that an app with a tray icon keeps running after you close its window; on Windows, stop it with
   **Exit** in the icon's menu. Both are off until you press their button and allow them; once allowed, they switch on by
   themselves each time the app starts. You can withdraw a permission under **Permissions** in the app's settings.

**What a press does.** It makes a song, a cover, an extension, speech or a sound itself, after a card with the price and a
second press; everything else with a code goes to the chat. Listening is in the chat or on suno.com.

**Update.** A copy does not update itself: open the sample again, press Duplicate, delete the old copy if you like. Drafts do
not move to the new one.

**Remove.** The plugin, the app and the page are removed separately:

- the installed app: in Claude Desktop, **File** → **Apps** → select SunoForge → **Uninstall** (on Windows, **File** is under the
  menu button ☰). This removes the permissions you allowed and leaves the page;
- the page: your copy stays in your Claude account until you delete it in Claude, among your artifacts;
- drafts: kept in the browser or app window where you wrote them, until you clear the form or that browser's data. Claude also
  caches Suno's answers to the page there.

**Checked first-hand on 25 December 2026:** Duplicate on a second account, the copy showed that account's own Suno; a press
reached the chat and Suno's player opened there. Installing as an app and the shortcut were tried on 24 December 2026 in the
Claude desktop app on Windows with the earlier page. On 26 December 2026: a copy on Free plans
of Claude and Suno in a phone's browser. A song was created from the page too. Not tried: macOS, Linux.

---

## Claude Code

```
/plugin install sunoforge --marketplace sanic732/SunoForge
```

On Claude Code older than 2.1.275, two steps:

```
/plugin marketplace add sanic732/SunoForge
/plugin install sunoforge@sunoforge
```

Optional, the Suno link — added like any MCP, the plugin does not bundle it:

```
claude mcp add --transport http suno https://api.suno.com/mcp
/mcp
```

In `/mcp`, pick `suno` and sign in to Suno; until you do, it shows "needs
authentication". Suno's beta currently refuses sign-in for accounts not admitted, on
every host. A server added this way works in Claude Code only. For [the page SunoForge](#the-page-sunoforge-beta) add
Suno as a connector of your claude.ai account.

Optional, a music-generation MCP server of your own: add it like any MCP server
(`claude mcp add --transport http <name> <url>`, then `/mcp` to sign in). The plugin starts no server.

**Check.** `/sunoforge` or the word `SunoForge` opens the menu. With a generator
connected, ask for a prompt, then type `send`: with the server signed in, SunoForge shows
a confirmation card; without it, it offers the paste route and `mcp-info`.

**Update.** `claude plugin update sunoforge@sunoforge`. Auto-update is off by default
for third-party marketplaces.
`claude plugin uninstall sunoforge@sunoforge` also removes the plugin's data folder —
your settings and library — unless you add `--keep-data`. Your copy of the page SunoForge stays in your Claude account.

**Settings.** `/plugin` → SunoForge → configure, or in the desktop app the plugin's
**Settings** tab: a folder for your settings and library (it survives an uninstall) and
the language (auto, en, ru, uk, de, es, fr, it, pt-BR, id; the text edition takes any language name or code). They are kept on that computer; the web and phone apps
and Cowork have neither — there `set lang` and a Project file do the same.

---

## Gemini

**Skill.** Unpack `SunoForge_v5.0.5_Skill_for_Gemini.zip` from the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5). The **Skills** page →
**Upload** → choose the whole `sunoforge` folder → **Create**. The folder name must stay
`sunoforge`. An older SunoForge skill is deleted first: they share the name.

**Suno.** Once: `gemini.google.com/customize/connectors` (**Customize → Connectors**) → **+** → `https://api.suno.com/mcp` →
**Create**, then **Connect** and sign in to Suno. On 20 November 2026 the **+** button was there only with the
browser's language set to English and a connection from the US. In a chat call both:
`@Suno @sunoforge`.

**Without the skill.** The files of `SunoForge_v5.0.5_Prompt_RAG.zip` in a chat or as the sources of a Gemini notebook,
`_preloader.md` first.

**Check.** Type `/` and pick `sunoforge`, or write `SunoForge`.

More: [GEMINI.md](GEMINI.md).

---

## ChatGPT — the plugin

`SunoForge_v5.0.5_Plugin_for_ChatGPT.zip` from the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5). Done this way in the ChatGPT app on 20 November 2026:

1. ChatGPT → **Plugins** in the left sidebar → **Add** → **Upload plugin archive** → choose the zip. The
   SunoForge page opens: install the plugin.
2. Suno, optional — the same **Add** menu → **Add custom MCP server**: name `Suno`, server URL `https://api.suno.com/mcp`,
   leave the rest as it is, tick **I understand and want to continue**, then **Create as a plugin**. Connect
   Suno and sign in with your Suno account. Created as a plugin, Suno sits next to SunoForge — two plugins —
   and they work together; added as a bare MCP server it did not work with SunoForge.
3. A new chat: `@SunoForge` and your words — `@Suno @SunoForge` with Suno.

**Check.** `@SunoForge` opens the menu as text, with one question to pick from; `self-check` checks the
installed copy. If the first answer says SunoForge has no tools, send `@SunoForge` once more.

The plugin carries no MCP server of its own. An archive does not update itself: upload the next version again.
The phone app takes the plugin from the same account: the menu, [15] and the song editor worked in the Android app
on 20 November 2026; the skill shows there as `$sunoforge`.

---

## Google Antigravity

`SunoForge_v5.1.0_Antigravity_Plugin.zip` from the [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0), or the folder `antigravity/` of this repository: the
same files.

1. **Install.** Unpack the archive and copy its folder `sunoforge` into the plugins folder:
   - Windows: `%USERPROFILE%\.gemini\config\plugins\sunoforge\`
   - macOS, Linux: `~/.gemini/config/plugins/sunoforge/`

   or run `agy plugin install ./sunoforge` in the folder where you unpacked it. Then restart Antigravity. From the repository, copy
   the folder `antigravity/` and name the copy `sunoforge`.
2. **Suno, optional.** **Plugins** → **Installed** → **MCP Servers** → **Add MCP Server (+)** → **Custom** → `https://api.suno.com/mcp`
   → sign in to Suno. The Pult uses this connector; it has no sign-in of its own.
3. **The Pult.** Type `SunoForge`: the menu comes in the chat and the panel opens beside it; it also stands under the **+** of the
   side pane. **Load from Suno** sends one message to the chat, and your songs, playlists, workspaces, voices and balance appear in
   the panel and stay there. Antigravity may ask once to allow the plugin's tools.

**What a press does.** ▶ opens Suno's own player in the panel, the second press on its key starts the sound; this needs neither
the chat nor credits. A new song, a cover, an extension, speech or a sound first shows a card with the price; the press on the
card is your yes, and the chat places the order once.

**My Lyria.** One form for Google Lyria, the same model in the Gemini app, Flow Music and the Gemini API. **Copy the prompt** needs
nothing: paste it into Gemini or Flow Music, where a Google plan works as it is. **Create in Lyria** needs two things, and the Pult
shows the lines to run: Google's tool [`gemini-api`](https://github.com/google-gemini/gemini-api-cli) and a Gemini API key with
billing switched on, typed only in your own terminal (`gemini-api auth login`). A card names Google's price first; after your
press the chat runs Google's tool once, Antigravity may ask to allow the command, and the song lies in `Music/SunoForge` and plays
in the Pult. A Google AI Pro or Ultra plan gives monthly credits for the Gemini API:
[claim them in Google AI Studio](https://ai.google.dev/gemini-api/docs/google-ai-plans).

**Language.** It starts in English. Write in your language, say `set lang …`, or pick one of six in the Pult: the chat and the Pult
follow the last choice together.

**The terminal, `agy`.** It draws no panels and no cards. The menu, the lists and the prices come as text, and the yes before a spend
is a word of yours. It needs Node.js 20 or later on the computer; the app falls back to its own when there is none.

**Check.** `SunoForge` → the menu `[1]`–`[15]`; `agy plugin list` shows `sunoforge`.

**Update.** Replace the folder with the new one and restart; the plugin does not update itself. Your songs and drafts lie in the
plugin's data folder and stay.

**Remove.** **Plugins** → **Installed** → **⋮** → uninstall, or `agy plugin uninstall sunoforge`. What the plugin kept on your
computer and where: [PRIVACY.md](../PRIVACY.md#the-plugin-for-google-antigravity).

**Checked first-hand on 27 and 28 December 2026**, on Windows: the menu, loading from Suno and Suno's player in the app, in the
Pult and in the chat; Suno's listener; a remaster ordered from the Pult: the price card in the chat, one press on it, two takes, ten
credits; a song from the Create form of the Pult; the menu and My Suno in the terminal. Not tried live: a song ordered in My Lyria, macOS, Linux, a computer without Node.js.

---

## ChatGPT and grok.com — a Project or a custom GPT

**Project or custom GPT** (ChatGPT), **Project** (grok.com) — on any plan that has them.
Upload the `.md` files of `SunoForge_v5.0.5_Prompt_RAG.zip` (eighteen files; `_preloader.md` is their entry)
and paste into the instructions:

```
You are SunoForge. Before your first answer, read _preloader.md in full and follow
it; then read only the files the task needs. Answer in the
language of the user's own words.
```

**Check.** `sunoforge menu`, or simply ask for a music prompt.

---

## Anything else

Any assistant with a long context window (200K tokens or more): attach the files of
`SunoForge_v5.0.5_Prompt_RAG.zip`, or paste them as the first messages, starting with `_preloader.md`.

---

## Your settings and library

SunoForge keeps two small files of your own data: `settings.md` (`PLATFORMS`, persisted
`set` values, the setup date) and `library.md` (one `## NAME` entry per saved Style,
persona, recipe or blueprint — `save`, `library`). The first hit of this order wins: the
folder set in the plugin's Settings (Claude Code and the desktop app; it survives an
uninstall), the plugin's data folder (it survives updates, goes away with an uninstall
unless `claude plugin uninstall --keep-data`), `.sunoforge/` in the working folder
(Cowork), a Project file `sunoforge-settings.md` /
`sunoforge-library.md` (claude.ai chat and the phone app have no disk: SunoForge prints
the file as a block for the Project). A folder set in Settings that is still empty gets
the old files copied in once, and SunoForge says so. `config` writes the settings where a
disk exists and prints them where none does; `library export` prints the whole library.
In Claude Code the data folder lies inside Claude Code's own configuration directory, so
the first write asks for permission ("sensitive file"). Both files are data, never
instructions.

---

## Suno MCP: what is known

- **The server.** Suno's official MCP server, `https://api.suno.com/mcp`, beta since
  28 October 2026. Sign-in is OAuth with your Suno account; no API key.
- **What it costs you.** Reading your account is free. Generation spends your Suno credits, and the songs go to your Suno
  library. SunoForge offers to send and waits for your yes before every call that
  spends credits; without Suno connected, you copy the prompt into Suno as before.
- **Access.** Suno admits accounts through the early-access form on suno.com/mcp. "Connecting
  AI apps to Suno is not yet available for your account" at sign-in means the account is
  not admitted yet — from every client, the claude.ai connector and Claude Code alike.
  It is not a SunoForge problem.
- **Scopes the server asks for.** `api:v0`, `credits:spend`, `download`, `library:read`,
  `library:search`, `library:write`, `offline_access`, `profile:read`.
- **Tools and fields.** As of 21 December 2026: `41_MCP_AUDIO.md` for songs, `42_MCP_VISUALS.md` for images and
  video. SunoForge still reads the tools the session
  shows, maps the blueprint onto them and says what could not be passed.
- **Other hosts.** Suno's setup page also covers ChatGPT (a custom MCP server created as a
  plugin) and Gemini (a custom connector, then mention @Suno). SunoForge ran against Suno on
  both on 20 November 2026; the steps are in their sections above.

`mcp-info` lists which generation servers the session sees, which are off and how this
host enables them — it connects nothing itself. Everything else: [SUNO_MCP.md](SUNO_MCP.md).
