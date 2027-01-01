// Device-specific speech settings never enter the child's progress data.
window.TeacherVoice=(()=>{
 'use strict'
 const synth=window.speechSynthesis, key='zh-reading-voice-v1'
 const el=id=>document.getElementById(id)
 const panel=el('voice-panel'),select=el('voice-list'),pace=el('voice-speed'),note=el('voice-note')
 const rhythm=el('voice-rhythm')
 let id='',rate=.9,serial=0,current=null,timer
 try{
  const prefs=JSON.parse(localStorage.getItem(key))
  if(prefs?.rhythm==='step')rhythm.value='step'
  if(typeof prefs?.id==='string')id=prefs.id
  if([.8,.9,1,1.1].includes(prefs?.rate))rate=prefs.rate
 }catch{}
 const locale=v=>v.lang.replaceAll('_','-')
 const tw=v=>/^(zh|cmn)(-Hant)?-TW$/i.test(locale(v))
 const quality=v=>/premium|特級|高級|neural|natural|自然/i.test(v.name+' '+v.voiceURI)?3:/enhanced|增強|進階/i.test(v.name+' '+v.voiceURI)?2:/(compact|精簡)/i.test(v.name+' '+v.voiceURI)?0:1
 function voices(){
  return (synth?.getVoices()||[]).filter(v=>/^(zh|cmn)(?:-|$)/i.test(locale(v))&&!/-HK|-MO|-yue/i.test(locale(v))&&!/Cantonese|粵語/i.test(v.name))
   .sort((a,b)=>Number(tw(b))-Number(tw(a))||quality(b)-quality(a)||Number(b.default)-Number(a.default))
 }
 const code=v=>v.voiceURI+'|'+v.lang+'|'+v.name
 const choose=list=>list.find(v=>code(v)===id)||list.find(tw)
 function populate(){
  const list=voices(),best=list.find(tw)
  select.replaceChildren(new Option('自動選擇'+(best?' · '+best.name:' · 台灣華語'),''))
  for(const v of list)select.add(new Option(v.name+' ('+locale(v)+')',code(v)))
  select.value=list.some(v=>code(v)===id)?id:''
  pace.value=String(rate)
  el('voice-tip').textContent=!synth?'這個瀏覽器沒有朗讀功能。':list.length<2?'可用的聲音由裝置提供。若只有一種，可先試試不同語速。':'優先使用台灣華語。你也可以自己選擇裝置提供的聲音。'
 }
 function save(){
  id=select.value;rate=Number(pace.value)
  try{localStorage.setItem(key,JSON.stringify({id,rate,rhythm:rhythm.value}));note.textContent='已記住這台裝置的設定。'}catch{note.textContent='設定只在這次開啟時有效。'}
 }
 function stop(){
  serial++;clearTimeout(timer)
  const prev=current;current=null
  if(prev||synth?.speaking||synth?.pending)synth?.cancel()
  prev?.finish(false)
 }
 function clean(s){
  return String(s).replace(/[＋]/g,'加').replace(/−/g,'減').replace(/＝/g,'等於').replace(/×/g,'乘以')
   .replace(/[🟢🔴🟡↗↘✓]/gu,'').replace(/[。！？?][。]+/g,m=>m[0]).replace(/。+$/,'').trim()
 }
 function line(text,voice){
  return new Promise((resolve,reject)=>{
   if(!synth||!window.SpeechSynthesisUtterance)return reject(Error('speech'))
   const u=new SpeechSynthesisUtterance(text)
   u.lang=voice?.lang||'zh-TW';u.rate=rate;u.pitch=1
   if(voice)u.voice=voice
   const item=current={u,finish:resolve}
   u.onend=()=>{if(current===item){current=null;resolve(true)}}
   u.onerror=()=>{if(current===item){current=null;reject(Error('voice'))}}
   synth.speak(u)
  })
 }
 async function say(text,fail){
  stop()
  const ticket=serial
  const parts=String(text).split('／').map(clean).filter(Boolean)
  let selected=choose(voices())
  try{
   for(let i=0;i<parts.length;i++){
    if(ticket!==serial)return
    if(i)await new Promise(resolve=>{current={finish:resolve};timer=setTimeout(()=>{current=null;resolve()},430)})
    if(ticket!==serial)return
    try{if(!await line(parts[i],selected))return}
    catch(e){
     if(ticket!==serial||!selected)throw e
     selected=null
     if(!await line(parts[i],null))return
     if(panel.open)note.textContent='這個聲音暫時無法播放，已改用系統預設。'
    }
   }
  }catch{if(ticket===serial)fail?.()}
 }
 el('voice-open').onclick=()=>{
  stop();populate();note.textContent=''
  document.querySelectorAll('audio').forEach(a=>a.pause())
  panel.showModal()
 }
 el('voice-close').onclick=()=>panel.close()
 panel.addEventListener('close',()=>{window.Spell?.stop();stop()})
 synth?.addEventListener?.('voiceschanged',populate)
 select.onchange=pace.onchange=rhythm.onchange=()=>{window.Spell?.stop();stop();save()}
 el('voice-reset').onclick=()=>{stop();select.value='';pace.value='0.9';rhythm.value='flow';save()}
 el('voice-stop').onclick=()=>{stop();note.textContent=''}
 panel.querySelectorAll('[data-audition]').forEach(b=>b.onclick=()=>{
  note.textContent=''
  say(b.dataset.audition,()=>note.textContent='無法朗讀，請換個聲音或確認裝置音量。')
 })
 window.addEventListener('pagehide',stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 populate()
 return {say,stop,flow:()=>rhythm.value==='flow'}
})()
