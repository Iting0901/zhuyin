window.Atlas=(()=>{
'use strict'
// Adapted from Iting0901/pokemon-zhuyin-game, index.html (ebcb623).
// The original 37-sound reference cards use the national index for their pictures.
const table=[
["ㄅ", "暴鯉龍", "ㄅㄠˋ", 0, 130],
["ㄆ", "皮卡丘", "ㄆㄧˊ", 0, 25],
["ㄇ", "妙蛙種子", "ㄇㄧㄠˋ", 0, 1],
["ㄈ", "風速狗", "ㄈㄥ", 0, 59],
["ㄉ", "呆呆獸", "ㄉㄞ", 0, 79],
["ㄊ", "土龍弟弟", "ㄊㄨˇ", 0, 206],
["ㄋ", "黏美龍", "ㄋㄧㄢˊ", 0, 706],
["ㄌ", "路卡利歐", "ㄌㄨˋ", 0, 448],
["ㄍ", "蓋歐卡", "ㄍㄞˋ", 0, 382],
["ㄎ", "卡比獸", "ㄎㄚˇ", 0, 143],
["ㄏ", "火焰鳥", "ㄏㄨㄛˇ", 0, 146],
["ㄐ", "菊石獸", "ㄐㄩˊ", 0, 138],
["ㄑ", "青綿鳥", "ㄑㄧㄥ", 0, 333],
["ㄒ", "小火龍", "ㄒㄧㄠˇ", 0, 4],
["ㄓ", "沼王", "ㄓㄠˇ", 0, 195],
["ㄔ", "超夢", "ㄔㄠ", 0, 150],
["ㄕ", "閃電鳥", "ㄕㄢˇ", 0, 145],
["ㄖ", "弱丁魚", "ㄖㄨㄛˋ", 0, 746],
["ㄗ", "走路草", "ㄗㄡˇ", 0, 43],
["ㄘ", "刺尾蟲", "ㄘˋ", 0, 265],
["ㄙ", "三地鼠", "ㄙㄢ", 0, 51],
["ㄧ", "伊布", "ㄧ", 0, 133],
["ㄨ", "尾立", "ㄨㄟˇ", 0, 161],
["ㄩ", "圓陸鯊", "ㄩㄢˊ", 0, 443],
["ㄚ", "阿勃梭魯", "ㄚ", 0, 359],
["ㄛ", "波克比", "ㄅㄛ", 0, 175],
["ㄜ", "可達鴨", "ㄎㄜˇ", 0, 54],
["ㄝ", "椰蛋樹", "ㄧㄝ", 0, 103],
["ㄞ", "袋獸", "ㄉㄞˋ", 0, 115],
["ㄟ", "黑魯加", "ㄏㄟ", 0, 229],
["ㄠ", "貓咪", "ㄇㄠ", 0, null],
["ㄡ", "勾魂眼", "ㄍㄡ", 0, 302],
["ㄢ", "安瓢蟲", "ㄢ", 0, 166],
["ㄣ", "噴火龍", "ㄆㄣ", 0, 6],
["ㄤ", "胖丁", "ㄆㄤˋ", 0, 39],
["ㄥ", "耿鬼", "ㄍㄥˇ", 0, 94],
["ㄦ", "長耳兔", "ㄦˇ", 1, 428]]
const full={"暴鯉龍": "ㄅㄠˋ ㄌㄧˇ ㄌㄨㄥˊ", "皮卡丘": "ㄆㄧˊ ㄎㄚˇ ㄑㄧㄡ", "妙蛙種子": "ㄇㄧㄠˋ ㄨㄚ ㄓㄨㄥˇ ㄗˇ", "風速狗": "ㄈㄥ ㄙㄨˋ ㄍㄡˇ", "呆呆獸": "ㄉㄞ ㄉㄞ ㄕㄡˋ", "土龍弟弟": "ㄊㄨˇ ㄌㄨㄥˊ ㄉㄧˋ ㄉㄧˋ", "黏美龍": "ㄋㄧㄢˊ ㄇㄟˇ ㄌㄨㄥˊ", "路卡利歐": "ㄌㄨˋ ㄎㄚˇ ㄌㄧˋ ㄡ", "蓋歐卡": "ㄍㄞˋ ㄡ ㄎㄚˇ", "卡比獸": "ㄎㄚˇ ㄅㄧˇ ㄕㄡˋ", "火焰鳥": "ㄏㄨㄛˇ ㄧㄢˋ ㄋㄧㄠˇ", "菊石獸": "ㄐㄩˊ ㄕˊ ㄕㄡˋ", "青綿鳥": "ㄑㄧㄥ ㄇㄧㄢˊ ㄋㄧㄠˇ", "小火龍": "ㄒㄧㄠˇ ㄏㄨㄛˇ ㄌㄨㄥˊ", "沼王": "ㄓㄠˇ ㄨㄤˊ", "超夢": "ㄔㄠ ㄇㄥˋ", "閃電鳥": "ㄕㄢˇ ㄉㄧㄢˋ ㄋㄧㄠˇ", "弱丁魚": "ㄖㄨㄛˋ ㄉㄧㄥ ㄩˊ", "走路草": "ㄗㄡˇ ㄌㄨˋ ㄘㄠˇ", "刺尾蟲": "ㄘˋ ㄨㄟˇ ㄔㄨㄥˊ", "三地鼠": "ㄙㄢ ㄉㄧˋ ㄕㄨˇ", "伊布": "ㄧ ㄅㄨˋ", "尾立": "ㄨㄟˇ ㄌㄧˋ", "圓陸鯊": "ㄩㄢˊ ㄌㄨˋ ㄕㄚ", "阿勃梭魯": "ㄚ ㄅㄛˊ ㄙㄨㄛ ㄌㄨˇ", "波克比": "ㄅㄛ ㄎㄜˋ ㄅㄧˇ", "可達鴨": "ㄎㄜˇ ㄉㄚˊ ㄧㄚ", "椰蛋樹": "ㄧㄝ ㄉㄢˋ ㄕㄨˋ", "袋獸": "ㄉㄞˋ ㄕㄡˋ", "黑魯加": "ㄏㄟ ㄌㄨˇ ㄐㄧㄚ", "貓咪": "ㄇㄠ ㄇㄧ", "勾魂眼": "ㄍㄡ ㄏㄨㄣˊ ㄧㄢˇ", "安瓢蟲": "ㄢ ㄆㄧㄠˊ ㄔㄨㄥˊ", "噴火龍": "ㄆㄣ ㄏㄨㄛˇ ㄌㄨㄥˊ", "胖丁": "ㄆㄤˋ ㄉㄧㄥ", "耿鬼": "ㄍㄥˇ ㄍㄨㄟˇ", "長耳兔": "ㄔㄤˊ ㄦˇ ㄊㄨˋ"}
let mask='show',reveal=false
const cues=Object.fromEntries(table.map(([w,name,sound,i,id])=>[w,[id,name,name[i],sound]]))
const pad=id=>String(id).padStart(3,'0');
function referenceUrl(id){return `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${pad(id)}.png`}
const picture=w=>{
 const [id,name]=cues[w]
 if(w==='ㄠ')return '<span role="img" aria-label="貓咪" style="font-size:1.6em">🐱</span>'
 return '<img src="'+referenceUrl(id)+'" alt="'+name+'" referrerpolicy="no-referrer" width="96" height="96" draggable="false" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="cue-fallback" hidden>'+name+'</span>'
}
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
characters.push(...Reading.groups)
idioms.push(...Reading.sayings)
const words=characters.flatMap(([group,...items])=>items.map(s=>[...s.split(' '),group]))
const sayings=idioms.map(s=>{const [w,...a]=s.split(' ');return [w,a.slice(0,4),...a.slice(4)]})
const nums=[1,2,3,4,5,6,7,8,9]
const mul=nums.flatMap(a=>nums.map(b=>[a,b]))
const data={rimes:Spell.rimes,chart:table,han:words,idioms:sayings,math:mul}
const titles={rimes:'結合韻練習',chart:'寶可夢注音總表',han:'生活國字',idioms:'簡單成語',math:'九九乘法表'}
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
const routes=[['chart','總表'],['rimes','結合韻'],['tone','聲調'],['symbols','圖鑑'],['quiz','尋寶'],['write','書寫'],['blend','拼音'],['story','故事']]
const sub=page=>routes.some(([p])=>p===page)?routes:['han','idioms'].includes(page)?[['han','認國字'],['idioms','學成語']]:[]
const current={rimes:0,chart:0,han:0,idioms:0,math:11}
if(typeof location!=='undefined'&&location.hash==='#han'){
 const initial=new URLSearchParams(location.search).get('word')
 current.han=Math.max(0,words.findIndex(r=>r[0]===initial))
}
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
 return '<div class="shortcuts">'+[['chart','ㄅ','注音總表','37 個符號'],['tone','♫','聲調練習','聽音與跟讀'],['han','字','生活國字','150 個常用字'],['idioms','言','簡單成語','50 個生活例句'],['math','×','九九乘法','看圖學乘法'],['school','✓','小一準備','每次 3 題']].map(([p,i,t,d])=>jump(p,'<i>'+i+'</i><span>'+t+'<small>'+d+'</small></span>')).join('')+'</div>'
}
function detail(p){
 const [w,z,a,b]=data[p][current[p]]
 if(p==='rimes')return [Spell.lesson(data[p][current[p]]),a]
 if(p==='chart'){
  const [,name,letter,sound]=cues[w],hint=typeof hints==='undefined'?null:hints[w]
  const hidden=['symbol','photo'].includes(mask)&&!reveal
  if(hidden)return ['<div class="cue-guess">'+(mask==='symbol'?picture(w)+'<b>'+name+'</b>':'<strong>'+w+'</strong>')+'<button data-study="reveal">看答案</button></div>',mask==='symbol'?name:letter]
  const spelled='<div class="whole">'+[...name].map((c,i)=>'<span>'+c+'<small>'+full[name].split(' ')[i]+'</small></span>').join('')+'</div>'
  return ['<div class="cue"><div>'+picture(w)+'<strong>'+w+'</strong></div><b>'+name.replace(letter,'<em>'+letter+'</em>')+'</b><div>'+letter+'　'+sound.replace(w,'<em>'+w+'</em>')+'</div>'+(mask==='full'?spelled:'')+(hint?'<small>像「'+hint[0]+'」的形狀</small>':'')+'</div>',mask==='full'?[...name].join('。')+'。'+name:name+'的'+letter+'。'+name]

 }
 if(p==='math'){
  const sum=Array(z).fill(w).join(' + ')
  return ['<div class="dots" style="--n:'+w+'">'+'<i></i>'.repeat(w*z)+'</div><div><b>'+w+' × '+z+' = '+w*z+'</b><div>每排 '+w+' 顆，共 '+z+' 排</div><small>'+sum+' = '+w*z+'</small></div>',w+'乘以'+z+'等於'+w*z+'。每排'+w+'顆，共'+z+'排。']
 }
 const term=p==='han'?'<strong>'+w+'</strong><b>'+Spell.colored(z)+'　'+a+'</b>':'<b class="ruby">'+[...w].map((c,i)=>'<span>'+c+'<small>'+z[i]+'</small></span>').join('')+'</b>'
 return ['<div>'+term+(p==='idioms'?'<div>'+a+'</div>':'')+'<div class="sample">'+b+'</div></div>',w+'。'+a+'。'+b]
}
function render(p,history){
 const learned=clean(history),idx=current[p],list=data[p]
 const done=i=>learned.includes(p+'-'+list[i].slice(0,p==='math'?2:1).join(''))
 const tile=(i,t,cls='')=>'<button class="'+cls+(done(i)?' studied':'')+'" data-cell="'+i+'" aria-pressed="'+(idx===i)+'">'+t+'</button>'
 const grid=(start,end)=>list.slice(start,end).map(([c,n,,j],i)=>tile(start+i,p==='chart'?(mask==='photo'?c:picture(c)+(mask==='symbol'?'':c+'<small>'+cues[c][2]+'</small>')):c)).join('')
 const group=(t,s,e)=>'<h3>'+t+'</h3><div class="sheet">'+grid(s,e)+'</div>'
 let body=''
 if(p==='rimes'){
  body='<div class="sound-key">'+Spell.colored('ㄐ')+' 聲母　'+Spell.colored('ㄧ')+' 介音　'+Spell.colored('ㄚ')+' 韻母　'+Spell.colored('ˇ')+' 聲調</div>'
  for(const m of ['ㄧ','ㄨ','ㄩ']){
   body+='<h3>'+m+' 家族</h3><div class="sheet">'+list.map(([r,,w],i)=>r[0]===m?tile(i,Spell.colored(r)+'<small>'+w+'</small>'):'').join('')+'</div>'
  }
 }
 if(p==='chart')body=group('聲母',0,21)+group('介音',21,24)+group('韻母',24,37)+'<p>一聲不標調號　ˊ 二聲　ˇ 三聲　ˋ 四聲　˙ 輕聲</p>'
 if(p==='han')body=characters.map(([g,...v])=>{const i=list.findIndex(r=>r[4]===g);return group(g,i,i+v.length)}).join('')
 if(p==='idioms')body=group('選一句，聽聽看',0,list.length)
 if(p==='math'){
  const [x,y]=list[idx]
  body='<div class="times"><span>×</span>'+nums.map(a=>'<span class="'+(x===a?'lit':'')+'">'+a+'</span>').join('')+nums.map(b=>'<span class="'+(y===b?'lit':'')+'">'+b+'</span>'+nums.map(a=>tile((a-1)*9+b-1,'<span aria-label="'+a+' 乘以 '+b+' 等於 '+a*b+'">'+a*b+'</span>',a===x||b===y?'lit':'')).join('')).join('')+'</div><p>上面看每排幾顆，左邊看有幾排。點答案就能數一數。</p>'
 }
 const controls=p==='chart'?'<div class="masks">'+['自由看','藏注音','藏圖片','完整拼讀'].map((t,i)=>'<button data-study="mode:'+i+'" aria-pressed="'+(mask===['show','symbol','photo','full'][i])+'">'+t+'</button>').join('')+'</div>':''
 return (p==='rimes'?'':Lab.entry(p))+'<section class="atlas '+p+'">'+controls+'<div class="atlas-title"><h2>'+titles[p]+'</h2><span>★ '+list.filter((_,i)=>done(i)).length+' / '+list.length+'</span></div><div class="spread"><div class="focus-card">'+(p==='math'?'':Spell.controls())+'<div class="term">'+detail(p)[0]+'</div><div class="atlas-actions"><button data-study="say">▶ 聽一聽</button><button data-study="mark" aria-pressed="'+done(idx)+'">'+(done(idx)?'★ 已學過<br><small style="color:inherit;margin:0;font-size:12px">點此取消</small>':'☆ 學過了')+'</button><button data-study="next">下一個 →</button></div><small role="status" class="spell-line"></small>'+(p==='han'||p==='idioms'?'<button class="sentence-voice" data-study="sentence">▶ '+(p==='han'?'聽造詞和例句':'聽解釋和例句')+'</button>':'')+'</div><div class="catalog">'+body+'</div></div></section>'
}
function act(p,b,paint,mark){
 if(!ids.includes(p))return
 const cmd=b.dataset.study
 if(cmd==='say'||cmd==='sentence'||cmd==='join'){
  const out=document.querySelector('.focus-card [role=status]')
  const [w,z]=data[p][current[p]]
  let lines
  if(cmd==='sentence'||p==='math')lines=[[detail(p)[1]]]
  else if(p==='rimes'){
   const [r,,word,reading]=data[p][current[p]]
   lines=cmd==='join'?[[...r,r]]:[Spell.parts(word,reading)]
  }
  else if(p==='han')lines=[Spell.parts(w,z)]
  else if(p==='idioms')lines=[...[...w].map((c,i)=>Spell.parts(c,z[i])),[w]]
  else{
   const [,name,letter,sound]=cues[w]
   if(['symbol','photo'].includes(mask)&&!reveal)lines=[[detail(p)[1]]]
   else if(mask==='full')lines=[...[...name].map((c,i)=>Spell.parts(c,full[name].split(' ')[i])),[name]]
   else lines=[Spell.parts(letter,sound),[name]]
  }
  return Spell.play(b,out,lines)
 }
 if(cmd==='mark'&&p==='chart'){mark(key(p),b.getAttribute('aria-pressed')!=='true');paint();return}
 if(cmd==='reveal'){reveal=true;paint();return}
 reveal=false
 if(cmd?.startsWith('mode:')){mask=['show','symbol','photo','full'][+cmd.slice(5)];paint();return}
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
return {data,picture,render,act,report,clean,marks,resolve,merge,update,ids,select,links}
})()
