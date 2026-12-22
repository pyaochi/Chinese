const $=id=>document.getElementById(id),modal=document.querySelector('dialog')
const paths={
 chart:'M4 20v-6M11 20V8M18 20V3',
 arrow:'M3 12h17m-7-7 7 7-7 7',
 cards:'M5 17 2 6l11-3 1 3M9 7l12 2-2 13-12-2Z',
 sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 pen:'M4 16 17 3l4 4-13 13-5 1Z M14 6l4 4',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0m-7 7v4',
 text:'M4 4h16v4M4 8V4m8 0v16m-4 0h8'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k=='chart'?2.7:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const btn=(label,action,style='outline')=>`<button class="${style}" onclick="${action}">${label}</button>`
const next=(label,action)=>btn(label+' '+icon('arrow'),action,'primary')
const heading=(tag,title)=>`<div class="tag">${tag}</div><h2>${title}</h2>`
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function activeLink(){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===location.hash))}
window.addEventListener('hashchange',activeLink)
activeLink()
const state={done:[],known:[],results:{},checks:{},missed:[]}
let storageAvailable=true
try{
 const saved=JSON.parse(localStorage.getItem('garden-v1')||'{}')
 for(const key of ['done','known','missed'])if(Array.isArray(saved[key]))state[key]=saved[key]
 for(const key of ['results','checks'])if(saved[key]&&typeof saved[key]==='object'&&!Array.isArray(saved[key]))state[key]=saved[key]
}catch{storageAvailable=false}
function save(){
 try{localStorage.setItem('garden-v1',JSON.stringify(state));storageAvailable=true}
 catch{storageAvailable=false}
}
let level=0,timer,stream,rec,clip
const player=new Audio()
function cleanup(){
 player.pause()
 clearInterval(timer)
 if(window.speechSynthesis)speechSynthesis.cancel()
 if(rec){rec.onstop=null;if(rec.state=='recording')rec.stop();rec=null}
 stream?.getTracks().forEach(t=>t.stop())
 if(clip)URL.revokeObjectURL(clip)
}
modal.onclose=cleanup
function show(html){
 cleanup()
 $('panel').innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const section=l=>course.slice(l*6,l*6+6)
function units(l){
 const core=section(l),[a,b,c]=workshops.slice(3*l,3*l+3)
 const [u,v,w,x,y,z]=cases.slice(l*6,l*6+6)
 return l===0?[a,core[0],core[1],u,b,v,core[2],core[3],x,core[4],w,y,core[5],z,c]:[a,core[0],u,core[1],v,b,core[2],w,core[3],x,core[4],y,core[5],z,c]
}
function path(l){
 level=l
 const count=units(l).filter(c=>state.done.includes(c.id)).length
 $('meter').innerHTML=`${count} of ${units(l).length} lessons completed <progress value="${count}" max="${units(l).length}"></progress>`
 $('workbook').innerHTML=btn(icon('book')+' Vocabulary workbook','vocab()','')+btn('Skills checklist','coverage()','')+btn('Exam study guide '+icon('arrow'),'examGuide()','')
 $('levels').innerHTML=levels.map((x,i)=>btn(`<b>${x}</b>${names[i]}`,`path(${i})`,l==i?'selected':'')).join('')
 $('grid').innerHTML=units(l).map(({topic,id,skill},pos)=>{
  const i=pos%6
  const pic=['lantern.svg','bamboo.svg','tower.svg','plum.webp','peaks.webp','lantern.svg'][i]
  return `<button class="tile" style="--tint:${['#fcf0e7','#eff3e9','#edf2f4','#fbefef','#ecf3ee','#faf2df'][i]};--accent:${['#b5382a','#38654b','#385e7c','#974545','#2d625c','#926425'][i]};background-image:url(assets/images/${pic});background-blend-mode:multiply" onclick="lesson(${id})"><span class="tag">${icon(skill?'book':['cards','text','book','pen','sound','mic'][id%6])} ${skill||skills[id%6]}</span><h3>${topic}</h3><small>${state.done.includes(id)?'✓ Completed':`Lesson ${String(pos+1).padStart(2,'0')} &nbsp; · &nbsp; ${skill?'Workshop':'Practice'}`}</small>${icon('arrow')}</button>`
 }).join('')
}
path(0)
function resumeLesson(){lesson((units(level).find(c=>!state.done.includes(c.id))||units(level)[0]).id)}
function card([z,p,e],art='',front=false){
 const size=Math.min(9,17/z.length)
 return `<span class="card ${art}"><span class="han" style="font-size:${size}em;margin-top:${4.23/size}em;height:${10/size}em;line-height:${10/size}em">${z}</span><span class="pin" style="font-size:${p.length>10?1.6:2.2}em">${front?'•••':p}</span><span class="meaning">${front?'Tap to reveal':e}</span></span>`
}
const nature=course[3].words
$('fan').innerHTML=card(nature[1],'water')+card(nature[2],'flower')+card(nature[0])
let words,index,group
function deck(only=false,g=level){
 group=only?6:+g
 words=group==6?nature:group==7?[...course,...cases].flatMap(c=>c.words).filter(w=>!state.known.includes(w[0])):units(group).flatMap(c=>c.words||[])
 index=0
 review()
}
function review(reveal=false){
 const w=words[index]
 show(`<div class="tag">Flashcards</div><p><select aria-label="Choose deck" onchange="deck(false,this.value)">${[...levels.map((x,i)=>x+' · '+names[i]),'Nature characters','Still learning'].map((x,i)=>`<option value="${i}" ${group==i?'selected':''}>${x}</option>`).join('')}</select></p>`+
 (w?`<div class="row"><button aria-label="Previous" onclick="move(-1)">← Back</button>${index+1} / ${words.length}<button onclick="move(1)">Next →</button></div>
 ${btn(card(w,['','water','flower'][index%3],!reveal),`review(${!reveal})`,'study')}
 <div class="actions center">${btn(icon('sound')+' Listen','speak(words[index][0])')}${btn(icon('pen')+' Write','pad(words[index][0],-1)')}${btn(state.known.includes(w[0])?'✓ Known · Undo':'I know this','mark()','primary')}</div>`:'All words learned. Choose a deck to review.'))
}
function move(i){index=(index+i+words.length)%words.length;review()}
function mark(){
 const z=words[index][0],k=state.known
 if(k.includes(z))k.splice(k.indexOf(z),1)
 else k.push(z)
 save()
 if(group==7){words.splice(index,1);index%=words.length||1;review()}else move(1)
}
async function speak(text,source){
 const fail=()=>{if(!$('audioError')&&modal.open)$('panel').insertAdjacentHTML('beforeend','<p id="audioError" role="alert">Audio unavailable. Enable a Mandarin speech voice on this device and try again.</p>')}
 if(source||(typeof clips!='undefined'&&text in clips)){
  player.src=source||`assets/audio/lessons/${clips[text]}.mp3`
  try{await player.play();return}catch(e){if(e.name=='AbortError')return}
 }
 if(!window.speechSynthesis)return fail()
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(text)
 u.lang='zh-TW';u.rate=.85
 const voices=speechSynthesis.getVoices()
 u.voice=voices.find(v=>/zh[-_]TW/i.test(v.lang))||voices.find(v=>/zh[-_]CN/i.test(v.lang))||null
 u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()}
 speechSynthesis.speak(u)
}
function lesson(id){
 if(id>=54)return caseLesson(cases[id-54])
 if(id>=36)return workshop(workshops[id-36])
 const c=course[id],i=id%6
 show(heading(levels[Math.floor(id/6)]+' · '+skills[i],c.topic)+`<div class="lesson-text">
 <div class="guide">Goal: ${c.prompt}</div>
 <strong>1. Meet the words</strong>
 <p>Tap a word to hear it. Say it back, then cover the English and try to recall its meaning.</p>
 ${c.words.map(([z,p,e])=>btn(`<b>${z}</b><span>${p}<br><small>${e}</small></span>${icon('sound')}`,`speak('${z}')`,'entry')).join('')}
 <p><strong>2. ${i==4?'Listen first, then check the words':'Try a sentence'}</strong></p>
 ${btn(icon('sound')+' Play sentence',`speak('${c.zh}')`)}
 ${i==4?'<details><summary>Show sentence</summary>':''}<p><span class="zh">${c.zh}</span><br>${c.py}<br>${c.en}</p>${i==4?'</details>':''}
  <p>${c.tip}</p>${extraPractice(c)}<h3>5. Your turn</h3>
  ${i==3?'<p>Follow the arrows to trace each character, then write it from memory.</p>':`<p>${c.prompt}</p>`}
  ${btn(icon('pen')+' Trace & write',`pad('',${id})`)}
  ${i==3?writingBox():recorder()}
  ${applyLesson(c)}
  <details><summary>Practice checklist</summary>Listen again. Did you keep the words in order? Check tones, numbers and small words. Repeat once without reading. Write the key words from memory and compare them with the examples.</details></div>
 <div class="actions">${next('Take quiz',`quiz(${id})`)}${btn('Lessons','modal.close()')}</div>`)
}
function stats(){
 show(heading(storageAvailable?'Saved on this device':'Session only · storage unavailable','My progress')+`<p>${state.done.length} of ${course.length+workshops.length} lesson quizzes passed · ${state.known.length} words learned</p>`+levels.map((x,i)=>`<div class="entry">${x} · ${names[i]}<progress max="${units(i).length}" value="${units(i).filter(c=>state.done.includes(c.id)).length}"></progress></div>`).join('')+btn('Skills checklist','coverage()')+`<h3>Latest scores</h3><p id="scores"></p>`+btn('Review remaining words','deck(false,7)'))
 $('scores').style.whiteSpace='pre-line'
 $('scores').textContent=Object.entries(state.results).map(([k,v])=>k+': '+v).join('\n')||'Take a quiz to see your first score.'
}
const examButtons=btn('<h3>TOCFL</h3><small>Listening & reading · 100 questions</small>','setup(0)','tile')+btn('<h3>HSKK</h3><small>Spoken Mandarin · 3 levels</small>','setup(1)','tile')
$('exams').innerHTML=examButtons
function exams(){show(heading('Practice center','Mock exams')+examButtons+btn('Exam study guide','examGuide()'))}
let questions,cursor,answers,quizId,examTitle,deadline,band
function question(text,opts,audio='',context=''){
 return {text,choices:shuffle(opts),correct:opts[0],audio,context}
}
function wordQ(w,pool,mode){
 const col=mode==2?0:2
 const opts=[w[col],...shuffle(pool.filter(x=>x[col]!=w[col])).slice(0,3).map(x=>x[col])]
 return question(mode==2?`Which word means “${w[2]}”?`:mode==1?'What does the recording mean?':`What does ${w[0]} mean?`,opts,mode==1?w[0]:'',mode?'':w[1])
}
function cloze(c){
 const w=c.words.findLast(w=>c.zh.includes(w[0]))
 return question('Complete the sentence.',[w,...c.words.filter(x=>x!=w)].map(x=>x[0]),'',c.zh.replaceAll(w[0],'＿＿')+'<br><small>'+c.en+'</small>')
}
function quiz(id){
 if(id>=36){
  const c=workshops[id-36]
  quizId=id;examTitle=levels[c.level]+' · '+c.topic
  questions=c.qs.split('|').map(row=>{const [q,...a]=row.split('~');return question(q,a)})
  if(c.words){
   questions[0].audio=c.zh
   questions[1].context=c.zh
   questions.unshift(...c.words.map((w,i)=>wordQ(w,c.words,[0,1,2,2][i])))
   questions.push(question('What is the overall meaning?', [c.en,...shuffle(cases.filter(t=>t.level===c.level&&t!==c)).slice(0,2).map(t=>t.en)],'',c.zh))
  }
  answers=[];cursor=0;return ask()
 }
 const c=course[id]
 quizId=id;examTitle=levels[Math.floor(id/6)]+' · '+c.topic
 questions=[...c.words.map((w,i)=>wordQ(w,c.words,[0,2,1,2][i])),cloze(c),question(c.q,c.options,id%6==4?c.zh:'',id%6==4?'':c.zh),...extraQuestions(c)]
 answers=[];cursor=0;ask()
}
function setup(oral){
 show(heading('Unofficial practice',oral?'HSKK · Speaking':'TOCFL · Listening & reading')+
 (oral?`<p>Classic HSKK format. Check your registration: newer HSK speaking levels 3–6 use different task counts. Listen, record and rate your response. You control when to advance.</p>`:
 `<p>50 listening questions (60 minutes), then 50 reading questions (60 minutes). This course review uses English prompts and a raw score. It does not predict an official result.</p>`)+
 `<p>Test the audio before starting. Closing the exam ends the attempt.</p>`+btn(icon('sound')+' Test audio',`speak('你好，歡迎參加考試。')`)+
 (oral?['Basic · 27 tasks','Intermediate · 14 tasks','Advanced · 6 tasks']:['Band A · A1–A2','Band B · B1–B2','Band C · C1–C2']).map((x,i)=>btn(x+icon('arrow'),`${oral?'oralStart':'mock'}(${i})`,'choice')).join(''))
}
function mock(b){
 const topics=course.slice(b*12,b*12+12),pool=topics.flatMap(c=>c.words)
 examTitle='TOCFL · Band '+'ABC'[b];quizId=null
 const matching=c=>question('Choose the best translation.',[c,...shuffle(topics.filter(t=>t!=c)).slice(0,3)].map(t=>t.en),c.zh)
 questions=[
 ...shuffle(pool).slice(0,26).map(w=>wordQ(w,pool,1)),
 ...shuffle(topics).map(matching),
 ...shuffle(topics).map(c=>question(c.q,c.options,c.zh)),
 ...shuffle(pool).slice(0,14).map(w=>wordQ(w,pool,2)),
 ...shuffle(topics).map(cloze),
 ...shuffle(topics).map(c=>question(c.q,c.options,'',c.zh)),
 ...shuffle(readings[b]).flatMap(([passage,...items])=>items.map(item=>{
  const [q,...choices]=item.split('|')
  return question(q,choices,'',passage)
 }))
 ]
 answers=[];cursor=0;deadline=Date.now()+3600000;ask()
}
function clock(end,expire){
 const update=()=>{
  const s=Math.max(0,Math.ceil((end-Date.now())/1000))
  $('clock').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
  if(!s){clearInterval(timer);expire()}
 }
 timer=setInterval(update,500);update()
}
function ask(){
 const q=questions[cursor],test=quizId==null
 show(`<div class="tag">${test?(cursor<50?'Listening':'Reading'):'Lesson quiz'} · ${cursor+1} / ${questions.length} &nbsp; <span id="clock"></span></div><h2>${q.text}</h2>`+
 (q.audio?btn(icon('sound')+' Play audio','speak(questions[cursor].audio)')+`<details><summary>Show transcript</summary>${q.audio}</details>`:`<p class="zh">${q.context}</p>`)+
 q.choices.map((x,i)=>btn(x,`answer(${i})`,'choice')).join(''))
 if(test)clock(deadline,()=>{cursor=cursor<50?50:100;advance()})
}
function answer(i){
 const q=questions[cursor]
 answers[cursor++]=q.choices[i]
 if(quizId===-1){
  const missed=new Set(state.missed)
  if(answers[cursor-1]===q.correct)missed.delete(q.term)
  else missed.add(q.term)
  state.missed=[...missed];save()
 }
 if(quizId==null)return advance()
 show(heading('Quiz feedback',q.correct==q.choices[i]?'Correct!':'Try to remember')+`<p>${q.audio||q.context}</p><p>Answer: <strong>${q.correct}</strong></p>`+next(cursor==questions.length?'See score':'Next question','advance()'))
}
function advance(){
 if(quizId==null&&cursor==50)return show(heading('Part 1 complete','Reading')+'<p>You have 60 minutes for the next 50 questions.</p>'+next('Start reading','deadline=Date.now()+3600000;ask()'))
 if(cursor<questions.length)return ask()
 const right=(q,i)=>answers[i]==q.correct
 const score=questions.filter(right).length,ratio=`${score} / ${questions.length}`,threshold=Math.ceil(questions.length*.75),pass=score>=threshold
 state.results[examTitle]=ratio
 if(quizId>=0&&quizId!=null&&pass&&!state.done.includes(quizId))state.done.push(quizId)
 save();path(level)
 const listening=questions.slice(0,50).filter(right).length
 const sequence=levels.flatMap((_,l)=>units(l)),following=sequence[sequence.findIndex(c=>c.id==quizId)+1]
 show(heading(examTitle,ratio)+`<p>${quizId==null?`Listening ${listening}/50 · Reading ${score-listening}/50`:quizId===-1?'Vocabulary review finished.':pass?'Lesson completed!':`Score at least ${threshold} to complete this lesson.`}</p>`+
  (quizId==null?btn('Mock exams','exams()'):quizId===-1?btn('Back to workbook','vocab(bookLevel,bookPage,true)'):`<div class="actions">${pass&&following?next('Next lesson',`path(${following.level??Math.floor(following.id/6)});lesson(${following.id})`):''}${btn('Retry quiz','quiz(quizId)')}${btn('Review lesson','lesson(quizId)')}</div>`)+
 questions.map((q,i)=>right(q,i)?'':`<p>${i+1}. ${q.audio||q.context} ${q.text}<br>Your answer: ${answers[i]||'Skipped'}<br><b>Correct: ${q.correct}</b></p>`).join(''))
}
function recorder(){
 return `<div id="record"><button class="outline" onclick="record()">${icon('mic')} Record answer</button><small>Recordings stay here until you move on.</small></div>`
}
async function record(){
 const box=$('record')
 box.textContent='Allow microphone access…'
 let input
 try{
  input=await navigator.mediaDevices.getUserMedia({audio:true})
  if(!box.isConnected||!modal.open){input.getTracks().forEach(t=>t.stop());return}
  stream=input
  const r=rec=new MediaRecorder(input),parts=[]
  r.ondataavailable=e=>parts.push(e.data)
  r.onstop=()=>{
   input.getTracks().forEach(t=>t.stop())
   if(clip)URL.revokeObjectURL(clip)
   clip=URL.createObjectURL(new Blob(parts,{type:r.mimeType}))
   box.innerHTML=`<audio controls src="${clip}"></audio>`+btn('Record again','record()')
  }
  r.start()
  box.innerHTML=btn('Stop recording','rec.stop()','primary')
 }catch{
  input?.getTracks().forEach(t=>t.stop())
  box.textContent='Microphone unavailable. Practice aloud and rate your answer yourself.'
 }
}
const responses=['你叫什麼名字？','你是哪裡人？','你幾歲了？','今天星期幾？','你家有幾個人？','你喜歡吃什麼？','你每天幾點起床？','你會說中文嗎？','你怎麼去學校？','今天天氣怎麼樣？']
const stories=[
 '上個月，小林搬到了公司附近。他原以為可以每天多睡半小時，沒想到新家旁邊有個市場，天還沒亮就很熱鬧。後來他決定早點起床，去市場買菜，自己做早餐，反而比以前健康了。',
 '為了鼓勵閱讀，街坊們在公園設立了一個小書櫃，任何人都可以自由借書。起初大家擔心書會越來越少。半年過去了，附近的居民不斷捐書，現在他們正準備增設第二個書櫃。',
 '一家餐廳開始讓客人選擇飯量，少點飯的人可以享有折扣。雖然每份餐點的收入略有下降，但是廚餘減少了一半，處理垃圾的費用也降低了。老闆打算繼續推行這個措施。'
]
const topics=[
 ['請介紹一下你的家人。','你週末喜歡做什麼？為什麼？'],
 ['請介紹一次難忘的旅行。','你覺得在家學習和在學校學習各有什麼好處？'],
 ['有人認為科技拉近了人與人的距離，你怎麼看？','城市發展與歷史建築的保存應如何取得平衡？請舉例說明。']
]
function oralStart(b){
 band=b;cursor=0;answers=[];examTitle='HSKK · '+['Basic','Intermediate','Advanced'][b]
 const repeat=course.slice(b*12,b*12+(b?10:15)).map(c=>['Listen and repeat',c.zh,10,true])
 const parts=[responses.map(t=>['Listen and reply',t,10,true]),['valley','plum'].map(t=>['Describe the picture',t,120,false,true]),[['Read aloud','人們常把效率理解為在更短的時間內完成更多的工作。然而，如果缺乏明確的目標，再快的速度也可能讓我們離目的地越來越遠。因此，在忙碌之餘，我們有必要停下腳步，思考哪些事情真正值得投入時間。',120]]]
 questions=[...(b==2?stories.map(t=>['Listen and retell',t,120,true]):repeat),...parts[b],...topics[b].map(t=>['Answer in Mandarin',t,b?150:90])]
 oral()
}
function oral(){
 if(cursor==questions.length){
  const result=`${answers.reduce((s,n)=>s+n,0)} / ${2*cursor} (self-rated)`
  state.results[examTitle]=result;save()
  return show(heading(examTitle,'Practice complete')+`<p>${result}</p><p>Tasks to repeat: ${answers.flatMap((n,i)=>n<2?[i+1]:[]).join(', ')||'None'}</p>`+btn('Mock exams','exams()'))
 }
 if(cursor==[25,10,3][band])return show(heading('Preparation time','Plan your answers')+`<b id="clock"></b>`+questions.slice(cursor).map(q=>q[4]?`<img style="width:100%" src="assets/images/${q[1]}.webp" alt="Picture prompt">`:`<p>${q[1]}</p>`).join('')+next('Ready','task()'))||clock(Date.now()+[7,10,11][band]*60000,task)
 task()
}
function task(){
 const [title,t,seconds,audio,pic]=questions[cursor]
 show(heading(`${examTitle} · ${cursor+1} / ${questions.length}`,title)+
  (audio?btn(icon('sound')+' Play prompt','speak(questions[cursor][1])')+`<details><summary>Check transcript</summary>${t}</details>`:pic?`<img style="width:100%" src="assets/images/${t}.webp" alt="Picture prompt">`:`<p class="zh">${t}</p>`)+
 `<div class="entry">${btn('Start timer',`clockStart(${seconds})`)}<b id="clock">${seconds}s</b></div>`+recorder()+
 `<p>Rate your accuracy, tones and fluency.</p><div class="actions">${['0 · Missed','1 · Partial','2 · Clear'].map((x,i)=>btn(x,`answers.push(${i});cursor++;oral()`)).join('')}</div>`)
}
function clockStart(s){clearInterval(timer);clock(Date.now()+s*1000,()=>{if(rec?.state=='recording')rec.stop();$('clock').textContent='Time up'})}
