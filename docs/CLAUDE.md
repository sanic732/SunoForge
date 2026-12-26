# Running in Claude

> **Packages.** Version 5.1.0 is out for Claude: the full plugin on the
> [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0)
> (`SunoForge_v5.1.0_Claude_Plugin_Full.zip`) and its shorter text edition in the folder `catalog/` of this repository. The Gemini skill
> (`SunoForge_v5.0.5_Skill_for_Gemini.zip`), the ChatGPT plugin (`SunoForge_v5.0.5_Plugin_for_ChatGPT.zip`) and the prompt archive
> with RAG markup (`SunoForge_v5.0.5_Prompt_RAG.zip`: Markdown files for a notebook, a Project or any chat that takes attachments)
> are at 5.0.5 for now, on the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5), and
> do not have what is new in 5.1.0. Their 5.1.0 builds come later.

---

## The Claude plugin

The plugin is the full edition: the reference in Markdown and screens with buttons. The page SunoForge goes with it,
copied from a ready sample.

Two ways to run SunoForge in Claude:

| Way | Where it works | Plan | What loads |
|---|---|---|---|
| **Plugin** from the marketplace or as a file | chat on the web, Claude Desktop, Cowork, Claude Code | paid | only the sections a task needs |
| **Project** with the Markdown files of 5.0.5 | chat on the web, Claude Desktop | any | what the Project retrieves for the question |

The plugin opens files by section, per task. The twenty-nine reference files together are more than a 200K window
holds with a conversation, which is why nothing is read whole by default ([TOKENS.md](TOKENS.md)).

There is also a short text edition, the folder `catalog/` of this
repository: under 500 KiB of text; menus as light screens of buttons
where the chat can draw them, text elsewhere; no ready screens, no song editor, not the whole Genre Wheel
and no "why" file. Take one of the two, not both: they share the name.

The mobile app: install on the web or in Claude Desktop. Claude's documentation says that a plugin on your account works
in the mobile app too: its skills, commands and connectors. Tried on a phone on
24 December 2026: the menu screen drew in the chat.

### Plugin (any plan; Cowork needs a paid one)

**Chat, Claude Desktop, Cowork.** **Customize** menu → **Plugins** tab → **Add** →
**Add marketplace** → enter `sanic732/SunoForge` → install **SunoForge**. In Cowork,
open the Cowork tab first, then Customize. Plugins on your account also reach Claude
Code when you sign in with the same account. If your sidebar shows **Plugins** and no **Customize**, start from
**Plugins**.

**Without GitHub — as a file.** **Customize** → **Plugins** → **Add** → **Upload
plugin** → `SunoForge_v5.1.0_Claude_Plugin_Full.zip` from the 5.1.0 release page. A plugin added this way does not update
itself: upload the new version again.

**Claude Code:**
```
/plugin marketplace add sanic732/SunoForge
/plugin install sunoforge@sunoforge
```
Call it with `/sunoforge` or the word `SunoForge`, or just describe the task.
Update: `claude plugin update sunoforge@sunoforge`. Auto-update is off by default for
third-party marketplaces; in chat, the **Sync automatically** switch turns it on. After an update start a new
chat: an open one keeps working on the copy it loaded.

Language is automatic: SunoForge answers in the language you write in.

### Project (any plan)

The file edition, `SunoForge_v5.0.5_Prompt_RAG.zip` from the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5) —
eighteen Markdown files with retrieval markup.

1. Create a Project.
2. Upload the `.md` files of the archive to **Project knowledge**.
3. One line of project instructions is enough:
   `Read _preloader.md first and follow it.`
4. In a project chat, type `SunoForge`.

Claude's help says that when project knowledge comes near the context window, Claude turns on retrieval for the
Project and searches the files instead of loading them all; the file edition's markup — a header on every file, an
anchor on every heading — is made for that. This edition has no screens: the menu and the cards come as text, and
settings are printed as a block to keep. It was tried in a Gemini notebook (21 November 2026); in a Claude
Project it has not been run yet.

### Suno from Claude (optional, beta)

