"""Prepare local syllable recordings from davinfifield/mp3-chinese-pinyin-sound (Unlicense)."""
from pathlib import Path
from paths import AUDIO, CACHE, MANIFESTS, REFERENCE, ROOT, SCRIPTS
import json, re, unicodedata, zipfile, urllib.parse, urllib.request
archive=zipfile.ZipFile(CACHE/'mandarin-sounds.zip')
root='mp3-chinese-pinyin-sound-master/'
target=AUDIO/'syllables'
target.mkdir(exist_ok=True,parents=True)
(ROOT/'licenses/syllables.txt').write_bytes(archive.read(root+'LICENSE'))
def read(name,key):
 return json.loads((REFERENCE/(name+'.js')).read_text(encoding='utf8').split('const '+key+'=')[1])
def file_key(py):
 py=unicodedata.normalize('NFD',py.lower())
 tone=next((i+1 for i,v in enumerate('\u0304\u0301\u030c\u0300') if v in py),5)
 return re.sub('[^a-z]','',py.replace('u\u0308','uu'))+str(tone)
names={Path(x).stem:x for x in archive.namelist() if x.endswith('.mp3')}
readings={py for py,_ in read('characters','characterInfo').values()}
readings.update(re.findall(r":\['([^']+)',",(SCRIPTS/'pad.js').read_text(encoding='utf8')))
for z,py,*_ in read('glossary','glossary'):
 if len(z)==1:readings.add(py.split('/')[0].split('(')[0].strip())
supplement=dict(zip('xiū zhān ge men zhài diāo ba ó yō a la ō sǎng en lo līn mǒu biāo xiáng zhe bo ta tun me cha'.split(),'休沾個們債雕吧哦唷啊啦喔嗓嗯囉拎某標祥著蔔遢飩麼差'))
missing=[]
bank={}
for py in sorted(readings):
 key=file_key(py)
 if py in supplement:
  dest=target/(key+'.mp3')
  if not dest.exists():
   url='https://translate.google.com/translate_tts?ie=UTF-8&q='+urllib.parse.quote(supplement[py])+'&tl=zh-TW&client=tw-ob'
   with urllib.request.urlopen(url,timeout=15) as f:
    data=f.read()
    assert 'audio' in f.headers['Content-Type'] and len(data)>1200
    dest.write_bytes(data)
  bank[py]=key
  continue
 if key not in names:
  missing.append((py,key))
  continue
 target.joinpath(key+'.mp3').write_bytes(archive.read(names[key]))
 bank[py]=key
print(len(bank),missing)
(MANIFESTS/'syllables.js').write_text('// https://github.com/davinfifield/mp3-chinese-pinyin-sound · see licenses/syllables.txt; supplemental speech clips listed in tools/sound_bank.py\nconst syllables='+json.dumps(bank,ensure_ascii=False)+'\n',encoding='utf8',newline='\n')
