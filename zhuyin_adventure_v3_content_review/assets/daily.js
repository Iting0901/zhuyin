// Rebuild the plan from existing attempts so paired devices share the same progress.
window.Daily=(()=>{
'use strict'
const day=t=>Math.floor((t+28800000)/86400000)
const date=d=>new Date(d*86400000).toISOString().slice(5,10).replace('-','/')
const kinds=['聽聲辨調','看注音念','拆音聽寫','數字拆解','友誼練習','聽指令','符號辨認','聽異同',...Lessons.titles]
const goals=[3,2,3,3,1], icons=['耳','念','拼','數','談']
const schoolIndex=[2,5,3,4,8,9,10,11,12]
const source=(m,z)=>m===6?words.find(x=>x.z===z):bank.find(x=>x.z===z)
let period=7,level=0,pair='',plans=[],active=false
const button=(s,cmd,c='')=>'<button class="'+c+'" data-day="'+cmd+'">'+s+'</button>'
function attempts(){
 readTraining()
 const base=original(),rows=[]
 for(const r of log){
  if(r.ok===null||!Number.isFinite(r.at))continue
  const m=r.m,z=r.z,q=source(m,z)
  const k=m===3?1:m===0?7:m===4||m===5?6:0
  const t=q?.t,chosen=m===2?source(m,r.choice)?.t:names.indexOf(r.choice)
  const other=m===0?bank.find(v=>r.desc===q?.w+' '+z+' ／ '+v.w+' '+v.z):null
  const label=k===6?(m===5&&hints[z]?hints[z][0]+' → ':'')+z:q?q.w+' '+z+(other?' ／ '+other.w+' '+other.z:''):z
  if(k===6?!cards.some(c=>c[0]===z):!q)continue
  rows.push({k,m,z,t,chosen,label,other,id:'t'+m+':'+z+(other?':'+other.z:''),at:r.at,ok:r.ok,help:r.help})
 }
 for(const r of School.clean(base.school)){
  const q=School.byId(r.q)
  rows.push({k:schoolIndex[q.k],id:'s'+q.id,school:q,label:q.label,at:r.at,ok:r.ok,help:r.help})
 }
 for(const r of Array.isArray(base.hunt)?base.hunt:[]){
  if(cards.some(c=>c[0]===r.target)&&Number.isFinite(r.at))rows.push({k:6,m:4,z:r.target,id:'t4:'+r.target,label:r.target,at:r.at,ok:r.ok})
 }
 return rows.sort((a,b)=>a.at-b.at)
}
function schedule(rows,today){
 const index=new Map(),practiced=new Set()
 for(const r of rows){
  if(r.ok===null||r.k===4)continue
  const d=day(r.at),prior=index.get(r.id)
  if(prior&&d>=prior.due&&d===today)practiced.add(r.id)
  if(!r.ok||r.help)index.set(r.id,{...r,due:d+1,step:0})
  else if(prior&&d>=prior.due){
   if(prior.step===2)index.delete(r.id)
   else index.set(r.id,{...prior,step:prior.step+1,due:d+[3,7][prior.step]})
  }
 }
 const all=[...index.values()].sort((a,b)=>a.due-b.due||a.at-b.at)
 return {all,due:all.filter(r=>r.due<=today),count:practiced.size}
}
function confused(rows){
 const counts=new Map()
 for(const r of rows)if(r.k===0&&!r.ok&&r.t&&r.chosen>0&&r.chosen!==r.t){
  const key=r.t+''+r.chosen
  counts.set(key,(counts.get(key)||0)+1)
 }
 return [...counts].sort((a,b)=>b[1]-a[1])
}
function summarize(){
 const rows=attempts(),today=day(Date.now()),now=rows.filter(r=>day(r.at)===today)
 const mask=Lab.pref('daily','11111')
 const review=schedule(rows,today),counts=goals.map((n,k)=>mask[k]==='1'?Math.min(n,now.filter(r=>r.k===k).length):0)
 const need=Math.min(3,review.count+review.due.length)
 const total=goals.reduce((a,b,i)=>a+b*Number(mask[i]),0)+need,done=counts.reduce((a,b)=>a+b,0)+Math.min(3,review.count)
 return {rows,today,review,counts,total,done}
}
// A lesson advances only after three distinct answers and a new Taiwan day.
const stages=[
 ['👂','聽出聲調',[
 ['direction','聲音上去，還是下來？','用手跟著聲音往上或往下畫。',[0,5,1]],
 ['curve','二聲和三聲','聽一聽，是往上，還是先低再上？',[0,1,2]],
 ['curve','換個字聽聽看','聽完先跟著念，再選聲調。',[3,4,5]]]],
 ['🔎','找出注音',[
 ['find','聽開頭','聽第一個音，再選注音。',[2,0,1]],
 ['find','聽尾音','把最後的音拉長，再選一個。',[30,31,32]],
 ['mix','換個詞試試','聽清楚，從三個注音裡找一個。',[2,30,0]]]],
 ['🎒','跟著指令做',[
 ['class','先做什麼？','聽完再照順序點兩張圖。',[7,6,8]],
 ['class','整理書包','先聽完，再選兩張圖。',[0,1,9]],
 ['class','記住三件事','照順序選三張圖，忘了可以分步聽。',[5,2,3]]]],
 ['📖','聽故事說一說',[
 ['read','誰做了什麼？','聽小故事，再找出答案。',[0,1,2]],
 ['read','找故事裡的線索','想一想剛才發生的事。',[3,4,5]],
 ['sentence','排一句話','按小喇叭聽詞語，再排成一句話。',[0,1,2]]]],
 ['⚽','玩數量',[
 ['count','點一點，數一數','用手指一顆一顆數。',[2,4,8]],
 ['count','哪個比較大？','挑出最大的數字。',[1,3,5]],
 ['split','拿走幾顆？','伸出五根手指，收起拿走的數量。',[0,1,2]]]],
 ['🤝','和同學相處',[
 ['help','說出自己的想法','先聽聽看，再選你想說的話。',[3,4,5]],
 ['help','什麼時候找大人？','遇到危險，可以立刻找大人幫忙。',[0,2,6]],
 ['help','試試看，還是求助？','想想看，你會怎麼做？',[7,9,12]]]]
]
const pathLessons=stages.flatMap(([icon,title,lessons],stage)=>lessons.map(([unit,name,tip,ids],part)=>({icon,title,stage,part,unit,name,tip,ids})))
function currentLesson(){
 const rows=School.clean(original().school).filter(r=>r.mini)
 let step=rows.reduce((n,r)=>Math.max(n,r.mini),1)
 const today=day(Date.now())
 function build(){
  const info=pathLessons[(step-1)%pathLessons.length],round=Math.floor((step-1)/pathLessons.length)
  const qs=Lessons.units.find(u=>u.id===info.unit).questions
  const list=info.ids.map(i=>qs[i])
  if(round){
   const pool=qs.filter((q,i)=>{
    switch(info.unit){
     case 'class':return q.parts.length===(info.part===2?3:2)
     case 'find':return info.part===0?i<21:i>=24
     case 'count':return i%2===info.part
     case 'split':return i<4
     case 'help':return info.part===0?[3,4,5].includes(i):info.part===1?[0,1,2,6].includes(i):i>=7
     default:return true
    }
   })
   const offset=round*3+info.part*3
   for(let i=0;i<3;i++)list[i]=pool[(offset+i)%pool.length]
   if(info.unit==='direction')list[1]=qs[(offset+5)%10]
  }
  const history=rows.filter(r=>r.mini===step&&list.some(q=>q.id===r.q))
  const todo=list.filter(q=>!history.some(r=>r.q===q.id))
  return {...info,step,round,list,todo,done:3-todo.length,last:Math.max(...history.map(r=>day(r.at)))}
 }
 const info=build()
 if(info.done===3&&info.last<today){step++;return build()}
 return info
}
function banner(){
 const c=currentLesson()
 return '<section class="daily-banner"><div><b>'+(c.done===3?'★ 今天完成了！':'今日小課　'+c.done+' / 3')+'</b><progress value="'+c.done+'" max="3"></progress><small>'+c.icon+' 第 '+(c.stage+1)+' 階段 · '+c.name+'</small></div>'+button(c.done===3?'看進度':c.done?'繼續 →':'今天只做 3 題 →','open','go')+'</section>'
}
function miniPage(){
 School.stop();active=true;zone=0;plans=[]
 const c=currentLesson(),done=c.done===3
 const map=stages.map(([icon,title],i)=>'<li class="'+(i===c.stage?'here':'')+'"><span>'+icon+'</span>'+title+'<b>'+(i<c.stage?'✓':i===c.stage?(c.part+Number(done))+' / 3':'')+'</b></li>').join('')
 const preview=c.list.map((q,i)=>'<div class="day-row"><div>'+(!c.todo.includes(q)?'✓ ':'')+safeText(q.label)+'</div>'+button('🔊 試聽','sample:'+i)+'</div>').join('')
 render('<div class="day-panel mini-course"><div class="day-title"><b>第 '+(c.stage+1)+' 階段 · '+c.title+'</b><b>第 '+(c.part+1)+' 課 / 3</b></div>'+
 '<div class="mini-main"><div class="mini-icon">'+(done?'🌟':c.icon)+'</div><h2>'+(done?'今天完成了，休息吧！':c.name)+'</h2><p>'+(done?'下一堂課明天再開始。':c.tip)+'</p><div class="mini-dots" aria-label="已完成 '+c.done+' 題">'+[0,1,2].map(i=>'<span class="'+(i<c.done?'filled':'')+'">'+(i<c.done?'✓':i+1)+'</span>').join('')+'</div>'+
 (done?button('🏠 回首頁','rest','go'):button(c.done?'▶ 繼續剩下 '+c.todo.length+' 題':'▶ 開始 3 題','mini','go'))+button(!done&&c.stage===0?'🔊 先聽老師示範':'🔊 聽說明','intro')+'</div>'+
 '<details><summary>家長預覽 · 試聽不計分</summary>'+preview+'</details><details><summary>課程地圖 · 第 '+(c.round+1)+' 輪</summary><ol>'+map+'</ol><small>每階段 3 堂，每堂 3 題。答錯也算完成，沒做完下次接著做。台灣時間隔天才開下一課，休息幾天都不用補課。完成一輪後換題複習。</small></details>'+
 '<details><summary>家長選用 · 自由加練</summary><p>下列練習另外記錄，不影響每日小課。</p>'+Lab.suggest()+button('長版任務','long')+button('錯題本','book')+'</details></div>')
}
function open(keep=false){
 if(keep)return longPage(true)
 return miniPage()
}
function toneQuestion(m,q,tones,other){
 const {w,z,t}=q
 let a=z,sound=w,desc=w+' '+z,opts=[]
 if(m===0){
  other=other||q
  sound+='／'+other.w;desc+=' ／ '+other.w+' '+other.z
  a=z===other.z?'一樣':'不一樣';opts=['一樣','不一樣']
 }
 if(m===1||m===6){a=names[t];opts=tones.map(i=>names[i])}
 if(m===2)opts=bank.filter(v=>v.base===q.base&&tones.includes(v.t)).map(v=>v.z)
 if(m===4||m===5){
  sound='';desc=m===4?'家長念 '+z:w+' → '+z
  const pool=m===4?cards.map(c=>c[0]):Object.keys(hints)
  opts=[z,...mix(pool.filter(c=>c!==z)).slice(0,3)]
 }
 return {...q,m,a,opts:mix(opts),sound,desc}
}
function retry(r){
 if(r.school)return r.school
 const q=r.k===6?{z:r.z,w:r.m===5?hints[r.z][0]:r.z}:source(r.m,r.z)
 return toneQuestion(r.m,q,r.m===6?[1,2,3,4,5]:[1,2,3,4],r.other)
}
function practice(k,n,rows,tones){
 if(k<2){
  const m=k?3:1
  const recent=new Set(rows.filter(r=>r.k===k).slice(-6).map(r=>r.z))
  const pools=tones.map(t=>mix(bank.filter(q=>q.t===t)).sort((a,b)=>Number(recent.has(a.z))-Number(recent.has(b.z))))
  return Array.from({length:n},(_,i)=>toneQuestion(m,pools[i%pools.length].shift(),tones))
 }
 const recent=rows.filter(r=>r.k===k).slice(-4).map(r=>r.id)
 return mix(School.pool(schoolIndex.indexOf(k),level)).sort((a,b)=>Number(recent.includes('s'+a.id))-Number(recent.includes('s'+b.id))).slice(0,n)
}
function row(list,title,sub,done=false){
 const i=plans.push(list)-1
 return '<div class="day-row"><div><b>'+title+'</b><small>'+sub+'</small></div>'+button(done?'再練':'開始','play:'+i,done?'':'go')+'</div>'
}
function longPage(keep=false){
 if(!keep)level=Lab.pref('level',0)
 active=true;zone=0;School.stop();plans=[]
 const {rows,today,review,counts,total,done}=summarize()
 const top=confused(rows.filter(r=>day(r.at)>=today-6)).find(([s])=>!s.includes('5'))
 const toneSet=[...(pair||(level?'1234':top?.[0]||'23'))].sort().join('')
 const tones=mix([...toneSet].map(Number))
 const block=review.due.slice(0,Math.max(0,3-review.count)).map(r=>row([retry(r)],'複習 · '+kinds[r.k],'第 '+(r.step+1)+' 次複習')).join('')
 const tasks=goals.map((goal,k)=>{
  if(Lab.pref('daily','11111')[k]!=='1')return ''
  const remain=goal-counts[k]
  return row(practice(k,remain||goal,rows,tones),'<i class="day-icon day-'+k+'">'+icons[k]+'</i>'+kinds[k],counts[k]+' / '+goal+' 題'+(k===1?' · 請家長陪念':''),!remain)
 }).join('')
 render('<div class="day-panel"><div class="day-title"><h2>長版任務</h2><b>'+done+' / '+total+'</b></div><progress max="'+total+'" value="'+done+'"></progress><p>'+(done===total?'★ 今天的任務完成了，休息一下吧！':'選一項開始，做完可以先休息。')+'</p>'+
 '<div class="day-choices">'+button('先試試','level:0',level?'':'go')+button('加點挑戰','level:1',level?'go':'')+'</div><p>今天練 '+[...toneSet].map(t=>names[t]).join('、')+'　'+button('換聲調','pick')+'</p><div id="day-pick" hidden>'+['','14','23','1234'].map((v,i)=>button(['自動','一、四聲','二、三聲','全部四聲'][i],'pair:'+v)).join('')+'</div>'+
 Lab.suggest()+block+tasks+button('錯題本 · '+review.all.length,'book')+' '+button('家長先看題目','preview')+'<small>每天最多安排 3 項到期複習。複習也會計入相同類型的任務。台灣時間午夜換日。</small></div>')
}
function preview(){
 const titles=[...app.querySelectorAll('.day-row b')].map(b=>b.lastChild.textContent)
 render('<div class="day-panel"><h2>今天的題目</h2><p>試聽不計分。點各組的「開始」就會用這一份。</p>'+plans.map((list,i)=>'<section class="card"><div class="day-title"><b>'+titles[i]+'</b>'+button('開始','play:'+i,'go')+'</div>'+list.map((q,j)=>'<div class="day-row"><div>'+safeText(q.label||q.desc)+(q.k===3?'<small>'+q.voice+'</small>':'')+'</div>'+((q.sound||q.voice)?button('▶ 試聽','hear:'+i+':'+j):'家長代念')+'</div>').join('')+'</section>').join('')+button('回長版任務','long')+'</div>')
}
function notebook(){
 active=true;zone=0;plans=[]
 const {review,today}=summarize()
 render('<div class="day-panel"><div class="day-title"><h2>錯題本</h2>'+button('今日任務','open')+'</div><p>答錯或使用提示後，隔天再練。到期後獨立答對，下次隔 3 天、再隔 7 天。連續通過三次就移出。提前練習不會跳過複習。</p>'+
 (review.all.map(r=>row([retry(r)],safeText(r.label),kinds[r.k]+' · '+(r.due<=today?'今天複習':date(r.due)+' 再練')+' · 已通過 '+r.step+' / 3')).join('')||'<section class="card">目前沒有要複習的題目。</section>')+'</div>')
}
function play(i){
 const list=plans[i];if(!list?.length)return
 active=true;zone=0
 if(list[0].unit)return Lab.assigned(list)
 if(list[0].k!==undefined){quit();window.goPage('school');School.assigned(list);return}
 exam=false;deck=list;begin()
}
function report(){
 const {rows,today,review}=summarize()
 const filtered=rows.filter(r=>day(r.at)>today-period&&day(r.at)<=today)
 const pairs=confused(filtered).slice(0,3)
 return '<section class="day-panel card"><div class="day-title"><h2>學習分析</h2>'+button('錯題本 '+review.all.length,'book')+'</div><div class="day-choices">'+[1,7,30].map(n=>button(n===1?'今天':'近 '+n+' 天','period:'+n,n===period?'go':'')).join('')+'</div><p>作答與討論 '+filtered.length+' 次　·　到期複習 '+review.due.length+' 項</p>'+
 kinds.map((s,k)=>{
  const a=filtered.filter(r=>r.k===k)
  if(!a.length)return ''
  const seen=new Set()
  let independent=0,repeat=0
  for(const r of a){
   const key=day(r.at)+'/'+r.id
   if(r.ok&&!r.help){if(seen.has(key))repeat++;else independent++}
   seen.add(key)
  }
  return '<div class="day-row"><div><b>'+s+'</b><small>'+(k===4?'討論 '+a.length+' 次，不計分':'重練答對 '+repeat+'　提示後答對 '+a.filter(r=>r.ok&&r.help).length+'　答錯 '+a.filter(r=>!r.ok).length)+'</small></div>'+(k===4?'':'<b>'+independent+' / '+seen.size+'</b>')+'</div>'
 }).join('')+'<small>右側是每日每題首次獨立答對／首次作答。同日再做同題算重練，跳過不列入。依裝置保留的紀錄統計。</small><h3>聽音時容易混淆的聲調</h3>'+
 (pairs.map(([s,n])=>'<p>把'+names[s[0]]+'選成'+names[s[1]]+'　'+n+' 次 '+(s.includes('5')?button('練詞語','words'):button('練這兩聲','pair:'+s))+'</p>').join('')||'<p>目前沒有可辨認的聲調誤選紀錄。</p>')+button('今日任務','open')+'</section>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-day]');if(!b)return
 const [action,v,j]=b.dataset.day.split(':')
 if(action==='mini'){
  const c=currentLesson()
  if(!c.todo.length)return miniPage()
  return Lab.assigned(c.todo.map(q=>({...q,mini:c.step})))
 }
 if(action==='intro'){
  const c=currentLesson()
  if(c.done<3&&c.stage===0)return say(c.part===0?'跟我一起用手畫。魚，往上。／兔，往下。／換你試試看。':'先聽我念。魚，二聲，往上。／雨，三聲，先低再上。／換你念。魚。／雨。')
  return say(c.done===3?'今天完成了，休息吧！':c.tip+'。還有'+c.todo.length+'題。按綠色按鈕開始。')
 }
 if(action==='sample')return say(Lab.audio(currentLesson().list[+v]))
 if(action==='rest'){active=false;quit();window.goPage('map');return}
 if(action==='long')return longPage()
 if(action==='period'){period=+v;b.closest('.day-panel').outerHTML=report();return}
 if(action==='hear'){const q=plans[v][j];return say(q.sound||q.voice)}
 if(action==='play')return play(+v)
 if(action==='preview')return preview()
 if(action==='pick'){const el=$('day-pick');el.hidden=!el.hidden;return}
 if(action==='book')return notebook()
 if(action==='words'){active=false;zone=0;exam=false;deck=mix(words).map(q=>toneQuestion(6,q,[1,2,3,4,5]));return begin()}
 if(action==='level'){level=+v;pair='';return open(true)}
 if(action==='pair'){pair=v;return open(true)}
 open()
})
document.addEventListener('click',e=>{if(e.target.closest('.nav,#subnav,[data-link]'))active=false},true)
return {banner,report,open,notebook,back:()=>active?button('回今日任務','open','go'):'',exit:()=>{active=false}}
})()

