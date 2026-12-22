"""Build the optional study dictionary from the archived TOCFL list and CC-CEDICT."""
import io,zipfile,gzip,re,unicodedata,json
from paths import CACHE as base
import openpyxl
def plain(p):
 return re.sub('[^a-z]','',unicodedata.normalize('NFD',p.lower().replace('u:','u')))
dic={};aliases={}
for line in gzip.open(base/'mandarin-dict.gz','rt',encoding='utf8'):
 if line.startswith('#'):continue
 z,_,rest=line.split(' ',2)
 py,content=rest[1:].split('] /')
 alias=re.match(r'variant of ([\u3400-\u9fff]+)',content)
 if alias:aliases[z]=alias[1]
 defs=[re.sub(r' \(CL:.*?\)','',d) for d in content.strip('/\n').split('/') if not d.startswith(('CL:', 'variant of','old variant','see ','also written','Taiwan pr.','abbr. for','surname '+py.split()[0].rstrip('12345')))]
 if defs:dic.setdefault(z,[]).append((plain(py),'; '.join(defs[:3])))
z=zipfile.ZipFile(base/'mandarin-8000.zip')
wb=openpyxl.load_workbook(io.BytesIO(z.read(next(x for x in z.namelist() if x.endswith('xlsx')))),read_only=True)
bank=[];seen=set();missing=[]
for i,s in enumerate(wb.worksheets[:7]):
 for row in s.iter_rows(min_row=2,values_only=True):
  word,py=row[-3:-1]
  if not word or not py:continue
  py=py.strip().translate(str.maketrans('ăĕĭŏŭ','ǎěǐǒǔ'))
  for part in re.split('[／/]',word):
   key=re.sub(r'[(（].*?[)）]','',part).strip()
   if not key or key in seen:continue
   entry=dic.get(key) or dic.get(aliases.get(key))
   if not entry:missing.append(key);continue
   gloss=next((e for p,e in entry if p==plain(py.split('/')[0])),entry[-1][1])
   gloss={'他':'he; him','你':'you','您':'you (polite)','她':'she; her','誰':'who'}.get(key,gloss)
   if '<' in gloss or '>' in gloss:continue
   bank.append([key,py,gloss,i])
   seen.add(key)
   break
print(len(bank),len(missing),missing[:40])
(base/'starter-glossary.json').write_text(json.dumps(bank,ensure_ascii=False),encoding='utf8')
