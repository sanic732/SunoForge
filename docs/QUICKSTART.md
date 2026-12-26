# Quick start — from nothing, in ten minutes

> **Packages.** Version 5.1.0 is out for Claude: the full plugin on the
> [5.1.0 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.1.0)
> (`SunoForge_v5.1.0_Claude_Plugin_Full.zip`) and its shorter text edition in the folder `catalog/` of this repository. The Gemini skill
> (`SunoForge_v5.0.5_Skill_for_Gemini.zip`), the ChatGPT plugin (`SunoForge_v5.0.5_Plugin_for_ChatGPT.zip`) and the prompt archive
> with RAG markup (`SunoForge_v5.0.5_Prompt_RAG.zip`: Markdown files for a notebook, a Project or any chat that takes attachments)
> are at 5.0.5 for now, on the [5.0.5 release page](https://github.com/sanic732/SunoForge/releases/tag/v5.0.5), and
> do not have what is new in 5.1.0. Their 5.1.0 builds come later.

For people who have never used a music generator. If you have, what changed from version to version is in
[CHANGELOG.md](CHANGELOG.md).

---

## What this actually is

At heart SunoForge is a body of text you hand to a chat
assistant, after which it works as a music producer: you describe an idea in
plain words, it returns a finished prompt to paste into Suno or another
generator. The full Claude plugin adds screens with buttons, and a page of your own can show your Suno account.

Why the middle layer? Because music generators respond less to *what* you say
than to *how* you say it. "A sad song with a guitar" and "late-1960s Laurel
Canyon folk, bittersweet and unhurried, fingerpicked nylon-string guitar, a
female alto with no polish on it" produce different records. SunoForge writes
the second one for you.

---

## Step 1. Pick an assistant

Anything with a long context window (200K tokens or more): **Claude**, **Gemini**,
**ChatGPT**, or another chat that takes files, **Grok** among them.

The shortest path is the **ready-made Gem**, where everything is preloaded:
[SunoForge Gem](https://gemini.google.com/gem/17bBfa7ucT2IjbKVLxPjz7NRuy8LSixdE?usp=sharing).
That lets you skip steps 2 and 3. The Gem is refreshed separately from the release.

## Step 2. Install it

Every host, step by step, is in [INSTALL.md](INSTALL.md). In short:

- **Claude** — the plugin: **Customize → Plugins → Add → Add marketplace** → `sanic732/SunoForge`, or the file
  `SunoForge_v5.1.0_Claude_Plugin_Full.zip` (**Add → Upload plugin**). If your sidebar shows **Plugins** and no **Customize**, start
  there. Details in [CLAUDE.md](CLAUDE.md).
- **Gemini** — the skill, `SunoForge_v5.0.5_Skill_for_Gemini.zip` (version 5.0.5): unpack it and upload the folder `sunoforge` on the Skills page.
  Details in [GEMINI.md](GEMINI.md).
- **ChatGPT** — the plugin, `SunoForge_v5.0.5_Plugin_for_ChatGPT.zip` (version 5.0.5): Plugins → Add → Upload plugin archive
  ([INSTALL.md](INSTALL.md)).
- **A Gemini notebook, NotebookLM, grok.com, any other chat** — the Markdown files of
  `SunoForge_v5.0.5_Prompt_RAG.zip` (version 5.0.5): as a notebook's sources, in a project or attached to the chat,
  `_preloader.md` first; then type `SunoForge`.
- **If you cannot attach files** — paste the contents as the first message,
  starting with `_preloader.md`, which is the entry point.

## Step 3. Language

Nothing to set: SunoForge answers, menu included, in the language you write in. To
pin one language, type `set lang en` or `set lang ru`; `set lang auto` goes back.

The prompts themselves stay English regardless — the generators understand it
best.

## Step 4. Type "SunoForge"

```
SunoForge
```

A fifteen-entry menu appears: a screen with buttons in Claude where the app can draw one, text elsewhere.
You do not need to read all of it. The word `compact` shows the short menu, `menu` the
whole one again.

A tap on a button is confirmed in the app: on a phone Claude asks to allow the message, on a computer it fills the
message box and you press Send. The answer comes at the bottom of the chat, and in the screen view it ends with the next steps
and Menu.

## Step 5. Just describe what you want

Naming a menu number is optional.

```
A calm song about leaving home. Female voice, guitar.
```

You get two variants back, each as ready blocks:

- **Style** — paste into the "Style of Music" field
- **Lyrics** — paste into the lyrics field
- **Exclude** — into "Exclude Styles", when it is needed

Copy, paste, generate.

---

## More in the menu: [14], [15]

**`[14] SPEECH` — a voice-over with its own music.** Suno Speech (beta) makes a
spoken piece and its soundtrack in one take: a bedtime story over soft piano, an
intro for a podcast, a toast. Ask for it in plain words — "read this text over quiet
piano" — and you get a **Speech Blueprint** with two blocks:

- **Script** — the exact words, written for the ear; paste into the Script field
  (Advanced mode)
- **Tone** — who speaks and how, and the music beneath; paste into the Tone field

Which languages Speech supports is not published — try a short take first.

**`[15] MY SUNO` — your songs from the chat.** If your assistant shows a
music-generation MCP server that you added — Suno's own (beta), ElevenLabs' hosted MCP or your own —
SunoForge can send the prompt for you and work with your songs there. Looking through them is free and runs when you ask. Before it
spends credits, uploads a file or makes a song public, a card shows what will be sent and what it costs, and SunoForge waits for your yes. The song
lands where that service keeps it — on Suno, in your library. With Suno it also reaches your albums, your Custom
Models, and images and clips for a song.

- `send` — send the last prompt (it still asks first)
- `mcp-info` — connections: which generation servers your assistant sees, which are off
  and how to enable them; it connects nothing itself

**The page SunoForge (beta).** Open the [ready sample](https://claude.ai/artifact/JSLHxxEQCLg5qH9hahstph), press **Duplicate**, allow your copy to use Suno,
and with the Claude plugin type `a`: the page stands beside the chat, and a press there is answered in it. It needs Suno
as a connector of claude.ai ([INSTALL.md](INSTALL.md#the-page-sunoforge-beta)).

Without a server nothing changes: you copy the prompt as before. Setting up Suno's:
[SUNO_MCP.md](SUNO_MCP.md). Suno lets accounts into this beta through an early-access
form on suno.com/mcp.

**A melody of your own.** With Suno connected, `S6` in My Suno makes a song from your own MIDI file, and `S7` uploads a
recording, a hummed line too, for a cover or an extension built on it.

**The first run.** After the menu SunoForge asks one question, once: which generators you
use. The menu always shows every entry. `config` asks again and also sets the view and
prices on the card. `save` keeps a Style or a persona you liked; `library` lists them and
`library <name>` puts one into the next prompt.

**Sliders and the Genre Wheel.** In the screens of the full Claude plugin `2g` opens Weirdness, Style influence and
Variety as sliders that move; they also come under a recipe you picked. `9e` opens the Genre Wheel: spin it and it lands on one
of Suno's 939 genres, or open one of the 26 families.

**Building.** `[2]` By hand, `[5b]` custom persona, `[9]` recipes and `[14]` Speech open
a form — a screen with the full Claude plugin where the app can draw it, questions or a numbered
text elsewhere: one choice per field, **Build** sends them, the result is a blueprint.
Any result can be kept with `save`.

Commands are words without a slash: `send`, `mcp-info`, `config`, `menu`, `self-check`; with the Claude
plugin `/sunoforge` opens the menu. The line at the foot of every answer switches the view:
T text and B questions with options; in Claude also W, screens with buttons, where a chat starts if the app can
draw them; and `a` opens A, the page SunoForge.

---

## Reading the output

Every claim about how a generator behaves is marked in SunoForge's files with where it comes from:

- `[OFFICIAL]` — stated in the platform's own documentation. Trust it.
- `[COMMUNITY]` — independent testing and guides. Usually right, not guaranteed.
- `[UNVERIFIED]` — widely repeated, no primary source. May do nothing at all.

This is not decoration. In previous versions of this system several "rules"
turned out to be inventions that everyone had been copying from each other.

The marks are hidden in answers by default, and what is untested is said in words. `confidence on` shows them,
`confidence off` hides them again.

---

## Five things that immediately improve results

**1. Don't name a genre — name an era and a place.**
"Rock" is a category holding decades of records that sound nothing alike.
"Mid-90s Seattle grunge" is a specific record with a specific sound.

**2. Always state the singer's gender.**
Without it the voice changes between takes, and you cannot tell what your edit
actually did.

**3. Don't write "no".**
"No male vocals" works badly and sometimes produces the opposite: to exclude a
concept the model has to represent it first. Write what you want instead:
"female voice, breathy, close-miked".

**4. Change one thing at a time.**
Change five and you will not know which one worked. That is how superstitions
get made.

**5. Generate several times.**
Every label is a hint, not a command. Some will not land. That is normal — take
three shots and pick.

---

## When something goes wrong

| Symptom | What to do |
|---|---|
| Boring, characterless | Add an era and place; replace "guitar" with how it sounds |
| Wrong vocal gender | Remove every negative, state the voice you want directly |
| Muddy pile of instruments | Keep two or three; the genre implies the rest |
| It sings my instructions | You wrote them in round brackets. Round brackets are sung |
| Structure is wrong | Labels are hints. Regenerate |
| An old prompt behaves oddly | Type `audit` and paste the prompt |
| "Not yet available for your account" when connecting Suno | Suno has not admitted your account to the MCP beta yet — the form is on suno.com/mcp |
| A menu entry is missing | The menu is always whole since 5.0: update the plugin or the files |
| Not sure which version is installed | Type `self-check` |

The full version is `13_DIAGNOSE.md` (`CORE_03_DIAGNOSE.md` in the 5.0.5 editions), which is also menu entry `[12]`.

---

## Where to go next

- `why <topic>` — why a rule is shaped that way
- `free` — what you can do without paying
- `compare` — which platform fits the task
- `legal` — whether you can publish and monetise this

One thing worth knowing **before** you publish anything: free plans generally do
**not** grant commercial rights, and each platform settles it its own way. On Suno a
song made without a subscription can become commercial later — by downloading it
with a paid download credit. On ElevenMusic the Free plan allows no downloads at all.
If a track might ever be used for work, check `legal` first.
