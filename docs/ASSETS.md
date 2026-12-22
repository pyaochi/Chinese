# Asset sources and publication review

The following notices apply to individual components. No project-wide license has been selected for the original code, artwork or lessons.

| Component | Origin and terms |
| --- | --- |
| `assets/fonts/brush.ttf` | [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng), SIL Open Font License 1.1. [License](../licenses/ma-shan-zheng.txt). |
| `assets/fonts/sans.ttf` | [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans), SIL Open Font License 1.1. [License](../licenses/dm-sans.txt). |
| `assets/images/` | Original SVG illustrations and generated landscape, plum and mountain art. The WebP generator is [paint.py](../tools/paint.py). |
| `data/reference/strokes.js` | Selected outlines and centerlines from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), derived from Arphic fonts, © 1999 Arphic Technology Co., Ltd. Modified 2026-12-22: selected data and assembled 嚐、痠、徬、譁、礪、齣 from component paths. The modified data is available under the [Arphic Public License](../licenses/ARPHICPL.TXT), without warranty. [Transformation script](../tools/build_reference.py). |
| `data/reference/characters.js`, `data/reference/glossary.js` | Selected, shortened and supplemented definitions from [CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict), published by MDBG, with contributions from the CC-CEDICT community. The adapted dictionary data is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). |
| `assets/audio/syllables/` | 1,088 recordings from [davinfifield/mp3-chinese-pinyin-sound](https://github.com/davinfifield/mp3-chinese-pinyin-sound), [Unlicense](../licenses/syllables.txt), plus 25 supplemental synthesized files described below. |

## Before public distribution

- The 368 files under `assets/audio/lessons/` and the 25 entries in `supplement` in [sound_bank.py](../tools/sound_bank.py) were synthesized via the Google Translate speech endpoint. The upstream syllable archive's Unlicense does not cover them. Confirm permission for public redistribution or replace them with recordings you may distribute. Preserve MP3 filenames so the indexes continue to work.
- The workbook and checklist incorporate written forms, groupings and pattern labels from the [archived TOCFL vocabulary reference](https://tocfl.edu.tw/tocfl/index.php/exam/download) and [NAER TBCL tables](https://bcoct.naer.edu.tw/MTSS/). Check the providers' current terms for your intended publication. Dictionary attribution alone does not establish permission for other source materials.
- The repository includes the license notices supplied for fonts, stroke data and the upstream syllable archive. Keep those files and the data attributions when sharing. External exam and study links are references, with no provider endorsement implied.
