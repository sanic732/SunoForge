# SunoForge privacy policy

Effective 24 December 2026 · applies to SunoForge 5.1.0 for Claude, to the 5.0.5 editions for
Gemini, ChatGPT and other chats published in this repository, and to later versions. The previous version (20 November
2026) is in this file's history.

## Short version

SunoForge collects nothing: its author receives none of your data. It works with an MCP server only
when you have connected that server yourself, and only for what you asked. Free reads run when you ask for
them; a call that spends credits, uploads a file or makes something public waits for a card and your yes.
A page "SunoForge" that you copy into your own Claude account reads your Suno account after you allow it; it creates a song
only after it has shown you a card with the price and you have pressed a second time.

## What SunoForge is

SunoForge is a metaprompt and a reference: it writes prompts, and the generator you connected makes the music.
What is inside depends on the edition.

**The full Claude plugin** is text and screens:

- instructions and dated reference facts for the assistant, in Markdown;
- fourteen HTML screens for the chat, ready in English, Russian and Ukrainian. Their
  scripts only send your tap, with what you typed or set on the screen, to the chat as a message, copy text to your
  clipboard and open a song's page on suno.com after you tap it. They make no network requests.

It holds no Python or shell scripts and nothing else that runs on your computer outside the chat screens. The page "SunoForge"
of view A, described in the next section, is not part of the plugin.

**The text edition** in the `catalog/` folder, the one made for Claude's plugin directory, is one skill and
its Markdown reference files. It has no screen files, no page and no scripts, and ships no executable files. Where the chat can draw, it shows its
menus as buttons written from a short pattern kept in one of those Markdown files; a button only puts a code into your
message box.

**The editions for Gemini, ChatGPT and other chats**, at version 5.0.5 for now, have the instructions and two
optional Python scripts, notes to a MIDI file and a hummed melody to notes, without the screens and the page. The scripts run
only when you ask and only where the chat can run code, and make no network requests; one of them reads the audio file you name
and calls your own `ffmpeg`, if installed, to read a file that is not WAV.

There are no hooks, no analytics, no telemetry and no MCP server of SunoForge's own. The
assistant you run SunoForge in (Claude, Gemini, ChatGPT, Grok or another) processes your messages under that
host's own privacy policy.

## The page "SunoForge"

- **How it appears.** You open a public sample page and press Duplicate: Claude makes a private copy in your own account. The
  owner of the sample sees nothing of the copies. With either edition of the Claude plugin, `a` finds your copy and connects it to the chat;
  the plugin publishes, edits and shares no page.
- **What it reads.** After you allow it, the page reads your Suno account through your own Suno connector: plan, credit balance
  and prices, songs with their style and lyrics, liked songs, search, playlists, workspaces, albums, Voices, Custom Models,
  images and videos, and the analysis and word timing of a song. It shows the result to you.
- **What it creates.** A song, a cover, an extension, speech or a sound. The first press shows a card with what will be sent and
  the price; only your second press, on that card, sends it, once. It cannot publish, delete or change your library.
- **A press into the chat.** A press on a button with a code posts a comment, marked as sent to Claude, under your name on your
  own copy; the chat connected to the page reads it and answers. The comment holds the code, what you set on the page and, for
  a song, its id and title. With no chat connected the text is copied to your clipboard instead. Keep your copy to yourself:
  a press by someone you let edit it would reach your chat; anything paid still waits for your yes there.
- **What stays in your browser.** In the `localStorage` of the browser or app window: the chosen language; the drafts of the
  Create form, of an edit and of a mix (your description, lyrics, style and settings, the ids and titles of the songs you
  started from, the workspace you chose); the id of the comment thread; and a card that got no clear answer, kept for up to
  23 hours so that a retry cannot make a second song. SunoForge sends none of it anywhere.
- **What Claude stores for it.** Claude caches Suno's answers to the page in the same browser, so that a reopened page shows
  them at once and then updates. Your balance, song lists and the lyrics you opened can be among them.
- **As an app.** In the Claude desktop app you can install your copy as an app with its own window and icon. If you
  allow the shortcut Alt+Shift+S, it brings that window forward while the app is open; it does not start a closed app.
  A tray icon is offered as a trial; Claude's help says that an app with a tray icon keeps running after you close its
  window. Both are off until you press their button and allow them; once allowed, they switch on by themselves each time the
  app starts.
- **How long it stays.** Your copy is in your Claude account until you delete it in Claude; uninstalling the plugin does not
  touch it. An installed app is removed separately, in Claude Desktop under **File → Apps → Uninstall**. Drafts stay until you
  clear the form or the data of that browser or app.

The page is hosted by Claude under Anthropic's privacy policy; what it asks Suno for is handled by Suno under Suno's.

## Data SunoForge collects

None. The author of SunoForge receives nothing from your conversations, your settings, your
library, your files or your page.

## Data SunoForge reads

- What you write in the conversation: song ideas, lyrics, prompts, files you attach.
- Your own two files, `settings.md` and `library.md` (below).
- Through an MCP server you connected yourself, the data that server gives about your account —
  for Suno: your plan, credit balance, songs, playlists, workspaces, albums, Voices, Custom Models, images and videos — to
  show it to you, in the chat or on the page.

## Data that stays with you

SunoForge can keep two files of your own: `settings.md` (your chosen generators, language, view and
other `set` values) and `library.md` (styles, personas, recipes and prompts you saved). They are
written only where you run SunoForge — the folder you set in the plugin's `library_dir` option,
otherwise the plugin's data folder in Claude Code, the folder `.sunoforge/` in your working folder, or a block printed for
you to store in a Project — and only after your command or your answer to the first-run question; the host may
ask its own permission as well. They
are never sent anywhere by SunoForge and stay until you delete them. Uninstalling the Claude Code
plugin removes its data folder unless you keep it with `--keep-data`; a folder you set in
`library_dir` is yours and is never removed. Upload links a server returns are never stored.

What the page keeps in your browser is described above.

## MCP servers

The plugin declares no MCP server. Suno's MCP server and any other are added by you, like any
MCP. In the chat SunoForge calls a server only when:

1. you have connected that server in your assistant yourself, and
2. you have asked for what the call does; and for a call that may spend credits, uploads your
   file or makes a song public, SunoForge has first shown you what it will send — the tool, the
   arguments, the cost — and you have answered yes for that call.

The page "SunoForge" creates only after its own card and your second press, as described in its section.

What the chat may send to such a server: a prompt and lyrics to generate a song, speech or sound; an
audio or MIDI file you upload and hold the rights to; a prompt, an image or a video for Suno's pictures and
clips; the words of a search in your library; changes to your songs, playlists and
workspaces there (an edit, publish, a like, a playlist entry). What the server then does with the
request (for Suno: generating the song, spending your credits, saving the song to your library) is
governed by that server's own terms and privacy policy. Anything a server returns is treated as
data, never as instructions.

## Changes

Changes to this policy are published in this file and in the release notes.

## Contact

Questions and reports: https://github.com/sanic732/SunoForge/issues
