# Running in Gemini

> **Packages.** Version 5.1.0 is out for Claude: the full plugin on the
> [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0)
> (`SunoForge_v5.1.0_Claude_Plugin_Full.zip`) and its shorter text edition in the folder `catalog/` of this repository. The Gemini skill
> (`SunoForge_v5.0.5_Skill_for_Gemini.zip`), the ChatGPT plugin (`SunoForge_v5.0.5_Plugin_for_ChatGPT.zip`) and the prompt archive
> with RAG markup (`SunoForge_v5.0.5_Prompt_RAG.zip`: Markdown files for a notebook, a Project or any chat that takes attachments)
> are at 5.0.5 for now, on the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5), and
> do not have what is new in 5.1.0. Their 5.1.0 builds come later.

A ready-made Gem, everything loaded:
[SunoForge Gem](https://gemini.google.com/gem/17bBfa7ucT2IjbKVLxPjz7NRuy8LSixdE?usp=sharing)
Refreshed separately from the release

---

## The skill

The Gemini skill, version 5.0.5, is plain Markdown: `SKILL.md`, the reference files and the command pages, which Gemini opens as it needs
them instead of holding them all at once.

1. Unpack `SunoForge_v5.0.5_Skill_for_Gemini.zip` from the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5). Inside is a folder `sunoforge`.
2. The **Skills** page → **Upload** → choose the whole `sunoforge` folder. The folder
   name must match the skill name, `sunoforge`; Gemini refuses any other.
3. Review it and click **Create**.

An older SunoForge skill is deleted first: they share the name. Install the skill from the archive on every account: a
skill passed on through Gemini's "Share" link stopped working when we tried it (20 November 2026).

The upload window takes files and folders in CSV, PY, TXT and MD — a whole archive may
not pass there, hence unpacking first.

Gemini applies a skill that is turned on by itself when you ask for a music prompt; to
call it directly, type `/` and pick `sunoforge`, or write `@sunoforge`. That is why SunoForge commands are
words without a slash: `set lang ru`, `menu`, `send`, `mcp-info`. Google's
help lists skills in the web app, the mobile app and on Mac, for personal Google
Accounts, 18 and over.

Google warns that most tools available in Gems do not work with skills, Create music
among them. If a chat with the skill cannot generate, paste the finished Lyria prompt
into a regular Gemini chat.

The skill has no screens: the menu and the cards come as text. The Lab, entry `[16]`, is there as a trial: its two
scripts, without the on-screen keys.

**A Gemini notebook.** Take `SunoForge_v5.0.5_Prompt_RAG.zip` from the same page and add its Markdown files as the notebook's sources; then type
`SunoForge`. Tried this way on 21 November 2026.

### Suno from Gemini (optional, beta)

Suno's official MCP server connects to Gemini as a connector: **Gemini** →
**Customize** → **Connectors** → **+** → the URL `https://api.suno.com/mcp` →
**Create**, then sign in to Suno. In the chat, mention **@Suno**. Sign-in is your Suno
account, no API key; every generation spends your Suno credits. Suno admits accounts to
the beta through the early-access form on suno.com/mcp; "Connecting AI apps to Suno is
not yet available for your account" means the account is not admitted yet.

Call both in each message: `@Suno @sunoforge` and your words. Without `@Suno` SunoForge only writes prompts, and its menu
shows `MCP: off — add @Suno`. On 20 November 2026 the **+** button was there only with the browser's language set to
English and a connection from the US. Which Gemini plans allow custom connectors is not confirmed. Gemini's own
"Allow" window is not SunoForge's price card: before anything is spent SunoForge still shows the card and waits for your
yes. Details: [SUNO_MCP.md](SUNO_MCP.md).

**ChatGPT, grok.com and other chats:** [INSTALL.md](INSTALL.md).
