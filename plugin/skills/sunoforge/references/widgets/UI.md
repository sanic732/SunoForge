# SunoForge UI — how a screen is drawn

One page for the model that draws SunoForge's screens. What to show is in 01_ENTRY §4 and 03_SCREENS §2 MENU UI; this page
says which file draws it, in which language, and what to fill. The rules live in 03_SCREENS; where the
two differ, 03_SCREENS wins.

## 1. Which file

| Screen | File | What you fill |
|---|---|---|
| The main screen: the first answer, `menu`, a bare call. Sections open in place, the mode switch works without the chat; codes, `[A]`, `new` and the field go to the chat (`[15]` → `hub.html`) | `main.html` | `data-mcp`, `data-mode`, `data-pl`, `data-p`, `data-first`, `data-ask` |
| The older menu with the language picker — only on `menu full`; a section has no memo — it comes with the blank as text | `menu.html` | `data-mcp`, `data-screen` ("main" or an entry number), `data-mode`, `data-p`, `data-pl`, `data-l`; `data-first`, `data-ask`: "1" in the cases the header names |
| One section of the menu (2–9, 11–14): a typed number, `menu N`; the main screen is never printed twice in a row | `section.html` | keep the ONE `<b>` of that section; `data-n`, `data-mode`, `data-mcp`, `data-pl` |
| The voice catalogue `5a` | `voices.html` | `data-mine` |
| [15] My Suno, the first screen: the numbers as its header, then the codes in groups; not connected = one screen | `hub.html` | `data-mcp`, `data-st`, `data-mode`, `data-last` |
| [15] Suno panel: a filtered list, a song's actions, mix two, playlists / workspaces (PICK), price card, stems choice (`13a #id8`) and the stems by take, MIDI (`S6`) and its blank, publish card (`S15 #id8 public`) | `mcp.html` | as its header comment says; `data-lid` beside `data-list` = the first 8 characters of the playlist's or workspace's id |
| The take card — after EVERY spend | `take.html` | `data-title`, `data-sub`, `data-wait`, one `<b>` per take |
| S1 My songs: songs only (stems by title suffix go into `data-stems` of their song), 10 rows, no filter; one song picked from a text table (`data-open="1"`, its sheet opens); a song to choose for a bare `12b` `12c` `13a` `S4` (`data-pick` = the code) | `songs.html` | one `<b>` per song (`data-k` = the English kind), `data-open`, `data-more`, `data-pick` |
| The song card: a song opened, `S1 #id8 lyrics` | `song.html` | the root's `data-*` and three textarea slots (style, neg, lyrics) |
| The tail that ends every answer in view W that draws no screen of ours — catalogues, blanks, confirmations, `S11` (the numbers as text above it): next steps, Menu, view pills. Not beside a card waiting for its yes; under a blank its steps are neighbour codes. The rule stands in SKILL.md | `next.html` | `data-b` (at most 4 steps), optional `data-st` |
| `2g` Suno's three sliders; also under the blueprint of a picked recipe, preset or Wheel genre | `sliders.html` | `data-w`, `data-s`, `data-v` (empty = auto), optional `data-b` (at most 3 steps) |
| `9e` the Genre Wheel: it spins in place; 26 families as buttons | `wheel.html` | nothing |
| Edit a take `12c` | `edit.html` | `data-n`, `data-id`, `data-title`, `data-inst` |
| `S12` Create and the song editor | `editor.html` | `{{SONG}}` (JSON; `cm`, `ws` = Custom Models and workspaces as [id, name]), `{{MODE}}` |

