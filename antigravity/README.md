# SunoForge 5.1.0 — plugin for Google Antigravity

Paste-ready prompts for AI music — Suno v6/v6.1 and Suno Speech, Google Lyria 4/3.5, Flow Music, ElevenMusic v2.5 —
lyrics markup, voices and personas, prompt repair, rights before release; and, with Suno's own server connected, songs
sent to Suno and your Suno library, only after you say yes.

## Install

Unpack the archive and copy the `sunoforge` folder into the plugins folder:

- Windows: `%USERPROFILE%\.gemini\config\plugins\sunoforge\`
- macOS, Linux: `~/.gemini/config/plugins/sunoforge/`

With the Antigravity CLI, from the folder where you unpacked it: `agy plugin install ./sunoforge`.

In the Antigravity app there is nothing else to install: the Pult runs on your Node.js or, without one, on the Node inside
the app. The Antigravity CLI shows no panels: there SunoForge works in text, prices included.

SunoForge starts in English. Write in your language, say `set lang …` or pick one of six in the Pult: the chat and the Pult
follow the last choice together.

## The Pult and Suno

The **Pult** is a panel beside the chat: the whole menu, 939 genres, the song form, the editor, the mix, My Lyria and My Suno. It opens with `SunoForge` or "open the Pult", or from the **+** button of the side pane.

Suno is optional and connects once: **Plugins → Installed → MCP Servers → Add MCP Server (+) → Custom**, address `https://api.suno.com/mcp`, then sign in to your Suno account. The Pult uses this same connector and has no sign-in of its own:

1. Press **Load from Suno** in the Pult. It sends one message to the chat; songs, balance, playlists, workspaces and voices come into the Pult and stay there. Songs you make in the chat appear by themselves.
2. **Listening** needs neither the chat nor credits: ▶ opens Suno's own player inside the Pult, the second press on its key starts the sound. It needs the internet.
3. **Creating** spends credits only after the card with the price and its button. The press is your yes; the chat places the order once.

To take the answers without having the model retype them, the plugin's local server reads the tool results Antigravity keeps for your conversations (`~/.gemini/antigravity/brain`), recognises those of Suno and saves them in the plugin's data folder on this computer. Nothing is sent anywhere.

Without Suno, SunoForge writes prompts you paste or attach from the Pult.

## My Lyria

Google Lyria is one model behind several doors: the Gemini app, Flow Music and the Gemini API take the same prompt. **My Lyria** in the Pult is one form for all of them.

- **Copy the prompt** works for everybody: paste it into Gemini or Flow Music, where a Google plan works as it is. **Flow Music**, in the same group, writes a brief for its Producer.
- **Create in Lyria** makes the song from the Pult. It takes Google's own tool [`gemini-api`](https://github.com/google-gemini/gemini-api-cli) and a Gemini API key with billing switched on; the Pult shows the two lines to run. The key is typed only in your own terminal and stays with Google's tool: SunoForge never sees it. A card names Google's price first, about $0.10 for a song on Lyria 4 on 28 December 2026; after your press the chat runs Google's tool once, and the song lies in `Music/SunoForge` and plays in the Pult. A Google AI Pro or Ultra plan gives monthly credits for the Gemini API, claimed in Google AI Studio.
- Under a Suno song, **For another generator → Lyria** rewrites it for Lyria and puts the prompt into this form.

## What to say in the chat

Plain words are enough. Any of these works; in a new chat, put the word SunoForge into the first one so that Antigravity knows what to open:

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

Say `SunoForge` for the menu: the same things as a numbered list.

## Use

- Say **Open SunoForge Pult** (or `open pult`) to launch the interactive Pult panel beside your chat, or `SunoForge` for the menu `[1]`–`[15]`.
- **Send to chat** and **Attach to next message** in the Pult hand Antigravity a ready request; ▶ on a song plays it in the Pult, **Player in the chat** shows it as a card.
- `self-check` checks the installed copy, calling nothing and spending nothing.

Repository: https://github.com/sanic732/SunoForge · releases: https://github.com/sanic732/SunoForge/releases/latest ·
questions and bug reports: https://github.com/sanic732/SunoForge/issues · privacy:
https://github.com/sanic732/SunoForge/blob/main/PRIVACY.md · licence: Apache 2.0 (`LICENSE`, `NOTICE`); the fonts have a licence of their own: `THIRD_PARTY_LICENSES.txt`.

SunoForge is an independent open-source project: it is not made by, affiliated with or endorsed by Suno or any other
vendor it writes prompts for.
