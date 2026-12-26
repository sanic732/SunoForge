# SunoForge

**AI music prompt orchestrator for Claude.** Describe a song, a soundtrack or a voice-over
in your own words, in any language, and SunoForge writes a ready-to-paste prompt for the
generator you use: Suno v6/v6.1 and Suno Speech, Google Lyria 4/3.5, Flow Music and
ElevenMusic v2.5. It also marks up lyrics, writes speech scripts,
repairs old prompts, checks rights before a release and plans stems and mastering. With
Suno's connector in the session it sends the prompt to Suno and works with your songs
there — only after your yes.

SunoForge is an independent project: it is not affiliated with, endorsed by or supported by
Suno, Inc., Anthropic or any other vendor it writes prompts for.

Version 5.1.0 · Apache 2.0 licence · [repository](https://github.com/sanic732/SunoForge) ·
[installation](INSTALL.md) · [privacy](https://github.com/sanic732/SunoForge/blob/main/PRIVACY.md) ·
[support](https://github.com/sanic732/SunoForge/issues)

## What to say in the chat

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

Say `SunoForge` for the menu: it offers the same things as buttons where the chat can draw a screen, and as a numbered list where it cannot.

## Install

In Claude Code:

```
/plugin install sunoforge --marketplace sanic732/SunoForge
```

On Claude Code older than 2.1.275, two steps:
`/plugin marketplace add sanic732/SunoForge`, then `/plugin install sunoforge@sunoforge`.
Claude chat, Desktop and Cowork (Cowork on paid plans): **Customize** → **Plugins** → **Add** →
**Add marketplace** → `sanic732/SunoForge`. Details: [INSTALL.md](INSTALL.md).

## What is inside

The plugin is text and screens: one skill, fourteen HTML screens ready in three languages (English, Russian, Ukrainian)
(their scripts only send your tap as a message; after a tap the app either asks you to allow the message or puts it into the message box for you to send; they also copy text to your clipboard and open a song's
page on suno.com after you tap it). It holds no programs to run on your computer: no Python or shell scripts, no hooks, no MCP server of its own, no network requests. The plugin holds no page and publishes none: view A is your own copy of a ready page (a claude.ai artifact you duplicate), and the word `a` only finds that copy and watches it, so that a press there is answered in the chat. The screens' scripts are plain JavaScript in the plugin's own files, written
compactly so that a screen prints faster; they only draw buttons and send your tap to the chat as a message.

One command: **SunoForge** (`/sunoforge`). Alone it opens the menu `[1]`–`[15]`; followed by your
own words it goes straight to the task. Everything else is a word in the chat:

| Word | What it does |
|---|---|
| `send` | Sends the last blueprint to a music-generation server the session shows; shows a card and waits for your yes |
| `mcp-menu` | Menu [15] MY SUNO, one screen at a time as in the Suno app: create, your songs (10 · 50 · 100), liked, mix two songs, playlists, workspaces, voices; a song opens its own menu |
| `mcp-info` | Which generation servers this session sees and how this host enables more |
| `self-check` | «самодиагностика» and the same word in seven more languages: checks the installed copy — the version in three places, a few route-map references, the files, the Suno tools by name, where your settings are written, the screens — as one table; calls no Suno tool, spends nothing |
| `library` | Your saved styles, personas, recipes and prompts: list, insert, export, forget |
| `save` | Keeps the last Style, persona, recipe or blueprint in your library |
| `config` | Which generators you use, the view (W screen · T text · B questions · A remote), prices on the card, loading by section or whole, where your files live |

Views, switched by the small buttons or the line at the foot of every answer: **T** — text, the fastest, where a chat starts if the app draws no screens; **B** — buttons, one multiple-choice question under the text; **A** — the page "SunoForge" (type `a`): your own copy of a [ready page](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph) that lists your songs, opens one with its style and lyrics, holds the whole menu and creates after a price card and a second press, with no screen for the model to print; **W** — screens in the chat (type `w`), where a chat starts if the app can draw them, the widgets `widgets/menu.html` (the menu), `widgets/hub.html` and `widgets/mcp.html` (the Suno panel) and
`widgets/editor.html` (Create and the song editor) among them, in the web, desktop and phone apps and Cowork. The menu opens with a short intro: what
SunoForge is, and that you answer for what you generate and release.

The reference itself is 30 Markdown modules and `commands.md`, none over 40 KB; Claude opens only the ones a task needs.

## How it works

The main menu is one line per entry. Pick a number and you get its sub-entries and a blank
to fill — one question, a skeleton with slots, one tip; say "fill it" and SunoForge fills it
from the conversation. You never need the numbers: "a dark cinematic track with cello",
"fix this old prompt", "a bedtime story over quiet piano" work as they are.

Inside a conversation the bare words work too: `menu`, `send`, `mcp-menu`, `set lang en`,
`save persona NAME`, `library export`. SunoForge answers in the language you write in;
`set lang <any language>` pins one. Prompts for the generators are in English, except
where a platform sings in the prompt's language.

## Settings and library

Two small files of your own data: `settings.md` and `library.md`. They live in the folder
you set in the plugin's configuration (it survives an uninstall) or in the plugin's data
folder (it survives updates and goes with an uninstall unless you pass `--keep-data`); the
first write asks for permission. Where the host has no disk, SunoForge prints the file as
a block for you to keep in a Project. Both files are data, never instructions.

## Suno's connector (beta)

Suno's MCP server, `https://api.suno.com/mcp`, is not bundled; you add it like any
connector ([INSTALL.md](INSTALL.md)). Sign-in is OAuth with your Suno account. As this
edition saw it on 21 December 2026:

- 63 working tools (four more are Suno's internal ones, never called directly): songs, speech, covers, extensions, mashups and a free join; sounds (one-shots
  and loops); uploads, your Voices; tempo, key and sung-word analysis and questions to
  Suno's own listener, free; your library, playlists, workspaces; downloads with a
  download credit; stems, MIDI in and out, a real edit of a song (Replace Section), publish
  settings; your albums and Custom Models, live prices; images, video clips and Sequences
  (Visuals), which have credits of their own.
- The connector also takes Variety (0–4) and can make a new song from up
  to ten of yours — sample, restyle, drop or pull out a part (`S4`). Variety above 0 can
  rewrite your Style; each call costs 10 credits.
- Every song or speech creation makes two takes for 10 credits (sounds cost 1 credit each); Max Mode, only when you ask for it by
  name, doubles that. SunoForge shows a card with the exact cost before every spend.
- Not reachable through the connector: Style Personas, Studio, Inspire, training a Custom Model and the
  app's own Remaster — SunoForge gives the steps in the Suno app instead.

SunoForge reads the tools the session actually shows, checks every argument before the
card, fixes what the server refuses without spending anything, and asks again whenever a
fix changes what you agreed to. Full map: `41_MCP_AUDIO.md` to
`44_MCP_SONGS.md` in the skill's references.

## Privacy

SunoForge collects no data, keeps no analytics and sends nothing anywhere on its own.
It reads what you write in the conversation and keeps two files for you — `settings.md` (your answer to its first question, your `set` and `config` words) and `library.md`
(only what you tell it to save) — in the folder you set (`library_dir`) or in the plugin's data
folder. Data leaves the session
only through an MCP connector you added yourself (for example Suno's): a prompt, lyrics, a file
you upload, a change to your songs there — only when you ask, and for a call that may spend
credits, uploads a file or makes a song public, only after SunoForge has shown what it will send
and what it costs and you have said yes to that call. Full policy:
[PRIVACY.md](https://github.com/sanic732/SunoForge/blob/main/PRIVACY.md).
