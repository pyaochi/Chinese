"""Read the public NAER reference tables for local course coverage checks."""
import html, re, urllib.parse, subprocess, json
from paths import CACHE as temp
from concurrent.futures import ThreadPoolExecutor
temp.mkdir(exist_ok=True,parents=True)
def read_table(name):
 path=temp/f'mandarin-{name}.json'
 if path.exists():return
 url='https://bcoct.naer.edu.tw/MTSS/'+name+'/'
 cookies=str(temp/f'mandarin-{name}.cookies')
 def request(*args):
  return subprocess.check_output(['curl','-fsSL','-m','35','-c',cookies,*args,url]).decode()
 page=request()
 rows=[]
 total=int(re.search(r'共\s*(\d+)\s*筆',page).group(1))
 for i in range((total+499)//500):
  form=re.search(r'<form class="st-pagination st-size-form".*?</form>',page,re.S)[0]
  query=dict(re.findall(r'name="([^"]+)" value="([^"]*)"',form))
  query.update(num=500,page=i+1)
  page=request('-b',cookies,'-e',url,'-d',urllib.parse.urlencode(query))
  table=re.findall(r'<tr[^>]*>(.*?)</tr>',page,re.S)
  entries=[[html.unescape(re.sub('<[^>]*>','',cell)).strip() for cell in re.findall('<td[^>]*>(.*?)</td>',row,re.S)] for row in table]
  entries=[r for r in entries if r and r[0].isdigit()]
  if not i:print(name,entries[:2],len(entries))
  if not entries or int(entries[0][0])!=len(rows)+1:raise ValueError(name)
  rows.extend(entries)
 if len(rows)!=total:raise ValueError(len(rows))
 path.write_text(json.dumps(rows,ensure_ascii=False),encoding='utf8')
if __name__=='__main__':
 with ThreadPoolExecutor(3) as pool:list(pool.map(read_table,['hanzi','grammar','TBCL_table_2026']))