// Recording belongs only to the current pronunciation prompt.
window.ReadBack=(()=>{
 let session=0,stream,timer,src,rec
 function clear(){
  session++;clearTimeout(timer);document.getElementById('read-audio')?.pause()
  if(rec?.state==='recording')rec.stop()
  stream?.getTracks().forEach(t=>t.stop());stream=null
  if(src)URL.revokeObjectURL(src)
  src=null;rec=null
 }
 function panel(){
  return '<div class="read-back"><button id="read-record" onclick="ReadBack.toggle()">● 錄下我念的音</button><audio id="read-audio" controls hidden></audio><small id="read-note">最多 6 秒，只在這題回放，不上傳。</small></div>'
 }
 async function toggle(){
  const b=document.getElementById('read-record'),note=document.getElementById('read-note'),audio=document.getElementById('read-audio')
  if(rec?.state==='recording'){rec.stop();return}
  audio.pause();audio.hidden=true;clear();const id=session
  window.speechSynthesis?.cancel()
  b.disabled=true;note.textContent='請允許使用麥克風。'
  try{
   if(!window.MediaRecorder)throw Error()
   const mic=await navigator.mediaDevices.getUserMedia({audio:true})
   if(session!==id){mic.getTracks().forEach(t=>t.stop());return}
   stream=mic
   const chunks=[],r=rec=new MediaRecorder(mic)
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onstop=()=>{
    mic.getTracks().forEach(t=>t.stop())
    if(session!==id)return
    clearTimeout(timer);b.textContent='● 再錄一次'
    if(!chunks.length){note.textContent='沒有錄到聲音，請再試一次。';return}
    audio.src=src=URL.createObjectURL(new Blob(chunks,{type:r.mimeType||chunks[0].type}))
    audio.hidden=false;note.textContent='先聽自己，再聽示範。'
   }
   r.start();b.disabled=false;b.textContent='■ 停止錄音';note.textContent='請念出上面的音。'
   timer=setTimeout(()=>{if(id===session&&r.state==='recording')r.stop()},6000)
  }catch{if(id===session){clear();b.disabled=false;note.textContent='無法錄音，請直接念給家長聽。'}}
 }
 window.addEventListener('pagehide',clear)
 return {clear,panel,toggle}
})()
