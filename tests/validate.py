"""Check the static site from any working directory, without starting a server."""
import argparse
import json
import os
import re
import shutil
import subprocess
import tempfile
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]


def check(ok, message):
    if not ok:
        raise ValueError(message)


def local(path):
    """Verify exact spelling even on Windows and other case-insensitive systems."""
    path = Path(os.path.abspath(path))
    parent = ROOT
    for part in path.relative_to(ROOT).parts:
        check(part in os.listdir(parent), f'Missing or miscapitalized: {path}')
        parent /= part
    check(path.is_file(), f'Expected a file: {path}')
    return path


class Page(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        url = attrs.get('src') or attrs.get('href')
        if url and not url.startswith(('data:', '#', 'https:')):
            local(ROOT / url)


def dataset(path, name):
    source = local(ROOT / 'data' / path).read_text(encoding='utf8')
    return json.loads(source.split(f'const {name}=', 1)[1])


def check_audio(folder, labels):
    directory = ROOT / 'assets/audio' / folder
    expected = {f'{label}.mp3' for label in labels}
    actual = {file.name for file in directory.glob('*.mp3')}
    check(actual == expected, f'{folder} manifest mismatch: {expected ^ actual}')
    for filename in expected:
        path = directory / filename
        with path.open('rb') as file:
            header = file.read(3)
        check(path.stat().st_size > 1000 and
              (header == b'ID3' or header[0] == 255 and header[1] & 224 == 224),
              f'Invalid MP3 header or truncated file: {path}')
    return len(expected)


def static_checks():
    for file in ('.nojekyll', 'licenses/ARPHICPL.TXT', 'licenses/ma-shan-zheng.txt',
                 'licenses/dm-sans.txt', 'licenses/syllables.txt'):
        local(ROOT / file)
    Page().feed((ROOT / 'index.html').read_text(encoding='utf8'))
    css = ROOT / 'assets/css/style.css'
    for url in re.findall(r'url\(([^)]+)\)', css.read_text(encoding='utf8')):
        local(css.parent / url.strip('\'"'))
    for filename in ('valley.webp', 'plum.webp', 'peaks.webp', 'lantern.svg',
                     'bamboo.svg', 'tower.svg'):
        file = local(ROOT / 'assets/images' / filename)
        if file.suffix == '.svg':
            ElementTree.parse(file)
        else:
            check(file.read_bytes()[8:12] == b'WEBP', f'Invalid WebP: {file}')
    for file in (ROOT / 'assets/fonts').glob('*.ttf'):
        check(file.read_bytes()[:4] in (b'\x00\x01\x00\x00', b'OTTO'), f'Invalid font: {file}')
    for file in (ROOT / 'tools').glob('*.py'):
        compile(file.read_text(encoding='utf8'), str(file), 'exec')
    for directory in ('assets', 'data', 'tools', 'docs', 'licenses'):
        for file in (ROOT / directory).rglob('*'):
            if not file.is_file() or '.sources' in file.parts:
                continue
            check(file.stat().st_size < 100 * 1024 ** 2, f'GitHub size limit: {file}')
            if file.suffix in ('.css', '.js', '.py', '.md'):
                check(not re.search(r'(?:[A-Z]:[\\/]+Users[\\/]|localhost:\d+|127\.0\.0\.1:\d+)',
                                    file.read_text(encoding='utf8'), re.I), f'Local path in {file}')
    clips = dataset('audio/clips.js', 'clips')
    syllables = dataset('audio/syllables.js', 'syllables')
    count = check_audio('lessons', clips.values()) + check_audio('syllables', syllables.values())
    info = dataset('reference/characters.js', 'characterInfo')
    strokes = dataset('reference/strokes.js', 'strokes')
    check(info.keys() == strokes.keys(), 'Character labels and stroke data differ')
    for char, (reading, meaning) in info.items():
        check(reading in syllables and meaning, f'Missing pronunciation or meaning: {char}')
        shape = strokes[char]
        check(len(shape['medians']) == len(shape['strokes']) > 0, f'Bad stroke count: {char}')
    glossary = dataset('reference/glossary.js', 'glossary')
    for word, reading, meaning, group in glossary:
        check(word and reading and meaning and group in range(8), f'Incomplete entry: {word}')
    reference = dataset('reference/reference.js', 'benchmark')
    check(len(reference['grammar']) == 496, 'Grammar checklist changed')
    print(f'Static checks passed: {count} MP3 headers, {len(info)} stroke guides, '
          f'{len(glossary)} vocabulary entries.')


def browser_checks():
    candidates = [os.getenv('CHROME_BIN'), shutil.which('google-chrome'), shutil.which('chromium'),
                  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
    for folder in ('PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA'):
        if folder in os.environ:
            candidates.extend(Path(os.environ[folder]) / app for app in (
                'Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'))
    chrome = next((str(path) for path in candidates if path and Path(path).is_file()), None)
    check(chrome, 'Set CHROME_BIN to the Chrome, Chromium or Edge executable.')
    # Test the real static files under a nested path in an isolated browser profile.
    with tempfile.TemporaryDirectory(prefix='mandarin-garden-') as tmp:
        site = Path(tmp) / 'pages' / 'project'
        for directory in ('assets', 'data'):
            shutil.copytree(ROOT / directory, site / directory)
        shutil.copyfile(ROOT / 'tests/browser.js', site / 'browser.js')
        html = (ROOT / 'index.html').read_text(encoding='utf8')
        html = html.replace('</body>', '<script src="browser.js"></script></body>')
        entry = site / 'index.html'
        entry.write_text(html, encoding='utf8')
        # Chrome's minimum outer window width varies with the OS. An iframe gives
        # the layout the exact requested CSS viewport, even at phone widths.
        runner = site / 'runner.html'
        for width, height in [(1440, 960), (390, 844)]:
            runner.write_text(f'''<!doctype html><meta charset="utf-8">
<script>
window.onmessage = event => {{
  if (event.source !== document.querySelector('iframe')?.contentWindow) return
  if (event.data.stage) {{document.body.dataset.stage = event.data.stage; return}}
  const report = document.createElement('pre')
  report.id = 'test-result'
  report.textContent = event.data
  document.body.replaceChildren(report)
}}
</script>
<iframe src="index.html" width="{width}" height="{height}"></iframe>''', encoding='utf8')
            result = subprocess.run([
                chrome, '--headless', '--no-first-run', '--disable-background-networking','--disable-gpu',
                '--disable-extensions', '--autoplay-policy=no-user-gesture-required',
                '--user-data-dir=' + str(Path(tmp) / f'profile-{width}'),
                f'--window-size={width},{height}', '--virtual-time-budget=25000',
                '--dump-dom', runner.as_uri()
            ], capture_output=True, encoding='utf8', errors='replace', timeout=90)
            status = re.search(r'<pre id="test-result">(.*?)</pre>', result.stdout, re.S)
            stage = re.search('data-stage="([^"]*)"', result.stdout)
            report = status[1] if status else 'Browser did not finish: ' + (stage[1] if stage else result.stdout[-400:]) + result.stderr[-1000:]
            check(result.returncode == 0 and report.startswith(f'PASS: {width}x{height} '), report)
            print(f'{width}px: {report}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--browser', action='store_true', help='Also test in a temporary Chrome profile')
    if parser.parse_args().browser:
        static_checks()
        browser_checks()
    else:
        static_checks()
