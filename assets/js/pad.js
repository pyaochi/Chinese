let padChars, padIndex, guided, ink, draft, activePen
let strokeLoad
function pad(text='',origin=null){
 if(typeof strokes==='undefined'){
  show('<p id="pad-loading" role="status">Loading stroke guides…</p>')
  const request=$('pad-loading')
  strokeLoad??=new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src='data/reference/strokes.js'
   script.onload=()=>typeof strokes==='undefined'?reject():resolve()
   script.onerror=reject
   document.head.append(script)
  })
  return strokeLoad.then(()=>{
   if(request.isConnected&&modal.open)pad(text,origin)
  },()=>{
   strokeLoad=null
   request.textContent='Stroke guides could not load. Check the site files or your connection, then reopen the pad.'
  })
 }
 const id=origin==null||origin<0?level*6+3:origin
 const back=origin==null?'modal.close()':origin===-2?'vocab(bookLevel,bookPage,true)':origin<0?'review(true)':`lesson(${id})`
 show(`<div class="tag">${icon('pen')} Writing pad</div>
 <div class="pad-tools">
 <select id="source" aria-label="Practice set" onchange="loadChars()">
  ${text?'<option value="-1" selected>Current word</option>':''}
 ${course.map(c=>`<option value="${c.id}" ${!text&&c.id==id?'selected':''}>${levels[Math.floor(c.id/6)]} · ${c.topic}</option>`).join('')}
  ${workshops.map(c=>`<option value="${c.id}" ${!text&&c.id==id?'selected':''}>${levels[c.level]} · ${c.topic}</option>`).join('')}
  <option value="all">All characters</option></select>
 <select id="glyph" aria-label="Character" onchange="pick(+this.value)"></select>
  </div>
  <div id="char-info" class="center" aria-live="polite"></div>
 <div class="modes">${btn('Trace','setMode(true)','trace-mode')}${btn('Free write','setMode(false)','free-mode')}</div>
 <div class="center" id="stroke-info" aria-live="polite"></div>
 <canvas id="paper" width="1024" height="1024" aria-label="Chinese handwriting practice area"></canvas>
 <div id="pad-tip" class="center" role="status"></div>
 <div class="pad-tools">${btn('Undo','ink.pop();paintPad()')}${btn('Clear','pick(padIndex)')}${btn('Next '+icon('arrow'),'pick((padIndex+1)%padChars.length)','primary')}</div>
  <div class="center actions">${btn(origin==null?'Done':origin===-2?'Back to workbook':origin<0?'Back to card':'Back to lesson',back,'return')}</div>`)
 guided=true
  $('source').dataset.word=text
  $('source').dataset.origin=origin
 loadChars()
 const paper=$('paper')
 function point(e){
  const r=paper.getBoundingClientRect()
  return [(e.clientX-r.left)*1024/r.width,(e.clientY-r.top)*1024/r.height]
 }
 paper.onpointerdown=e=>{
   if(activePen!=null||e.button!==0||ink.length>=currentData()?.strokes.length)return
  activePen=e.pointerId
  paper.setPointerCapture(activePen)
  draft=[point(e)]
  paintPad()
 }
 paper.onpointermove=e=>{
  if(activePen!==e.pointerId)return
  draft.push(point(e))
  paintPad()
 }
 paper.onpointerup=e=>{
  if(activePen!==e.pointerId)return
  draft.push(point(e))
  activePen=null
   const target=currentData()?median():null
   const ok=!target||follows(draft,target)
   const reversed=!ok&&follows([...draft].reverse(),target)
  if(ok)ink.push(draft)
  draft=null
  paintPad()
   if(!ok)$('pad-tip').textContent=guided?'Try again. Start at the red dot and follow the arrow.':
    reversed?'Reverse direction and try this stroke again.':'Try this stroke again. Check its order, position and shape.'
 }
 paper.onlostpointercapture=e=>{
  if(activePen===e.pointerId){activePen=null;draft=null;paintPad()}
 }
}
function padText(v){
 if(v==='all')return Object.keys(strokes)
 if(v==='-1')return $('source').dataset.word
 if(v>=36){
  const c=workshops[v-36]
  return c.body+c.prompt+c.model+(c.words||[]).map(w=>w[0]).join('')
 }
 const c=course[v]
 return c.words.map(w=>w[0]).join('')+c.zh+examples[v].zh
}
function loadChars(){
 const source=$('source'),v=source.value
 padChars=[...new Set(padText(v))].filter(z=>strokes[z]||freeOnly[z])
 if(!padChars.length){source.value='all';return loadChars()}
 $('glyph').innerHTML=padChars.map((z,i)=>`<option value="${i}">${z}</option>`).join('')
 pick(0)
}
const freeOnly={
 '鍍':['dù','coat with metal'],'嬤':['mā','grandmother in 阿嬤'],'獰':['níng','fierce'],
 '溼':['shī','moist; variant of 濕'],'汙':['wū','dirty; variant of 污'],'搥':['chuí','pound; strike'],
 '鏘':['qiāng','ringing sound'],'鏗':['kēng','resonant sound'],'綑':['kǔn','tie together'],
 '縝':['zhěn','meticulous'],'柺':['guǎi','walking stick in 柺杖']
}
// Some characters change reading or meaning when they are part of a word.
const inContext={
 '銀行行':['háng','institution in 銀行'],'行業行':['háng','line of work'],'一行行':['háng','row or line'],
 '音樂樂':['yuè','music'],'樂器樂':['yuè','music'],'快樂樂':['lè','happy'],
 '有空空':['kòng','free time'],'空間空':['kōng','space'],'空氣空':['kōng','air'],
 '出發發':['fā','set out'],'頭髮髮':['fǎ','hair'],'還書還':['huán','return'],
 '覺得得':['de','light syllable in 覺得'],'睡覺覺':['jiào','sleep'],'了解了':['liǎo','understand'],
 '學生生':['shēng','person studying'],'老師老':['lǎo','respectful prefix'],'角色角':['jué','role'],
 '長大長':['zhǎng','grow'],'校長長':['zhǎng','head or leader'],'成長長':['zhǎng','grow'],
 '重新重':['chóng','again'],'重複重':['chóng','repeat'],'重要重':['zhòng','important'],
 '為什麼為':['wèi','for what reason'],'因為為':['wèi','part of 因為 (because)'],
 '行動行':['xíng','act'],'執行行':['xíng','carry out'],'好嗎嗎':['ma','question marker'],
 '還是還':['hái','part of 還是 (or)'],'參加參':['cān','take part'],'計畫畫':['huà','plan']
}
function listenButton(text,label,source){
 const button=document.createElement('button')
 button.className='pad-listen'
 button.type='button'
 button.setAttribute('aria-label',`${label}: ${text}`)
 button.innerHTML=icon('sound')+label
 button.onclick=()=>speak(text,source)
 return button
}
function explainCharacter(z){
 const source=$('source'),v=source.value
 const id=v==='-1'?Number(source.dataset.origin):v
 const terms=id===-2?bookSet:id===-1?[words[index]]:(course[id]||workshops[id-36])?.words||[]
 const term=v==='-1'?terms.find(w=>w[0]===source.dataset.word):terms.find(w=>w[0].includes(z))
 const basic=characterInfo[z]||freeOnly[z]
 const reading=term?.[0]===z?term[1].split(/[/(]/)[0].trim():''
 const [pinyin,meaning]=inContext[term?.[0]+z]||(reading&&syllables[reading]?[reading,term[2]]:basic)
 const sample=term||glossary.find(w=>w[0].length===2&&w[0].includes(z)&&w[1].includes(pinyin))
 const info=$('char-info')
 const main=document.createElement('div')
 const glyph=document.createElement('b')
 glyph.lang='zh-Hant';glyph.textContent=z
 main.append(glyph,` ${pinyin} · ${meaning}`)
 main.append(listenButton(z,'Listen',`assets/audio/syllables/${syllables[pinyin]}.mp3`))
 info.replaceChildren(main)
 if(sample&&sample[0]!==z){
  const context=document.createElement('small')
  context.textContent=`${term?'Whole word':'Example'}: ${sample[0]} (${sample[1]}) · ${sample[2]}`
  if(sample[0] in clips)context.append(listenButton(sample[0],'Hear word'))
  info.append(context)
 }
 $('paper').setAttribute('aria-label',`Write ${z}, ${pinyin}, ${meaning}`)
}
function setMode(trace){
 if(guided===trace)return
 guided=trace
 pick(padIndex)
}
function pick(i){
 player.pause()
 window.speechSynthesis?.cancel()
 padIndex=i
 $('glyph').value=i
 explainCharacter(padChars[i])
 ink=[];draft=null;activePen=null
 document.querySelector('.trace-mode').disabled=!currentData()
 if(!currentData())guided=false
 document.querySelector('.trace-mode').setAttribute('aria-pressed',guided)
 document.querySelector('.free-mode').setAttribute('aria-pressed',!guided)
 paintPad()
}
function currentData(){return strokes[padChars[padIndex]]}
function median(){return currentData().medians[ink.length].map(([x,y])=>[x,900-y])}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
// Sample both paths at equal fractions of their length, regardless of writing speed.
function samples(path){
 const lengths=[0]
 for(let i=1;i<path.length;i++)lengths.push(lengths[i-1]+dist(path[i],path[i-1]))
 let edge=1
 return Array.from({length:21},(_,i)=>{
  const at=i*lengths.at(-1)/20
  while(edge<path.length-1&&lengths[edge]<at)edge++
  const f=(at-lengths[edge-1])/(lengths[edge]-lengths[edge-1]||1)
  return path[edge].map((p,j)=>p*f+path[edge-1][j]*(1-f))
 })
}
function follows(path,target){
 const a=samples(path),b=samples(target)
 const errors=a.map((p,i)=>dist(p,b[i]))
 const forward=errors[0]+errors.at(-1)
 return forward<235 && forward<dist(a[0],b.at(-1))+dist(a.at(-1),b[0])
  && Math.max(...errors)<160 && errors.reduce((s,n)=>s+n,0)/a.length<86
}
function paintPad(){
 const ctx=$('paper').getContext('2d'),data=currentData(),n=ink.length,total=data?.strokes.length
 ctx.clearRect(0,0,1024,1024)
 ctx.lineCap=ctx.lineJoin='round'
 function line(points,color,width){
  ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width
  ctx.moveTo(...points[0])
  for(const p of points)ctx.lineTo(...p)
  ctx.stroke()
 }
 if(guided){
  ctx.save();ctx.translate(0,900);ctx.scale(1,-1)
  data.strokes.forEach((s,i)=>{
   ctx.fillStyle=i<n?'#285747':i==n?'#edbca6':'#e0dfd6'
   ctx.fill(new Path2D(s))
  })
  ctx.restore()
  if(n<total){
   const path=median(),red='#b32619'
   line(path,red,10)
   ctx.fillStyle=red;ctx.beginPath();ctx.arc(...path[0],19,0,Math.PI*2);ctx.fill()
   const [x,y]=path.at(-1),[u,v]=samples(path)[16],angle=Math.atan2(y-v,x-u)
   for(const side of [-.55,.55])line([[x,y],[x-38*Math.cos(angle+side),y-38*Math.sin(angle+side)]],red,12)
  }
 }else ink.forEach(p=>line(p,'#203c34',29))
 if(draft)line(draft,'#203c34',29)
  $('stroke-info').textContent=data?(n===total?`✓ Complete · ${total} strokes`:`Stroke ${n+1} of ${total}`):`${n} strokes written`
  $('pad-tip').textContent=!data?'Practice only. No stroke data available for validation.':
   guided?(n===total?'Well done! Try free writing from memory.':'Start at the red dot. Draw toward the arrow.'):
   n===total?'Well done! All strokes passed in order.':
   n?'Correct! Write the next stroke.':'Write from memory. Each stroke is checked in order.'
}
