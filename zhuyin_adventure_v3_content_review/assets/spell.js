// Symbol clips from 2017 © 教育部，國語注音符號手冊-開放部件。
// https://language.moe.gov.tw/001/Upload/files/site_content/M0001/juyin/bopomofo_materials_20170213.zip
// CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ — trimmed silence, normalized and time-stretched to 0.9× without lowering pitch, encoded to mono MP3.
window.Spell=(()=>{
 const speed=.9 // relative to the original reading pace
 const tones={'':'一聲','ˊ':'二聲','ˇ':'三聲','ˋ':'四聲','˙':'輕聲'}
 const decoded=new Map()
 let context,pack,active
 function parts(word,reading){
  const tone=tones[reading.match(/[ˊˇˋ˙]/)?.[0]||'']
  return [word,...reading.replace(/[ˊˇˋ˙]/g,''),tone,word]
 }
 function load(){
  return pack??=fetch('assets/symbol-audio.json?v=slow90').then(r=>{if(!r.ok)throw Error();return r.json()}).catch(e=>{pack=null;throw e})
 }
 async function clip(char){
  if(!decoded.has(char)){
   const raw=atob((await load())[char])
   const bytes=Uint8Array.from(raw,s=>s.charCodeAt(0))
   decoded.set(char,await context.decodeAudioData(bytes.buffer))
  }
  return decoded.get(char)
 }
 function stop(){
  const prev=active
  if(!prev)return
  active=null
  prev.source?.stop()
  window.speechSynthesis?.cancel()
  prev.button.textContent=prev.caption
  prev.out.replaceChildren()
 }
 function speak(text,run){
  return new Promise((resolve,reject)=>{
   const u=new SpeechSynthesisUtterance(text)
   u.lang='zh-TW';u.rate=.8*speed
   u.voice=speechSynthesis.getVoices().find(v=>/^zh[-_]TW/i.test(v.lang))||null
   u.onend=resolve;u.onerror=reject
   run.voice=u
   speechSynthesis.speak(u)
  })
 }
 async function play(button,out,sequence){
  if(active?.button===button){stop();return}
  stop()
  window.speechSynthesis?.cancel()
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
    const chips=line.map(t=>{const span=document.createElement('span');span.textContent=t;return span})
    out.replaceChildren(...chips)
    for(const [i,text] of line.entries()){
     if(active!==run||!button.isConnected)return
     chips[i].className='now-saying'
     if(/^[ㄅ-ㄩ]$/.test(text)){
      if(!await ready)throw Error()
      if(active!==run||!button.isConnected)return
      const source=run.source=context.createBufferSource()
      source.buffer=decoded.get(text);source.connect(context.destination)
      await new Promise(resolve=>{source.onended=resolve;source.start()})
      run.source=null
     }else await speak(text,run)
     chips[i].className=''
     await new Promise(resolve=>setTimeout(resolve,110/speed))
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
 return {parts,play,stop}
})()
