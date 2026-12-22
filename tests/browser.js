// Loaded only by tests/validate.py in a disposable copy of index.html.
async function validateSite(){
  const stage=text=>parent.postMessage({stage:text},'*')
  stage('loading assets')
  const check=(ok,message)=>{if(!ok)throw new Error(message)}
  const issues=[]
  window.addEventListener('error',e=>issues.push(e.message||e.target.src),true)
  const fits=label=>check(document.documentElement.scrollWidth<=innerWidth+1 &&
    (!modal.open||modal.scrollWidth<=modal.clientWidth+1),`Horizontal overflow: ${label}`)
  const loadImage=async src=>{
    const img=new Image()
    img.src=src
    await new Promise((resolve,reject)=>{
      if(img.complete)return img.naturalWidth?resolve():reject(Error(src))
      img.onload=resolve
      img.onerror=()=>reject(Error(src))
    })
  }
  const sources=new Set()
  for(const [el,pseudo] of [[document.querySelector('.hero'),null],
      [document.querySelector('.card'),'::before'],[document.querySelector('.flower'),'::before'],
      ...[...document.querySelectorAll('#grid .tile')].map(el=>[el,null])]){
    const bg=getComputedStyle(el,pseudo).backgroundImage
    for(const m of bg.matchAll(/url\("([^"]+)"\)/g))sources.add(m[1])
  }
  check(sources.size===6,'Missing illustration references')
  await Promise.all([...sources].map(loadImage))
  stage('fonts')
  await document.fonts.ready
  fits('home')
  check(document.fonts.check('16px DM')&&document.fonts.check('32px Brush'),'Fonts not loaded')
  check(typeof strokes==='undefined','Stroke data should load on first use')
  stage('loading strokes')
  await pad()
  check(typeof strokes==='object'&&$('char-info').textContent.includes('mountain'),'Initial pad')
  async function play(button,expected){
    stage('playing '+expected)
    await button.onclick()
    check(player.src.includes(expected)&&!player.error&&!player.paused,`Audio: ${expected}`)
    player.pause()
  }
  await play(document.querySelector('.pad-listen'),'shan1.mp3')
  pad('銀行',10)
  pick(1)
  await play(document.querySelector('.pad-listen'),'hang2.mp3')
  await play(document.querySelectorAll('.pad-listen')[1],`lessons/${clips['銀行']}.mp3`)
  setMode(false)
  check(!guided&&$('char-info').textContent.includes('háng'),'Free writing context')
  fits('pad')
  pad('山',10)
  setMode(false)
  const canvas=$('paper'), rect=canvas.getBoundingClientRect()
  // Replay pointer input without requiring a physical pointer for capture.
  canvas.setPointerCapture=()=>{}
  function draw(points){
    points.forEach(([x,y],i)=>{
      const type=i===0?'pointerdown':i===points.length-1?'pointerup':'pointermove'
      canvas.dispatchEvent(new PointerEvent(type,{pointerId:1,clientX:rect.left+x*rect.width/1024,clientY:rect.top+y*rect.height/1024}))
    })
  }
  draw([...median()].reverse())
  check(!ink.length&&$('pad-tip').textContent.includes('Reverse'),'Free write: reversed stroke')
  draw(currentData().medians[1].map(([x,y])=>[x,900-y]))
  check(!ink.length,'Free write: wrong order')
  for(let i=0;i<3;i++)draw(median())
  draw([[0,0],[100,100]])
  check(ink.length===3&&$('stroke-info').textContent.includes('Complete'),'Free write: completion')
  document.querySelector('[onclick^="ink.pop"]').click()
  check(ink.length===2,'Free write: undo')
  draw(median())
  check(ink.length===3,'Free write: retry')
  pad('溼',10)
  draw([[10,10],[100,100]])
  check(ink.length===1&&$('pad-tip').textContent.includes('No stroke data'),'Unguided form')
  for(const [char,data] of Object.entries(strokes)){
    for(const points of data.medians){
      check(follows(points,points)&&!follows([...points].reverse(),points),`Direction: ${char}`)
    }
  }
  for(const [py] of [...Object.values(freeOnly),...Object.values(inContext)]){
    check(syllables[py],`Missing syllable: ${py}`)
  }
  for(const [word] of glossary){
    check([...word].every(z=>strokes[z]||freeOnly[z]),`Missing writing entry: ${word}`)
  }
  let count=0
  const ids=new Set()
  const validQuestion=q=>{
    check(q.text&&q.correct&&q.choices.length>=3&&q.choices.includes(q.correct),`Bad question: ${q.text}`)
    check(new Set(q.choices).size===q.choices.length,`Duplicate answers: ${q.text}`)
    check(!q.audio||q.audio in clips,`Missing prompt: ${q.audio}`)
  }
  for(let l=0;l<levels.length;l++){
    stage('lessons '+l)
    path(l)
    check($('grid').children.length===15,'Lesson tiles')
    deck()
    check(words.length===48,'Deck size')
    for(const [z] of words)check(z in clips,`Missing card audio: ${z}`)
    review(true);move(1);move(-1)
    check(index===0,'Card navigation')
    for(const c of units(l)){
      ids.add(c.id)
      lesson(c.id)
      check(!$('panel').textContent.includes('undefined'),`Lesson: ${c.topic}`)
      fits(c.topic)
      if(c.zh)check(c.zh in clips,`Missing lesson audio: ${c.topic}`)
      pad('',c.id)
      check(padChars.length>0&&$('char-info').textContent,`Missing characters: ${c.topic}`)
      quiz(c.id)
      questions.forEach(validQuestion)
      count+=questions.length
      for(const q of questions){
        answer(q.choices.indexOf(q.correct))
        advance()
      }
      check(state.done.includes(c.id),`Score: ${c.topic}`)
    }
  }
  check(ids.size===90&&count===616,'Course totals')
  check(JSON.parse(localStorage.getItem('garden-v1')).done.length===90,'Progress persistence')
  for(let b=0;b<3;b++){
    stage('exams '+b)
    mock(b)
    check(questions.length===100&&questions.filter(q=>q.audio).length===50,'TOCFL sections')
    questions.forEach(validQuestion)
    for(const q of questions){
      if(cursor===50)document.querySelector('#panel .primary').click()
      answer(q.choices.indexOf(q.correct))
    }
    check(state.results[examTitle]==='100 / 100','TOCFL scoring')
    oralStart(b)
    check(questions.length===[27,14,6][b],'Speaking task count')
    for(const q of questions){
      if(q[3])check(q[1] in clips,'Missing speaking audio')
      if(q[4])await loadImage(`assets/images/${q[1]}.webp`)
      if(cursor===[25,10,3][b])task()
      document.querySelector('#panel .actions button:last-child').click()
    }
    check(state.results[examTitle]?.includes('self-rated'),'Speaking results')
  }
  vocab(8)
  $('lookup').value='銀行';book(0)
  check(bookSet.some(w=>w[0]==='銀行'),'Vocabulary search')
  bookQuiz()
  questions.forEach(validQuestion)
  grammarList()
  check($('grammar').querySelectorAll('label').length===496,'Grammar index')
  stats();fits('progress')
  check(issues.length===0,issues.join('; '))
  return `PASS: ${innerWidth}x${innerHeight} viewport, ${ids.size} lessons, ${count} questions, 6 mocks, writing, audio and progress`
}
function report(message){
  parent.postMessage(message,'*')
}
validateSite().then(report,error=>report(String(error)+'\n'+error.stack))
