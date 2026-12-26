# Installing the SunoForge plugin

The plugin works in Claude Code, in Claude chat on the web and in Claude Desktop, on the Free
plan too, and in Cowork on paid plans. Other ways to run SunoForge (a Project, Gemini, ChatGPT, any
long-context assistant) are at version 5.0.5 for now; files and steps are in `docs/INSTALL.md` of the
repository.

## Claude Code

```
/plugin install sunoforge --marketplace sanic732/SunoForge
```

On Claude Code older than 2.1.275, two steps:

```
/plugin marketplace add sanic732/SunoForge
/plugin install sunoforge@sunoforge
```

At install Claude Code may ask for two optional fields: the **SunoForge language** (`auto` follows the language you write in) and a **folder for your SunoForge data** (settings and library). The folder
survives uninstalling the plugin; empty means the plugin's data folder, deleted on uninstall.
Change it later with `/plugin configure sunoforge`.

**Check.** `/sunoforge` opens the menu `[1]`–`[15]` (the word `SunoForge` works too);
`SunoForge mcp-menu` opens the Suno panel.

**Update.** `claude plugin update sunoforge@sunoforge`. Auto-update is off by default for
third-party marketplaces. `claude plugin uninstall sunoforge@sunoforge` also removes the
plugin's data folder — your settings and library — unless you add `--keep-data`.

## Claude chat, Claude Desktop, Cowork

**Customize** → **Plugins** (some accounts have **Plugins** in the sidebar instead) → **Add** → **Add marketplace** → `sanic732/SunoForge` →
install **SunoForge**. In Cowork, open the Cowork tab first, then Customize.

Without GitHub: **Customize** → **Plugins** → **Add** → **Upload plugin** →
`SunoForge_v5.1.0_Claude_Plugin_Full.zip` from the release page. A plugin added as a file does not update itself.

**Check.** In a new chat: `SunoForge` → the menu `[1]`–`[15]`; `SunoForge` and your words → straight to the task.

A music MCP server of your own is added as a connector in Claude chat and Cowork, and
with `claude mcp add` in Claude Code.

## Suno, optional (beta)

Suno's server is not bundled with the plugin; add it like any MCP server.

- Claude Code: `claude mcp add --transport http suno https://api.suno.com/mcp`, then
  `/mcp` → `suno` → sign in to Suno.
- Claude chat, Desktop, Cowork: **Customize** → **Connectors** → **Add** → **Add custom
  connector** → `https://api.suno.com/mcp` → sign in to Suno. On Team and Enterprise plans an Owner adds it.

The page "SunoForge" (view A) is your own copy of a [ready sample](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph): open it, press Duplicate, allow your copy
to use Suno, then type `a` in the chat. It reads Suno only through a connector of your claude.ai account named `Suno`, added as in
the second line; a server added only with `claude mcp add` is local to Claude Code, and the page cannot call it. Installing your
copy as an app with its own window needs the Claude desktop app (beta); it is not offered on the web or on a phone.

Suno admits accounts through an early-access form on suno.com/mcp. Until your account is
admitted, sign-in ends with "Connecting AI apps to Suno is not yet available for your
account" on every client — that is Suno's beta gate, not a plugin fault. The server
spends your Suno credits: every song or speech creation makes two takes for 10 credits, Max Mode doubles
it. SunoForge shows a card and waits for your yes before every spend; `mcp-menu` shows the
balance and everything the connector can do. What the server takes and gives, as this
edition saw it on 21 December 2026: `41_MCP_AUDIO.md` in the skill's references.
