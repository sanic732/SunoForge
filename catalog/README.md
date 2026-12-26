# SunoForge — text edition

*SunoForge is an independent open-source project by sanic732. It is not made by, affiliated with or endorsed by Suno.*

SunoForge 5.1.0 is a metaprompt for AI music: a reference and a set of prompt-writing practices in Markdown files. You describe a song in your own words — or pick an entry of its menu — and Claude answers with a prompt ready to paste into a music generator: Suno v6/v6.1 and Suno Speech, Google Lyria 4/3.5, Flow Music and ElevenMusic v2.5. It also repairs a prompt that misbehaves, marks up lyrics, builds voices and personas, and says what to check about rights before a release.

**Open by design.** This edition is the prompt itself: one skill and its Markdown reference files, which you can open and read line by line before you install it. The plugin is only packaging — the project also publishes a plain prompt archive, at version 5.0.5 for now, for a chat or notebook that takes files.

**A prompt that writes prompts.** SunoForge is not what you paste into a generator. It gives Claude research done in advance — genres, instruments, voices, each generator's documented settings, cross-referenced — and Claude writes the prompt for your song from it. What goes into that prompt stays Claude's judgment and your call.

## What it does and does not do

- Before anything costs credits, Claude asks for your yes.
- If you connected a music generator's own MCP connector to Claude yourself (Suno's, for example), Claude can send a prompt there and work with your songs. Reading your library is free and asks nothing; small changes you ask for (a like, a playlist, a title) are done at once; anything that spends credits, uploads a file or makes a song public waits until Claude has shown what will be sent and what it costs, and you have said yes. Without a connector you copy the prompt by hand.
- It reads and writes two small files of yours, `settings.md` and `library.md` (your saved styles and personas), in the folder you set in the plugin's settings or in the plugin's data folder (where neither exists, in a folder `.sunoforge/` of the working folder). Nothing else is stored and nothing is sent anywhere by the plugin.

## How to use it

Type `SunoForge` to open the menu — fifteen numbered entries and `[0]` for settings — or just describe the song. Useful words: `menu`, `compact` (the short menu), `config`, `save`, `library`, `self-check`, `set lang <language>`. Where the chat can draw, the menu comes as buttons; elsewhere it is text. Answers come in the language you write in.

The page SunoForge, your Suno account beside the chat: type `a` for the steps, or open the [ready page](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph), press Duplicate and allow your copy to use Suno.

## When something goes wrong

- The menu does not open: type `SunoForge` in a new chat; check that the plugin is enabled.
- Suno's tools are not visible: the connector is added separately, see "What it does and does not do"; `mcp-info` says what this chat sees.
- Something looks broken: type `self-check` — it compares this copy with its own file list and menu, calls no Suno tool and spends nothing.
- More: https://github.com/sanic732/SunoForge/blob/main/docs/QUICKSTART.md, the table "When something goes wrong".

## Example prompts

Any of these works as a first message:

1. "Write a prompt for a dark cinematic track with cello, around 80 BPM."
2. "Something like this track, but slower — write me the prompt."
3. "Mix phonk and jazz: what bridges them, and two prompts to try."
4. "I need a husky female singer — give me a persona, not just a tag."
5. "Here is my prompt. The chorus never lifts and the vocals are muffled. What is wrong?"
6. "Write a song prompt from this photo."
7. "Replace the chorus with a gospel choir and keep the rest — write the edit instruction."
8. "Music for my video edit — a calm piece with timestamp ranges, for Google Lyria."
9. "Can I monetise this?"

## The full plugin

The full SunoForge plugin — the same reference with ready-made screens in English, Russian and Ukrainian and a song editor — is in the same repository (folder `plugin/`). The command below installs that full edition, with screens, from the repository's marketplace in Claude Code — not this one, which is the text edition for Claude's plugin directory:

```
/plugin install sunoforge --marketplace sanic732/SunoForge
```

Not in this text edition: the whole Suno Genre Wheel (939 genres), the reasons behind the rules, and the long versions of the Studio, Lyria API, post-production and rights guides.

## Links

Repository and documentation: https://github.com/sanic732/SunoForge · version history: https://github.com/sanic732/SunoForge/blob/main/docs/CHANGELOG.md · privacy: https://github.com/sanic732/SunoForge/blob/main/PRIVACY.md · questions and bug reports: https://github.com/sanic732/SunoForge/issues

An independent open-source project by sanic732, Apache License 2.0. Not affiliated with Suno, Google, ElevenLabs or Anthropic; their names are used only to say what the prompts are written for.
