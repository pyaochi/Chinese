"""Build offline character practice and check exact overlap with NAER reference rows."""
from paths import CACHE as base, COURSE, SCRIPTS, REFERENCE, TOOLS
import json, re, gzip, unicodedata
def reference(name):
 return json.loads((base/f'mandarin-{name}.json').read_text(encoding='utf8'))
def dump(path,var,data,credit):
 (REFERENCE/path).write_text('// '+credit+'\nconst '+var+'='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf8',newline='\n')
def plain(s):
 return re.sub('[^a-z]','',unicodedata.normalize('NFD',s.lower().replace('u:','u')))
def pinyin(s):
 def convert(m):
  sound=m[1].replace('u:','ü').lower()
  tone=int(m[2])
  vowel=next((x for x in ['a','e','o'] if x in sound),None)
  if not vowel:vowel=next((x for x in sound[::-1] if x in 'iuü'),'')
  if not vowel or tone==5:return sound
  return sound.replace(vowel,'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'['aeiouü'.index(vowel)*4+tone-1],1)
 return re.sub(r'([A-Za-z:]+)([1-5])',convert,s)
def terms(s):
 return [re.sub(r'\d+$','',x.strip()) for x in re.split(r'[／/]',s)]
chars=reference('hanzi')
words=reference('TBCL_table_2026')
grammar=reference('grammar')
credit='CC-CEDICT (MDBG), adapted and shortened, CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/ https://www.mdbg.net/chinese/dictionary?page=cc-cedict'
dic={};alias={};has_common=set()
for line in gzip.open(base/'mandarin-dict.gz','rt',encoding='utf8'):
 if line.startswith('#'):continue
 z,_,rest=line.split(' ',2)
 py,content=rest[1:].split('] /')
 alt=re.match(r'(?:old )?variant of ([一-龥]+)',content)
 if alt:alias[z]=alt[1]
 defs=[]
 for sense in content.strip('/\n').split('/'):
  if re.match('(?:CL:|surname [A-Z]|(?:old )?variant of|also (?:pr|written)|see |Taiwan pr|archaic variant|abbr. for)',sense):continue
  sense=re.sub(r'\([^()]*\)','',sense).strip()
  if not sense or re.search(r'[<>\[\]]',sense):continue
  defs.append(sense)
 if defs:
  options=dic.setdefault(z,[])
  options.insert(0 if py[0].islower() and z not in has_common else len(options),[pinyin(py),defs[0].strip()])
  if py[0].islower():has_common.add(z)
def find(z,py=''):
 options=dic.get(z) or dic.get(alias.get(z),[])
 if not options:return None
 return next((w for w in options if w[0]==py),next((w for w in options if plain(w[0])==plain(py)),options[0]))
bank=json.loads((base/'starter-glossary.json').read_text(encoding='utf8'))
known=set(w[0] for w in bank)
extra=dict(line.split(' ',1) for line in (TOOLS/'additional_terms.txt').read_text(encoding='utf8').splitlines())
before=sum(any(z in known for z in terms(w[1])) for w in words)
for w in words:
 if any(z in known for z in terms(w[1])):continue
 for z in terms(w[1]):
  if not re.fullmatch('[一-龥]+',z):continue
  match=[w[4],extra[z]] if z in extra else find(z,w[4])
  if not match:continue
  l=int(w[2][4])
  bank.append([z,w[4].split('／')[0] or match[0],match[1],min(7,l+1)])
  known.add(z)
  break
after=sum(any(z in known for z in terms(w[1])) for w in words)
dump('glossary.js','glossary',bank,credit)
included=set(re.findall('[一-龥]',''.join(f.read_text(encoding='utf8') for f in [*COURSE.glob('*.js'),SCRIPTS/'study.js',SCRIPTS/'app.js'])))
needed=included|set(''.join(known))|set(z for r in chars for z in terms(r[1]))
data={};components={}
for line in (base/'garden-base.txt').read_text(encoding='utf8').splitlines():
 d=json.loads(line)
 if d['character'] in '口嘗病夋彳旁言華石厲齒句':components[d['character']]=d
 if d['character'] in needed:
  data[d['character']]={k:d[k] for k in ('strokes','medians')}
# Six traditional forms unavailable as whole glyphs: place the existing component
# outlines and median paths in the same coordinate space, in component order.
def join(z,*parts):
 out=data[z]={'strokes':[],'medians':[]}
 for key,left,bottom,width,height,n in parts:
  source=components[key]
  paths=source['strokes'][:n]
  def points(p):return [tuple(map(int,t)) for t in re.findall(r'(-?\d+) (-?\d+)',p)]
  x,y=zip(*(xy for path in paths for xy in points(path)))
  def move(a,b):
   return [round(left+width*(a-min(x))/(max(x)-min(x))),round(bottom+height*(b-min(y))/(max(y)-min(y)))]
  for path,median in zip(paths,source['medians']):
   out['strokes'].append(re.sub(r'(-?\d+) (-?\d+)',lambda m:'%s %s'%tuple(move(int(m[1]),int(m[2]))),path))
   out['medians'].append([move(a,b) for a,b in median])
join('嚐',('口',48,241,265,400,3),('嘗',300,8,665,831,14))
join('痠',('病',55,-10,914,855,5),('夋',275,2,665,657,7))
join('徬',('彳',45,8,310,803,3),('旁',310,8,650,838,10))
join('譁',('言',45,45,318,780,7),('華',342,-5,633,839,11))
join('礪',('石',36,135,342,578,5),('厲',325,2,638,802,15))
join('齣',('齒',30,5,506,822,15),('句',520,21,460,742,5))
readings={}
for w in words:
 for z in terms(w[1]):readings.setdefault(z,w[4].split('／')[0])
info={z:find(z,readings.get(z,'')) for z in data}
overrides="""一 yī one
不 bù not
的 de possession or description marker
了 le completion or change marker
得 de links a verb to its result or degree
著 zhe continuing state marker
嗎 ma yes/no question marker
麼 me part of question words like 什麼
什 shén part of 什麼 (what)
有 yǒu have; there is
是 shì be (am, is, are)
他 tā he; him
她 tā she; her
我 wǒ I; me
你 nǐ you
們 men plural marker for people
大 dà big
小 xiǎo small
學 xué learn; study
習 xí practice
生 shēng life; student
師 shī teacher; master
老 lǎo old; respected
再 zài again
見 jiàn see; meet
早 zǎo early; morning
安 ān peace; safe
好 hǎo good; well
行 xíng go; okay
銀 yín silver
水 shuǐ water
山 shān mountain
花 huā flower
馬 mǎ horse
茶 chá tea
中 zhōng middle; central
國 guó country
文 wén writing; language
字 zì written character
人 rén person
和 hé and; with
家 jiā family; home
沒 méi not have; did not
個 ge general counting word
來 lái come
去 qù go
媽 mā mother
爸 bà father
咖 kā sound in 咖啡 (coffee)
啡 fēi second sound in 咖啡 (coffee)
朋 péng friend
友 yǒu friend
子 zǐ child; noun ending when pronounced zi
要 yào want; need
想 xiǎng think; want to
喝 hē drink
看 kàn look; read
書 shū book
在 zài at; located at
這 zhè this
那 nà that
哪 nǎ which
還 hái still; also
都 dōu all; both
會 huì know how to; will
為 wèi for; on behalf of
長 cháng long
樂 lè happy
地 dì ground; place
空 kōng empty
只 zhǐ only
上 shàng above; on
下 xià below; under
月 yuè moon; month
日 rì day; sun
年 nián year
點 diǎn dot; o’clock
重 zhòng heavy; important
了 le completion or change marker
麼 me question-word ending
語 yǔ language; speech
金 jīn gold; money
場 chǎng place; field
說 shuō say; speak
讀 dú read
電 diàn electricity
作 zuò do; work
跑 pǎo run
臺 tái platform; Taiwan
台 tái platform; counter for machines
比 bǐ compare; than
幾 jǐ how many; a few
打 dǎ hit; make a call
錢 qián money
話 huà words; speech
天 tiān day; sky
分 fēn divide; minute
事 shì matter; event
做 zuò do; make
同 tóng same; together
次 cì time; occurrence
包 bāo bag; wrap
本 běn root; counter for books
位 wèi position; polite counter for people
件 jiàn item; counter for clothing
單 dān single; list
週 zhōu week
假 jià leave; holiday
隻 zhī counter for animals
講 jiǎng speak; explain
著 zhe continuing state marker
垃 lè first part of 垃圾 (garbage)
圾 sè second part of 垃圾 (garbage)
饅 mán part of 饅頭 (steamed bun)
咐 fù part of 吩咐 (instruct)
萄 táo part of 葡萄 (grape)
碌 lù busy
閩 mǐn Fujian region
鄭 zhèng Zheng (family name)
螞 mǎ part of 螞蟻 (ant)
嚨 lóng part of 喉嚨 (throat)
兮 xī poetic exclamation
玫 méi part of 玫瑰 (rose)
玻 bō part of 玻璃 (glass)
范 fàn Fan (family name)
秦 qín Qin dynasty
逍 xiāo part of 逍遙 (carefree)
飩 tun part of 餛飩 (wonton)
蜀 shǔ historical name for Sichuan
蓓 bèi flower bud
蔔 bo part of 蘿蔔 (radish)
蔣 jiǎng Jiang (family name)
餛 hún part of 餛飩 (wonton)
尷 gān part of 尷尬 (awkward)
檬 méng part of 檸檬 (lemon)
檸 níng part of 檸檬 (lemon)
囉 lo sentence ending particle
彷 fǎng part of 彷彿 (as if)
坷 kě part of 坎坷 (rough going)
彿 fú part of 彷彿 (as if)
疙 gē part of 疙瘩 (lump)
俐 lì part of 伶俐 (clever)
徊 huái part of 徘徊 (pace back and forth)
茉 mò part of 茉莉 (jasmine)
凰 huáng female phoenix
徘 pái part of 徘徊 (pace back and forth)
恿 yǒng part of 慫恿 (urge on)
惚 hū part of 恍惚 (in a daze)
傢 jiā part of 傢伙 (fellow)
徨 huáng part of 彷徨 (hesitate)
湃 pài part of 澎湃 (surging)
慷 kāng part of 慷慨 (generous)
瘓 huàn paralyzed
箏 zhēng zither; part of 風箏 (kite)
蜘 zhī part of 蜘蛛 (spider)
憔 qiáo part of 憔悴 (worn out)
憧 chōng part of 憧憬 (long for)
澎 péng part of 澎湃 (surging)
獗 jué part of 猖獗 (rampant)
瞌 kē part of 瞌睡 (drowsiness)
蝴 hú part of 蝴蝶 (butterfly)
螂 láng part of 蟑螂 (cockroach)
螃 páng part of 螃蟹 (crab)
鴦 yāng female mandarin duck
儡 lěi part of 傀儡 (puppet)
蟑 zhāng part of 蟑螂 (cockroach)
朦 méng part of 朦朧 (hazy)
朧 lóng part of 朦朧 (hazy)
繽 bīn part of 繽紛 (colorful)
嚐 cháng taste; try food
痠 suān sore; aching
徬 páng part of 徬徨 (hesitate)
譁 huá loud noise; clamor
礪 lì sharpen; hone
齣 chū counter for a play or show
骯 āng part of 骯髒 (dirty)
骼 gé skeleton
蜿 wān part of 蜿蜒 (winding)
翱 áo soar
檳 bīn part of 檳榔 (betel nut)
躊 chóu part of 躊躇 (hesitate)
躇 chú part of 躊躇 (hesitate)
喋 dié chatter
哆 duō part of 哆嗦 (tremble)
葫 hú part of 葫蘆 (gourd)
眈 dān stare intently
沌 dùn part of 混沌 (chaos)
颶 jù hurricane
邋 lā part of 邋遢 (untidy)
遢 ta part of 邋遢 (untidy)
襤 lán part of 襤褸 (ragged)
褸 lǚ part of 襤褸 (ragged)
踉 liàng stagger
蹣 pán part of 蹣跚 (totter)
跚 shān part of 蹣跚 (totter)
靦 miǎn part of 靦腆 (shy)
嶇 qū rugged
霹 pī part of 霹靂 (thunderbolt)
靂 lì part of 霹靂 (thunderbolt)
躪 lìn trample
忐 tǎn part of 忐忑 (uneasy)
忑 tè part of 忐忑 (uneasy)
邂 xiè part of 邂逅 (chance encounter)
逅 hòu part of 邂逅 (chance encounter)
猙 zhēng fierce-looking
孜 zī diligent
忪 sōng sleepy
強 qiáng strong
沾 zhān moisten; get on
哉 zāi classical exclamation
娓 wěi part of 娓娓 (in an engaging way)
長 cháng long; pronounced zhǎng for grow"""
for line in overrides.splitlines():
 z,p,e=line.split(' ',2)
 if z in data:info[z]=[p,e]
for z in list(info):
 if not info[z]:
  single=next((w for w in bank if w[0]==z),None)
  if single:info[z]=single[1:3]
  else:del info[z];del data[z]
miss=[r[1] for r in chars if not set(terms(r[1]))&set(data)]
print('data',len(data),'missing',miss,'course missing',''.join(included-set(data)),'vocab',before,after,len(bank))
dump('strokes.js','strokes',data,'2026-12-22: Selected Make Me a Hanzi outlines and medians, assembled six additional forms from components. Arphic Public License: licenses/ARPHICPL.TXT. See tools/build_reference.py.')
dump('characters.js','characterInfo',info,credit)
dump('reference.js','benchmark',dict(chars=len(chars),missing=miss,vocab=len(words),matched=after,grammar=[[r[1],r[2].split('第')[1][:-1],r[0]] for r in grammar]),'NAER TBCL reference labels and coverage counts: https://bcoct.naer.edu.tw/MTSS/')
