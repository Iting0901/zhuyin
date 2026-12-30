/* First-grade activities. Stable item codes keep earlier attempts readable. */
window.School=(()=>{
'use strict'
const subjects=['拆音聽寫','聽指令','數字拆解','友誼練習']
const topics=[['兩個注音','三個注音'],['兩個步驟','三個步驟'],['分一分，5 以內','湊成 10'],['說出感受','想想怎麼做']]
const items=[]
function add(k,lv,q){items.push({...q,k,lv,id:k+'-'+lv+'-'+items.filter(x=>x.k===k&&x.lv===lv).length})}
for(const [word,z,context] of [
 ['媽','ㄇㄚ','媽媽的媽'],['八','ㄅㄚ','八個的八'],['拔','ㄅㄚˊ','拔河的拔'],['馬','ㄇㄚˇ','小馬的馬'],['爸','ㄅㄚˋ','爸爸的爸'],['米','ㄇㄧˇ','白米的米'],['皮','ㄆㄧˊ','皮球的皮'],['兔','ㄊㄨˋ','兔子的兔'],['書','ㄕㄨ','書包的書'],['狗','ㄍㄡˇ','小狗的狗'],
 ['花','ㄏㄨㄚ','開花的花'],['家','ㄐㄧㄚ','回家的家'],['球','ㄑㄧㄡˊ','足球的球'],['橋','ㄑㄧㄠˊ','小橋的橋'],['小','ㄒㄧㄠˇ','小鳥的小'],['水','ㄕㄨㄟˇ','喝水的水'],['校','ㄒㄧㄠˋ','學校的校'],['電','ㄉㄧㄢˋ','電話的電'],['船','ㄔㄨㄢˊ','小船的船'],['雪','ㄒㄩㄝˇ','下雪的雪']
]){
 const marks=['','ˊ','ˇ','ˋ'], chars=[...z.replace(/[ˊˇˋ]/,'')],tone=marks.indexOf(z[chars.length]||'')+1
 add(0,chars.length-2,{word,z,context,chars,tone,voice:word+'。'+context+'。'+word+'。',label:word+'　'+z+'（'+tone+' 聲）'})
}
const objects=[['✏️','鉛筆'],['⚽','足球'],['🍎','蘋果'],['📘','書本'],['🎒','書包'],['⭐','星星'],['🌂','雨傘'],['🧸','小熊']]
const describe=seq=>seq.map(i=>objects[i][1]).join(' → ')
for(let lv=0;lv<2;lv++)for(let i=0;i<8;i++){
 const seq=[i,(i+3+lv)%8,(i+6)%8].slice(0,2+lv)
 const voice='先點'+objects[i][1]+'，再點'+objects[seq[1]][1]+(lv?'，最後點'+objects[seq[2]][1]:'')+'。'
 add(1,lv,{seq,voice,label:describe(seq)})
}
for(const total of [3,4,5,10])for(let a=1;a<total;a++){
 add(2,total===10?1:0,{a,total,voice:'要收集'+total+'顆星星，已經有'+a+'顆，還差幾顆？',label:a+' ＋ '+(total-a)+' ＝ '+total})
}
const stories=[
 ['想加入遊戲','同學正在踢球，你也想玩。你會怎麼做？','問可以一起玩嗎','在旁邊先看一下','直接跑去把球踢走','先問問大家怎麼玩，或等一輪再加入。','我也想踢球，下一輪可以換我嗎？'],
 ['我還在用','同學拿了你正在畫畫的彩色筆。你想怎麼做？','拿另一支繼續畫','告訴他我還在用','從他手上搶回來','換支筆可以，想拿回來也可以。把自己的需要說清楚。','這支我還在用，請先還我。等我畫完再借你。'],
 ['今天想玩什麼','你想玩積木，朋友想去溜滑梯。怎麼辦？','這次分開玩','一起想怎麼輪流','叫他一定要陪我','好朋友可以有不同的想法，也可以各自玩。','我先去玩積木，等一下再來找你。'],
 ['不喜歡的綽號','朋友叫你一個你不喜歡的綽號。你會怎麼說？','叫他別再這樣叫','先離開一下','取笑他的小名','可以先離開，準備好再說。說過還繼續，就請大人幫忙。','我不喜歡這個綽號，請叫我的名字。'],
 ['碰倒積木','你不小心撞倒別人的積木，對方很難過。你想怎麼做？','說我又不是故意的','問他要不要一起修','先說對不起','即使沒有故意，也能關心對方，想辦法補救。','對不起，我撞倒了。你想要我一起蓋回來嗎？'],
 ['朋友說不要','你想牽朋友的手，他說不要。你會怎麼做？','放開手','說好，改用揮手','再拉他一下','對方說不要，就要停下動作。可以用別的方式打招呼。','好，我知道了，我們揮揮手吧。'],
 ['說了還不停','你說過不要推我，同學還一直推。你會怎麼做？','走到老師旁邊求助','找安全的地方呼救','用力推回去','先離開危險，立刻找大人。遇到危險不用先自己處理。','老師，他一直推我，我需要幫忙。'],
 ['上課有人找我','老師在說明活動，朋友一直找你聊天。你想怎麼做？','小聲說下課再聊','先轉回去聽老師','跟著聊完再說','可以先聽老師，再告訴朋友什麼時候能聊。','我想先聽清楚，下課再聊。'],
 ['他還沒道歉','朋友踩到你，沒有道歉就走了。你還有點生氣。','先看看自己有沒有受傷','告訴他我很痛','一定要他馬上道歉','先照顧自己。受傷就找大人，也可以讓對方知道發生什麼事。','剛才你踩到我的腳了，很痛，請小心一點。'],
 ['輪到誰了','兩個人都說自己排在前面，講了好久還是沒辦法決定。','問老師能不能幫忙','商量用猜拳決定','把對方擠出去','想不到大家都接受的辦法時，可以請大人協助。','我們都想先玩，你願意用猜拳決定嗎？'],
 ['朋友沒有找我','好朋友今天找別人一起玩，你覺得有點孤單。','邀請別人一起玩','說出我有點失望','宣布以後都不當朋友','失望很正常。你可以先做自己喜歡的事，晚一點再約。','我有點失望，下次我們可以一起玩嗎？'],
 ['不敢問老師','你沒聽清楚要拿什麼，同學已經開始做了。','請老師再說一次','問身旁的同學','隨便拿一樣東西','不確定時可以問清楚，這也是自己解決問題的方法。','老師，我沒聽清楚，要拿哪一本書？'],
 ['一起違規嗎','朋友找你一起把同學的書包藏起來。','拒絕並提醒他','離開並告訴老師','怕失去朋友就照做','朋友的提議可以拒絕。','我不想藏別人的東西，我們去玩球吧。'],
 ['不跟你好了','朋友說你不借玩具，就不跟你好。','告訴他我很難過','說我還想自己玩','把所有玩具都給他','你可以選擇什麼時候分享。','我想跟你玩，但我現在還不想借。'],
 ['還是很痛','同學撞到你，說他不是故意的。','說出我還是很痛','請老師看有沒有受傷','悶著不說','不是故意的也可能讓人受傷。','我知道你不是故意的，但我需要休息一下。'],
 ['球賽規則','朋友一直用手拿球，大家說好只能用腳踢。','先暫停說清楚規則','一起找老師協調','也開始犯規','可以先停下來討論，必要時求助。','我們先說好規則，再一起玩。'],
 ['大家在笑','同學念錯字，旁邊有人起鬨。','鼓勵他再試一次','請大家不要笑','跟著大家笑','可以不跟著起鬨，給他重新嘗試的機會。','我們等一下，讓他再試一次。']
]
stories.forEach(([label,voice,...rest],i)=>add(3,Number(i>=6),{label,voice,options:rest.slice(0,3),note:rest[3],phrase:rest[4]}))
items.push(...Lessons.items)
const lookup=new Map(items.map(q=>[q.id,q]))
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const clean=rows=>(Array.isArray(rows)?rows:[]).filter(r=>r&&lookup.has(r.q)&&Number.isSafeInteger(r.at)&&r.at>0&&/^[0-9a-f]{24}$/.test(r.id)&&[true,false,null].includes(r.ok)).slice(0,1000).map(r=>({id:r.id,q:r.q,mini:Number.isSafeInteger(r.mini)&&r.mini>0&&r.mini<100000?r.mini:0,at:r.at,ok:r.ok,help:!!r.help,choice:String(r.choice??'').slice(0,32),end:!!r.end}))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('')
const B=(text,cmd,c='',disabled=false)=>`<button type="button" data-school="${cmd}" class="${c}" ${disabled?'disabled':''}>${text}</button>`
const icon=k=>`<span class="school-pic pic${k}" aria-hidden="true"></span>`
let k=0,lv=0,deck=[],pos=0,seq=[],tone=0,help=false,feedback=null,picks=[],outcomes=[],voiceTicket=0,view='home',api
const now=()=>deck[pos]
const rows=()=>clean(api.history())
const selection=(q,r)=>q.k===3?esc(q.options[Number(r.choice)]||'一起討論'):esc(r.choice)
function report(data){
 const all=clean(data).filter(r=>lookup.get(r.q).k<4)
 return `<section class="school sc-report"><h2>小一準備紀錄</h2><p>完成 ${all.filter(r=>r.end).length} 回合 · 共 ${all.length} 題</p>
 <div class="sc-stats">${subjects.map((name,i)=>{
  const results=all.filter(r=>lookup.get(r.q).k===i)
  return '<div>'+name+'<b>'+(i===3?results.length+' 次討論':results.length?results.filter(r=>r.ok&&!r.help).length+' / '+results.length:'尚未練習')+'</b></div>'
 }).join('')}</div><small>前三項顯示「首次無提示答對／作答題數」。友誼練習只記選擇。保留最近 1,000 題。</small>
 ${all.length?'<details><summary>最近 20 題與孩子的選擇</summary>'+all.slice(0,20).map(r=>{
 const q=lookup.get(r.q)
 return '<p>'+new Date(r.at).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+' · '+subjects[q.k]+' · '+q.label+'<br>選擇「'+selection(q,r)+'」 '+(r.ok===null?'已討論':r.ok?'✓':'可再練')+(r.help?'（有提示）':'')+'</p>'
 }).join('')+'</details>':''}
 ${B('家長預覽與出題','preview','green')}</section>`
}
function home(){
 const history=rows().filter(r=>lookup.get(r.q).k<4)
 return Lab.entry("school")+`<div class="sc-title"><div><small>入學前的每日小任務</small><h2>小一準備</h2></div>${B('家長先看題目','preview')}</div>
 <div class="sc-switch">${['先試試','加點挑戰'].map((s,i)=>B(s,'level:'+i,lv===i?'green':'')).join('')}</div>
 <div class="sc-grid">${subjects.map((name,i)=>B(icon(i)+'<span><b>'+name+'</b><small>'+topics[i][lv]+'</small><em>開始 3 題　→</em></span>','start:'+i,'sc-tile bg'+i)).join('')}</div>
 <p class="sc-caption">一次玩一關就好。已完成 ${history.filter(r=>r.end).length} 回合，點「家長」查看紀錄。</p>`
}
function prepare(){
 const prev=rows()
 const seen=q=>prev.find(r=>r.q===q.id)
 const weight=q=>{const r=seen(q);return !r?0:r.ok===false||r.help?1:2}
 deck=shuffle(items.filter(q=>q.k===k&&q.lv===lv)).sort((a,b)=>weight(a)-weight(b)).slice(0,3)
}
function preview(){
 return `<div class="sc-title"><h2>考前預覽</h2>${B('回選單','home')}</div>
 <div class="sc-row">${subjects.map((s,i)=>B(s,'subject:'+i,k===i?'green':'')).join('')}</div>
 <div class="sc-switch">${topics[k].map((s,i)=>B(s,'level:'+i,lv===i?'green':'')).join('')}</div>
 ${deck.map((q,i)=>`<article class="sc-paper"><strong>${i+1}　${q.label}</strong>${q.k===3?'<p>'+q.voice+'</p><small>'+q.options.join(' ／ ')+'<br>陪聊建議　'+q.note+'</small>':''}<div class="sc-row">${B('▶ 試聽','listen:'+i)}${B('換題','swap:'+i)}</div></article>`).join('')}
 <p>試聽不計分。按下開始後，題目和順序保持不變。</p>${B('用這份開始 →','begin','green wide')}`
}
function stop(){voiceTicket++;window.speechSynthesis?.cancel()}
function speak(text){
 stop()
 const ticket=voiceTicket,ss=window.speechSynthesis
 const fallback=()=>{const box=document.getElementById('sc-voice');if(ticket===voiceTicket&&box)box.textContent=k<2&&view==='play'&&!feedback?'暫時無法朗讀，請點開「家長代念」。':'暫時無法朗讀，請大人幫忙念出畫面上的文字。'}
 if(!ss||!window.SpeechSynthesisUtterance)return fallback()
 try{const u=new SpeechSynthesisUtterance(text);u.lang='zh-TW';u.rate=.84
 const v=ss.getVoices().find(x=>/^zh[-_]TW/i.test(x.lang));if(v)u.voice=v
 u.onerror=fallback;ss.speak(u)}catch{fallback()}
}
function reset(){
 seq=[];tone=0;help=false;feedback=null
 const q=now()
 if(k===0)picks=shuffle([...q.chars,...shuffle([...'ㄅㄆㄇㄉㄊㄌㄚㄧㄨㄩㄠㄡㄢㄤ'].filter(z=>!q.chars.includes(z))).slice(0,2)])
 if(k===1)picks=shuffle([...q.seq,...shuffle(objects.map((_,i)=>i).filter(i=>!q.seq.includes(i))).slice(0,4-q.seq.length)])
 if(k===2){const diff=q.total-q.a;picks=shuffle([diff,...shuffle(Array.from({length:q.total+1},(_,i)=>i).filter(i=>i!==diff)).slice(0,3)])}
 if(k===3)picks=shuffle([0,1,2])
}
const toneNames=['','一聲','二聲','三聲','四聲']
function soundLabel(chars,t){return chars.join('')+['','','ˊ','ˇ','ˋ'][t]+'（'+toneNames[t]+'）'}
function puzzle(q){
 if(k<2){
 const count=k===0?q.chars.length:q.seq.length,full=seq.length===count
 return `<div class="sc-slots">${Array.from({length:count},(_,i)=>'<span>'+(i>=seq.length?'·':k===0?seq[i]:objects[seq[i]][0])+'</span>').join('')}${k===0?'<small>'+(toneNames[tone]||'選聲調')+'</small>':''}</div>
 <div class="sc-picks">${picks.map((x,i)=>B(k===0?x:objects[x][0]+'<small>'+objects[x][1]+'</small>','pick:'+i,'sc-key',full||seq.includes(x))).join('')}</div>
 ${k===0?'<div class="sc-tones">'+['一聲','ˊ 二聲','ˇ 三聲','ˋ 四聲'].map((s,i)=>B(s,'tone:'+(i+1),tone===i+1?'green':'')).join('')+'</div>':''}
 <div class="sc-actions">${B('退一步','undo','',!seq.length)}${B('檢查好了！','submit','green',!full||k===0&&!tone)}</div>`
 }
 if(k===2)return `<div class="sc-frame" style="--cols:${Math.min(5,q.total)}">${Array.from({length:q.total},(_,i)=>'<span>'+(i<q.a?'★':help?'☆':'')+'</span>').join('')}</div><div class="sc-equation">${q.a} ＋ <b>？</b> ＝ ${q.total}</div><div class="sc-picks">${picks.map(n=>B(n,'number:'+n,'sc-key')).join('')}</div>${help?'<p>空心星星有幾顆？從左邊數一數。</p>':B('提示：幫我補上星星','help')}`
 return `<div class="sc-options">${picks.map((v,i)=>'<div>'+B('🔊 '+(i+1),'read:'+v)+B(['🔵','🟠','🟣'][i]+' '+q.options[v],'choose:'+v)+'</div>').join('')}</div><small>可以先聽選項，再選一個最接近你想法的答案。</small>`
}
function response(q){
 const r=feedback
 let content
 if(k===3)content='<p>你選了「'+selection(q,r)+'」</p><p>'+q.note+'</p><strong>換你說說看</strong><p class="sc-quote">「'+q.phrase+'」</p>'+B('▶ 聽聽這句話','phrase')
 else content='<h3>'+(r.ok?'✓ 答對了！':'一起再看一次')+'</h3><p>你選了 '+selection(q,r)+'</p><strong class="sc-solution">'+(k===1?q.seq.map(i=>objects[i][0]).join(' → '):q.label)+'</strong><p>'+[q.k===0?'把「'+q.word+'」拆開，依序是 '+q.chars.join('、')+'，讀'+toneNames[q.tone]+'。':'',q.voice,k===2?'從 '+q.a+' 數到 '+q.total+'，還差 '+(q.total-q.a)+' 顆。':''][k]+'</p>'+B('▶ 再聽一次','play')
 return '<div role="status" class="sc-feedback">'+content+'</div>'+B(pos+1===deck.length?'看成果 →':'下一題 →','next','green wide')
}
function play(){
 const q=now()
 return `<div class="sc-title"><b>${subjects[k]}　${pos+1} / ${deck.length}</b>${B('回選單','home')}</div>
 <div class="sc-track">${deck.map((_,i)=>'<i class="'+(i<pos||i===pos&&feedback?'filled':'')+'"></i>').join('')}</div>
 <div class="sc-stage bg${k}"><h2>${['聽一聽，排出注音和聲調','照聽到的順序點一點','還差幾顆星星？',q.label][k]}</h2>
 ${feedback?response(q):`${k===3?'<p class="sc-tale">'+q.voice+'</p>':''}
 ${B('▶　'+(k===3?'聽故事':'聽題目'),'play','gold')}
 ${k<2?'<details class="sc-adult"><summary>家長代念</summary>'+q.voice+'</details>':''}
 ${puzzle(q)}`}</div>`
}
function finish(){
 const retry=outcomes.filter(r=>r.ok===false||r.help)
 return `<div class="sc-stage bg${k}">${icon(k)}<h2>任務完成！</h2><p>${k===3?'聊了 '+outcomes.length+' 個小故事。挑一句話和家人演演看吧！':'共 '+outcomes.length+' 題，第一次自己答對 '+outcomes.filter(r=>r.ok&&!r.help).length+' 題。'}</p>
 ${Daily.back()}${retry.length?B('再練這 '+retry.length+' 題','retry','wide'):''}${B('再玩一回','start:'+k,'green wide')}${B('回小一準備','home','wide')}</div>`
}
function render(){return '<section class="school">'+({home,preview,play,finish}[view]())+'<p id="sc-voice" role="status"></p></section>'}
function record(choice,ok){
 if(feedback)return
 const r={id:id(),q:now().id,choice:String(choice),ok,help,at:Date.now(),end:pos===deck.length-1}
 feedback=r;outcomes.push(r);api.save(r)
}
function listen(){
 const q=now()
 speak(k===3?q.voice+'。按小喇叭聽聽看，再點旁邊的答案。':q.voice)
}
function act(cmd){
 const [a,v]=cmd.split(':'),i=Number(v)
 if(a==='listen')return speak(deck[i].voice)
 if(a==='read')return speak(now().options[i])
 if(a==='play')return listen()
 if(a==='phrase')return speak(now().phrase)
 stop()
 if(a==='home')view='home'
 if(a==='level'){lv=i;if(view==='preview')prepare()}
 if(a==='preview'||a==='subject'){if(a==='subject')k=i;view='preview';prepare()}
 if(a==='swap')deck[i]=shuffle(items.filter(q=>q.k===k&&q.lv===lv&&!deck.includes(q)))[0]
 if(a==='start'){k=i;prepare()}
 if(a==='retry')deck=outcomes.filter(r=>r.ok===false||r.help).map(r=>lookup.get(r.q))
 if(['start','begin','retry'].includes(a)){pos=0;outcomes=[];view='play';reset()}
 if(a==='next'&&feedback){if(++pos===deck.length)view='finish';else reset()}
 if(view==='play'&&!feedback){
  const q=now()
  if(a==='pick')seq.push(picks[i])
  if(a==='tone')tone=i
  if(a==='undo')seq.pop()
  if(a==='help')help=true
  if(a==='submit')k===0?record(soundLabel(seq,tone),seq.join('')===q.chars.join('')&&tone===q.tone):record(describe(seq),seq.join()===q.seq.join())
  if(a==='number')record(i,q.total-q.a===i)
  if(a==='choose')record(i,null)
 }
 api.paint()
 if(['start','next','begin','retry','home','preview'].includes(a))document.querySelector('.school')?.scrollIntoView({block:'start'})
 if(view==='play'&&['start','begin','next','retry'].includes(a))listen()
 if(a==='choose')speak(now().note+'。你可以這樣說。'+now().phrase)
}
function assigned(list){
 if(list[0].unit)return Lab.assigned(list)
 deck=list;k=list[0].k;lv=list[0].lv;act('begin')
}
return {byId:id=>lookup.get(id),pool:(n,l)=>items.filter(q=>q.k===n&&q.lv===l),assigned,clean,report,render,act,stop,init:hooks=>{api=hooks},reset:()=>{view='home';stop()}}
})()
