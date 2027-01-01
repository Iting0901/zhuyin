window.Lab=(()=>{
'use strict'
const {titles,units}=Lessons
const by=id=>units.find(u=>u.id===id)
const B=(s,cmd,c='')=>'<button type="button" class="'+c+'" data-lab="'+cmd+'">'+s+'</button>'
const topics=['注音','國語','數學','課堂','聲調']
const settings=['size','focus','level','daily',...Atlas.data.chart.map(r=>r[0])]
function prefs(raw){
 const result={}
 for(const k of settings){
  const v=raw?.[k]
  if(!v||!Number.isSafeInteger(v.at)||v.at<1||v.at>8640000000000000)continue
  const valid=k==='size'?[3,5,10]:k==='focus'?['auto',...units.map(u=>u.id)]:k==='daily'?['11111','11000','11100','00111','00011','11110']:k==='level'?[0,1]:[0,1,2]
  if(valid.includes(v.value))result[k]={value:v.value,at:v.at}
 }
 return result
}
function merge(a,b){
 const r=prefs(a)
 for(const [k,v] of Object.entries(prefs(b)))if(!r[k]||v.at>r[k].at||v.at===r[k].at&&String(v.value)>String(r[k].value))r[k]=v
 return r
}
let api,area=0,mode='menu',list=[],index=0,picks=[],order=[],feedback=null,help=false,results=[],daily=false,size=3
const now=()=>list[index]
const state=()=>api.read()
const pref=(k,d)=>prefs(state().preferences)[k]?.value??d
const rows=()=>School.clean(state().school)
const records=u=>{const ids=new Set(u.questions.map(q=>q.id));return rows().filter(r=>ids.has(r.q))}
const solved=u=>new Set(records(u).filter(r=>r.ok&&!r.help).map(r=>r.q)).size
const count=u=>Math.min(3,u.questions.length)
function recommend(){
 const set=units
 const due=set.filter(u=>records(u).slice(0,3).filter(r=>!r.ok||r.help).length>=2)
 if(due.length)return due.sort((a,b)=>records(b)[0].at-records(a)[0].at)[0]
 return set.find(u=>solved(u)<count(u))||set.slice().sort((a,b)=>records(a)[0].at-records(b)[0].at)[0]
}
function suggest(){
 const fixed=by(pref('focus','auto')),u=fixed||recommend()
 return '<div class="lab-suggest"><div><small>'+(fixed?'家長指定':'下一步建議')+' · '+topics[u.area]+'</small><b>'+u.title+'</b></div>'+B('開始 →','start:'+u.id,'main')+'</div>'
}
function entry(p){
 const n={chart:0,math:2,han:1,idioms:1,school:3}[p]
 return '<div class="lab-entry">'+B(titles[n]+' →','area:'+n,'main')+(n===0?B('熟悉度','levels'):n===3?B('閱讀理解','start:read'):n===1?B('成語情境','start:meaning'):B('🕒 時鐘練習','clock')+B('練習加減','start:sum10'))+'</div>'
}
function header(){
 return '<div class="lab-head"><h2>練習室</h2>'+B('★ 收藏','awards')+B('家長設定','plan')+'</div><div class="lab-tabs">'+topics.map((t,i)=>B(t,'area:'+i,mode==='menu'&&i===area?'main':'')).join('')+'</div>'
}
function unitCard(u,i){
 const n=awarded(state().awards).includes(u.id)?3:solved(u)
 return '<article><small>'+String(i+1).padStart(2,'0')+'　'+(n>=3?'★ 已獲徽章':n+' / 3 取得徽章')+'</small><h3>'+u.title+'</h3><p>'+u.tip+'</p><div>'+B('開始','start:'+u.id,'main')+B('預覽','preview:'+u.id)+'</div></article>'
}
const toneSteps=['direction','curve','14','23','1234','oral','fill','words','phrase']
function menu(){
 const steps=area===4?toneSteps.map((id,i)=>by(id)?unitCard(by(id),i):'<article><small>0'+(i+1)+'　聲調</small><h3>'+({14:'一聲和四聲',23:'二聲和三聲',1234:'四聲混合',oral:'看注音念',words:'雙字詞語'})[id]+'</h3><p>聽聲或念出來，跟著曲線練習。</p><div>'+B('開始','tone:'+id,'main')+B('預覽','tonepreview:'+id)+'</div></article>').join(''):units.filter(u=>u.area===area&&!u.id.startsWith('clock')).map(unitCard).join('')
 return header()+(area===2?B('🕒 時鐘練習 · 看鐘與撥鐘','clock','main'):'')+'<div class="lab-head"><h3>'+titles[area]+'</h3>'+[3,5,10].map(n=>B(n+' 題','size:'+n,n===size?'main':'')).join('')+'</div><small>題數以該單元可用題目為限。答錯與用過提示的題目優先。</small><div class="lab-grid">'+steps+'</div>'
}
function gallery(){
 const learned=Atlas.clean(state().atlas), earned=units.filter(u=>solved(u)>=3||awarded(state().awards).includes(u.id))
 return header()+'<h2>我的收藏　★ '+earned.length+' / '+units.length+'</h2><p>每個單元獨立答對 3 道不同的題目，就能收下徽章。答錯或休息都不扣星。</p><div class="lab-badges">'+units.map(u=>B('<b>'+(earned.includes(u)?'★':'☆')+'</b>'+u.title,'start:'+u.id,earned.includes(u)?'gold':'')).join('')+'</div><h3>我的注音收藏　'+Atlas.data.chart.filter(([s])=>learned.includes('chart-'+s)).length+' / 37</h3><p>在注音總表標記「已學過」即可收藏，取消標記也會更新。</p><div class="lab-collection">'+Atlas.data.chart.map(([s])=>'<span class="'+(learned.includes('chart-'+s)?'lit':'')+'">'+s+'</span>').join('')+'</div>'+B('去總表','go:chart','main')
}
function levels(){
 return header()+'<h2>注音熟悉度</h2><p>請家長依孩子實際表現點選。和「已學過」收藏分開記錄。</p>'+Atlas.data.chart.map(([s])=>'<div class="lab-level"><b>'+s+'</b>'+['還不會','要提示','自己會'].map((t,i)=>B(t,'rate:'+s+':'+i,pref(s,state().records?.[s]?.read||0)===i?'main':'')).join('')+'</div>').join('')
}
function plan(){
 const selector=(title,k,options,d)=>'<label>'+title+'<select data-pref="'+k+'">'+options.map(([v,t])=>'<option value="'+v+'" '+(pref(k,d)===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
 return header()+'<h2>家長設定</h2><p>選好會自動儲存。每日小課固定 3 題。以下設定適用於自由加練與長版任務。</p>'+
 selector('長版任務','daily',[['11111','全套 12 題'],['11000','聽與念 5 題'],['11100','聽、念、拼 8 題'],['00111','拼音、數學、友誼 7 題'],['00011','數學、友誼 4 題'],['11110','聽、念、拼、數學 11 題']],'11111')+
 selector('長版任務難度','level',[[0,'先試試'],[1,'加點挑戰']],0)+
 selector('加練單元','focus',[['auto','自動推薦'],...units.map(u=>[u.id,topics[u.area]+' · '+u.title])],'auto')+
 selector('練習室每回題數','size',[[3,'3 題'],[5,'5 題'],[10,'10 題']],3)+
 '<p id="pref-note" role="status"></p>'+B('預覽加練單元','preview:'+(by(pref('focus'))||recommend()).id)+B('注音熟悉度','levels')+B('看今日任務','today','main')+B('家長試用清單','check')
}
function make(u){
 const previous=records(u),score=q=>{const r=previous.find(v=>v.q===q.id);return !r?u.area===0?1+pref(q.a,state().records?.[q.a]?.read||0)/4:1:r.ok&&!r.help?2:0}
 if(u.id==='class'){
  const short=q=>q.parts.length===2
  const ready=new Set(previous.filter(r=>r.ok&&!r.help&&u.questions.some(q=>short(q)&&q.id===r.q)).map(r=>r.q)).size>=2
  return mix(u.questions).sort((a,b)=>(ready?1:-1)*(Number(short(a))-Number(short(b)))||score(a)-score(b)).slice(0,size)
 }
 return mix(u.questions).sort((a,b)=>score(a)-score(b)).slice(0,size)
}
function preview(){
 return '<div class="lab-head"><h2>家長預覽</h2>'+B('回選單',list[0].clock?'clock':'area:'+area)+'</div><p>試聽與換題不計分。開始後照這份順序。</p>'+list.map((q,i)=>'<article><b>'+(i+1)+'　'+q.label+'</b><p>'+(q.art||'')+' '+q.tip+'</p>'+B('▶ 試聽','hear:'+i)+(by(q.unit).questions.length>list.length?B('換題','swap:'+i):'')+'</article>').join('')+B('用這份開始','begin','main')
}
let retried=false
function reset(){
 retried=false
 const q=now();feedback=null;help=false;order=[]
 if(q.clock)ClockLesson.reset(q)
 if(q.match){
  const right=mix([1,3]);picks=[0,right[0],2,right[1]]
 }else{
  picks=q.oral?[0,1]:mix(q.opts.map((_,i)=>i))
  if(q.parts&&picks.every((v,i)=>v===i))picks.reverse()
 }
}
const icons={
 踢球:'⚽',水壺:'🫗',書包:'🎒',長椅下:'🪑⬇️',樹上:'🌳⬆️',水裡:'🌊',下雨了:'🌧️',球破了:'⚽💥',肚子餓:'😋🍚',紅筆:'🔴🖊️',藍筆:'🔵🖊️',黃筆:'🟡🖊️',兔子:'🐰',小貓:'🐱',小狗:'🐶',藍隊:'🔵',白隊:'⚪',紅隊:'🔴',小花:'👧',老師:'🧑‍🏫',媽媽:'👩',書包裡:'🎒',桌子下:'🪑⬇️',車上:'🚗',
 我:'🧒',喜歡:'❤️',踢足球:'⚽',妹妹:'👧',正在:'⏳',畫畫:'🎨',跑進:'🏃',公園:'🌳',哥哥:'👦',每天:'📅',看書:'📖',打開:'👐',教室的門:'🚪',小鳥:'🐦',飛上:'🪽',樹枝:'🌿',爸爸:'👨',洗碗:'🧽🍽️',我們:'👫',一起:'🤝',去上學:'🏫',躲在:'🫣',桌子下面:'🪑⬇️',
 日:'☀️',太陽:'🌞',月:'🌙',月亮:'🌛',寫字:'✍️',橡皮擦:'🧽',擦字:'🧽📝',飛:'🪽',魚:'🐟',游泳:'🏊',白雲:'☁️',天空:'🌤️',小船:'⛵',水面:'🌊',紅燈:'🔴',停:'✋',綠燈:'🟢',行:'🚶',帽子:'🧢',頭:'🙂',鞋子:'👟',腳:'🦶',
 鉛筆:'✏️',課本:'📚',色筆:'🖍️',球鞋:'👟',洗手:'🧼👐',吃飯:'🍚🥢',收餐盒:'🍱',本子:'📓',打開書:'📖',舉手:'🙋',等點名:'🧑‍🏫📋',回答:'🙋💬',收玩具:'🧸📦',排隊:'🧍🧍🧍',去操場:'🏃⚽',睡覺:'😴',
 貓:'🐱',書:'📕',門:'🚪',香蕉:'🍌',足球:'⚽',枕頭:'🛏️',鍋子:'🍲',鳥:'🐦',牛:'🐮',馬:'🐴'
}
const icon=t=>'<span class="action-icon" role="img" aria-label="'+t+'">'+icons[t]+'</span>'
const frames=(q,arr)=>'<div class="steps">'+q.parts.map((t,j)=>'<span class="'+(arr[j]?'filled':'')+'">'+(arr[j]?icon(arr[j]):j+1)+'</span>').join('<i>➜</i>')+'</div>'
function responseCard(q){
 return Coach.card(feedback.reaction,Coach.lab(q,feedback),feedback.ok)
}
function retryButton(){
 return feedback.ok?'':B('↶ 再試一次','redo')
}
function actionPlay(q,answer,next){
 const full=answer.length===q.parts.length
 const head=(q.mini?'':'<div class="lab-head"><b>聽指令　'+(index+1)+' / '+list.length+'</b>'+B('回選單','area:3')+'</div>')+'<article class="lab-question actions">'
 if(feedback)return head+responseCard(q)+retryButton()+(!feedback.ok?'你排的'+frames(q,answer)+'跟著老師排':'')+frames(q,q.parts)+B('🔊 聽順序','hear:'+index)+B(next,'next','main')+'</article>'
 return head+B('🔊 聽指令','listen','main')+B('🐢 分步聽','hint')+
 frames(q,answer)+'<div class="action-grid">'+picks.map(i=>{
 const t=q.opts[i],n=order.indexOf(i)
 return '<div><button class="action-pick" data-lab="pick:'+i+'" '+(n>=0||full?'disabled':'')+'>'+icon(t)+(n>=0?'<b>✓ '+(n+1)+'</b>':'')+'</button><button class="action-voice" aria-label="聽'+t+'" data-lab="option:'+i+'">🔊</button></div>'
 }).join('')+'</div>'+B('↶ 退一步','undo')+(full?B('✓ 確認','submit','main'):'')+'<div id="lab-msg" role="status"></div><details><summary>家長代念</summary>'+q.prompt+'</details></article>'
}
function questionAudio(q){
 return q.voice
}
function soundResult(q,next){
 const s=q.a,{name,z,icon}=q.example
 return '<article class="lab-question">'+responseCard(q)+retryButton()+'<span style="font-size:64px">'+icon+'</span><h2>'+name+'　'+z.replace(s,'<mark>'+s+'</mark>')+'</h2>'+B('🔊 聽拼音','spellback')+'<div class="spell-output"></div>'+B(next,'next','main')+'</article>'
}

function play(){
 const q=now(),answer=order.map(i=>q.opts[i]),next=index+1===list.length?(q.mini?'★ 下課':'看成果'):'下一題 →'
 if(q.clock)return ClockLesson.play(q,picks,index,list.length,feedback,help,next)
 if(q.unit==='class')return actionPlay(q,answer,next)
 if(feedback&&['find','mix'].includes(q.unit))return soundResult(q,next)
 const illustrated=['exam','read'].includes(q.unit)&&q.opts.every(t=>icons[t])
 const listenable=illustrated||['help','read','meaning','sentence','measure','opposite','direction','curve','word','shape','similar','combine','exam','radical'].includes(q.unit)
 const prompt=(q.mini?'':'<div class="lab-head"><b>'+by(q.unit).title+'　'+(index+1)+' / '+list.length+'</b>'+B('回選單','area:'+area)+'</div><progress max="'+list.length+'" value="'+(index+1)+'"></progress>')+'<article class="lab-question"><h2>'+(q.unit==='read'?'📖 聽故事，找答案':q.unit==='help'?'💬 你會怎麼做？':q.unit==='direction'?'聲音往上還是往下？':q.unit==='curve'?'二聲還是三聲？':q.hidden?'仔細聽，再作答':q.prompt)+'</h2>'+(q.art?'<div class="lab-art">'+q.art+'</div>':'')
 const marked=q.stamp?'<p>你選了 <b class="marked">'+q.stamp+' '+(feedback?.choice||'')+'</b></p>':''
 const links=q.match&&answer.length>1?'<div class="lab-lines">'+[0,2].filter(i=>answer[i+1]).map(i=>'<span>'+answer[i]+'</span><i></i><span>'+answer[i+1]+'</span>').join('')+'</div>':''
 if(feedback)return prompt+marked+responseCard(q)+(q.match?'<p>'+q.a+'</p>':q.oral?'':'<p>答案　<b>'+q.a+'</b></p>')+retryButton()+B('🔊 聽題目','hear:'+index)+B(next,'next','main')+'</article>'
 const choices=picks.map((i,j)=>{
  const selected=order.includes(i)
  const dis=q.parts&&(selected||q.match&&i%2!==order.length%2)
  const t=q.opts[i]
  const caption=illustrated?icon(t):q.unit==='sentence'&&icons[t]?icon(t)+'<small>'+t+'</small>':q.unit==='help'&&!t.match(/^[🟢🟡🔴]/u)?['🔵','🟠','🟣'][j]+' '+t:q.unit==='curve'?'<strong class="tone-sign">'+t[0]+'</strong>'+t.slice(1):t
  return '<div>'+B((selected?'<small>'+(order.indexOf(i)+1)+' </small>':'')+caption,'pick:'+i,dis?'dim':'')+(!q.oral&&listenable?B('🔊','option:'+i,'mini'):'')+'</div>'
 }).join('')
 return prompt+B(q.oral?'聽示範':['direction','curve','fill'].includes(q.unit)?'🔊 聽單字':'🔊 聽題目','listen')+(q.hidden||['read','help'].includes(q.unit)?'<details><summary>家長代念</summary>'+q.voice+'</details>':'')+
 (q.oral?ReadBack.panel()+'<p>請家長聽完評量</p>':'')+
 (q.match?links+(answer.length%2?'<p>「'+answer.at(-1)+'」連到哪一個？</p>':''):q.parts?'<p class="line">'+(answer.length?answer.join(' → '):'依序點選')+'</p>':'')+
 '<div class="lab-options '+(q.match?'match':q.example?'phonemes '+q.unit:'')+'">'+choices+'</div>'+
 (q.parts?B('退一步','undo')+(answer.length===q.parts.length?B('✓ 確認','submit','main'):''):'')+(help?'<p>'+q.tip+'</p>'+(q.example?B('🔊 聽提示','tipVoice'):''):q.oral?'':B('提示','hint'))+'<div role="status" id="lab-msg"></div></article>'
}
function finish(){
 const n=results.filter(x=>x.ok&&!x.help).length,u=by(list[0].unit)
 if(list[0].clock)return '<article class="lab-question"><h2>★ 完成 '+list.length+' 題</h2><p>自己答對 '+n+' 題</p>'+B('回時鐘練習','clock','main')+(daily?B('今日小課','today'):'')+B('回首頁','go:map')+'</article>'
 return '<article class="lab-question"><h2>完成 '+list.length+' 題！</h2><p>自己答對 '+n+' 題</p><h3>'+(solved(u)>=3||awarded(state().awards).includes(u.id)?'★ '+u.title+' 徽章':'再答對 '+(3-solved(u))+' 道不同的題目就能取得徽章')+'</h3>'+(daily?B('回今日任務','today','main'):'')+(n<list.length?B('再練不熟的題目','retry','main'):'')+B('回練習室','area:'+area)+B('看收藏','awards')+'</article>'+suggest()
}
const tests=[
 ['chart','注音總表','試「藏注音」和「藏圖片」，點「看答案」後才顯示。切到完整拼讀，每個國字下方都要有注音。'],
 ['chart','收藏與取消','挑一個還沒標記的符號，按「學過了」再重新整理。星星應保留，再按一次即可取消。'],
 ['learn','聽音選注音','先聽生活詞，確認選項只有注音，答完才出現圖和拼讀。'],
 ['sounds','聲調與錄音','選第五階，允許麥克風後錄音，停止時可回放。換題後上一段錄音會消失。'],
 ['language','國語與閱讀','排句子時按「退一步」能改順序。短文可以重聽，答題後看到答案。'],
 ['numbers','數學練習','試「時間和買東西」和「乘法看一看」。時鐘與題目要清楚，圓點要能數出答案。'],
 ['classroom','課堂與模擬題','圈選或打勾後能看到自己的選擇。連線題依序點左、右兩欄，每配一組出現一條線。'],
 ['school','友誼練習','小一準備裡選友誼練習。作答後應有一句可以說的話，家長分析只記討論次數。'],
 ['plan','指定練習','選短文理解和 3 題，再到首頁找「家長指定」。測完可選回自動推薦。'],
 ['daily','今日小課','先預覽、試聽，進度不增加。做完一題重新整理能接續，三題完成就下課。'],
 ['review','錯題本','找一題曾答錯或用了提示的題目，確認有下次複習日期。提前練不會直接消掉。'],
 ['awards','成就徽章','同一個單元獨立答對 3 道不同題目，該單元徽章會亮起。'],
 ['plan','跨裝置同步','先讓兩台裝置都打開新版並完成配對。修改指定練習，等兩邊同步後，在另一台重新整理查看。']
]
function checklist(){
 const key='family-check-f1'
 let done=[]
 try{const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved))done=saved}catch{}
 return header()+'<h2>家長試用清單</h2><p>點標題開新分頁試玩，再回這裡打勾。勾選只存在這台裝置，不影響學習紀錄。實際作答與更改設定會正常儲存。</p><b id="check-count">已確認 '+done.length+' / '+tests.length+'</b>'+tests.map(([hash,title,note],i)=>'<article class="test-card"><input type="checkbox" aria-label="'+title+'" data-check="'+i+'" '+(done.includes(i)?'checked':'')+'><div><a target="_blank" rel="noopener" href="#'+hash+'"><b>'+title+' ↗</b></a><small>'+note+'</small></div></article>').join('')
}
document.addEventListener('change',e=>{
 if(!e.target.matches('[data-check]'))return
 const done=Array.from(document.querySelectorAll('[data-check]:checked'),el=>+el.dataset.check)
 const out=document.getElementById('check-count')
 out.textContent='已確認 '+done.length+' / '+tests.length
 try{localStorage.setItem('family-check-f1',JSON.stringify(done))}catch{out.textContent+='（無法儲存勾選）'}
})

function renderLab(){
 if(mode==='play'&&now()?.mini){
  const n=4-list.length+index
  return '<section class="lab mini-lesson"><div class="mini-head"><b>今日小課　'+n+' / 3</b>'+B('⏸ 先休息','today')+'</div>'+play()+'</section>'
 }
 return '<section class="lab">'+({clock:ClockLesson.home,menu,preview,play,finish,awards:gallery,plan,levels,check:checklist}[mode]())+'</section>'
}
function show(v,scroll=true){
 mode=v;ReadBack.clear();School.stop();api.paint()
 if(scroll)window.scrollTo(0,0)
}
function speak(s){
 const out=document.getElementById('lab-msg')
 const fail=()=>{if(out)out.textContent='無法播放，請家長代念。'}
 TeacherVoice.say(s,fail)
}
function begin(){
 index=0;results=[];reset();show('play')
}
function assess(choice){
 if(feedback)return
 const q=now(),correct=choice===q.a||(!!q.match&&choice===[...q.parts.slice(2),...q.parts.slice(0,2)].join(' → ')),r={id:Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join(''),q:q.id,mini:q.mini||0,choice,ok:correct,help,at:Date.now(),end:index===list.length-1}
 const kind=retried&&correct?'retry':q.clock?'clock':['direction','curve','fill','find','mix'].includes(q.unit)?'ear':q.parts&&!q.match?'order':''
 feedback={...r,reaction:LessonReaction(correct,kind,help)}
 if(!retried){results.push(r);api.save(r)}
 show('play')
}
function route(name){
 if(name==='clock')return act('clock')
 size=pref('size',3)
 area=({learn:0,numbers:2,language:1,classroom:3,sounds:4})[name]||0
 show(['awards','plan','check'].includes(name)?name:'menu')
}
function act(cmd){
 const [a,v,w]=cmd.split(':'),i=+v
 if(a==='clock'){area=2;daily=false;size=3;return show('clock')}
 if(a==='move')return ClockLesson.move(i)
 if(a==='clockVoice')return speak(ClockLesson.voice())
 if(a==='clockReset')return ClockLesson.resetFree()
 if(a==='clockExplain'&&feedback)return speak(feedback.reaction.split(' ').slice(1).join(' ').replace(/[！。？]$/,'')+'。'+ClockLesson.feedbackText(now(),feedback))
 if(a==='redo'&&feedback&&!feedback.ok){
  retried=true;help=true;feedback=null;order=[];return show('play')
 }
 if(a==='clockRetry'&&feedback&&!feedback.ok){
  retried=true;help=true;feedback=null;return show('play')
 }
 if(a==='clockReveal'&&feedback){
  feedback.reveal=true;feedback.reaction='💡 一起看正確的時間';return show('play')
 }
 if(a==='clockSubmit'&&now()?.set&&!feedback)return assess(ClockLesson.answer())
 if(a==='clockRead'||a==='clockSet'){
  const u=by('clock'+i)
  list=make({...u,questions:u.questions.filter(q=>q.set===(a==='clockSet'))}).slice(0,3)
  daily=false;return begin()
 }
 if(a==='today')return Daily.open()
 if(a==='go'){quit();window.goPage(v);return}
 if(a==='area'){area=i;size=pref('size',3);daily=false;return show('menu')}
 if(a==='size'){size=i;return show('menu',false)}
 if(['awards','plan','levels','check'].includes(a))return show(a)
 if(a==='rate'){api.set(v,+w);return show('levels',false)}
 if(a==='tone'||a==='tonepreview'){
  Daily.exit();zone=0;modeTone(v,size,a==='tonepreview');return
 }
 if(a==='start'||a==='preview'){
  const u=by(v);area=u.area;daily=!document.getElementById('training').hidden&&!!document.querySelector('#lesson .day-panel')
  if(!document.querySelector('.lab')||daily)size=pref('size',3)
  list=make(u);if(u.id.startsWith('clock'))list=list.slice(0,3);return a==='start'?begin():show('preview')
 }
 if(a==='swap'){list[i]=pick(by(list[i].unit).questions.filter(q=>!list.includes(q)));return show('preview',false)}
 if(a==='hear')return speak(questionAudio(list[i]))
 if(a==='begin')return begin()
 if(a==='retry'){list=list.filter((_,j)=>!results[j].ok||results[j].help);return begin()}
 if(a==='next'&&feedback){if(++index===list.length){if(list[0].mini){Daily.open();return}return show('finish')};reset();show('play');return}
 const q=now()
 if(a==='spellback'&&feedback){
  const {letter,z}=q.example
  const btn=document.querySelector('[data-lab="spellback"]')
  return Spell.play(btn,btn.nextElementSibling,[Spell.parts(letter,z)])
 }
 if(!q||feedback)return
 if(a==='hint'&&q.unit==='class'){
  help=true
  return speak(q.parts.map((t,j)=>['第一步','第二步','第三步'][j]+'，'+t).join('。'))
 }
 if(a==='tipVoice'&&q.example){
  const {name,letter}=q.example
  return speak(name+'的'+letter+'。慢慢念。／'+letter)
 }
 if(a==='listen'){if(q.oral){help=true;if(document.getElementById('read-record')?.textContent.includes('停止'))ReadBack.toggle();document.getElementById('read-audio')?.pause()}return speak(questionAudio(q))}
 if(a==='option'){
  const t=q.opts[i]
  if(q.unit==='direction')return speak(t.startsWith('↗')?'往上。／魚':'往下。／兔')
  if(['word','shape','similar','combine','radical'].includes(q.unit))help=true
  return speak(q.unit==='curve'?(t[0]==='ˊ'?'二聲，往上。／魚':'三聲，先低再上。／雨'):t==='行'&&q.match?'行走':t.replace(/^[🔴🟡🟢↗↘] */u,''))
 }
 if(a==='hint'){help=true;return show('play',false)}
 if(a==='undo'){order.pop();show('play',false);return}
 if(a==='submit'&&order.length===q.parts.length)return assess(order.map(x=>q.opts[x]).join(' → '))
 if(a==='pick'){
  if(!q.parts){

   return assess(q.opts[i])
  }
  if(order.includes(i)||order.length>=q.parts.length||q.match&&i%2!==order.length%2)return
  order.push(i);show('play',false)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-lab]')
 if(b){act(b.dataset.lab);return}
 if(e.target.closest('.nav,#subnav,[data-link]'))ReadBack.clear()
})
document.addEventListener('change',e=>{
 const k=e.target.dataset.pref;if(!k)return
 api.set(k,['size','level'].includes(k)?+e.target.value:e.target.value)
 size=pref('size',3);show('plan',false)
 document.getElementById('pref-note').textContent='設定已更新'
})
function awarded(data){
 const a=new Set(Array.isArray(data)?data:[]),ids=new Set([...a].filter(x=>by(x)))
 return [...ids].sort()
}
return {audio:questionAudio,init:f=>api=f,prefs,merge,awarded,render:renderLab,route,entry,suggest,pref,solved,assigned:qs=>{list=qs;area=qs[0].k-4;daily=true;begin()}}
})()
