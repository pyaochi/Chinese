// Three workshops per level. The original lesson IDs stay stable for saved progress.
const workshops=[
 ['Pinyin & tones','First sounds',`Chinese is written with characters. A character usually represents one spoken syllable. Pinyin uses familiar letters to show how to say it. Start with one sound: mā.
|Make a syllable|Close your lips to hum “mmm.” Open them for “ah.” Put them together: m + a = ma. The starting sound is the initial. The rest is the final. A line above the vowel tells you how your voice moves. In 媽 mā, keep it high and steady.
|Try the six simple vowels|<b>a</b> like “ah” · <b>o</b> round your lips for “oh” · <b>e</b> say a deep “uh” · <b>i</b> usually “ee” · <b>u</b> like “oo” · <b>ü</b> say “ee” with rounded lips. Try lù 路 (road) and lǜ 綠 (green). These English hints are approximate.
|Change your voice, change the meaning|Tap each sound. Move your hand along with your voice. Say one row at a time. @tones@ A syllable without a tone mark is often short and light: the second ma in 媽媽 māma. In a sentence, tone three often stays low.
|Read your first word|你 nǐ = you. 好 hǎo = good. 你好 nǐ hǎo = hello. Both syllables have tone three. When you say them together, the first sounds like tone two: ní hǎo. The spelling keeps the original marks.
|Keep this sound chart handy|@chart@`,0,'Read mā, má, mǎ, mà. Then greet someone with nǐ hǎo.','媽 mā → 麻 má → 馬 mǎ → 罵 mà. Keep the m and a the same. Only change pitch.','What does Pinyin show?~How to pronounce Mandarin~Stroke order~A word’s price|Which part starts mā?~m~a~ā alone|Which sound rises?~má~mā~mà|Which means horse?~馬 mǎ~媽 mā~罵 mà|How do you make ü?~Say ee with rounded lips~Open wide for ah~Hum with closed lips|How does the first tone move?~High and steady~Down sharply~Up sharply|Which syllable has a light tone in māma?~The second~The first~Both|How does nǐ sound in nǐ hǎo?~ní~nì~nī'],
 ['Numbers & questions','Essentials',`Imagine buying two cups of tea. You need to say what you want, count it, and ask the price.
|Count on your fingers|零 líng 0 · 一 yī 1 · 二 èr 2 · 三 sān 3 · 四 sì 4 · 五 wǔ 5 · 六 liù 6 · 七 qī 7 · 八 bā 8 · 九 jiǔ 9 · 十 shí 10. 十一 shíyī is ten plus one. 二十 èrshí is two tens. 二十三 èrshísān is 23. 百 bǎi means hundred, 千 qiān thousand, 萬 wàn ten thousand.
|Count real things|Use number + counting word + thing. 一個人 yí ge rén = one person. 兩杯茶 liǎng bēi chá = two cups of tea. 三本書 sān běn shū = three books. Use 兩 before most counting words. Use 二 when reading the digits in a phone number.
|Ask for information|多少錢？Duōshao qián? How much? 幾個人？Jǐ ge rén? How many people? 誰 shéi asks who, 哪裡 nǎlǐ where, 什麼 shénme what. Put the question word where the answer belongs: 你喝什麼？Nǐ hē shénme? → 我喝茶。Wǒ hē chá.
|Say yes or no|你喝茶嗎？Nǐ hē chá ma? Do you drink tea? Answer 喝 hē or 不喝 bù hē. Use 沒有 méiyǒu for “do not have.” 你有茶嗎？→ 我沒有茶。`,4,'Order two cups of tea, then ask the price.','我要兩杯茶。多少錢？Wǒ yào liǎng bēi chá. Duōshao qián?','Which is 23?~二十三~三十二~十三|Two cups of tea?~兩杯茶~茶兩杯杯~二茶|Which asks where?~哪裡~誰~什麼|I have no tea?~我沒有茶~我不有茶~我喝茶'],
 ['Listen & repeat','Exam skills',`Start with short sentences. In a repetition task, keep the speaker’s words and order. In a question task, give your own answer.
|Listen in small groups|Play the example without looking. Tap once for each group: 我家 / 有 / 三個人。Wǒ jiā / yǒu / sān ge rén. My family / has / three people. Repeat each piece. Join the pieces on your next try.
|Find the question word|你叫什麼名字？Nǐ jiào shénme míngzi? What is your name? 我叫小林。Wǒ jiào Xiǎolín. I’m Xiaolin. 你幾歲？Nǐ jǐ suì? How old are you? 我十歲。Wǒ shí suì. I’m ten.
|Read a short sign|入口 rùkǒu = entrance. 出口 chūkǒu = exit. Look closely at 入 and 出. Match a sign to the action you need. To leave a station, follow 出口.
|Build a longer reply|Start with one fact. Add a person or activity. 我家有三個人。我和媽媽喝茶。Wǒ jiā yǒu sān ge rén. Wǒ hé māma hē chá. There are three people in my family. Mom and I drink tea.`,2,'Repeat the recording exactly. Then answer 你家有幾個人？ with your own number.','我家有四個人。Wǒ jiā yǒu sì ge rén. There are four people in my family.','Which sign means exit?~出口~入口~人口|What does 幾歲 ask about?~Age~Price~Name|What belongs in a repetition task?~The original words~A personal opinion~A translation|Which reply gives a name?~我叫小林~我十歲~我喝茶'],
 ['Time & routines','Daily life',`Plan a school day. Say who, then when, then where, then what happens.
|Read the clock|早上 zǎoshang morning · 下午 xiàwǔ afternoon · 晚上 wǎnshang evening. 七點半 qī diǎn bàn = 7:30. 八點一刻 bā diǎn yí kè = 8:15. 星期一 xīngqīyī is Monday. 星期日 xīngqīrì is Sunday.
|Put actions in order|我早上在家吃飯。Wǒ zǎoshang zài jiā chīfàn. I eat at home in the morning. 我先吃飯，再上學。Wǒ xiān chīfàn, zài shàngxué. First I eat, then I go to school. 在 marks the place; 再 marks the next action.
|Choose the right “can”|會 huì is a learned skill, 能 néng is ability or circumstances, 可以 kěyǐ asks or gives permission. 我會游泳。Wǒ huì yóuyǒng. I know how to swim. 我可以進來嗎？Wǒ kěyǐ jìnlái ma? May I come in?
|Read a schedule|週一至週五 09:00–17:00。週末休息。Open Monday through Friday, nine to five. Closed weekends. 至 zhì means “to.” Check the day before the hour.`,8,'Tell a classmate when you first eat and when you leave.','我七點吃飯，八點出發。Wǒ qī diǎn chīfàn, bā diǎn chūfā.','When is 下午三點半?~3:30 pm~3:15 am~7:30 pm|Which signals the next action?~再~在~至|Which asks permission?~可以嗎~幾歲~哪裡|Is the example shop open Sunday?~No~Only at nine~All day'],
 ['Things you have done','Grammar',`Think of three pictures: something you are doing now, an event you finished and an experience you have had.
|In progress|我正在看書。Wǒ zhèngzài kàn shū. I am reading. 正在 before the verb focuses on the action now. 門開著。Mén kāi zhe. The door is open. 著 shows a state continuing.
|Finished or experienced?|我昨天看了這部電影。Wǒ zuótiān kàn le zhè bù diànyǐng. I watched this film yesterday. 我看過這部電影。Wǒ kàn guo zhè bù diànyǐng. I have seen it before. 過 points to experience.
|Say what did not happen|我昨天沒去。Wǒ zuótiān méi qù. I did not go yesterday. Drop completed-action 了 after 沒. 我沒去過日本。Wǒ méi qù guo Rìběn. I have never been to Japan.
|Add a reason|因為下雨，所以我沒去。Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù. Because it rained, I did not go. First find the cause, then the result.`,7,'Tell a friend what you did yesterday and one thing you have never done.','我昨天看了電影。我沒去過日本。I watched a film yesterday. I have never visited Japan.','What marks a past experience?~過~正在~嗎|Which means I did not go?~我沒去~我沒去了~我去過|What follows 所以?~Result~Cause~A name only|Which shows reading now?~正在看書~看過書~沒看書'],
 ['Messages & replies','Exam skills',`A message can mention two places or times. Listen to the end before deciding.
|Track a change|本來約三點，現在改成四點。Běnlái yuē sān diǎn, xiànzài gǎi chéng sì diǎn. We first agreed on three; now it is four. Cross out 三點 when you hear 改成.
|Read the request|小安，請帶雨傘，在車站等我。Xiǎo’ān, qǐng dài yǔsǎn, zài chēzhàn děng wǒ. Please bring an umbrella and wait for me at the station. Find the object after 帶 and place after 在.
|Write a reply|好，我四點在車站等你。Hǎo, wǒ sì diǎn zài chēzhàn děng nǐ. Confirm the new time and location. Add 謝謝 xièxie to thank someone.
|Extend an answer|For a weekend question, say what you do, who joins you and why. 我喜歡跟朋友看電影，因為很有趣。Wǒ xǐhuān gēn péngyǒu kàn diànyǐng, yīnwèi hěn yǒuqù. I like watching movies with friends because it’s fun.`,11,'Invite a friend to see a movie. Change the time and confirm it in writing.','本來約六點，現在改成七點，好嗎？Originally six, now seven. Is that okay?','三點改成四點。When do you meet?~Four~Three~Seven|What is 雨傘?~Umbrella~Ticket~Book|Where is 車站?~Station~Park~Market|Which gives a reason?~因為~現在~請'],
 ['Results & directions','Grammar',`An action and its result can fit into two characters. Listen for the second one.
|What happened?|看 kàn = look. 看見 kànjiàn = see. 聽 tīng = listen. 聽懂 tīngdǒng = understand what you hear. 我聽了，可是沒聽懂。I listened but didn’t understand.
|Can you do it?|聽得懂 tīng de dǒng = can understand. 聽不懂 tīng bu dǒng = cannot understand. 請說慢一點。Please speak a little more slowly. Compare 沒聽懂 (a particular result) with 聽不懂 (ability).
|Which direction?|來 lái points toward the speaker, 去 qù away. 請進來。Please come in. 他走出去了。He walked out. Put the movement before the direction.
|Separate three de sounds|漂亮的花 = beautiful flowers. 慢慢地走 = walk slowly. 跑得很快 = run very fast. 的 links a description to a noun, 地 describes how you act, 得 introduces a comment after a verb.`,14,'Explain you heard an announcement but didn’t understand it. Ask for a slower repeat.','我沒聽懂。請再說一次，說慢一點。','Which means can understand?~聽得懂~聽不懂~沒聽懂|Come in toward me?~進來~出去~走開|跑＿很快~得~的~地|慢慢＿走~地~的~得'],
 ['Pictures into stories','Speaking',`Describe a picture in a clear order so someone who cannot see it can follow you.
|Start wide|@picture@ 這是一幅山水畫。This is a landscape painting. Give the setting before listing details.
|Move from near to far|近處有一條小船，遠處有山。There is a small boat nearby and mountains in the distance. Use 左邊 and 右邊 for left and right. 一條 is a counter for a boat here.
|Add an action|一個人正在划船。Someone is rowing. If you infer a feeling, signal uncertainty with 可能: 他可能想回家。He might want to go home.
|Wrap up|這幅畫讓我覺得很平靜。This picture makes me feel calm. Record for 45 seconds. Listen for missing verbs and long pauses.`,15,'Describe the picture again from far to near. Include one fact and one guess.','遠處有山，近處有一條船。船上的人可能在工作。','Which phrase signals a guess?~可能~一定~正在|What does 遠處 mean?~In the distance~On the left~Inside|Which counts the boat here?~條~本~杯|Which describes an action in progress?~正在划船~回家了~很平靜'],
 ['Reading between lines','Exam skills',`Read a short notice twice: first for purpose, then for the details needed to act.
|Check the exception|本館週一休館，遇國定假日則照常開放。Closed Mondays, but open as usual on national holidays. 則 introduces what happens in the exceptional case.
|Follow a reference|王先生借了一本書，隔天就把它還了。Mr. Wang borrowed a book and returned it the next day. 它 refers back to the book. 隔天 means the following day.
|Rebuild the order|先填表，再付款，最後領票。Fill in the form, pay, then collect the ticket. A missing middle sentence should connect the same person and the right time.
|Summarize a notice|Write who is affected, what changes and when. Avoid adding a reason that the notice does not give.`,14,'Rewrite the library schedule in your own words. Explain whether a Monday national holiday is open.','如果星期一是國定假日，圖書館就會開放。','Open on a Monday national holiday?~Yes~No~Only at night|What does 它 replace?~A book~Mr. Wang~The library|What comes before 領票?~付款~回家~吃飯|隔天 means…~The next day~That morning~Last month'],
 ['Focus & responsibility','Grammar',`You can describe the same event from the point of view of the person who acted or the thing affected.
|Begin with the person|小林關上了門。Xiaolin closed the door. Ask who acted, what changed, and what the result was.
|Use 把 for the affected thing|小林把門關上了。The door is known. Put it after 把, then show what happened to it. Put negation before 把: 小林沒把門關上。
|Use 被 for the receiver|門被小林關上了。The door was closed by Xiaolin. The agent may be omitted: 我的手機被偷了。My phone was stolen.
|Highlight a detail|我是昨天到的。It was yesterday that I arrived. 是 … 的 emphasizes a detail about a known event. Ask 你是怎麼來的？ to learn how someone came.`,19,'Describe a broken window from two viewpoints.','他把窗戶打破了。窗戶被他打破了。He broke the window. The window was broken by him.','Which puts the door first?~門被他關上了~他把門關上了~他關門了|Which negation is natural?~沒把門關上~把沒門關上~把門沒關上了|What is stressed in 我是昨天到的?~Time~Price~Distance|What does 怎麼 ask here?~How~Who~When'],
 ['Compare two choices','Speaking',`A clear opinion includes a choice, a reason, an example and a concession.
|Set a fair comparison|在家工作比較自由，在辦公室比較容易討論。Working from home offers freedom; the office makes discussion easier. Compare both options using the same goal.
|Explain with an example|以我為例，我每天可以省下一小時。In my case I can save an hour every day. Avoid switching from a personal example to a claim about everyone.
|Recognize a tradeoff|雖然在家很方便，但有時會感到孤單。Although home is convenient, it can be lonely. Stress the clause after 但.
|Conclude with a condition|如果需要合作，我會選擇去辦公室。If teamwork is needed, I will choose the office. Repeat your main idea with the condition attached.`,20,'Compare studying alone and in a group. Give an example, then choose.','我平常喜歡自學，因為可以自己安排時間。不過，準備口試時，我會找同學一起練習。','Which introduces an example?~以我為例~因此~雖然|Which marks a contrast?~不過~例如~因此|Which is conditional?~如果需要合作~每天一小時~以我為例|What benefit is quantified?~Time saved~Money saved~New friends'],
 ['Reports & summaries','Exam skills',`Separate what happened, what is forecast and what someone recommends.
|Identify the source|根據氣象署的資料，明天可能有大雨。According to weather agency data, heavy rain is possible tomorrow. 根據 points to the source; 可能 marks uncertainty.
|Read a change accurately|搭車人數從一百人增加到一百二十人。Ridership rose from 100 to 120. 增加到 gives the final figure. 增加了二十人 gives the difference.
|Follow speaker attitude|恐怕來不及了。I’m afraid we won’t make it. The literal fear word signals a negative prediction. Listen for it before choosing a confident reply.
|Write two sentences|Give the source and result. Add a separate suggestion using 建議. Keep uncertain predictions uncertain.`,22,'Summarize the weather report and recommend a precaution.','氣象署預測明天可能有大雨。建議大家帶傘。','增加到120 gives…~The final figure~The difference~The starting figure|100 to 120 increases by…~20%~120%~12%|Which signals a source?~根據~可能~建議|Which expresses uncertainty?~可能~必然~確定'],
 ['Listen & retell','Exam skills',`A retelling keeps the facts and sequence. You may use your own sentence structures.
|Listen for the change|@story0@ Listen once. Remember four anchors: person, original plan, surprise, result. Say a first version before opening the transcript.
|Check your outline|小林搬家 → 想多睡一會兒 → 市場太吵 → 改成早起買菜。Xiaolin moved, hoped to sleep longer, found the market noisy and began buying food early.
|Connect events|Use 原本 (originally), 沒想到 (unexpectedly), 於是 (so) and 反而 (contrary to expectations). Keep the difference between the original plan and the actual result.
|Review your recording|Check who moved, why mornings changed and how health was affected. Remove invented explanations. Retell it a second time in under a minute.`,null,'Retell the story without reading the outline.','小林原本想搬到公司附近多睡一會兒，沒想到市場一早就很吵。於是他早起買菜做早餐，反而更健康了。','What was the original aim?~More sleep~A bigger kitchen~A new job|Which signals surprise?~沒想到~原本~首先|What does 反而 signal?~An unexpected result~A price~A quotation|What changed in the end?~Health improved~The market closed~He moved again'],
 ['Evidence & inference','Reading',`Distinguish an observation, its possible explanation and what remains unknown.
|Read a small study|參加讀書會的學生平均成績較高。Students in the reading group have higher average marks. This reports an association. It gives no starting scores.
|Test a rival explanation|也許原本成績好的學生更願意參加。Perhaps high-scoring students were more likely to join. An answer claiming the group necessarily caused improvement goes too far.
|Check the strength of a claim|可能 suggests possibility. 未必 means not necessarily. 可見 introduces an inference. 無疑 asserts confidence. Replace 無疑 with 可能 and explain what changed.
|Plan a paragraph|State the observation, offer a limitation and propose a comparison. Follow the same students before and after participation.`,24,'Write a cautious summary and explain one missing piece of evidence.','參加者的平均成績較高，但這未必是讀書會的功勞。還需比較參加前後的成績。','What was observed?~Higher average marks~Proven causation~A decline in scores|Which means not necessarily?~未必~無疑~必然|What data are missing?~Starting scores~Group membership~Subject of the claim|Which introduces an inference?~可見~例如~原本'],
 ['Formal requests','Writing',`Choose a tone that fits the relationship. A request to a public office needs a clear purpose and a practical next step.
|Open politely|承辦人您好： is a neutral opening to the person in charge. 本人欲查詢申請進度。I would like to check my application status.
|State facts in sequence|本人於五月三日寄出文件，至今尚未收到回覆。I sent the documents on May 3 and have yet to receive a reply. 尚未 leaves open the possibility of a reply.
|Ask for action|煩請確認是否已收到相關資料。Please confirm whether the materials arrived. Close with 感謝您的協助。Avoid accusations when receipt is uncertain.
|Read aloud for fluency|Pause at the date and at the comma. Keep 是否 and the following verb together. Record once, listen for misplaced pauses, then repeat.`,27,'Draft a short inquiry about a missing certificate. Include a date and a request.','承辦人您好：本人於六月一日申請證書，至今尚未收到。煩請協助查詢進度。謝謝您。','Which is a polite request?~煩請確認~快點回答~你為什麼不回|尚未 means…~Not yet~Never possible~Already|Which detail supports a lookup?~Date of application~A guess about delay~A complaint about weather|是否 introduces…~Whether~Always~Because'],
 ['Nuance & register','Reading',`Writers can express criticism without using a negative adjective. Compare the public label with the outcome.
|Locate the contrast|號稱便民的措施，卻讓民眾多跑了兩趟。The supposedly convenient measure made people take two extra trips. 號稱 distances the writer from the claim.
|Recognize understatement|這恐怕不是最佳安排。This is probably less than ideal. The speaker expresses disagreement indirectly. Rephrase it as 這樣安排不妥 and compare the tone.
|Identify whose idea it is|有人主張全面取消，筆者則持保留態度。Some advocate complete abolition; the author has reservations. The first view belongs to others.
|Preserve nuance in a summary|Separate stated aims from actual results. Retain words marking uncertainty and distinguish criticism of one measure from opposition to a whole policy.`,34,'Restate the writer’s criticism in neutral language.','措施原意在方便民眾，實施後部分民眾卻須多次往返。','Who has reservations?~The author~All citizens~No one|Which distances the writer from a claim?~號稱~確實~證實|What undermined convenience?~Extra trips~Shorter queues~Lower fees|不妥 expresses…~Disapproval~Full agreement~A numerical estimate'],
 ['Synthesize sources','Writing',`Combine two claims without losing their different measures of success.
|Source A|市府指出，公車班次增加後，每日搭乘人次上升兩成。The city reports 20% more daily passenger trips after service increased. 人次 counts trips, including repeat riders.
|Source B|居民團體認為，偏遠地區末班車仍然太早。Residents argue that the last bus in remote areas is still too early. This concerns access at particular times and places.
|Find common ground|總量成長與局部不便可以同時存在。An overall rise and a local inconvenience can coexist. A percentage alone cannot tell us the distribution.
|Propose a test|Write a balanced paragraph. Attribute each claim, qualify your conclusion and specify what would resolve the issue: compare evening service by district.`,32,'Summarize the two views in Chinese. Add a recommendation with a measurable outcome.','據市府統計，搭乘人次雖上升兩成，偏遠地區的晚間需求卻未必獲得滿足。宜分區調查末班車後的候車人數。','兩成 is…~20%~2%~200%|What does 人次 count here?~Passenger trips~Unique people~Buses|Can both claims hold?~Yes, they measure different things~No, only one can be true~Only if service fell|Which data would help?~Evening demand by district~Total annual rainfall~Driver ages'],
 ['Defend a position','Exam skills',`Practice a complete spoken answer: define the issue, state a position, address an objection and finish with a concrete proposal.
|Frame the question|城市發展與歷史保存如何兼顧？How can a city balance development with preservation? Define preservation: buildings, neighborhood relationships, or both?
|Give a concrete example|以老街改建為例，若只保留外牆，原有商家卻被迫搬離，街區的生活記憶仍可能消失。Keeping façades may fail to preserve community life if shops are displaced.
|Handle a counterargument|不可否認，全面保留的成本很高。然而，分級保存能讓資源優先投入重要地點。Acknowledge cost, then propose priorities.
|Practice under pressure|Record a two-minute answer. Check for a clear position, an example, a concession, a conclusion and natural pauses. Listen again without the text. Replace one vague phrase with evidence.`,35,'Give your own answer. Then argue the opposite position for one minute.','我主張分級保存。除了建物本身，也應考慮居民的生活。即使經費有限，仍可先保護無法取代的部分，並讓居民參與決策。','Which introduces a concession?~不可否認~舉例而言~換句話說|What risk does the example identify?~Loss of community life~Extra bus stops~Too many new shops|What does 分級保存 propose?~Priorities for preservation~Total demolition~Identical treatment|Which supports a position?~A relevant example~Repeating the question~An unrelated slogan']
].map(([topic,skill,body,audio,prompt,model,qs],n)=>({topic,skill,body,audio,prompt,model,qs,id:36+n,level:Math.floor(n/3)}))

