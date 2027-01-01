window.Lessons=(()=>{
const titles=['注音辨認','國語練習','數學練習','生活與課堂','聲調進階']
const units=[],items=[]
let unit
function topic(area,id,title,tip){
 unit={area,id,title,tip,questions:[]};units.push(unit)
}
function q(prompt,answer,others=[],tip='',extra={}){
 const parts=Array.isArray(answer)?answer.map(String):null
 const a=parts?parts.join(' → '):String(answer)
 const opts=[...new Set([...(parts||[a]),...others.map(String)])]
 const item={id:'L'+unit.id+'-'+unit.questions.length,k:4+unit.area,lv:0,unit:unit.id,prompt,voice:prompt,a,parts,opts,tip:tip||unit.tip,label:prompt+'　'+a,...extra}
 items.push(item);unit.questions.push(item)
}
const dots=n=>'●'.repeat(n)
const num=(s,n,h='',extra={})=>q(s,n,[n===0?2:n-1,n+1],h,extra)
const rows=str=>str.split('|').map(r=>r.split(' '))
// Keep the original symbol order for saved question IDs. Exercises use everyday words.
const examples=rows('ㄅ 杯子 ㄅㄟ 🥛 冰塊 ㄅㄧㄥ 🧊|ㄆ 蘋果 ㄆㄧㄥˊ 🍎 泡泡 ㄆㄠˋ 🫧|ㄇ 帽子 ㄇㄠˋ 🧢 米飯 ㄇㄧˇ 🍚|ㄈ 飛機 ㄈㄟ ✈️ 風車 ㄈㄥ 🌬️|ㄉ 蛋糕 ㄉㄢˋ 🍰 袋鼠 ㄉㄞˋ 🦘|ㄊ 兔子 ㄊㄨˋ 🐇 糖果 ㄊㄤˊ 🍬|ㄋ 牛奶 ㄋㄧㄡˊ 🥛 鳥巢 ㄋㄧㄠˇ 🪺|ㄌ 蘿蔔 ㄌㄨㄛˊ 🥕 老虎 ㄌㄠˇ 🐯|ㄍ 狗狗 ㄍㄡˇ 🐶 公車 ㄍㄨㄥ 🚌|ㄎ 開門 ㄎㄞ 🚪 烤肉 ㄎㄠˇ 🍖|ㄏ 花朵 ㄏㄨㄚ 🌸 蝴蝶 ㄏㄨˊ 🦋|ㄐ 雞蛋 ㄐㄧ 🥚 機器人 ㄐㄧ 🤖|ㄑ 氣球 ㄑㄧˋ 🎈 鉛筆 ㄑㄧㄢ ✏️|ㄒ 西瓜 ㄒㄧ 🍉 香蕉 ㄒㄧㄤ 🍌|ㄓ 豬頭 ㄓㄨ 🐷 蜘蛛 ㄓ 🕷️|ㄔ 車子 ㄔㄜ 🚗 吃飯 ㄔ 🍚|ㄕ 書包 ㄕㄨ 🎒 獅子 ㄕ 🦁|ㄖ 日出 ㄖˋ 🌅 熱狗 ㄖㄜˋ 🌭|ㄗ 早安 ㄗㄠˇ 🌞 嘴巴 ㄗㄨㄟˇ 👄|ㄘ 草地 ㄘㄠˇ 🌱 草莓 ㄘㄠˇ 🍓|ㄙ 森林 ㄙㄣ 🌲 雨傘 ㄙㄢˇ ☂️|ㄧ 衣服 ㄧ 👕 醫生 ㄧ 🧑‍⚕️|ㄨ 烏龜 ㄨ 🐢 屋子 ㄨ 🏠|ㄩ 魚缸 ㄩˊ 🐟 雨天 ㄩˇ 🌧️|ㄚ 鴨子 ㄧㄚ 🦆 花朵 ㄏㄨㄚ 🌸|ㄛ 蘿蔔 ㄌㄨㄛˊ 🥕 波浪 ㄅㄛ 🌊|ㄜ 河水 ㄏㄜˊ 🏞️ 車子 ㄔㄜ 🚙|ㄝ 蝴蝶 ㄉㄧㄝˊ 🦋 鞋子 ㄒㄧㄝˊ 👟|ㄞ 白雲 ㄅㄞˊ ☁️ 海水 ㄏㄞˇ 🌊|ㄟ 杯子 ㄅㄟ 🥛 飛機 ㄈㄟ ✈️|ㄠ 貓咪 ㄇㄠ 🐱 包子 ㄅㄠ 🥟|ㄡ 狗狗 ㄍㄡˇ 🐶 手掌 ㄕㄡˇ ✋|ㄢ 山頂 ㄕㄢ ⛰️ 蛋糕 ㄉㄢˋ 🍰|ㄣ 門口 ㄇㄣˊ 🚪 盆栽 ㄆㄣˊ 🪴|ㄤ 糖果 ㄊㄤˊ 🍬 房子 ㄈㄤˊ 🏠|ㄥ 風箏 ㄈㄥ 🪁 燈泡 ㄉㄥ 💡|ㄦ 耳朵 ㄦˇ 👂 兒童 ㄦˊ 🧒')
for(const [id,title,tip] of [['find','聽音二選一','聽生活詞，選注音。答完才看圖。'],['mix','聽音三選一','換個詞，再找出相近的音。']]){
 topic(0,id,title,tip)
 const groups=['ㄅㄆㄇ','ㄈㄏㄌ','ㄉㄊㄋ','ㄋㄌㄖ','ㄍㄎㄏ','ㄐㄑㄒ','ㄓㄗㄐ','ㄔㄘㄑ','ㄕㄙㄒ','ㄧㄨㄩ','ㄚㄛㄜ','ㄝㄟㄜ','ㄞㄟㄝ','ㄠㄡㄛ','ㄢㄤㄣ','ㄣㄥㄤ','ㄦㄜㄖ']
 Atlas.data.chart.forEach(([s],i)=>{
  const row=examples.find(r=>r[0]===s)
  const [name,z,icon]=row.slice(id==='find'?1:4)
  const letter=['雨傘','蝴蝶'].includes(name)&&['ㄙ','ㄝ'].includes(s)?name[1]:name[0]
  const other=[...groups.find(g=>g.includes(s))].filter(c=>c!==s).slice(0,id==='find'?1:2)
  const word=name+'的'+letter
  const voice=word+'，'+(i<21?'開頭是哪個音？':i<24||s==='ㄦ'?'是哪個注音？':'最後是哪個音？')
  q('聽一聽，選注音',s,other,word+'，'+z,{voice,label:word+'　'+z+'　'+s,hidden:true,example:{name,z,letter,icon}})
 })
}
topic(1,'shape','看圖認字','先看圖形，再想想它像哪個字。')
for(const [pic,a,b,c] of rows('☀️ 日 月 山|🌙 月 日 口|🌳 木 火 人|⛰️ 山 水 田|🔥 火 木 山|👄 口 日 耳|👁️ 目 手 耳|🐟 魚 鳥 牛|💧 水 火 木'))q('哪個字和圖相符？',a,[b,c],'想像古人把看見的東西畫成字。',{art:pic,label:pic+'　'+a})
topic(1,'similar','相似字','留意筆畫的位置和長短。')
for(const [w,a,b,c] of rows('人口 人 入 大|入口 入 人 八|泥土 土 士 工|士兵 士 土 干|大樹 大 太 天|木頭 木 本 末|書本 本 木 末|白色 白 日 目|眼目 目 日 月|田地 田 由 甲|下雨 雨 兩 再|小鳥 鳥 烏 馬'))q('聽詞語，找出缺的字。'+w.replace(a,'□'),a,[b,c],w,{voice:w+'。'+w+'的'+a})
topic(1,'radical','部首聯想','找三個字裡共同的部分。')
for(const [s,a,b,c] of rows('河海洗 氵 木 口|林校樹 木 日 火|吃喝叫 口 氵 手|跑跳踢 足 目 口|晴時明 日 月 火|拉打抱 扌 木 口|說話讀 言 日 人|花草葉 艹 木 禾|媽姐妹 女 口 日'))q(s+'，都能找到哪個部分？',a,[b,c])
topic(1,'combine','國字合體','把兩邊的字合起來。')
for(const [s,a,b,c] of rows('日＋月 明 朋 早|木＋木 林 森 本|女＋子 好 妹 她|人＋木 休 林 木|口＋鳥 鳴 唱 叫|門裡有口 問 間 聞|門裡有日 間 問 聞|門裡有耳 聞 間 問|日上十下 早 古 旦'))q(s+' 是哪個字？',a,[b,c])
topic(1,'measure','量詞小幫手','把整句念念看。')
for(const [s,a,b,c] of rows('小狗 隻 本 條|書 本 雙 條|足球 顆 隻 本|鞋 雙 棵 張|紙 張 顆 匹|馬 匹 張 本|樹 棵 隻 本|鉛筆 枝 雙 艘|船 艘 顆 本'))q('一（　）'+s,a,[b,c],'一'+a+s)
topic(1,'opposite','相反詞','找意思相反的詞。')
for(const [s,a,b,c] of rows('大 小 高 快|上 下 左 前|長 短 高 遠|左 右 上 後|開 關 走 來|快 慢 多 少|白 黑 黃 綠|多 少 高 大|早 晚 左 遠|前 後 下 左|高 低 左 遠|冷 熱 冬 雪'))q('「'+s+'」的相反是什麼？',a,[b,c])
topic(1,'sentence','排句子','依序點選詞卡，先找出誰在做事。')
for(const parts of rows('我 喜歡 踢足球|妹妹 正在 畫畫|小狗 跑進 公園|哥哥 每天 都會 看書|老師 打開 教室的門|小鳥 飛上 樹枝|爸爸 正在 洗碗|我們 一起 去上學|小貓 躲在 桌子下面'))q('用「'+parts[0]+'」開頭，排成一句話。',parts,[],parts.join('')+'。')
topic(1,'read','短文理解','把故事再聽一遍，找出線索。')
for(const [s,a,b,c] of rows('阿文先洗手，再吃飯。吃飯前他做了什麼？ 洗手 睡覺 踢球|小羽打開書包，發現水壺放在家裡。她忘了帶什麼？ 水壺 鉛筆 書包|球滾到長椅下面，小杰彎腰撿球。球在哪裡？ 長椅下 樹上 水裡|天空變暗，雨滴打在窗上。大家把球收好。為何不踢球了？ 下雨了 球破了 肚子餓|妹妹把紅筆借給哥哥，自己用藍筆。哥哥用哪一支？ 紅筆 藍筆 黃筆|兔子比小貓早到，小狗又比小貓晚到。誰最早到？ 兔子 小貓 小狗|球場上有兩隊，小安穿著白衣服幫藍隊加油。他支持哪隊？ 藍隊 紅隊 沒有說|小花把傘送到校門口，媽媽才不用淋雨。誰拿傘給媽媽？ 小花 老師 爸爸|書包放在椅子上，帽子放在書包裡。帽子在哪裡？ 書包裡 桌子上 車上'))q(s,a,[b,c])
topic(1,'meaning','成語情境','想一想這個情境在形容什麼。')
Atlas.data.idioms.forEach(([w,z,meaning,s],i,arr)=>q(meaning+'　'+s.replaceAll(w,'＿＿＿＿'),w,[arr[(i+9)%arr.length][0],arr[(i+21)%arr.length][0]],meaning,{voice:meaning+s.replaceAll(w,'空格')+'。請選成語。'}))
topic(1,'word','聽詞找國字','先聽詞，再找出目標字。')
Atlas.data.han.forEach(([w,z,term,s],i,arr)=>q('聽一聽，選出正確的字。',w,[arr[(i+7)%arr.length][0],arr[(i+17)%arr.length][0]],s,{voice:term+'的'+w,label:term+'　'+w+' '+z,hidden:true}))
topic(2,'count','數量與大小','一個一個數，也可以先分成五個一組。')
for(let i=1;i<=10;i++){
 num('有幾顆球？',i,'每一顆都只數一次。',{art:'⚽'.repeat(i)})
 q('哪個數最大？',i+2,[i,i+1],'想一想數數的順序。')
}
topic(2,'order','排序與找缺數','從小排到大，左邊最小。')
for(let i=0;i<12;i++){
 q('從小排到大。',[i,i+2,i+3])
 num(i+'、'+(i+1)+'、？、'+(i+3),i+2,'每次多一。')
}
topic(2,'split','分成兩堆','兩堆加在一起要剛好。')
for(const n of [5,10])for(let a=1;a<n;a++)num(n+' 顆球，拿走 '+a+' 顆，還剩幾顆？',n-a,a+' ＋ '+(n-a)+' ＝ '+n)
for(const n of [10,20]){
 topic(2,'sum'+n,n+' 以內加減',n===10?'可以伸出手指算一算。':'可以先湊成 10，再算剩下的。')
 for(let i=1;i<=9;i++){
  const a=n===10?i:9+i,b=n===10?Math.ceil((10-i)/2):Math.min(20-a,4)
  num('已經進了 '+a+' 球，又進 '+b+' 球，一共幾球？',a+b,a+' ＋ '+b+' ＝ '+(a+b))
  num((a+b)+' − '+b+' ＝ ？',a,'從 '+(a+b)+' 往回數 '+b+' 下。')
  if(n===20)num(i+' ＋ ？ ＝ 10',10-i,'先湊成十。')
 }
}
topic(2,'time','時間和買東西','短針看小時，長針看分鐘。')
for(let i=1;i<=12;i++){
 const half=i%2
 q('時鐘指的是幾點？',i+(half?' 點半':' 點'),[i+(half?' 點':' 點半'),(i%12+1)+' 點'],'長針在 12 是整點，在 6 是半點。',{art:String.fromCodePoint(0x1f54f+i+12*half)})
 num('有 20 元，買了 '+i+' 元的鉛筆，剩幾元？',20-i,'用 20 減掉花掉的錢。')
}
topic(2,'pattern','形狀、方向與規律','先找重複的部分。')
for(const [s,a,b,c] of rows('●▲●▲●？ ▲ ● ■|■●■●■？ ● ▲ ■|▲▲●▲▲？ ● ▲ ■|●▲■●▲？ ■ ▲ ●|2、4、6、？ 8 7 9|5、10、15、？ 20 16 25|有三個角的圖形 ▲ ● ■|哪一個是圓形 ● ■ ▲|●▲■，最左邊是？ ● ▲ ■|●▲■，最右邊是？ ■ ▲ ●|▲■●，中間是？ ■ ▲ ●'))q(s,a,[b,c])
topic(2,'times','乘法看一看','每排的數量乘以排數。')
for(let i=1;i<=9;i++)for(let j=1;j<=9;j++)num('每排 '+i+' 顆，有 '+j+' 排，一共幾顆？',i*j,i+' × '+j+' ＝ '+i*j,{art:Array(j).fill(dots(i)).join('<br>')})
topic(3,'class','上課與整理書包','聽清楚指令，依序點選。')
for(const [s,...a] of rows('先收鉛筆，再收課本。 鉛筆 課本|明天有美術和體育課，先放色筆再放球鞋。 色筆 球鞋|先洗手，再吃飯，最後收餐盒。 洗手 吃飯 收餐盒|先拿本子，再拿鉛筆，最後打開書。 本子 鉛筆 打開書|先舉手，等老師點名，再回答。 舉手 等點名 回答|先收玩具，排隊，再去操場。 收玩具 排隊 去操場'))q(s,a,[['色筆','本子','睡覺','球鞋','洗手','睡覺'][unit.questions.length]],'跟著順序做，想不起來可以重聽。',{hidden:true})
for(const [s,a,b,c] of rows('先排隊，再去操場。 排隊 去操場 收玩具|先洗手，再吃飯。 洗手 吃飯 睡覺|先收玩具，再洗手。 收玩具 洗手 排隊|先拿課本，再打開書。 課本 打開書 色筆'))q(s,[a,b],[c],'先做什麼？再做什麼？',{hidden:true})
topic(3,'exam','圈選、打勾、連線','先聽題目要你做什麼。')
for(const [s,a,b,c] of rows('圈出最大的數。 9 4 6|圈出動物。 貓 書 門|圈出水果。 香蕉 足球 鉛筆|在上課需要的物品旁打勾。 課本 枕頭 鍋子|在會飛的動物旁打勾。 鳥 牛 馬|在正確的算式旁打勾。 2＋3＝5 2＋3＝6 2＋3＝4'))q(s,a,[b,c],'先看清楚，再作答。',{stamp:s.startsWith('圈')?'◯':'✓'})
for(const parts of rows('日 太陽 月 月亮|鉛筆 寫字 橡皮擦 擦字|小鳥 飛 魚 游泳|白雲 天空 小船 水面|紅燈 停 綠燈 行|帽子 頭 鞋子 腳'))q('依序點左邊的詞和右邊的配對。',parts,[],'配成兩組。',{match:true})
topic(3,'help','自己處理或找大人','不舒服、害怕或需要幫忙時，隨時可以找信任的大人。')
for(const [s,a,b,c] of rows('同學一直推你，說停也沒停。 離開並找老師 推回去 忍著不說|有人威脅放學要打你。 馬上告訴大人 自己赴約 替他保密|同學受傷流血了。 趕快請大人幫忙 圍著看 繼續玩|兩人都想先玩，怎麼一起想辦法？ 提議輪流 把玩具搶走 推開同學|同學靠太近，你想先說什麼？ 請退後一點 你最討厭 我也去擠你|不喜歡被叫綽號，可以怎麼說？ 請叫我的名字 我也罵你 不許大家玩|同學跌倒，大家在笑。 關心他並找人幫忙 跟著笑 拍手叫好'))q(s,a,[b,c])
const signals=['🟢 自己先試試','🟡 說出界線','🔴 馬上找大人']
for(const [s,i,why] of rows('鉛筆掉在自己的桌下，怎麼做就夠了？ 0 可以安全地自己撿起來。|想借朋友的色筆，先做什麼？ 0 先問他願不願意借。|同學第一次叫你不喜歡的綽號，你想讓他知道感受。 1 說「我不喜歡這樣，請叫我的名字」。|朋友想翻你的書包，你不願意。 1 說「這是我的，請先問我」。|有人拿尖銳的東西追同學。 2 離開危險，馬上請大人幫忙。|你說了不要，他還一直推你。 2 先離開，馬上告訴老師。'))q(s,signals[+i],signals,why+' 如果不安心，隨時可以求助。')
topic(4,'direction','聲音往哪裡走','二聲往上揚，四聲往下降。')
for(const [w,t] of rows('魚 2|糖 2|皮 2|拔 2|球 2|爸 4|兔 4|電 4|樹 4|帽 4'))q('聲音往哪裡走？',t==='2'?'↗ 往上':'↘ 往下',[t==='2'?'↘ 往下':'↗ 往上'],'跟著方向畫一畫。',{voice:w,hidden:true,label:w+'　'+t+' 聲'})
topic(4,'curve','二聲與三聲','二聲往上，三聲先低再上。')
for(const [w,t] of rows('魚 2|雨 3|糖 2|馬 3|拔 2|把 3|球 2|狗 3|梨 2|米 3|毛 2|草 3'))q('聽一聽，選聲調',t==='2'?'ˊ 二聲':'ˇ 三聲',[t==='2'?'ˇ 三聲':'ˊ 二聲'],'二聲往上，三聲先低再上。',{voice:w,hidden:true,label:w+'　'+t+' 聲'})
topic(4,'fill','聽音補聲調','一聲不加符號，二聲上揚，三聲先降再升，四聲下降。')
for(const [w,z,t] of rows('媽 ㄇㄚ 1|麻 ㄇㄚ 2|馬 ㄇㄚ 3|罵 ㄇㄚ 4|八 ㄅㄚ 1|拔 ㄅㄚ 2|把 ㄅㄚ 3|爸 ㄅㄚ 4|湯 ㄊㄤ 1|糖 ㄊㄤ 2|躺 ㄊㄤ 3|燙 ㄊㄤ 4'))q('替 '+z+' 補上聲調。',['','一聲','ˊ 二聲','ˇ 三聲','ˋ 四聲'][t],['一聲','ˊ 二聲','ˇ 三聲','ˋ 四聲'],'念念看「'+w+'」。',{voice:w,label:w+'　'+t+' 聲'})
topic(4,'phrase','短句朗讀','請孩子先念，再由家長聽。')
for(const [s,z] of rows('我愛踢球。 ㄨㄛˇ／ㄞˋ／ㄊㄧ／ㄑㄧㄡˊ|小貓喝水。 ㄒㄧㄠˇ／ㄇㄠ／ㄏㄜ／ㄕㄨㄟˇ|白雲在天上。 ㄅㄞˊ／ㄩㄣˊ／ㄗㄞˋ／ㄊㄧㄢ／ㄕㄤˋ|小狗跑來了。 ㄒㄧㄠˇ／ㄍㄡˇ／ㄆㄠˇ／ㄌㄞˊ／˙ㄌㄜ|我會寫字。 ㄨㄛˇ／ㄏㄨㄟˋ／ㄒㄧㄝˇ／ㄗˋ|天空下雨了。 ㄊㄧㄢ／ㄎㄨㄥ／ㄒㄧㄚˋ／ㄩˇ／˙ㄌㄜ'))q(s,'念對了',['再練習'],'請家長評量，連讀時語調可能改變。',{art:z,oral:true})
ClockLesson.register(topic,q)
return {titles,units,items}
})()
