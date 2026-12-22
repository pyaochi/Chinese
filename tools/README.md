# Optional maintenance tools

All generated files needed to run the site are committed alongside the site. Skip these tools for normal use or GitHub Pages deployment.

The scripts use paths relative to this repository. The default source cache is `tools/.sources/`, excluded from Git. Set `MANDARIN_SOURCES` to an absolute directory to use a different cache. Keep source archives, cookies and environment files private.

Use a virtual environment with `pip install -r tools/requirements.txt` for the image and workbook tools. Run scripts from the repository root with `python tools/<name>.py`. They can overwrite generated files; review changes and run `python tests/validate.py --browser` afterward.

| Script | Inputs and outputs |
| --- | --- |
| `paint.py` | Uses Pillow and NumPy to regenerate the three WebP illustrations. |
| `reference_check.py` | Uses `curl` to read public NAER tables into the cache. Reuses cached `mandarin-hanzi.json`, `mandarin-grammar.json` and `mandarin-TBCL_table_2026.json`. |
| `glossary.py` | Reads `mandarin-8000.zip` (archived TOCFL workbook) and `mandarin-dict.gz` (CC-CEDICT UTF-8 export), then writes `starter-glossary.json` in the cache. |
| `build_reference.py` | Run after the two preceding tools. Also requires the Make Me a Hanzi `graphics.txt` export saved as `garden-base.txt` in the cache. Combines it with `additional_terms.txt` and writes `data/reference/`. |
| `audio.py` | Extracts course text, reuses existing clip IDs, creates missing MP3 files and updates `data/audio/clips.js`. Missing clips require an external speech service. |
| `sound_bank.py` | Requires the `master` archive of `davinfifield/mp3-chinese-pinyin-sound` saved as `mandarin-sounds.zip`. Extracts selected recordings, prepares missing supplemental speech and writes `data/audio/syllables.js`. Some one-character dictionary fields contain multiple pronunciations; the pad falls back to the primary character reading when a combined value has no recording. |

See [asset sources](../docs/ASSETS.md) before downloading or redistributing source data. The speech scripts send course text to an external service only when explicitly run. They are not used by the tests or deployment. Source sites, formats and licensing terms may change.