const examples=`老師/再見|Lǎoshī, zàijiàn.|Goodbye, teacher!|Keep 老師 at the front. Swap the morning greeting for a farewell. 師 is the second part of the title.
你/是/老師/嗎|Nǐ shì lǎoshī ma?|Are you a teacher?|Change 我 to 你. Put the title after 是. Add the light sound ma at the end to ask.
我家/有/兩個/人|Wǒ jiā yǒu liǎng ge rén.|There are two people in my family.|Change 三 to 兩 liǎng for two people. Keep 個 between the number and the person.
山下/有/水|Shān xià yǒu shuǐ.|There is water below the mountain.|上 shàng means on or above. 下 xià means below. Write these two by hand and look for the short stroke.
你/想/喝/咖啡/嗎|Nǐ xiǎng hē kāfēi ma?|Do you want to drink coffee?|Change the drink, then ask. For a negative reply put 不 bù before 想: 我不想喝咖啡。
我/有/一匹/馬|Wǒ yǒu yì pǐ mǎ.|I have one horse.|匹 pǐ counts horses. Say the last two syllables together. The first of two third tones sounds like a rising tone.
這些/蘋果/多少錢|Zhèxiē píngguǒ duōshao qián?|How much are these apples?|這些 points to several objects nearby. Replace the object with a different food. Ask the price with 多少錢.
我/昨天/沒/去/書店|Wǒ zuótiān méi qù shūdiàn.|I did not go to the bookstore yesterday.|Put 沒 before 去 and remove completed-action 了. Keep the time in the same place.
下一班/公車/九點/到|Xià yì bān gōngchē jiǔ diǎn dào.|The next bus arrives at nine.|Compare 到 arrive and 出發 depart. 班 counts a scheduled service. Which time would you tell someone meeting the bus?
今天/是/三月/五日|Jīntiān shì sān yuè wǔ rì.|Today is March 5.|Read month first. Change 三月五日 to 五月三日 and say both dates without looking.
銀行/在/書店/左邊|Yínháng zài shūdiàn zuǒbiān.|The bank is to the left of the bookstore.|Use the bookstore as a landmark. Put the direction after the landmark. Sketch the two places and label them.
我們/明天/一起/吃飯/吧|Wǒmen míngtiān yìqǐ chīfàn ba.|Let’s eat together tomorrow.|吧 makes a suggestion. Reply 好啊 to accept or 對不起，我沒空 to politely say you are busy.
我/每週/運動/三次|Wǒ měi zhōu yùndòng sān cì.|I exercise three times a week.|每週 sets the period. 次 counts occurrences. Compare 三次 with 三小時, which measures duration.
今天/沒有/昨天/那麼熱|Jīntiān méiyǒu zuótiān nàme rè.|Today is not as hot as yesterday.|A 沒有 B 那麼 + adjective reverses the direction of comparison. Which day was hotter?
圖書館/下週/恢復/開放|Túshūguǎn xià zhōu huīfù kāifàng.|The library reopens next week.|恢復 means resume. A notice may give both a closing period and a reopening date. Find the verb linked to each time.
我/想/請/一天/事假|Wǒ xiǎng qǐng yì tiān shìjià.|I would like one day of personal leave.|事假 is personal leave. 病假 is sick leave. In a message, state the date and arrange how work will be covered.
班機/改到/下午/三點/起飛|Bānjī gǎi dào xiàwǔ sān diǎn qǐfēi.|The flight has been moved to 3 pm.|改到 gives the new time. Distinguish 三點 (three o’clock) from 三個小時 (three hours).
你/最好/早點/休息|Nǐ zuìhǎo zǎodiǎn xiūxí.|You had better rest earlier.|最好 makes a stronger recommendation than a suggestion ending in 吧. Consider how close you are to the listener.
自備/水杯/可以/減少/垃圾|Zìbèi shuǐbēi kěyǐ jiǎnshǎo lèsè.|Bringing your own cup can reduce waste.|自備 identifies an action the reader can take. 可以 describes a possible benefit. Link an action to its outcome.
即使/下雨/他/也要/出發|Jíshǐ xiàyǔ, tā yě yào chūfā.|Even if it rains, he will set out.|即使 … 也 … allows a hypothetical obstacle. 雖然 presents an obstacle as a fact.
遠距工作/未必/適合/每個人|Yuǎnjù gōngzuò wèibì shìhé měi ge rén.|Remote work may not suit everyone.|未必 limits the claim. Saying it may not suit everyone still allows it to suit some people.
敬請/於/週五前/回覆|Jìngqǐng yú zhōuwǔ qián huífù.|Kindly reply before Friday.|敬請 signals a formal request. 於 introduces a time here. Compare 請在星期五以前回覆 in a less formal message.
山區/氣溫/可能/上升|Shānqū qìwēn kěnéng shàngshēng.|Temperatures in the mountains may rise.|Listen separately for region, certainty and direction. Change each one and notice how the forecast changes.
與其/等待/不如/主動/詢問|Yǔqí děngdài, bùrú zhǔdòng xúnwèn.|It is better to ask directly than to wait.|主動 emphasizes taking the initiative. Say the preferred option slightly more strongly.
兩組/平均值/相差/甚微|Liǎng zǔ píngjūnzhí xiāngchā shènwéi.|The group averages differ very little.|A small numerical gap can still be statistically significant. Identify which claim the sentence actually makes.
除非/雙方/讓步/否則/難以/達成共識|Chúfēi shuāngfāng ràngbù, fǒuzé nányǐ dáchéng gòngshí.|Consensus will be difficult unless both sides make concessions.|除非 introduces an exception. 否則 gives the likely consequence if the condition is absent.
執行/若有/偏差/成效/便會/受限|Zhíxíng ruò yǒu piānchā, chéngxiào biàn huì shòuxiàn.|If implementation goes off course, effectiveness will be limited.|若 … 便 … is a formal conditional. Identify the condition before explaining the outcome.
現有/資料/不足以/支持/這項/結論|Xiànyǒu zīliào bù zú yǐ zhīchí zhè xiàng jiélùn.|Available data do not suffice to support this conclusion.|不足以 questions whether the evidence supports a claim. It leaves the truth of the claim open.
雙方/對/分配原則/各有/看法|Shuāngfāng duì fēnpèi yuánzé gè yǒu kànfǎ.|The two sides have their own views on allocation principles.|對 marks the issue. 各有 distributes the views between parties. Avoid inventing either side’s exact position.
計畫/雖有/風險/仍/值得/一試|Jìhuà suī yǒu fēngxiǎn, réng zhídé yí shì.|Despite the risks, the plan is worth trying.|Swap the order of praise and reservation. The last clause often reveals the recommendation.
這筆/經費/足以/解燃眉之急|Zhè bǐ jīngfèi zúyǐ jiě ránméizhījí.|This funding is enough to address the immediate crisis.|燃眉之急 evokes a fire near one’s eyebrows. Solving an urgent need can leave the larger problem unresolved.
早知如此/當初/就該/介入|Zǎo zhī rúcǐ, dāngchū jiù gāi jièrù.|Had we known, we should have intervened earlier.|早知如此 expresses hindsight. 就該 adds regret and a judgment about the action that ought to have been taken.
一聲/鳥鳴/劃破/清晨的/寂靜|Yì shēng niǎomíng huápò qīngchén de jìjìng.|A birdcall pierced the stillness of dawn.|劃破 transfers a physical tearing action to a sound. Compare it with the neutral 打破 and explain the impression.
尚難/據此/推論/整體/趨勢|Shàng nán jùcǐ tuīlùn zhěngtǐ qūshì.|It remains difficult to infer the overall trend from this.|據此 points backward to the evidence. Check that the previous sentence supplies a clear referent.
所謂/改革/無非是/轉嫁/成本|Suǒwèi gǎigé, wúfēi shì zhuǎnjià chéngběn.|The so-called reform merely shifts costs.|所謂 can signal distance. 無非是 narrows the interpretation and makes the dismissive stance more evident.
看似/退讓/實為/長遠的/布局|Kànsì tuìràng, shí wéi chángyuǎn de bùjú.|What looks like a retreat is actually long-term planning.|看似 introduces an appearance. 實為 supplies a reinterpretation. Explain what evidence would make it persuasive.`.split('\n').map(row=>{
 const [parts,py,en,note]=row.split('|')
 return {parts:parts.split('/'),zh:parts.replaceAll('/',''),py,en,note}
})
function writingBox(){return '<label>Write your answer here. This draft clears when you leave.<textarea lang="zh-Hant"></textarea></label>'}
let bookLevel,bookPage,bookSet,bookQuery='',missedOnly=false
const bookLabels=['Starter 1','Starter 2','A1','A2','B1','B2','C1','C2','All levels']
function vocab(l=[0,3,4,5,6,7][level],page=0,restore=false){
 bookLevel=Number(l)
 show(heading('Independent study','Vocabulary workbook')+
 `<p>Study ten words at a time. Say each one, hide its meaning and recall it. Use three in a new sentence. Choose All levels to search the whole workbook.</p>
 <div class="row"><select aria-label="Word list" onchange="vocab(this.value)">${bookLabels.map((v,i)=>`<option value="${i}" ${i==bookLevel?'selected':''}>${v}</option>`).join('')}</select>${btn('Review missed words','reviewMissed()','')}</div>
 <p><input type="search" id="lookup" placeholder="Search this list by characters, Pinyin or English" aria-label="Find a word" oninput="book(0)"></p>
 <div id="book"></div><details class="resources"><summary>Where the words come from</summary>
  ${glossary.length.toLocaleString()} selected entries from the archived <a href="https://tocfl.edu.tw/tocfl/index.php/exam/download" target="_blank" rel="noopener">TOCFL reference</a> and <a href="https://bcoct.naer.edu.tw/MTSS/TBCL_table_2026/" target="_blank" rel="noopener">TBCL 2026</a>. Study groups are approximate. Definitions selected and shortened from <a href="https://www.mdbg.net/chinese/dictionary?page=cc-cedict" target="_blank" rel="noopener">CC-CEDICT, published by MDBG</a>. Adapted dictionary licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. A word can have several meanings or readings. Check context when choosing one.</details>`)
 if(restore)$('lookup').value=bookQuery
 book(page,restore&&missedOnly)
}
function reviewMissed(){
 $('lookup').value=''
 book(0,true)
}
function book(page,missed=false){
 bookQuery=$('lookup').value
 missedOnly=missed
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
 const term=normalize($('lookup').value.trim())
 const matches=glossary.filter(w=>missed?(state.missed||[]).includes(w[0]):(bookLevel==8||w[3]==bookLevel)&&(!term||normalize(w.slice(0,3).join(' ')).includes(term)))
 const total=Math.ceil(matches.length/10)
 bookPage=Math.max(0,Math.min(total-1,page))
 bookSet=matches.slice(10*bookPage,10*bookPage+10)
 const movePage=`book(+this.value-1,${missed})`
 $('book').innerHTML=matches.length?`<div class="row"><label>${missed?'Missed · ':''}Set <input type="number" min="1" max="${total}" value="${bookPage+1}" style="width:60px;font:inherit" onchange="${movePage}"> of ${total}</label>${btn('Quiz this set','bookQuiz()','primary')}</div>
 ${bookSet.map(([z,p,e],i)=>`<div class="term"><div class="row"><b>${z} · ${p}</b>${btn(icon('pen')+' Write',`pad(bookSet[${i}][0],-2)`,'')}${btn('Show meaning',`revealWord(this,${i})`,'')}</div><p hidden></p></div>`).join('')}
 <div class="actions">${bookPage?btn('Previous',`book(${bookPage-1},${missed})`):''}${bookPage+1<total?next('Next set',`book(${bookPage+1},${missed})`):''}</div>`:`<p>${missed?'No missed workbook words to review.':'No matches. Try All levels or a shorter search.'}</p>`
}
function revealWord(button,i){
 const p=button.parentElement.nextElementSibling
 p.textContent=bookSet[i][2]
 p.hidden=!p.hidden
 button.textContent=p.hidden?'Show meaning':'Hide meaning'
}
function bookQuiz(){
 quizId=-1;examTitle='Vocabulary workbook'
 questions=shuffle(bookSet).map(w=>{
  const alternatives=shuffle([...new Set([...bookSet,...shuffle(glossary).slice(0,10)].map(x=>x[2]))].filter(e=>e!=w[2])).slice(0,3)
  return {...question(`What does ${w[0]} mean?`,[w[2],...alternatives],'',w[1]),term:w[0]}
 })
 cursor=0;answers=[];ask()
}
function examGuide(){
 show(heading('Plan your practice','Before the exam')+`<div class="lesson-text resources">
 <p>Choose the exam and level on your registration. The A1–C2 path organizes study. HSK speaking has its own levels.</p>
 <h3>TOCFL · Listening and reading</h3>
 <div class="guide"><b>Band A · A1–A2</b><p>Match short sentences to pictures, identify objects, times and prices, follow dialogues and read signs. Practice choosing a reply and completing a short message.</p>
 <b>Band B · B1–B2</b><p>Follow longer conversations and announcements. Read notices and articles. Rebuild paragraph order with time markers, select missing phrases and infer what a speaker intends.</p>
 <b>Band C · C1–C2</b><p>Summarize lectures and debates. Separate the speaker’s opinion from quoted claims. Read long arguments for tone, implications, supporting evidence and logical links.</p></div>
 <p>For separate TOCFL speaking or writing tests, practice descriptions, connected narratives, requests and supported arguments. Draft a response, check who will read it, then revise your grammar and word choice.</p>
 ${btn('Study vocabulary','vocab()')}
 <h3>HSKK · Speaking</h3>
 <p>The classic practice exams include repetition, short replies, picture descriptions, retelling, reading aloud and extended answers. The newer HSK speaking format uses repetition at Level 3 and retelling at Levels 4–6, plus picture descriptions and questions. Confirm the version with your test center.</p>
 ${[38,43,48,53].map(id=>btn(workshops[id-36].topic+icon('arrow'),`path(${workshops[id-36].level});lesson(${id})`,'choice')).join('')}
 <h3>Check readiness</h3><p>Try unfamiliar audio once without a transcript. Read a new passage without Pinyin. Give a timed spoken answer and replay it for clarity, tones, pacing and completeness. Review mistakes by skill. Repeat with fresh official samples.</p>
 <p>These lessons and mock scores guide practice. They do not cover every possible word or predict your official result.</p>
 <p><a target="_blank" rel="noopener" href="https://tocfl.edu.tw/tocfl/index.php/exam/test">Official TOCFL sample tests</a><br><a target="_blank" rel="noopener" href="https://bcoct.naer.edu.tw/MTSS/">Current TBCL vocabulary reference</a><br><a target="_blank" rel="noopener" href="https://www.chinesetest.cn/HSKK">Official HSK speaking formats</a></p></div>`+next('Mock exams','exams()'))
}
function extraPractice(c){
 const e=examples[c.id]
 return `<h3>3. Change the sentence</h3><div class="guide"><b class="zh">${e.parts.join(' · ')}</b><p>${e.py}</p>${e.en}</div><p>${e.note}</p>
 <h3>4. Build it yourself</h3><p>Tap the pieces in order to say: “${e.en}”</p>
 <div id="builder" data-id="${c.id}"><div class="guide" aria-live="polite">Choose the first piece.</div><div class="actions">${shuffle(e.parts).map(part=>btn(part,'placeWord(this)')).join('')}</div></div>`
}
function placeWord(button){
 const el=$('builder'),e=examples[el.dataset.id],line=el.firstElementChild
 if(button.disabled)return
 const i=el.querySelectorAll(':disabled').length
 const right=button.textContent===e.parts[i]
 button.disabled=right
 line.textContent=e.parts.slice(0,i+Number(right)).join('')+(right?(i+1===e.parts.length?' ✓ Correct!':' …'):` · Try ${e.parts[i]} next.`)
}
function extraQuestions(c){
 const e=examples[c.id],pool=section(Math.floor(c.id/6)).filter(x=>x.id!=c.id).map(x=>examples[x.id])
 const target=e.parts.at(-1)
 return [question('What does this sentence mean?',[e.en,...shuffle(pool).slice(0,3).map(x=>x.en)],'',e.zh),
 question('Which ending matches the English?',[target,...shuffle([...new Set(pool.map(x=>x.parts.at(-1)))]).filter(x=>x!=target).slice(0,3)],'',e.parts.slice(0,-1).join('')+'＿＿<br>'+e.en)]
}
// Guided reading is separate from the unseen passages in the timed exams.
const guidedReading=[
 ['午餐 · Lunch','麵一碗六十元。茶一杯二十元。今天買麵送茶。','Miàn yì wǎn liùshí yuán. Chá yì bēi èrshí yuán. Jīntiān mǎi miàn sòng chá. A bowl of noodles is $60. Tea costs $20 a cup. Today tea comes free with noodles.',
 'You order one bowl and its free tea today. How much do you pay?','60元','80元','20元','Read the last line first. 送 sòng here means “give for free.” You pay only for the noodles. Notice how 碗 wǎn counts bowls and 杯 bēi counts cups.'],
 ['看醫生 · A clinic visit','門診時間：週一到週五，上午九點到十二點。掛號到十一點半。星期三休診。','Ménzhěn shíjiān: zhōuyī dào zhōuwǔ, shàngwǔ jiǔ diǎn dào shí’èr diǎn. Guàhào dào shíyī diǎn bàn. Xīngqīsān xiūzhěn. Weekday clinic hours are 9–12. Registration closes at 11:30. Closed Wednesdays.',
 'When can you register at this clinic?','Tuesday at 10:30','Wednesday at 10:00','Friday at 11:45','First cross out Wednesday because 休診 means no consultations. Friday at 11:45 is within the clinic hours but past the registration deadline.'],
 ['租屋 · Finding a home','房租每月一萬二千元，含水費，不含電費。離捷運站步行十分鐘。限住一人，謝絕養寵物。','Rent is $12,000 a month and includes water. Electricity is extra. It is a ten-minute walk from the metro. Single occupancy. No pets.',
 'Which expense does the tenant pay separately?','Electricity','Water','A pet fee','含 means included. Look for 不 before it. 謝絕 politely refuses something, so a pet fee would not solve the problem.'],
 ['求職 · A job opening','本公司徵求客服人員，需輪班。具相關經驗者優先，無經驗者亦可申請。錄取後須參加為期兩週的培訓。','A customer service job requires rotating shifts. Experience is preferred. Applicants without it may apply. New hires must attend two weeks of training.',
 'Which is a requirement for applicants?','Availability for shifts','Previous customer service experience','Completion of training before applying','Distinguish 需 (required) from 優先 (preferred). 錄取後 places training after acceptance.'],
 ['調查 · Reading survey results','九成受訪者贊成延長開館時間。然而，問卷僅於平日晚間在館內發放，未能涵蓋因現行開放時間而無法到館者。','Nine out of ten respondents favor longer hours. The survey was handed out inside the building on weekday evenings, excluding people unable to visit during current hours.',
 'What does the limitation affect?','How widely the result can be generalized','Whether anyone answered','Whether the library is open at night','九成 refers only to respondents. The missing group could have different preferences. Its actual view remains unknown.'],
 ['評論 · Editorial voice','新規上路後，表格果真從三張減為一張，只是那一張足足有六頁。若便利與否僅憑張數衡量，這場改革倒也稱得上成功。','Three forms became one six-page form. By form count alone, the writer concedes, the reform could be called a success.',
 'What does the author imply?','Counting forms can conceal the actual burden','Every user saved time','The old forms had six pages each','果真 initially appears approving. 只是 introduces the complication. The narrow condition 僅憑張數 and the qualified 倒也 create irony.']
]
function readingDrill(l){
 const [title,text,translation,q,correct,a,b,reason]=guidedReading[l]
 return `<h3>TOCFL practice · ${title}</h3><p>Read once for the main idea. Read again for the detail that decides your answer.</p><div class="guide zh">${text}</div>
 <b>${q}</b>${shuffle([correct,a,b]).map(x=>btn(x,`checkReading(${l},${x===correct})`,'choice')).join('')}
 <div id="read-feedback" role="status"></div><details><summary>Translation and explanation</summary><p>${translation}</p>${reason}</details>`
}
function checkReading(l,correct){
 $('read-feedback').textContent=correct?'Correct! '+guidedReading[l][7]:'Read the last sentence again and check for exceptions. Try another choice.'
}
function workshop(c){
 const soundChart=`<details><summary>Starting sounds (initials)</summary>
 <p><b>b p m f · d t n l · g k h</b><br>Hold a tissue near your mouth. Feel the extra puff on p, t and k compared with b, d and g.</p>
 <p><b>j q x</b> · Keep your tongue tip low near your lower teeth. Try jī, qī, xī. Give q a puff; x is a soft hiss.</p>
 <p><b>zh ch sh r</b> · Lift the tongue tip a little back. <b>z c s</b> · Bring it forward. Compare shí 十 (ten) and sì 四 (four). The i in these two groups sounds different from the ee in mǐ 米 (rice).</p>
 <p>Some syllables start with a vowel. The letters <b>y</b> and <b>w</b> help spell syllables like yī 一 and wǒ 我. Ordinary Mandarin syllables do not need v. Some keyboards use v to type ü.</p></details>
 <details><summary>Endings (finals) & spelling</summary><p>Slide between vowels: ai, ei, ao, ou. End through the nose: an, en, ang, eng, ong. For n touch your tongue tip behind the teeth. For ng lift the back of your tongue.</p>
 <p>With i: ia, ie, iao, iu, ian, in, iang, ing, iong. With u: ua, uo, uai, ui, uan, un, uang, ueng (weng). With ü: üe, üan, ün. Try er in èr 二. After j, q, x and y, ü loses its dots: ju, qu, xu, yu.</p>
 <p>Place a tone mark over a first, then e, then the o in ou. Otherwise mark the last vowel: hǎo, xiè, kǒu, liù, shuǐ. An apostrophe can separate syllables: Xī’ān.</p></details>
 <details><summary>Zhuyin in Taiwan</summary><p>Taiwan also teaches sounds with symbols called Zhuyin or Bopomofo. ㄅ ㄆ ㄇ ㄈ match b p m f. ㄇ + ㄚ = ㄇㄚ (mā). You can use either system to learn the same sounds.</p></details>`
 const [intro,...blocks]=c.body.split('|')
 const audio=c.audio==null?stories[0]:course[c.audio].zh
 let content=''
 for(let i=0;i<blocks.length;i+=2)content+=`<h3>${i/2+1}. ${blocks[i]}</h3><div>${blocks[i+1]}</div>`
 show(heading(levels[c.level]+' · '+c.skill,c.topic)+`<div class="lesson-text"><div class="guide">${intro}</div>`+
 content.replace('@chart@',soundChart).replace('@picture@','<img style="width:100%" src="assets/images/valley.webp" alt="A boat between layers of misty mountains">')
 .replace('@tones@',course[5].words.map(([z,p,e],i)=>btn(`<b>${z}</b><span>${p} · ${e}<br>${['→ high','↗ rising','↘↗ low, then up','↘ falling'][i]}</span>${icon('sound')}`,`speak('${z}')`,'entry')).join(''))
 .replace('@story0@',btn(icon('sound')+' Listen to the story','speak(stories[0])')+`<details><summary>Check transcript</summary>${audio}</details>`)+
 (c.audio==null?'':`<h3>Listen and try it</h3>${btn(icon('sound')+' Play example',`speak('${c.id==36?'你好':audio}')`)}${c.id==36?'':`<details><summary>Check what you heard</summary>${audio}<p>${course[c.audio].py}</p>${course[c.audio].en}</details>`}`)+
 (c.id%3===2?readingDrill(c.level):'')+
 btn(icon('pen')+' Trace & write',`pad('',${c.id})`)+`<div class="guide"><b>Your turn</b><p>${c.prompt}</p></div>${c.skill=='Writing'?writingBox():recorder()}
 <details><summary>See a model answer</summary>${c.model}</details></div><div class="actions">${next('Take quiz',`quiz(${c.id})`)}${btn('Lessons','modal.close()')}</div>`)
}