Suno's official MCP server is `https://api.suno.com/mcp`: sign in with your Suno
account, no API key, and it spends your Suno credits. With it SunoForge can send a
prompt to Suno from the chat and work with your songs there — menu `[15] MY SUNO`, `send`. Reading is free and runs when
you ask for it; a call that spends credits, uploads or publishes waits for a card and your yes.
`mcp-info` shows which generation servers the session sees and how to enable them,
connecting nothing itself. The same protocol works with any music-generation MCP server
the session shows. Details: [SUNO_MCP.md](SUNO_MCP.md).

The plugin does not bundle Suno's server — you add it like any MCP.

**Chat, Claude Desktop, Cowork:** **Customize** (or **Plugins**) → **Connectors** → **Add** → **Add custom
connector** → the URL `https://api.suno.com/mcp` → sign in to Suno. On Team and Enterprise plans an Owner adds the
connector.

**Claude Code:**
```
claude mcp add --transport http suno https://api.suno.com/mcp
/mcp
```
In `/mcp`, pick `suno` and sign in to Suno; until you do, `/mcp` shows "needs
authentication". A server added this way is local to Claude Code: the page SunoForge needs the connector.

"Connecting AI apps to Suno is not yet available for your account" at sign-in means
Suno has not admitted the account to the beta yet: the early-access form is on
suno.com/mcp. It is not a SunoForge or settings problem.

**Your own server.** A music MCP server of your own is added the same way as Suno's: in
Claude Code with `claude mcp add`, in claude.ai chat and Cowork as a connector. The plugin starts no server.

### The page SunoForge (beta)

Open the [sample page](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph), press **Duplicate**, open your copy and allow it to use Suno; then type `a` in a
chat with the plugin, and a press on the page is answered there. It shows your Suno account and can make a song after a card
with the price and a second press. Nothing is published from the plugin. The steps, the app, updating and removing:
[INSTALL.md](INSTALL.md#the-page-sunoforge-beta).

### Settings and library

Two files of your own data — `settings.md` (`PLATFORMS`, persisted `set` values) and
`library.md` (`save` entries). The first hit of this order wins: the folder set in the
plugin's Settings (Claude Code and the desktop app — it survives an uninstall, and an empty
one gets the old files copied in once), the plugin's data folder in Claude Code (survives
updates, removed with the plugin unless `claude plugin uninstall --keep-data`), `.sunoforge/`
of the working folder in Cowork, and in the chat and the mobile
app a Project file `sunoforge-settings.md` / `sunoforge-library.md`: no disk there, so
SunoForge prints the file as a block and you keep it in the Project. The folder field is empty by default: leave
it empty, or name any folder of yours. The first run asks one
question after the menu (which generators); `config` on demand also sets the view and
prices on the card. The same Settings tab sets the language of the answers (auto, en, ru, uk, de, es, fr, it,
pt-BR, id); `set lang` in the chat wins over it. Entries `[2]` By hand, `[5b]` custom persona, `[9]` recipes and
`[14]` Speech open a form when you ask for one — one choice per field, **Build** → a
blueprint; any result can be kept with `save`, and `library export` prints the whole
library as a block or a file.

### The menu, commands and views

The menu has fifteen entries, `[1]`–`[15]`, and `[0]` for settings. In Simple mode the screen shows five of them and
"Other sections" with the rest; in Extended mode, all. You never have to press anything — describing the song in your own words works
the same.

SunoForge commands are words typed without a slash — `set lang ru`, `menu`, `compact`, `send`,
`mcp-info`, `config`, `self-check`, `why front-load`; the plugin itself is `/sunoforge`. `self-check` checks the
installed copy — the version, the route map, the Suno tools, the settings — and calls nothing.

A chat starts with the screen where the app can draw one and in text elsewhere, unless you saved another view. The small line at the foot of every answer switches the view:
**W** screens with buttons (the web, desktop and phone apps), **T** text, **B** questions with options, **A** remote (the page SunoForge).
In W every answer ends where you can go on: an answer without its own screen closes with a small one, its next steps and Menu, and every
other screen has "← Menu". `2g` opens Suno's sliders, which also come under a recipe you picked; `9e` opens the Genre Wheel, which spins.
A tap that sends something is confirmed in the app: on a phone Claude asks to allow the message, on a computer it fills the
message box and you press Send; the answer comes at the bottom of the chat.
The Claude Code terminal draws no screens, so there W falls back
to B by itself. The screens come ready in English, Russian and Ukrainian; in any other language a screen is drawn
from the English template with its labels translated as it is printed.
