const cases=(firstCases+'\n'+laterCases).split('\n').map((row,n)=>{
 const [topic,vocab,zh,py,en,note,q1,q2,prompt,model]=row.split('|')
 const words=vocab.split('/').map(s=>{const [z,p,...e]=s.split(' ');return [z,p,e.join(' ')]})
 return {topic,words,zh,py,en,body:zh+note,note,prompt,model,qs:q1+'|'+q2,id:n+54,level:Math.floor(n/6),skill:['Conversation','Listening','Grammar','Reading','Writing','Speaking'][n%6]}
})
workshops.push(...cases)
function applyLesson(c){
 const example=cases[c.id]
 return `<h3>6. Listen without the text</h3>
 <p>Try a new situation: ${example.topic.toLowerCase()}. Listen for the key words. ${example.qs.split('~')[0]}</p>
 ${btn(icon('sound')+' Play related passage',`speak(cases[${c.id}].zh)`)}
 <details><summary>Check your listening</summary><p>${example.qs.split('~')[1]}</p>
 <p class="zh">${example.zh}</p><p>${example.py}</p><p>${example.en}</p></details>
 <h3>7. Put it into practice</h3><p>${example.prompt}</p>
 ${c.id%6===3?'':writingBox()}<details><summary>Compare your answer</summary>${example.model}<p>${example.note}</p></details>`
}
function caseLesson(c){
 const [check,answer]=c.qs.split('|')[0].split('~')
 const goals=[
 'Speak each turn twice. Swap roles and change one detail without changing the meaning of the question.',
 'Listen without the transcript. Make a note of the speaker, the change or problem, and the outcome.',
 'Find the linking words. Cover the second half of a sentence and predict how it ends.',
 'Read once for the main idea. Read again and underline the exact words that justify your answer.',
 'Draft a response. Read it aloud and revise any unclear reference, missing time or incomplete sentence.',
 'Record your answer. Listen for missing words and pauses inside phrases, then try it again without notes.'
 ]
 const targets=['2 short sentences','3 linked sentences','a short paragraph','two connected paragraphs','a structured response with evidence','a nuanced response that addresses another view']
 show(heading(levels[c.level]+' · '+c.skill,c.topic)+`<div class="lesson-text">
 <div class="guide"><b>Goal</b><p>${c.prompt}</p>${goals[c.id%6]}</div>
 <h3>1. Learn four words</h3><p>Listen and say each word. Tap the pencil to learn the characters one at a time.</p>
 ${c.words.map(([z,p,e],i)=>`<div class="term row">${btn(`${icon('sound')} <span>${z} · ${p}</span>`,`speak('${z}')`,'')}<span>${e}</span><button aria-label="Write ${z}" onclick="pad('${z}',${c.id})">${icon('pen')}</button></div>`).join('')}
 <h3>2. Listen for a detail</h3><p>${check}</p>
 ${btn(icon('sound')+' Play the passage',`speak('${c.zh}')`)}
 <details><summary>Check the detail</summary>${answer}. Play it once more and listen for the words that gave you the answer.</details>
 <h3>3. Read in short groups</h3>
 <div class="guide zh" lang="zh-Hant">${c.zh}</div>
 <details><summary>Pronunciation</summary>${c.py}</details><details><summary>English meaning</summary>${c.en}</details>
 <h3>4. How it works</h3><p>${c.note}</p>
 ${btn(icon('pen')+' Trace these characters',`pad('',${c.id})`)}
 <h3>5. Say it in your own words</h3><p>${c.prompt}</p>${recorder()}
 <h3>6. Write and revise</h3><p>Aim for ${targets[c.level]}. Start from your spoken answer. Check word order and punctuation before comparing with the short model.</p>
 ${writingBox()}<details><summary>Compare with a model</summary><p class="zh">${c.model}</p>Other answers can work. Did you address every part of the task? Change one detail and try again.</details>
 <h3>7. Review tomorrow</h3><p>Recall all four words without looking. Listen once and retell the passage. Record any details you missed.</p>
 </div><div class="actions">${next('Take quiz',`quiz(${c.id})`)}${btn('Lessons','modal.close()')}</div>`)
}
const canDo=[
 ['Greet someone, ask their name and introduce a friend.','Hear the difference between a question and a statement. Identify a price, quantity or location.','Read a short sign, menu and greeting without Pinyin.','Write your name, a price and two sentences about your family.'],
 ['Ask for directions and handle a changed reservation.','Follow a time change and repeat a phone message accurately.','Find exceptions in a schedule and identify extra charges.','Write a polite refusal and suggest another time.'],
 ['Retell a lost-property story in sequence and handle a return.','Distinguish conditions, results and unexpected events in a short report.','Explain a rule, an exception and their consequences.','Draft clear instructions and a reasoned request.'],
 ['Negotiate a compromise and support your opinion with examples.','Separate commitments from proposals in a discussion.','Compare figures, requirements and author attitudes.','Summarize a meeting and report a change in percentages.'],
 ['Give an accurate retelling and mediate between conflicting proposals.','Identify implicit requests, qualifications and lecture structure.','Distinguish assumptions, evidence and uncertain conclusions.','Synthesize sources and preserve conditions in a formal summary.'],
 ['Defend a position, respond to objections and adapt your register.','Recognize irony and unstated intentions in spontaneous conversation.','Explain ambiguous imagery and compare competing interpretations.','Write a sustained argument with evidence, a counterargument and a precise conclusion.']
]
function coverage(){
 show(heading('Study plan','Skills by level')+`<div class="lesson-text resources">
 <p>Use a new text, recording or conversation for each check. Tick it only after you can do the task without hints. These checks are separate from quiz scores.</p>
 ${canDo.map((goals,l)=>`<details ${l===level?'open':''}><summary>${levels[l]} · ${names[l]} · ${units(l).length} lessons</summary>
 ${goals.map((goal,i)=>`<label class="goal"><input type="checkbox" ${state.checks?.[l+'-'+i]?'checked':''} onchange="setCheck('${l}-${i}',this.checked)"><span><b>${['Speaking','Listening','Reading','Writing'][i]}</b><br>${goal}</span></label>`).join('')}
 ${btn('Open '+levels[l]+' lessons',`path(${l});modal.close();location.hash='lessons'`)}</details>`).join('')}
 <h3>Reference coverage</h3><p>NAER’s Taiwan Benchmarks for the Chinese Language (TBCL) use their own levels. The A1–C2 sequence here is a study plan, not an official conversion.</p>
 <p><b>Characters:</b> ${benchmark.chars-benchmark.missing.length} of ${benchmark.chars} reference entries have at least one traceable form. Character variants and school stroke conventions may differ.</p>
 <p><b>Vocabulary:</b> ${benchmark.matched.toLocaleString()} of ${benchmark.vocab.toLocaleString()} reference rows have a matching written form in the workbook. This check ignores sense numbers and accepts one listed spelling. It does not check every meaning or pronunciation.</p>
 <p><b>Grammar:</b> ${benchmark.grammar.length} reference points are indexed for review. The lessons teach a selection. For each unfamiliar pattern, use the linked NAER examples and make your own sentence.</p>
 ${btn('Grammar checklist','grammarList()')}
 <p>For mastery, add extended reading, unscripted conversations with different speakers, and feedback from a proficient teacher on your writing and pronunciation.</p>
 <a href="https://bcoct.naer.edu.tw/MTSS/hanzi/" target="_blank" rel="noopener">NAER characters</a> · <a href="https://bcoct.naer.edu.tw/MTSS/TBCL_table_2026/" target="_blank" rel="noopener">Vocabulary</a> · <a href="https://bcoct.naer.edu.tw/MTSS/grammar/" target="_blank" rel="noopener">Grammar</a></div>`)
}
function setCheck(id,checked){
 state.checks??={}
 if(checked)state.checks[id]=true
 else delete state.checks[id]
 save()
}
function grammarList(){
 show(heading('TBCL · Self-review','Grammar checklist')+`<div class="resources"><p>Search by pattern or level. V = verb, N = noun, Vs = descriptive verb, VP = verb phrase. Use the row number to find an example in the <a href="https://bcoct.naer.edu.tw/MTSS/grammar/" target="_blank" rel="noopener">official table</a>.</p>
 <p>Mark a pattern when you can explain it and make two new sentences. A tick records your own review.</p>
 <div class="row"><select aria-label="TBCL grammar level" id="gLevel" onchange="grammarRows()"><option value="">All levels</option>${[...new Set(benchmark.grammar.map(x=>x[1]))].map(l=>`<option value="${l}">TBCL ${l}</option>`).join('')}</select>${btn('Back to skills','coverage()','')}</div>
 <p><input id="lookup" placeholder="Search grammar, e.g. 把" aria-label="Grammar pattern" oninput="grammarRows()"></p><div id="grammar"></div></div>`)
 grammarRows()
}
function grammarRows(){
 const term=$('lookup').value.trim(),l=$('gLevel').value
 const matches=benchmark.grammar.filter(([z,n])=>(!l||l===n)&&z.includes(term))
 $('grammar').innerHTML=`${matches.length} points`+matches.map(([z,n,id])=>`<label class="goal"><input type="checkbox" ${state.checks?.['g'+id]?'checked':''} onchange="setCheck('g${id}',this.checked)"><span>${id}. ${z} · TBCL ${n}</span></label>`).join('')
}
