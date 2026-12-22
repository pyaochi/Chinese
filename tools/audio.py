"""Produce local Mandarin practice clips for the original course text."""
from paths import AUDIO, COURSE, MANIFESTS, SCRIPTS
import re,json,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
items=['你好，歡迎參加考試。']
for row in (COURSE/'course.js').read_text(encoding='utf8').split('course=`')[1].split('`')[0].splitlines():
 parts=row.split('|')
 items.extend([parts[2]]+[w.split()[0] for w in parts[1].split('/')])
items.extend(re.findall("'([^']+)'",(SCRIPTS/'app.js').read_text(encoding='utf8').split('const responses=')[1].split('const topics=')[0]))
for source in ['practice.js','advanced.js']:
 for row in (COURSE/source).read_text(encoding='utf8').split('`')[1].splitlines():
  parts=row.split('|')
  items.extend([parts[2]]+[w.split()[0] for w in parts[1].split('/')])
target=AUDIO/'lessons'
target.mkdir(parents=True,exist_ok=True)
manifest=MANIFESTS/'clips.js'
# Preserve file IDs across lesson edits and reordering.
lookup=json.loads(manifest.read_text(encoding='utf8').split('const clips=')[1]) if manifest.exists() else {}
for text in items:
 if text not in lookup:lookup[text]=max(lookup.values(),default=-1)+1
def make(t):
 i=lookup[t]
 dest=target/f'{i}.mp3'
 if dest.exists():return
 url='https://translate.google.com/translate_tts?ie=UTF-8&q='+urllib.parse.quote(t)+'&tl=zh-TW&client=tw-ob'
 with urllib.request.urlopen(url,timeout=20) as f:
  data=f.read()
  assert 'audio' in f.headers['Content-Type'] and len(data)>1200
  dest.write_bytes(data)
with ThreadPoolExecutor(4) as pool:list(pool.map(make,lookup))
manifest.write_text('const clips='+json.dumps(lookup,ensure_ascii=False),encoding='utf8')