`main.html` and `menu.html` navigate by themselves: a tap on an entry opens its submenu inside the widget, with no message and no
wait; "Blank and example" sends the entry number (then answer with the entry's blank of 24_BLANKS as text and
`next.html`; the menu is not printed again). A sub-entry and a setting send their code; `5a` sends
"5a" and is answered with `voices.html` (read the library's `## ` lines first for `data-mine`).

Server text — song titles, styles, persona names — goes only into the attributes or the textarea slots the header names, escaped
(& < > " ' as entities), never into the script. The compact screens (menu, voices, take, songs, song, edit, next, sliders, wheel) keep their
labels in the script's dictionaries and their data in attributes: you print the template and change only the
attributes and slots.

## 2. Which language

The screen's language is OUTPUT_LANG (02_PROTOCOLS §9). Ready translated copies: `widgets/<lang>/<file>` for
**ru** and **uk** (Russian, Ukrainian); English is
`widgets/<file>`.
- A copy exists → take it as it is and fill the attributes or slots. Translate nothing: every label, the
  script dictionaries included, is already in that language. Text you write into a slot (a status, a title,
  the credit line) is in that language too.
- No copy (any other language) → the English template; translate its visible labels and the values of its
  script dictionaries, as its header says. Inside a dictionary value write the typographic apostrophe ’
  (l’idée, dell’idea), never the straight one: a straight apostrophe ends the string and the screen stays
  empty. Codes, numbers and the keys of a dictionary stay as they are. A screen that will not draw → view B
  in that language.
- The view pills are translated (`W screen · T text · B questions · A remote`, the letters stay); they send `w`, `t`, `b`, `a`,
  commands in every language. "← Menu" stands before them and sends `menu · Menu`. They and the highlighted button carry inline styles: the desktop host restyles `<button>`.

## 3. Speed

The chat waits while the model prints the widget — the whole fragment, every time, at about 250–340
characters a second [first-hand, 2026-11-05]. Keep it short:
- Read a template whole with the Read tool (or in one output without the header comment, e.g. `print(s[s.index('-->')+3:])`), never through `cat` or truncated output; if output is cut off, read the rest first and never complete a cut-off template from memory.
- Print the template as it is: no re-indenting, the header comment stripped, no extra screens.
- A bare "SunoForge", "menu" or "start": read this page and `widgets/<lang>/main.html`, draw at once; the
  reference files are read at the first task, not before the menu.
- One widget per answer; text under it carries only what a button cannot.
- An answer that calls tools says one line first. Before `editor.html` that line says that the form takes 2–3 minutes to
  draw and that the change can be said in words instead. After every spend: one line, then `take.html`, also when
  the wait has not finished (`data-wait="1"`).
- My songs (S1): one library-list call of 50, stems left out by title suffix, 10 songs in `songs.html`; "50 as a list" is a text table, never a widget; no "Sounds" view.

| Screen (English copy, header stripped; measured 2026-12-24) | Characters printed | Wait at 250–340/s |
|---|---|---|
| `main.html`, every section inside | ≈7.7k | 23–31 s |
| `menu.html`, every submenu inside (`menu full`) | ≈14.7k | 43–59 s |
| `section.html`, one section | ≈2.4k | 7–10 s |
| `take.html`, two takes | ≈5.4k | 16–22 s |
| `songs.html`, ten rows | ≈8.5k | 25–34 s |
| `song.html`, without the song's own text | ≈6.7k | 20–27 s |
| `edit.html` | ≈7.6k | 22–30 s |
| `voices.html` | ≈4.7k | 14–19 s |
| `hub.html`, the Suno panel's first screen | ≈7.1k | 21–28 s |
| `next.html`, three steps | ≈1.7k | 5–7 s |
| `sliders.html` | ≈3.6k | 10–14 s |
| `wheel.html` | ≈3.9k | 11–16 s |
| `mcp.html`, the whole template (one screen is kept: less) | ≈29.1k | 85–116 s |
| `editor.html` | ≈48.4k | 142–194 s |

The Russian and Ukrainian copies print at most about 1.5 % more; a language translated as it is printed, up to about 4 % more.

## 4. No external files

Nothing in a SunoForge widget loads a script, a style, a font or an image from the network: the plugin
promises no network requests (README, PRIVACY).
