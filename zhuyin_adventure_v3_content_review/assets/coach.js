// Feedback is rendered separately from saved attempts. Only the listen button speaks.
window.Coach=(()=>{
 const tone=['','一聲平平的','二聲往上揚','三聲先低再往上','四聲往下落','輕聲讀得短又輕']
 const part=s=>s<='ㄙ'?'開頭的音':s>='ㄧ'?'音':'最後的音'
 const example=s=>Lessons.items.find(q=>q.unit==='find'&&q.a===s)?.example
 const symbol=s=>{const x=example(s);return x?x.name+'的「'+x.letter+'」'+(x.z.replace(/[ˇˊˋ]/g,'').length===1?'讀作':part(s)+'是')+s+'。':'找找「'+s+'」。'}
 const sequence=(target,chosen,ok)=>{
  if(ok)return '順序排好了！'+target.join('，再來是')+'。'
  const i=target.findIndex((t,j)=>chosen[j]!==t)
  return (i>0?'前面排對了！':'')+'第 '+(i+1)+' 步要選「'+target[i]+'」。'
 }
 const read=['先洗手，才吃飯，所以吃飯前要洗手。','留在家裡的東西是水壺。','球滾到長椅下面，往椅子下找。','雨滴打在窗上，表示下雨了。','哥哥拿到的是妹妹給他的藍筆。','兔子比小貓早，小貓又比小狗早，所以兔子最早。','衣服是白色的，但他幫藍隊加油。','送傘的人是小花，收傘的人是媽媽。','帽子在書包裡，椅子上放的是書包。']
 const social=['他沒有停，先離開，再找老師幫忙。','被威脅時，先告訴信任的大人，不用自己去。','看到流血，趕快請大人幫忙。','輪流玩，兩個人都有機會。','你可以說「請退後一點」，留出自己的空間。','你可以說「請叫我的名字」，讓同學知道你的感受。','先關心跌倒的同學，需要時請大人來幫忙。']
 const patterns=['圓形、三角形輪流出現，接下來是圓形。','每組有一個正方形和兩個圓形，還差一個圓形。','每組有兩個三角形和一個圓形，現在要接圓形。','每組是圓形、三角形、正方形，這裡要接正方形。','每次加 2，6 再加 2 是 8。','每次加 5，15 再加 5 是 20。','沿著邊數一圈，三角形有三個角。','圓形的邊是彎的，沒有尖角。','從左邊找，第一個是圓形。','從右邊找，第一個是正方形。','三角形和圓形中間是正方形。']
 const symbols={日:'太陽',月:'月亮',木:'樹木',山:'山峰',火:'火焰',口:'嘴巴',目:'眼睛',魚:'小魚',水:'水滴'}
 function lab(q,r){
  const {a,prompt:p,unit:u}=q,i=Number(q.id.split('-').at(-1)),d=p.match(/\d+/g)||[]
  if(q.example)return (r.ok?'':'你選的是 '+r.choice+'。')+q.example.name+'的「'+q.example.letter+'」，'+part(a)+'是 '+a+'。'
  if(q.match)return q.parts[0]+'配'+q.parts[1]+'，'+q.parts[2]+'配'+q.parts[3]+'。'
  if(q.parts){
   if(u==='class')return sequence(q.parts,r.choice.split(' → '),r.ok)
   if(u==='order')return '先找最小的 '+q.parts[0]+'，由小到大是 '+q.parts.join('、')+'。'
   return '先說「'+q.parts[0]+'」，再說做什麼。'+q.parts.join('')+'。'
  }
  if(['direction','curve','fill'].includes(u)){
   const n=Number(q.label.match(/([1-4])\s*聲/)[1])
   const selected=q.unit==='direction'?(r.choice.includes('上')?2:4):'一二三四'.indexOf(r.choice.trim().slice(-2,-1))+1
   return (!r.ok&&selected?'你選的是'+tone[selected]+'。':'')+'「'+q.voice+'」，'+tone[n]+'。'+(r.ok?'用手畫一次這個聲音。':n===2?'從低處直接往上畫。':n===3?'先把手往下移，再往上畫。':n===4?'從高處往下畫。':'把手平平地往前移。')
  }
  switch(u){
   case 'shape':return '圖裡的'+symbols[a]+'，可以用「'+a+'」來表示。'
   case 'similar':return '把「'+a+'」放回空格，就變成「'+q.tip+'」。'
   case 'radical':return p.split('，')[0]+'這三個字，都有「'+a+'」這個部分。'
   case 'combine':return p.split(' 是')[0]+'，合起來是「'+a+'」。'
   case 'measure':return '這裡用「'+a+'」，連起來念「'+q.tip+'」。'
   case 'opposite':return '「'+p.split('」')[0].slice(1)+'」和「'+a+'」意思相反。'
   case 'read':return read[i]
   case 'meaning':return '「'+a+'」的意思是'+q.tip
   case 'word':return q.voice+'。'+q.tip
   case 'count':return q.art?'用手指一顆一顆點，一共 '+a+' 顆。':'把數字排一排，'+q.opts.map(Number).sort((x,y)=>x-y).join('、')+'，最大的是 '+a+'。'
   case 'order':return '一次往前數 1。'+p.replace('？',a)+'。'
   case 'split':return '伸出 '+d[0]+' 根手指，收起 '+d[1]+' 根，還有 '+a+' 根。'
   case 'sum10':case 'sum20':return p.includes('−')?q.tip+'剩下 '+a+'。':p.includes('？ ＝')?'從 '+d[0]+' 數到 10，還要 '+a+' 步。':'又進球就用加法。'+q.tip+'。'
   case 'time':return q.art?(a.includes('半')?'長針指向 6，短針走過 '+parseInt(a)+'，是':'長針指向 12，短針指向 '+parseInt(a)+'，是')+a+'。':'20 元花掉 '+d[1]+' 元，剩下 '+a+' 元。'
   case 'pattern':return patterns[i]
   case 'times':return '每排 '+d[0]+' 顆，共 '+d[1]+' 排。'+q.tip+'。'
   case 'exam':return ['9 比 4 和 6 都大。','貓會吃東西也會長大，是動物。','香蕉是水果。','上課時要翻開課本。','鳥會用翅膀飛。','從 2 往前數 3 步，3、4、5。'][i]
   case 'help':return social[i]||q.tip
   case 'phrase':return r.ok?'整句念完了！「'+p+'」':'先念「'+p.slice(0,2)+'」，再慢慢接下去。'
   default:return q.tip
  }
 }
 function training(r){
  if(r.ok===null)return '這題先留著，下次再試也可以。'
  if(r.m===0){
   const [first,second]=r.sound.split('／')
   const last=r.desc.split(' ／ ').at(-1).slice(-1)
   const t=({'ˊ':2,'ˇ':3,'ˋ':4})[last]||1
   return r.a==='一樣'?'兩次都是「'+first+'」，'+tone[r.t]+'。':'「'+first+'」，'+tone[r.t]+'。「'+second+'」，'+tone[t]+'。'
  }
  if(r.m===4||r.m===5)return symbol(r.z)
  if(!r.ok&&r.m===2){
   const picked=({'ˊ':2,'ˇ':3,'ˋ':4})[r.choice.slice(-1)]||1
   return '你選的是'+tone[picked]+'。「'+r.w+'」，'+tone[r.t]+'。'
  }
  const end=r.m===6?'「'+r.w+'」最後一個字':'「'+r.w+'」'
  return (!r.ok&&[1,6].includes(r.m)?'你選了'+r.choice+'。':'')+end+'，'+tone[r.t]+'。'+(r.ok?'':'跟著聲音畫一遍。')
 }
 function school(q,r){
  if(q.k===0){
   const [picked]=r.choice.split('（')
   const z=picked.replace(/[ˊˇˋ]/g,'')
   const i=q.chars.findIndex((s,j)=>s!==z[j])
   return (r.ok?'拼音和聲調都對了！':i<0?'注音排對了，還差聲調。':'第 '+(i+1)+' 個音要放 '+q.chars[i]+'。')+'「'+q.word+'」，'+tone[q.tone]+'。'
  }
  if(q.k===1)return sequence(q.label.split(' → '),r.choice.split(' → '),r.ok)
  if(q.k===2)return '已經有 '+q.a+' 顆，'+(r.ok?'再加':'數數空格，還差')+(q.total-q.a)+' 顆，剛好湊成 '+q.total+' 顆。'
  return q.note
 }
 const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 function card(title,msg,ok){
  const audio=title.split(' ').slice(1).join(' ').replace(/[！。？]$/,'')+'。'+msg
  return '<div class="reaction learn-note '+(ok?'win':'coach')+'" role="status"><h3>'+escape(title)+'</h3><p>'+escape(msg)+'</p><button type="button" data-coach="'+escape(audio)+'">🔊 聽回饋</button></div>'
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-coach]')
  if(b)TeacherVoice.say(b.dataset.coach.replaceAll('●','圓形').replaceAll('▲','三角形').replaceAll('■','正方形'))
 })
 return {lab,school,card,training,symbol}
})()
