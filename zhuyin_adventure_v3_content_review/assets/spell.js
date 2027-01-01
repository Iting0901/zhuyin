// Symbol clips from 2017 © 教育部，國語注音符號手冊-開放部件。
// https://language.moe.gov.tw/001/Upload/files/site_content/M0001/juyin/bopomofo_materials_20170213.zip
// CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ — trimmed silence, normalized and time-stretched to 0.9× without lowering pitch, encoded to mono MP3.
window.Spell=(()=>{

 const tones={'':'一聲','ˊ':'二聲','ˇ':'三聲','ˋ':'四聲','˙':'輕聲'}
 const decoded=new Map()
 let context,pack,active
 // A single Chinese syllable gives the speech engine a continuous sound.
 // Columns: final, spoken cue, practice character, full reading, example.
 const rimes=[
  ['ㄧㄚ','鴨','家','ㄐㄧㄚ','回家'],['ㄧㄛ','唷','唷','ㄧㄛ','唉唷'],['ㄧㄝ','椰','鞋','ㄒㄧㄝˊ','球鞋'],
  ['ㄧㄞ','崖','崖','ㄧㄞˊ','山崖'],['ㄧㄠ','腰','小','ㄒㄧㄠˇ','小狗'],['ㄧㄡ','優','球','ㄑㄧㄡˊ','足球'],
  ['ㄧㄢ','煙','天','ㄊㄧㄢ','天空'],['ㄧㄣ','音','心','ㄒㄧㄣ','開心'],['ㄧㄤ','央','亮','ㄌㄧㄤˋ','明亮'],['ㄧㄥ','英','星','ㄒㄧㄥ','星星'],
  ['ㄨㄚ','蛙','花','ㄏㄨㄚ','花朵'],['ㄨㄛ','窩','果','ㄍㄨㄛˇ','水果'],['ㄨㄞ','歪','快','ㄎㄨㄞˋ','快跑'],['ㄨㄟ','威','龜','ㄍㄨㄟ','烏龜'],
  ['ㄨㄢ','彎','船','ㄔㄨㄢˊ','小船'],['ㄨㄣ','溫','春','ㄔㄨㄣ','春天'],['ㄨㄤ','汪','光','ㄍㄨㄤ','陽光'],['ㄨㄥ','翁','公','ㄍㄨㄥ','公車'],
  ['ㄩㄝ','約','雪','ㄒㄩㄝˇ','下雪'],['ㄩㄢ','淵','圈','ㄑㄩㄢ','圓圈'],['ㄩㄣ','暈','群','ㄑㄩㄣˊ','人群'],['ㄩㄥ','雍','熊','ㄒㄩㄥˊ','小熊']
 ]
 const joined=new Map(rimes.map(([r,c])=>[r,c]))
 const labels=['基礎拆解','結合韻拼讀','熟練拼讀']
 let mode=1
 try{const v=localStorage.getItem('reading-mode');if(['0','1','2'].includes(v))mode=Number(v)}catch{}
 function controls(){
  return '<label class="sound-mode">三拼音<select aria-label="三拼音播音模式" data-spell-mode>'+labels.map((s,i)=>'<option value="'+i+'" '+(mode===i?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
 }
 document.addEventListener('change',e=>{
  if(!e.target.matches('[data-spell-mode]'))return
  stop();mode=Number(e.target.value)
  try{localStorage.setItem('reading-mode',String(mode))}catch{}
  document.querySelectorAll('.spell-line').forEach(el=>el.replaceChildren())
 })
 function parts(word,reading){
  const tone=tones[reading.match(/[ˊˇˋ˙]/)?.[0]||'']
  const z=reading.replace(/[ˊˇˋ˙]/g,''),r=z.slice(1)
  if(mode&&z.length===3&&joined.has(r)){
   return [word,...(mode===1?[...r,r]:[]),z[0],r,tone,word]
  }
  return [word,...z,tone,word]
 }
 function colored(t){
  if(Object.values(tones).includes(t))return '<b class="s-tone">'+t+'</b>'
  if(!/^[ㄅ-ㄩˊˇˋ˙]+$/.test(t))return t
  return [...t].map(c=>'<b class="s-'+(/[ㄧㄨㄩ]/.test(c)?'mid':/[ㄅ-ㄙ]/.test(c)?'start':/[ㄚ-ㄦ]/.test(c)?'end':'tone')+'">'+c+'</b>').join('')
 }
 function lesson(row){
  const [r,c,w,z,example]=row
  const blend=z.startsWith(r)?'':colored(z[0])+' ＋ '+colored(r)+' → '
  return '<div class="rime-card"><small>先把兩個音連起來</small><div>'+colored(r[0])+' ＋ '+colored(r[1])+' → '+colored(r)+'</div><button data-study="join">▶ 聽結合韻'+(r==='ㄧㄞ'?'（崖，二聲）':'')+'</button><hr><small>'+example+'的「'+w+'」</small><div>'+blend+colored(z)+'</div><strong>'+w+'</strong></div>'
 }
 function load(){
  return pack??=fetch('assets/symbol-audio.json?v=slow90').then(r=>{if(!r.ok)throw Error();return r.json()}).catch(e=>{pack=null;throw e})
 }
 async function clip(char){
  if(!decoded.has(char)){
   const raw=atob((await load())[char])
   const bytes=Uint8Array.from(raw,s=>s.charCodeAt(0))
   const buffer=await context.decodeAudioData(bytes.buffer)
   // Match level without changing pitch, clip length or the consonant attack.
   let energy=0,peak=0
   for(let c=0;c<buffer.numberOfChannels;c++){
    for(const v of buffer.getChannelData(c)){energy+=v*v;peak=Math.max(peak,Math.abs(v))}
   }
   const rms=Math.sqrt(energy/(buffer.length*buffer.numberOfChannels))
   const gain=Math.min(1.8,.85/peak,.133/rms)
   for(let c=0;c<buffer.numberOfChannels;c++){
    const samples=buffer.getChannelData(c)
    for(let i=0;i<samples.length;i++)samples[i]*=gain
   }
   decoded.set(char,buffer)
  }
  return decoded.get(char)
 }
 function stop(){
  const prev=active
  if(!prev)return
  active=null
  prev.source?.stop()
  TeacherVoice.stop()
  prev.button.textContent=prev.caption
  prev.out.replaceChildren()
 }
 async function play(button,out,sequence){
  if(active?.button===button){stop();return}
  stop()
  TeacherVoice.stop()
  const flow=TeacherVoice.flow()
  const run=active={button,out,caption:button.textContent}
  button.textContent='■ 停止'
  try{
   const symbols=sequence.flat().filter(t=>/^[ㄅ-ㄩ]$/.test(t))
   let ready
   if(symbols.length){
    context??=new (window.AudioContext||window.webkitAudioContext)()
    ready=Promise.all([context.resume(),...new Set(symbols.map(clip))]).then(()=>true,()=>false)
   }
   for(const line of sequence){
    if(active!==run||!button.isConnected)return
    const chips=line.map(t=>{const span=document.createElement('span');if(joined.has(t)||/^[ㄅ-ㄩ]$/.test(t)||Object.values(tones).includes(t))span.innerHTML=colored(t);else span.textContent=t;return span})
    out.replaceChildren(...chips)
    if(out.getBoundingClientRect().bottom>innerHeight)out.scrollIntoView({block:'nearest'})
    for(let i=0;i<line.length;i++){
     const text=line[i]
     if(active!==run||!button.isConnected)return
     chips[i].className='now-saying'
     if(/^[ㄅ-ㄩ]$/.test(text)){
      if(!await ready)throw Error()
      if(active!==run||!button.isConnected)return
      const source=run.source=context.createBufferSource()
      source.buffer=decoded.get(text);source.connect(context.destination)
      await new Promise(resolve=>{source.onended=resolve;source.start()})
      run.source=null
      }else{
      let failed=false
      // Keep the tone label and the final character in one spoken phrase.
      const pair=flow&&i===line.length-2&&Object.values(tones).includes(text)
      if(pair)chips[i+1].className='now-saying'
      await TeacherVoice.say(pair?text+'，'+line[i+1]:(joined.get(text)||text),()=>{failed=true})
      if(pair){chips[i].className='';i++}
      if(failed)throw Error()
     }
     chips[i].className=''
     if(i<line.length-1||line!==sequence.at(-1)){
      const pause=i===line.length-1?340:i===0?210:!flow?210:/^[ㄅ-ㄩ]$/.test(text)?25:110
      await new Promise(resolve=>setTimeout(resolve,pause))
     }
    }
   }
   if(active===run){active=null;button.textContent=run.caption}
  }catch{
   if(active===run){stop();out.textContent='暫時無法播放，請重試或一起念：'+sequence.map(s=>s.join('、')).join('。')}
  }
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(active&&b!==active.button)stop()
  if(b?.dataset.spell)play(b,b.nextElementSibling,[parts(b.dataset.spell,b.dataset.reading)])
 },true)
 window.addEventListener('pagehide',stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 return {parts,play,stop,rimes,controls,lesson,colored}
})()
