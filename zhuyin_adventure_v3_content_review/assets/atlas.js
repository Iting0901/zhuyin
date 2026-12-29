window.Atlas=(()=>{
'use strict'
const table=[
['ㄅ','波波','ㄅㄛ'],['ㄆ','皮卡丘','ㄆㄧˊ'],['ㄇ','妙蛙種子','ㄇㄧㄠˋ'],['ㄈ','風速狗','ㄈㄥ'],
['ㄉ','大岩蛇','ㄉㄚˋ'],['ㄊ','藤藤蛇','ㄊㄥˊ'],['ㄋ','尼多王','ㄋㄧˊ'],['ㄌ','雷丘','ㄌㄟˊ'],
['ㄍ','鬼斯','ㄍㄨㄟˇ'],['ㄎ','卡比獸','ㄎㄚˇ'],['ㄏ','火球鼠','ㄏㄨㄛˇ'],
['ㄐ','傑尼龜','ㄐㄧㄝˊ'],['ㄑ','球球海獅','ㄑㄧㄡˊ'],['ㄒ','小火龍','ㄒㄧㄠˇ'],
['ㄓ','電蜘蛛','ㄓ',1],['ㄔ','臭臭花','ㄔㄡˋ'],['ㄕ','水箭龜','ㄕㄨㄟˇ'],['ㄖ','向日種子','ㄖˋ',1],
['ㄗ','走路草','ㄗㄡˇ'],['ㄘ','草苗龜','ㄘㄠˇ'],['ㄙ','三地鼠','ㄙㄢ'],
['ㄧ','伊布','ㄧ'],['ㄨ','烏波','ㄨ'],['ㄩ','鯉魚王','ㄩˊ',1],
['ㄚ','阿柏蛇','ㄚ'],['ㄛ','波波','ㄅㄛ'],['ㄜ','可達鴨','ㄎㄜˇ'],['ㄝ','巴大蝶','ㄉㄧㄝˊ',2],
['ㄞ','呆呆獸','ㄉㄞ'],['ㄟ','雷丘','ㄌㄟˊ'],['ㄠ','喵喵','ㄇㄧㄠ'],['ㄡ','六尾','ㄌㄧㄡˋ'],
['ㄢ','穿山鼠','ㄕㄢ',1],['ㄣ','噴火龍','ㄆㄣ'],['ㄤ','胖丁','ㄆㄤˋ'],['ㄥ','耿鬼','ㄍㄥˇ'],['ㄦ','捲捲耳','ㄦˇ',2]]
// Static picture cues from the original ten illustrations. Keep old examples and progress IDs.
const cues={
 ㄅ:[133,'伊布','布','ㄅㄨˋ'],ㄆ:[25,'皮卡丘','皮','ㄆㄧˊ'],ㄇ:[1,'妙蛙種子','妙','ㄇㄧㄠˋ'],ㄈ:[35,'粉紅色的皮皮','粉','ㄈㄣˇ'],
 ㄉ:[39,'胖丁','丁','ㄉㄧㄥ'],ㄊ:[54,'可達鴨的頭','頭','ㄊㄡˊ'],ㄋ:[7,'傑尼龜','尼','ㄋㄧˊ'],ㄌ:[149,'快龍','龍','ㄌㄨㄥˊ'],
 ㄍ:[7,'傑尼龜','龜','ㄍㄨㄟ'],ㄎ:[143,'卡比獸','卡','ㄎㄚˇ'],ㄏ:[4,'小火龍','火','ㄏㄨㄛˇ'],
 ㄐ:[7,'傑尼龜','傑','ㄐㄧㄝˊ'],ㄑ:[25,'皮卡丘','丘','ㄑㄧㄡ'],ㄒ:[4,'小火龍','小','ㄒㄧㄠˇ'],
 ㄓ:[1,'妙蛙種子','種','ㄓㄨㄥˇ'],ㄔ:[149,'快龍的翅膀','翅','ㄔˋ'],ㄕ:[143,'卡比獸','獸','ㄕㄡˋ'],ㄖ:[133,'柔軟的毛','柔','ㄖㄡˊ'],
 ㄗ:[54,'可達鴨的嘴','嘴','ㄗㄨㄟˇ'],ㄘ:[1,'草系的妙蛙種子','草','ㄘㄠˇ'],ㄙ:[133,'四隻腳','四','ㄙˋ'],
 ㄧ:[133,'伊布','伊','ㄧ'],ㄨ:[1,'妙蛙種子','蛙','ㄨㄚ'],ㄩ:[1,'綠色的種子','綠','ㄌㄩˋ'],
 ㄚ:[54,'可達鴨','鴨','ㄧㄚ'],ㄛ:[54,'摸摸頭','摸','ㄇㄛ'],ㄜ:[54,'可達鴨','可','ㄎㄜˇ'],ㄝ:[7,'傑尼龜','傑','ㄐㄧㄝˊ'],
 ㄞ:[149,'快龍','快','ㄎㄨㄞˋ'],ㄟ:[25,'黑色的耳尖','黑','ㄏㄟ'],ㄠ:[4,'小火龍','小','ㄒㄧㄠˇ'],ㄡ:[143,'卡比獸','獸','ㄕㄡˋ'],
 ㄢ:[7,'藍色的傑尼龜','藍','ㄌㄢˊ'],ㄣ:[39,'粉紅色的胖丁','粉','ㄈㄣˇ'],ㄤ:[39,'胖丁','胖','ㄆㄤˋ'],ㄥ:[149,'橙色的快龍','橙','ㄔㄥˊ'],ㄦ:[133,'伊布的耳朵','耳','ㄦˇ']
}
const picture=w=>'<img src="assets/pokemon/'+cues[w][0]+'.png" alt="" width="96" height="96" draggable="false">'
const characters=[
['家人','人 ㄖㄣˊ 大人 我想和大人一起看書。','我 ㄨㄛˇ 我們 我們一起踢球。','你 ㄋㄧˇ 你好 你好，我叫小明。','他 ㄊㄚ 他們 他們在玩球。','爸 ㄅㄚˋ 爸爸 爸爸在煮飯。','媽 ㄇㄚ 媽媽 媽媽在看書。','家 ㄐㄧㄚ 回家 放學後，我要回家。','小 ㄒㄧㄠˇ 小狗 小狗在草地上跑。'],
['大自然','日 ㄖˋ 日出 我們早起看日出。','月 ㄩㄝˋ 月亮 月亮像一艘船。','山 ㄕㄢ 爬山 星期天一起去爬山。','水 ㄕㄨㄟˇ 喝水 運動後要喝水。','火 ㄏㄨㄛˇ 火車 火車開進了山洞。','木 ㄇㄨˋ 木頭 桌子是木頭做的。','雨 ㄩˇ 下雨 下雨了，記得帶傘。','花 ㄏㄨㄚ 開花 小樹開花了。'],
['身體與動作','口 ㄎㄡˇ 開口 有問題就開口問。','手 ㄕㄡˇ 舉手 有話想說，先舉手。','耳 ㄦˇ 耳朵 小兔子的耳朵長長的。','目 ㄇㄨˋ 目光 大家的目光都在球上。','足 ㄗㄨˊ 足球 我最喜歡踢足球。','走 ㄗㄡˇ 走路 走路時要看前方。','看 ㄎㄢˋ 看見 我看見彩虹了。','力 ㄌㄧˋ 用力 我用力把球踢出去。'],
['上學去','書 ㄕㄨ 書包 我自己整理書包。','本 ㄅㄣˇ 本子 我在本子上畫畫。','學 ㄒㄩㄝˊ 同學 我和同學一起玩。','校 ㄒㄧㄠˋ 學校 學校有大操場。','門 ㄇㄣˊ 大門 我在大門口等你。','刀 ㄉㄠ 剪刀 用完剪刀要收好。','上 ㄕㄤˋ 上課 上課時專心聽。','下 ㄒㄧㄚˋ 下課 下課了，一起去玩吧！'],
['數字','一 ㄧ 一個 我有一個球。','二 ㄦˋ 第二 我坐在第二排。','三 ㄙㄢ 三角形 三角形有三條邊。','四 ㄙˋ 四季 一年有四季。','五 ㄨˇ 五指 張開五指，和我擊掌。','六 ㄌㄧㄡˋ 六歲 哥哥今年六歲。','七 ㄑㄧ 七天 一星期有七天。','八 ㄅㄚ 八隻 章魚有八隻腳。','九 ㄐㄧㄡˇ 九點 九點到了，該睡覺了。','十 ㄕˊ 十個 我有十個手指頭。']]
const idioms=[
'一心一意 ㄧ ㄒㄧㄣ ㄧ ㄧˋ 專心做一件事。 他一心一意練習踢球。',
'三心二意 ㄙㄢ ㄒㄧㄣ ㄦˋ ㄧˋ 一下想做這個，一下又想做那個。 寫功課時三心二意，寫了好久還沒寫完。',
'七上八下 ㄑㄧ ㄕㄤˋ ㄅㄚ ㄒㄧㄚˋ 心裡很不安。 第一次上臺說故事，我的心七上八下。',
'手忙腳亂 ㄕㄡˇ ㄇㄤˊ ㄐㄧㄠˇ ㄌㄨㄢˋ 忙得不知道先做什麼。 快遲到了，我手忙腳亂地找襪子。',
'大吃一驚 ㄉㄚˋ ㄔ ㄧ ㄐㄧㄥ 覺得非常意外。 看到桌上的生日蛋糕，我大吃一驚。',
'眉開眼笑 ㄇㄟˊ ㄎㄞ ㄧㄢˇ ㄒㄧㄠˋ 開心得笑了起來。 收到朋友的卡片，妹妹眉開眼笑。',
'自言自語 ㄗˋ ㄧㄢˊ ㄗˋ ㄩˇ 自己跟自己說話。 弟弟一邊拼圖，一邊自言自語。',
'五顏六色 ㄨˇ ㄧㄢˊ ㄌㄧㄡˋ ㄙㄜˋ 有好多不同的顏色。 花園裡開滿了五顏六色的花。',
'井井有條 ㄐㄧㄥˇ ㄐㄧㄥˇ ㄧㄡˇ ㄊㄧㄠˊ 每件事都安排得很有順序。 他把書桌整理得井井有條。',
'半途而廢 ㄅㄢˋ ㄊㄨˊ ㄦˊ ㄈㄟˋ 事情只做了一半就放棄了。 這幅拼圖有點難，我想再試試，不想半途而廢。',
'千變萬化 ㄑㄧㄢ ㄅㄧㄢˋ ㄨㄢˋ ㄏㄨㄚˋ 變化非常多。 天上的雲千變萬化，一下像魚，一下像馬。',
'守株待兔 ㄕㄡˇ ㄓㄨ ㄉㄞˋ ㄊㄨˋ 只想等好運來，自己卻不努力。 想要進球，就要主動跑位，不能守株待兔。']
const words=characters.flatMap(([group,...items])=>items.map(s=>[...s.split(' '),group]))
const sayings=idioms.map(s=>{const [w,...a]=s.split(' ');return [w,a.slice(0,4),...a.slice(4)]})
const nums=[1,2,3,4,5,6,7,8,9]
const mul=nums.flatMap(a=>nums.map(b=>[a,b]))
const data={chart:table,han:words,idioms:sayings,math:mul}
const titles={chart:'寶可夢注音總表',han:'生活國字',idioms:'簡單成語',math:'九九乘法表'}
const ids=Object.keys(data)
const keys=new Set(ids.flatMap(k=>data[k].map(r=>k+'-'+r.slice(0,k==='math'?2:1).join(''))))
const clean=arr=>[...new Set(Array.isArray(arr)?arr.filter(x=>keys.has(x)):[])].sort()
// Signed timestamps retain unmarks when merging with an older device.
function marks(raw){
 const result={}
 for(const k of keys){
  const n=raw?.[k]
  if(Number.isSafeInteger(n)&&n&&Math.abs(n)<8.64e15)result[k]=n
 }
 return result
}
function update(state,k,on){
 const times=marks(state.atlasTimes)
 times[k]=(on?1:-1)*Math.max(Date.now(),Math.abs(times[k]||0)+1)
 state.atlasTimes=times
 state.atlas=resolve(state.atlas,times)
}
function resolve(list,times){
 return clean([...clean(list),...Object.keys(times)]).filter(k=>!(times[k]<0))
}
function merge(a,b){
 const times=marks(a.atlasTimes)
 for(const [k,n] of Object.entries(marks(b.atlasTimes))){
  const old=times[k]||0
  if(Math.abs(n)>Math.abs(old)||Math.abs(n)===Math.abs(old)&&n<old)times[k]=n
 }
 a.atlasTimes=times
 a.atlas=resolve([...a.atlas,...b.atlas],times)
}
const routes=[['chart','總表'],['tone','聲調'],['symbols','圖鑑'],['quiz','尋寶'],['write','書寫'],['blend','拼音'],['story','故事']]
const sub=page=>routes.some(([p])=>p===page)?routes:['han','idioms'].includes(page)?[['han','認國字'],['idioms','學成語']]:[]
const current={chart:0,han:0,idioms:0,math:11}
const key=p=>p+'-'+data[p][current[p]].slice(0,p==='math'?2:1).join('')
const nav=(p)=>sub(p).map(([v,t])=>'<button data-page="'+v+'" '+(p===v?'class="active" aria-current="page"':'')+'>'+t+'</button>').join('')
function select(p){
 const section=routes.some(([v])=>v===p)?'chart':p==='idioms'?'han':p
 document.querySelectorAll('.nav>button').forEach(b=>b.classList.toggle('active',b.dataset.page===section))
 document.getElementById('subnav').innerHTML=nav(p)
 document.body.dataset.section=section
}
const jump=(p,t)=>'<button data-link="'+p+'">'+t+'</button>'
function links(){
 return '<div class="shortcuts">'+[['chart','ㄅ','注音總表','37 個符號'],['tone','♫','聲調練習','聽音與跟讀'],['han','字','生活國字','42 個常用字'],['idioms','言','簡單成語','12 個生活例句'],['math','×','九九乘法','看圖學乘法'],['school','✓','小一準備','每次 3 題']].map(([p,i,t,d])=>jump(p,'<i>'+i+'</i><span>'+t+'<small>'+d+'</small></span>')).join('')+'</div>'
}
function detail(p){
 const [w,z,a,b]=data[p][current[p]]
 if(p==='chart'){
  const [,name,letter,sound]=cues[w],hint=typeof hints==='undefined'?null:hints[w]
  const more=name===z?'':'<small>也在「'+z.replace(z[b||0],'<em>'+z[b||0]+'</em>')+'」裡　'+a+'</small>'
  return ['<div class="cue"><div>'+picture(w)+'<strong>'+w+'</strong></div><b>'+name.replace(letter,'<em>'+letter+'</em>')+'</b><div>'+letter+'　'+sound.replace(w,'<em>'+w+'</em>')+'</div>'+more+(hint?'<small>像「'+hint[0]+'」的形狀</small>':'')+'</div>',name+'的'+letter+'。'+name]

 }
 if(p==='math'){
  const sum=Array(z).fill(w).join(' + ')
  return ['<div class="dots" style="--n:'+w+'">'+'<i></i>'.repeat(w*z)+'</div><div><b>'+w+' × '+z+' = '+w*z+'</b><div>每排 '+w+' 顆，共 '+z+' 排</div><small>'+sum+' = '+w*z+'</small></div>',w+'乘以'+z+'等於'+w*z+'。每排'+w+'顆，共'+z+'排。']
 }
 const term=p==='han'?'<strong>'+w+'</strong><b>'+z+'　'+a+'</b>':'<b class="ruby">'+[...w].map((c,i)=>'<span>'+c+'<small>'+z[i]+'</small></span>').join('')+'</b>'
 return ['<div>'+term+(p==='idioms'?'<div>'+a+'</div>':'')+'<div class="sample">'+b+'</div></div>',w+'。'+a+'。'+b]
}
function render(p,history){
 const learned=clean(history),idx=current[p],list=data[p]
 const done=i=>learned.includes(p+'-'+list[i].slice(0,p==='math'?2:1).join(''))
 const tile=(i,t,cls='')=>'<button class="'+cls+(done(i)?' studied':'')+'" data-cell="'+i+'" aria-pressed="'+(idx===i)+'">'+t+'</button>'
 const grid=(start,end)=>list.slice(start,end).map(([c,n,,j],i)=>tile(start+i,p==='chart'?picture(c)+c+'<small>'+cues[c][2]+'</small>':c)).join('')
 const group=(t,s,e)=>'<h3>'+t+'</h3><div class="sheet">'+grid(s,e)+'</div>'
 let body=''
 if(p==='chart')body=group('聲母',0,21)+group('介音',21,24)+group('韻母',24,37)+'<p>一聲不標調號　ˊ 二聲　ˇ 三聲　ˋ 四聲　˙ 輕聲</p>'
 if(p==='han')body=characters.map(([g,...v])=>{const i=list.findIndex(r=>r[4]===g);return group(g,i,i+v.length)}).join('')
 if(p==='idioms')body=group('選一句，聽聽看',0,list.length)
 if(p==='math'){
  const [x,y]=list[idx]
  body='<div class="times"><span>×</span>'+nums.map(a=>'<span class="'+(x===a?'lit':'')+'">'+a+'</span>').join('')+nums.map(b=>'<span class="'+(y===b?'lit':'')+'">'+b+'</span>'+nums.map(a=>tile((a-1)*9+b-1,'<span aria-label="'+a+' 乘以 '+b+' 等於 '+a*b+'">'+a*b+'</span>',a===x||b===y?'lit':'')).join('')).join('')+'</div><p>上面看每排幾顆，左邊看有幾排。點答案就能數一數。</p>'
 }
 return '<section class="atlas '+p+'"><div class="atlas-title"><h2>'+titles[p]+'</h2><span>★ '+list.filter((_,i)=>done(i)).length+' / '+list.length+'</span></div><div class="spread"><div class="focus-card"><div class="term">'+detail(p)[0]+'</div><div class="atlas-actions"><button data-study="say">▶ 聽一聽</button><button data-study="mark" aria-pressed="'+done(idx)+'">'+(done(idx)?'★ 已學過<br><small style="color:inherit;margin:0;font-size:12px">點此取消</small>':'☆ 學過了')+'</button><button data-study="next">下一個 →</button></div><small role="status"></small></div><div class="catalog">'+body+'</div></div></section>'
}
function act(p,b,paint,mark){
 if(!ids.includes(p))return
 const cmd=b.dataset.study
 window.speechSynthesis?.cancel()
 if(cmd==='say'){
  const out=document.querySelector('.focus-card [role=status]')
  const fail=()=>out.textContent='暫時無法朗讀，請大人示範。'
  try{
   const u=new SpeechSynthesisUtterance(detail(p)[1]);u.lang='zh-TW';u.rate=.77
   u.voice=speechSynthesis.getVoices().find(v=>/^zh[-_]tw/i.test(v.lang))||null
   u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()};speechSynthesis.speak(u)
  }catch{fail()}
  return
 }
 if(cmd==='mark')mark(key(p),b.getAttribute('aria-pressed')!=='true')
 else current[p]=cmd==='next'?(current[p]+1)%data[p].length:+b.dataset.cell
 paint()
 const card=document.querySelector('.focus-card')
 if(card.getBoundingClientRect().top<0)card.scrollIntoView({block:'start'})
}
function report(history){
 const done=clean(history)
 return '<section class="card"><h2>學習總表</h2><p>孩子點過「學過了」的項目，與家長評量分開。</p>'+ids.map(p=>{const rows=data[p].filter(r=>done.includes(p+'-'+r.slice(0,p==='math'?2:1).join('')));return '<details><summary>'+titles[p]+'　'+rows.length+' / '+data[p].length+'</summary>'+rows.map(r=>p==='math'?r.join('×'):r[0]).join('、')+'</details>'}).join('')+'</section>'
}
return {render,act,report,clean,marks,resolve,merge,update,ids,select,links}
})()
