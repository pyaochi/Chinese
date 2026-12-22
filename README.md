# Mandarin Garden

A static Traditional Chinese study site with A1–C2 lessons, flashcards, spoken examples, a writing pad and unofficial TOCFL and HSKK practice. Start with **A1 → Pinyin & tones**.

## Open locally

Open `index.html` in a current browser, keeping `assets/` and `data/` beside it. No server, package install or build is required. The writing pad loads its larger stroke file the first time you open it.

Progress is stored in the browser. Moving from a local file to a published URL starts a separate progress history. Optional microphone recording requires permission and browser support. Recordings are temporary and are not uploaded. Local audio is preferred; browser speech synthesis may use a device or network voice if a clip fails.

## Publish on GitHub Pages

1. Review [asset sources and redistribution notes](docs/ASSETS.md) before making the repository public. Keep the license files with the project.
2. Add the entire project to a Git repository, including `.nojekyll`, `.github/`, `assets/` and `data/`. GitHub Desktop or Git is easier than the web uploader for the 1,481 audio clips. Keep `index.html` at the repository root.
3. Push the repository to GitHub. Under **Settings → Pages**, choose **Deploy from a branch**, select your branch (typically `main`) and **/(root)**, and save.
4. Open the URL displayed by Pages, usually `https://<username>.github.io/<repository>/`. Try **Start learning**, **Writing Pad → Listen**, and **Mock Exams**.

Paths are relative to the page, so no repository name or domain needs to be hardcoded. The included GitHub Actions workflow checks the files and browser behavior. Publishing is controlled separately in Pages settings.

## Validate

From the project root, using Python 3.10+:

```sh
python tests/validate.py
python tests/validate.py --browser
```

Use `python3` where needed. The first command checks exact path spelling, media headers, manifest consistency, reference data and Python syntax. The second also runs the site in a temporary Chrome, Chromium or Edge profile on desktop and narrow layouts. Set `CHROME_BIN` to the browser executable if it is not detected. Neither command starts a server or changes your own study history.

Browser tests exercise all 90 lessons, 616 lesson quiz questions, the three TOCFL and three classic HSKK mocks, deck navigation, stroke direction, sample playback, workbook search and progress saving. They check application behavior; they cannot establish teaching accuracy, microphone quality or exam readiness.

## Project map

| Path | Contents |
| --- | --- |
| `index.html` | Site entry point and script loading order |
| `assets/css/`, `assets/js/` | Styles, exercises, application behavior and writing pad |
| `assets/audio/lessons/`, `assets/audio/syllables/` | Local MP3 recordings |
| `assets/fonts/`, `assets/images/` | Fonts and static artwork |
| `data/course/` | Core lesson content, readings and applied situations |
| `data/reference/` | Character labels, stroke paths, vocabulary and benchmark data |
| `data/audio/` | Clip and syllable indexes |
| `docs/`, `licenses/` | [Course audit](docs/COURSE-AUDIT.md), sources and license texts |
| `tools/` | [Optional maintenance scripts](tools/README.md) |
| `tests/`, `.github/workflows/` | Local checks and GitHub Actions |

## Editing

The site uses plain HTML, CSS and classic JavaScript so it also runs from a local file. Keep script order intact. Workshops and examples are in `assets/js/study.js`; the speaking prompts and exam logic are in `assets/js/app.js`. Preserve lesson IDs when editing so existing progress stays attached to the right lessons. Recheck the tests and course audit after changing the curriculum.

The project is independent of the exam providers. See the [course audit](docs/COURSE-AUDIT.md) for coverage, limits and official practice links.
