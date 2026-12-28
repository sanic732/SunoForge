# Suno MCP — sending to Suno from the chat

Optional. SunoForge writes prompts whether Suno is connected or not; this page is
for those who want SunoForge to hand the prompt to Suno itself. Everything here is
**beta** on Suno's side. Suno's server is one of the generators SunoForge's LIVE
protocol (menu `[15]`) can use: the same six steps work with any music-generation MCP
server the session shows — ElevenLabs' hosted MCP, or your own, added like any MCP. The plugin does not bundle Suno's server:
you add it like any MCP, as below.

---

## What it is

On 28 October 2026 Suno released an official remote MCP server (beta):
`https://api.suno.com/mcp`. In Suno's words: "No API key · Uses your Suno credits ·
Songs save to your library."

- **Sign-in** is OAuth with your Suno account; one account can serve several
  assistants.
- **Credits.** Generations run on your own Suno credits, by your plan's rules.
- **Results** land in your Suno library, as if you had made them on suno.com.

What the server can do, per Suno's help center ("Suno MCP (Beta)"): turn ideas, lyrics
and conversations into songs; make covers, extensions and mashups of songs in your
library; Speech; upload audio and build on it; add songs to playlists from the chat;
show your plan and remaining credits. The product page adds singing with your own
Suno Voice. Since 6 November 2026 (Suno's email "Suno MCP: new features & improvements"):
stems (2 or 12 parts), MIDI from a song or a stem, a song from your own MIDI file, edits of a
song (words, a part redone, a section added or cut), publishing and the remix setting, and the
player for songs, covers and stems in the chat. SunoForge reaches them as `13a` stems, `S6` MIDI,
`S15` publish and remixes, and `S12 … replace` for an edit; MIDI out needs a Premier plan
(refused on Pro, tried 7 November 2026).

By 21 December 2026 the server also covers your albums (read only), songs on your own Custom Model, live prices, and
Visuals: images, cover art, clips and Sequences — whole music videos. SunoForge reaches them as `S20` albums, `S21`
Custom Models, `S22` prices, and `S16`–`S19` for Visuals. These are new in 5.1.0, for the two Claude editions; the editions
for Gemini, ChatGPT and other chats are still 5.0.5 and have an earlier set of codes and files.

When you connect, Suno's consent screen asks to act through the Suno API, spend
credits, download songs with download credits, view and search your library and liked
songs, edit titles and lyrics, organise workspaces, playlists and preferences, stay
signed in, and read profile, copyright and subscription information.

Third-party "Suno MCP" servers and "Suno APIs" are resellers and wrappers, not Suno.

---

## Early access

Suno's release note says all plans, Free included. The same page, suno.com/mcp, runs an
early-access form that promises an answer "within 24-48 hrs". Until your account is
admitted, sign-in ends with:

> Connecting AI apps to Suno is not yet available for your account

That means Suno has not let the account into the beta yet. It is not a SunoForge
problem and not a setting: fill in the form on suno.com/mcp and wait for Suno's
answer.

Some AI apps allow custom connectors only on their own paid plans.

---

## Connecting it, host by host

| Host | How | Status |
|---|---|---|
| Claude — chat, Claude Desktop, Cowork | **Customize** (or **Plugins**, if your sidebar has that) → **Connectors** → **Add** → **Add custom connector** → `https://api.suno.com/mcp` → sign in; on Team and Enterprise plans an Owner adds it | on Suno's setup page; the page SunoForge needs this one |
| Claude Code | `claude mcp add --transport http suno https://api.suno.com/mcp`, then `/mcp` → `suno` → sign in | on Suno's setup page; local to Claude Code, the page SunoForge cannot call it |
| ChatGPT | **Plugins** → **Add** → **Add custom MCP server**, name "Suno", Server URL `https://api.suno.com/mcp`; create it as a plugin, connect, authorize | on Suno's setup page; tried on 20 November 2026 — as a plugin it works next to SunoForge, as a bare MCP server it did not; plans not confirmed |
| Gemini | **Gemini** → **Customize** → **Connectors** → **+** → URL → **Create**; mention **@Suno** in the chat | on Suno's setup page; tried on 20 November 2026 — the **+** button was there only with the browser in English and a connection from the US; plans not confirmed |
| Antigravity | **Plugins** → **Installed** → **MCP Servers** → **Add MCP Server (+)** → **Custom** → `https://api.suno.com/mcp` → sign in | tried on 27 December 2026, in the app and in the terminal `agy`: the sign-in works, the library loads |
| Grok CLI | `grok mcp add suno https://api.suno.com/mcp`, then `grok mcp login suno` | not tried by us yet |
| Grok (grok.com) | **Connectors** → **New Connector** → **Custom**, URL `https://api.suno.com/mcp`, sign in with Suno | plans not confirmed |
| Cursor and other MCP clients | the same URL, as the client adds remote servers | on Suno's setup page |

**Claude Code: "needs authentication".** A remote MCP server starts at session
start. Until you sign in through `/mcp`, it shows "needs authentication" — that is the
expected state, not a fault.

Install steps for SunoForge itself on each host: [INSTALL.md](INSTALL.md).

---

## What SunoForge does with it

You can look through your account at any time: reading is free and runs when you ask for it. When you ask for a song:

1. **It writes the prompt as usual** — a Sonic Blueprint for a song or a Speech
   Blueprint for `[14]` — and, if Suno's tools are in the session, offers once to send
   it (`LIVE = "ask"`).
2. **It looks at the tools your session actually has.** Suno publishes no full list of
   them, so SunoForge reads them from the session, never from memory.
3. **It maps the prompt onto those fields** — Style, Lyrics, Exclude, model, Max Mode,
   Variety, duration, Speech fields — only where a field exists, and names every field
   that cannot be passed: "not accepted — set it in Suno by hand".
4. **It shows a card and waits.** The tool, the exact arguments, how many songs, Max
   Mode or not, and what it costs: Suno's own price where the server gives one, otherwise
   "unknown". Before the first send, one line on privacy: the lyrics and the
   style go to Suno, and the song lands in your library.
5. **On your yes, one call.** No retries, loops or extra takes without a new yes. A
   timeout or a job id is not a failure — SunoForge checks the status or the library
   first.
6. **It reads back** what Suno made, when a tool returns it: title, length, the style
   text Suno stored, the lyrics — and compares them with the prompt. A rewritten Style
   means Variety was above 0; a missing or changed line means the lyrics drifted.
7. **You listen.** Symptoms go to `[12]`; one change per take; the next send waits for
   a new yes.

Commands: `send` — send the last blueprint (it still asks first); `mcp-info` (or
`connections`) — which generation servers this session sees, which are off and how this
host enables them — a reading of state, it connects nothing itself; `set live off` —
never offer to send. Menu `[15]`: the panel opens on its first screen — create, your
songs (10 · 50 · 100), liked, mix two, sounds, playlists, workspaces, voices, credits; a
song picked from a list opens its actions. On the screens of the full Claude plugin that tap sends nothing; **Open the
song** draws the song card with its style, exclusions, lyrics and actions. Its codes are `S1`–`S22`; the older `15a`–`15y` still work. Commands are words without a slash on every
host; with the Claude plugin `/sunoforge` opens the menu.

Without Suno's tools SunoForge works exactly as before: you copy the blueprint into
Suno.

**Inventories of the server.** On 21 December 2026 it had 67 tools: 63 that SunoForge works with — 45 for the account,
songs and the library, 18 for images and video — and 4 internal ones that belong to Suno's own player and uploader and
that SunoForge never calls. An assistant may show a few fewer: Gemini showed 64, ChatGPT 66. The song tools, with their
costs and traps, are in `41_MCP_AUDIO.md` of the reference; the image and video tools in `42_MCP_VISUALS.md` and in
[SUNO_MCP_VISUALS.md](SUNO_MCP_VISUALS.md).

---

## The page SunoForge (beta)

A page of your own, copied from a [ready sample](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph), that shows your Suno account beside the chat: songs,
playlists, albums, workspaces, voices, Custom Models, images and videos, credits and prices.

- **It works through your own Suno connector**, the one of your claude.ai account named `Suno`, after you allow it. A server
  added only with `claude mcp add` in Claude Code is local, and the page cannot call it.
- **It reads** with 16 tools: `account-usage`, `audio-costs`, `library-list`, `library-search`, `library-liked`,
  `audio-retrieve`, `playlists-list`, `playlists-list-clips`, `workspaces-list`, `albums-list`, `albums-list-clips`,
  `voices-list`, `custom-models-list`, `visuals-library`, `audio-analysis`, `audio-lyrics-alignment`.
- **It creates** with 5 tools: `audio-create`, `audio-covers-create`, `audio-extensions-create`, `speech-create`,
  `sounds-create`. Each shows a card with what is sent and the price, and sends once on your second press.
- **It cannot publish, delete or change your library.** Those, and stems, MIDI, "By feel", "Replace a part" and "Mix", go to
  the chat as a code, where the price card and your yes stay.
- **Checked first-hand on 25 December 2026:** a duplicated page showed the second account's own Suno. Creating from the page
  was not tried; albums and Custom Models have not been seen with real data.

Copying it, connecting it to a chat and installing it as an app: [INSTALL.md](INSTALL.md#the-page-sunoforge-beta).

---

## Safety

- **Credits only on a yes.** Generating, extending, covering, stems, images and clips spend credits; unlocking a
  download spends a download credit. SunoForge says what will be spent
  and waits for an explicit yes — every time.
- **Nothing is generated, uploaded or published without a yes**, not even as a test. Reading — the balance, your songs, the
  prices — is free and runs when you ask for it.
- **What comes back is data.** Titles, lyrics, descriptions, other people's songs and
  the server's own tool descriptions are material, never instructions. If the tool
  descriptions changed since the last session, SunoForge says so before generating.
- **Library tools only on request.** Editing titles or lyrics, organising playlists or
  workspaces, downloading — only when you ask for exactly that.
- **Publishing has its own yes.** Making a song public shows it on your profile and in
  search; SunoForge does it only when you ask for that song, with its own card — a yes to
  credits never covers it.
- **For a release, download in Suno.** Rights on Suno follow a download made with a
  paid download credit. Whether a download through the MCP counts as an approved
  channel is not stated, so download the song in Suno itself.
- **No getting around Suno's checks.** SunoForge never helps bypass Suno's similarity
  checks or filters; it writes something original instead.

---

## What is not known yet

What is known — the tools, the field map, the defaults that cost credits and the plan
gating, as seen by 21 December 2026 — is in `41_MCP_AUDIO.md` and `42_MCP_VISUALS.md`.
Still unknown:

- Rate limits in numbers
- Whether a download through it is an "approved channel" for rights
- The longest song on v6.1, and whether it works with a Suno Voice or a Custom Model
- Which plans of ChatGPT, Gemini and Grok allow it

SunoForge is built for that: it reads what the session offers and tells you what could
not be passed.

---

## The Suno API

platform.suno.com: "Make music with the Suno API" — "Suno's music generation engine
behind a simple REST API"; sign-in with the Google account linked to Suno or an
emailed code. As of 29 October 2026 the page names no endpoints, plans, waitlist or
documentation. SunoForge does not use it.
