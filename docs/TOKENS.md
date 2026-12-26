# How many tokens SunoForge takes

Measured 24 December 2026 on release 5.1.0, encoding `o200k_base`. The editions for Gemini, ChatGPT and other chats are at
5.0.5 for now; their figures were measured on 21 November 2026.

**Claude counts more.** On an earlier release Claude's own tokenizer gave about 1.45 times the `o200k` figure for these
files. By that ratio the 29 reference modules of the full plugin come to about 310 000 Claude tokens: more
than a 200K window holds together with a conversation. That is why SunoForge reads only the modules a task needs. The
start of a task — `SKILL.md`, the entry and the route map — is 22 925 tokens in `o200k`. `set load full` reads
everything and is meant for larger windows.

## Claude plugin — the 29 reference modules

| Module | KB | `o200k` |
|---|---:|---:|
| `00_INDEX.md` | 17.1 | 6 302 |
| `01_ENTRY.md` | 38.7 | 10 948 |
| `02_PROTOCOLS.md` | 27.1 | 7 209 |
| `03_SCREENS.md` | 27.6 | 7 586 |
| `10_STYLE.md` | 31.2 | 7 851 |
| `11_VOICES.md` | 17.2 | 4 214 |
| `12_LYRICS.md` | 36.8 | 9 600 |
| `13_DIAGNOSE.md` | 20.2 | 5 397 |
| `14_REPAIR.md` | 30.3 | 7 706 |
| `19_WHY.md` | 35.3 | 8 227 |
| `20_VOCAB.md` | 29.5 | 6 756 |
| `21_INSTRUMENTS.md` | 16.0 | 3 899 |
| `22_GENRES.md` | 33.5 | 9 077 |
| `23_PRESETS.md` | 21.4 | 5 572 |
| `24_BLANKS.md` | 37.3 | 11 888 |
| `25_WHEEL_ATLAS.md` | 37.8 | 10 978 |
| `26_WHEEL_WORLD.md` | 30.9 | 9 646 |
| `30_SUNO_CORE.md` | 33.9 | 9 095 |
| `31_SUNO_STUDIO.md` | 39.0 | 10 369 |
| `40_MCP_BLANKS.md` | 13.8 | 4 430 |
| `41_MCP_AUDIO.md` | 21.3 | 6 086 |
| `42_MCP_VISUALS.md` | 9.6 | 2 814 |
| `43_MCP_RECOVERY.md` | 12.4 | 3 446 |
| `44_MCP_SONGS.md` | 27.8 | 7 686 |
| `50_GOOGLE_LYRIA.md` | 38.7 | 10 632 |
| `51_ELEVEN_COMPARE.md` | 30.0 | 7 881 |
| `60_POSTPROD.md` | 27.9 | 6 672 |
| `61_LEGAL.md` | 32.4 | 8 003 |
| `commands.md` | 13.0 | 3 525 |
| **Total** | **788** | **213 495** |

`SKILL.md` adds 5 675. No module is over 40 KB, so any of them can be read whole.

## The editions

For 5.1.0, every Markdown file in the built package; for 5.0.5, every text file in it.

| Edition | Version | Files | KB | `o200k` |
|---|---|---:|---:|---:|
| Claude plugin, full (without the screens) | 5.1.0 | 33 | 828 | 224 637 |
| Claude plugin, text edition for the directory | 5.1.0 | 27 | 482 | 137 185 |
| Gemini skill | 5.0.5 | 27 | 727.8 | 192 292 |
| ChatGPT plugin (its skill folder) | 5.0.5 | 27 | 717.9 | 190 422 |
| Prompt with RAG markup (file edition) | 5.0.5 | 20 | 769.8 | 205 302 |

The 5.0.5 editions file by file: [TOKENS.md of 5.0.5](https://github.com/sanic732/SunoForge/blob/v5.0.5/docs/TOKENS.md).

## The screens

Only the full Claude plugin has these ready screens. A screen costs output, not input: the model prints it whole each time, at about
250–340 characters a second.

| Screen | Characters | Seconds |
|---|---:|---:|
| main menu | 14 700 | 43–59 |
| one section of the menu, by a typed number | 2 400 | 7–10 |
| My Suno, first screen | 7 100 | 21–28 |
| My Suno with lists, the whole template | 29 100 | 85–116 |
| song list, ten rows | 8 500 | 25–34 |
| song card, without the song's own text | 6 700 | 20–27 |
| take card, two takes | 5 400 | 16–22 |
| edit of a take | 7 600 | 22–30 |
| `sliders`, the three sliders | 3 600 | 11–14 |
| `wheel`, the Genre Wheel | 3 900 | 11–16 |
| song editor | 48 400 | 142–194 |
| voices | 4 700 | 14–19 |
| small screen under an answer, three steps | 1 700 | 5–7 |

The English copies, rounded to a hundred characters. Of the template with lists one screen is printed at a time, so less than
the figure.

View `t` answers in text and skips the screens.

The page of view A costs no output tokens: you copy a ready one instead of having the model print or publish it. A press on
it that goes to the chat is a message like any other.

## How it was measured

Each file was read whole and counted with the `tiktoken` library. The numbers change with every release; the ratio for
Claude is an estimate from one file and was not measured again for 5.1.0.
