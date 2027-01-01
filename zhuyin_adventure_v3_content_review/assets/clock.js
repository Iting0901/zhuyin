// A reaction is chosen once per attempt. Repainting never speaks or changes it.
window.LessonReaction=(()=>{
 const phrases={
  yes:['答對了！','沒錯，找到答案了！','就是這個！','這題完成了！','選對了！'],
  again:['換個方法想想','一起找線索','慢慢來，再看一次','沒關係，我們一起看','再試一次吧'],
  ear:['聽出來了！','耳朵找到線索了！','這個音抓對了！','聽得真仔細！'],
  listen:['一起慢慢念','再聽一次，找找不同','換你跟著念念看','仔細聽聲音的變化'],
  order:['順序排對了！','每一步都接上了！','排得剛剛好！'],
  reorder:['先找第一步','比一比，哪一步不同？','一起把順序排好'],
  clock:['看懂指針了！','時間抓得剛剛好！','長針、短針都對了！','沒錯，就是這個時間！'],
  retry:['這次找到了！','調整成功了！','再試一次就對了！'],
  guided:['有了線索，你做到了！','跟著提示找到答案了！','一步一步，答對了！']
 }
 const last={}
 return (ok,kind='',guided=false)=>{
  const key=ok?(kind==='retry'?'retry':guided?'guided':phrases[kind]?kind:'yes'):kind==='ear'?'listen':kind==='order'?'reorder':'again'
  const pool=phrases[key],i=last[key]=((last[key]??Math.floor(Math.random()*pool.length))+1)%pool.length
  return (ok?['🌟','🎉','🏅','✨','👏'][i%5]:['🔎','🌱','💡','🧩','👀'][i%5])+' '+pool[i]
 }
})()
// One turn of the dial is 720 minutes. The hour hand moves continuously.
window.ClockLesson=(()=>{
 const levels=[
  ['整點',[0],'長針指著 12，看看短針指著幾。'],
  ['半點',[30],'長針指著 6，短針走過哪個數字？'],
  ['一刻和三刻',[15,45],'長針在 3 是 15 分，在 9 是 45 分。'],
  ['每 5 分鐘',[5,10,20,25,35,40,50,55],'長針每走一個大格，就多 5 分鐘。']
 ]
 const wrap=n=>(n%720+720)%720
 const hour=t=>Math.floor(wrap(t)/60)||12
 const pad=n=>String(n).padStart(2,'0')
 const digital=t=>hour(t)+':'+pad(wrap(t)%60)
 const spoken=t=>hour(t)+'點'+(t%60===0?'整':t%60===30?'半':t%60+'分')
 const explain=t=>'短針'+(t%60?'走過':'指著')+hour(t)+'，長針指著'+(t%60/5||12)+'，是'+spoken(t)+'。'
 function register(topic,q){
  levels.forEach(([title,mins,tip],level)=>{
   topic(2,'clock'+level,'時鐘 · '+title,tip)
   for(let h=1;h<=12;h++)for(const m of mins){
    const t=wrap(h*60+m)
    for(const set of [false,true]){
     const voice=set?'把時鐘撥到'+spoken(t)+'。':'現在是幾點？'
     const alt=level<2?t+30:level===2?t+(m===15?30:-30):t+5
     q(set?'請撥到 '+digital(t):voice,digital(t),set?[]:[digital(t+60),digital(alt)],tip,
       {clock:true,set,t,level,voice,label:(set?'撥時鐘':'看時鐘')+'　'+digital(t)+'　'+spoken(t)})
    }
   }
  })
 }
 const btn=(label,cmd,style='')=>'<button class="'+style+'" data-lab="'+cmd+'">'+label+'</button>'
 const point=(n,r)=>[120+r*Math.sin(n*Math.PI/30),120-r*Math.cos(n*Math.PI/30)]
 const ticks=Array.from({length:60},(_,i)=>{
  const [x,y]=point(i,i%5?105:100),[a,b]=point(i,110)
  if(i%5)return '<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="#a3bcb2" stroke-width="1.5"/>'
  const [u,v]=point(i,85),[cx,cy]=point(i,102)
  return '<text x="'+u+'" y="'+(v+6)+'" font-size="19" font-weight="750" fill="#213f3d">'+(i/5||12)+'</text><text x="'+cx+'" y="'+(cy+3.5)+'" fill="#1168a1" font-size="10" font-weight="700" class="dial-min">'+pad(i)+'</text><path class="dial-tick" d="M'+x+' '+y+'L'+a+' '+b+'" stroke="#40786b" stroke-width="3"/>'
 }).join('')
 let time=480,step=5,drag=null
 const legend='<div class="dial-key"><b>短針 · 小時</b><b>長針 · 分鐘</b></div>'
 function dial(t,editable,minutes){
  const hand=(kind,len,width,angle,color)=>'<g data-hand="'+kind+'" transform="rotate('+angle+' 120 120)"><path d="M120 126V'+(120-len)+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/><circle cx="120" cy="'+(120-len)+'" r="'+(editable?7:4)+'" fill="'+color+'"/><path d="M120 110V'+(120-len)+'" stroke="transparent" stroke-width="22"/></g>'
  return '<svg viewBox="0 0 240 240" class="dial '+(editable?'movable ':'')+(minutes?'minutes':'')+'" text-anchor="middle" role="img" aria-label="'+(editable?'拖動指針或用下方按鈕調整時間':'看時鐘，橘色是短針，藍色是長針')+'"><circle cx="120" cy="120" r="116" fill="#fffefa" stroke="#337462" stroke-width="7"/>'+ticks+hand('m',73,5,t*6,'#1875b5')+hand('h',47,9,t/2,'#d65a25')+'<circle cx="120" cy="120" r="7" fill="#244d43" stroke="white" stroke-width="2"/></svg>'
 }
 function controls(){
  return '<div class="dial-controls">'+[60,step].map((n,i)=>'<div>'+btn('−','move:'+(-n))+'<b>'+(i?n+' 分':'1 小時')+'</b>'+btn('＋','move:'+n)+'</div>').join('')+'</div>'
 }
 function update(t){
  time=wrap(t)
  const node=document.querySelector('.dial.movable')
  if(!node)return
  for(const [kind,degrees] of [['h',time/2],['m',time*6]])node.querySelector('[data-hand='+kind+']').setAttribute('transform','rotate('+degrees+' 120 120)')
  const out=document.getElementById('dial-live')
  if(out)out.textContent=digital(time)+'　'+spoken(time)
 }
 function move(e){
  if(!drag||drag.pointer!==e.pointerId)return
  const r=drag.node.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
  if(Math.hypot(x,y)<r.width*.07)return
  const part=(Math.atan2(x,-y)/(Math.PI*2)+1)%1
  if(drag.hand==='h')update(Math.round(12*part)*60+time%60)
  else{
   let delta=Math.round(60*part/step)*step-time%60
   if(delta>30)delta-=60
   if(delta< -30)delta+=60
   update(time+delta)
  }
 }
 document.addEventListener('pointerdown',e=>{
  const node=e.target.closest('.dial.movable')
  if(!node||!e.isPrimary||e.button!==0)return
  const r=node.getBoundingClientRect()
  const dist=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
  const hand=e.target.closest('[data-hand]')?.dataset.hand||(dist<r.width*.25?'h':'m')
  drag={node,pointer:e.pointerId,hand};node.setPointerCapture(e.pointerId)
 })
 document.addEventListener('pointermove',move)
 for(const ev of ['pointercancel','pointerup','lostpointercapture'])document.addEventListener(ev,e=>{if(drag?.pointer===e.pointerId)drag=null})
 function home(){
  step=5;time=480
  return '<div class="clock-room"><div class="lab-head"><h2>時鐘練習</h2>'+btn('回數學','area:2')+'</div><article class="dial-free"><div>'+dial(time,true,true)+'</div><div><h3>自由撥鐘</h3>'+legend+'<output id="dial-live" aria-live="polite">8:00　8點整</output>'+controls()+btn('🔊 聽時間','clockVoice','main')+btn('回到 8 點','clockReset')+'<small>拖動指針或按 ＋／−，不計分。</small></div></article><h3>選一關，每回 3 題</h3><div class="dial-levels">'+levels.map(([title,,tip],i)=>'<article><h3>'+(i+1)+'　'+title+'</h3><p>'+tip+'</p><div>'+btn('看鐘','clockRead:'+i,'main')+btn('撥鐘','clockSet:'+i)+btn('綜合預覽','preview:clock'+i)+'</div></article>').join('')+'</div></div>'
 }
 function reset(q){
  step=[30,30,15,5][q.level]
  time=q.t===0?360:0
 }
 function clue(q,choice){
  const [h,m]=choice.split(':').map(Number),t=q.t
  const rightHour=h===hour(t),rightMinute=m===t%60
  if(rightHour&&!rightMinute)return '小時對了！再看藍色長針。'+levels[q.level][2]
  if(rightMinute)return '分鐘對了！'+(t%60?'短針還沒走到下一個數字，看看它剛走過幾。':'再看看橘色短針指著幾。')
  return '先看橘色短針找小時，再看藍色長針數分鐘。'
 }
 function feedbackText(q,r){
  return r.ok||r.reveal?explain(q.t):clue(q,r.choice)
 }
 function play(q,picks,index,total,feedback,help,next){
  const head='<div class="lab-head"><b>'+levels[q.level][0]+'　'+(index+1)+' / '+total+'</b>'+btn('回時鐘','clock')+'</div><article class="lab-question clock-task">'
  if(feedback){
   const solved=feedback.ok||feedback.reveal
   const value=solved?q.t:q.set?time:q.t
   return head+'<div role="status" class="reaction '+(feedback.ok?'win':'coach')+'"><h2>'+feedback.reaction+'</h2><p>'+feedbackText(q,feedback)+'</p></div>'+
    (solved?'<h2>'+digital(q.t)+'　'+spoken(q.t)+'</h2>':'<b>'+q.prompt+'</b>')+dial(value,false,true)+
    (feedback.ok?'':'<p>你'+(q.set?'撥':'選')+'的是 '+feedback.choice+'</p>')+
    (solved?btn(next,'next','main'):btn('↶ 再試一次','clockRetry','main')+btn('看答案','clockReveal'))+
    btn(solved?'🔊 聽解說':'🔊 聽提示','clockExplain')+'</article>'
  }
  return head+'<h2>'+q.prompt+'</h2>'+legend+dial(q.set?time:q.t,q.set,help)+
   (q.set?controls()+btn('✓ 確認','clockSubmit','main'):'<div class="dial-answers">'+picks.map(i=>btn(q.opts[i],'pick:'+i)).join('')+'</div>')+
   btn('🔊 聽題目','listen')+(help?'<p>'+q.tip+'</p>':btn('提示','hint'))+'<div id="lab-msg" role="status"></div></article>'
 }
 return {register,home,play,reset,explain,feedbackText,answer:()=>digital(time),voice:()=>spoken(time),move:n=>update(time+n),resetFree:()=>update(480)}
})()
