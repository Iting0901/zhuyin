(()=>{
'use strict'
const $=id=>document.getElementById(id)
const keys=['zhuyin-explorer-v2','tone-island-31','zhuyin-tone-stars-v1']
const int=(v,hi=1e9)=>Number.isSafeInteger(v)&&v>=0&&v<=hi?v:0
const str=(v,n=90)=>typeof v==='string'?v.slice(0,n):''
const sym=z=>typeof z==='string'&&/^[ㄅ-ㄩ˙ˊˇˋ ]{1,12}$/.test(z)
const date=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)?v:''
const list=v=>Array.isArray(v)?v:[]
function clean(raw){
 if(!raw||!int(raw.stage,8)||!raw.records||typeof raw.records!=='object')throw Error('格式不符')
 const out={stage:raw.stage,records:{},discoveries:list(raw.discoveries).filter(sym),attempts:int(raw.attempts),journal:[],hunt:[],training:{log:[],stars:{}}}
 out.preferences=Lab.prefs(raw.preferences)
 out.awards=Lab.awarded(list(raw.awards))
 out.atlasTimes=Atlas.marks(raw.atlasTimes)
 out.atlas=Atlas.resolve(raw.atlas,out.atlasTimes)
 out.school=School.clean(raw.school)
 if(int(raw.companion,999))out.companion=raw.companion
 out.partnerAt=int(raw.partnerAt,9e15)
 for(const [z,r] of Object.entries(raw.records)){
  if(!sym(z)||!r)continue
  const rec=out.records[z]={last:date(r.last),times:{}}
  for(const k of ['read','write','blend']){
   rec[k]=int(r[k],2)
   if(rec[k])rec.times[k]=int(r.times?.[k],9e15)||Date.parse(rec.last)||0
  }
 }
 for(const j of list(raw.journal)){
  if(j&&ZDATA.missions.some(m=>m.title===j.mission)&&Number.isFinite(Date.parse(j.date)))out.journal.push({mission:j.mission,date:new Date(j.date).toISOString()})
 }
 for(const h of list(raw.hunt).slice(0,2000)){
  if(h&&sym(h.target)&&sym(h.choice)&&int(h.at,9e15))out.hunt.push({at:h.at,target:h.target,choice:h.choice,ok:h.target===h.choice})
 }
 for(const r of list(raw.training?.log).slice(0,2000)){
  if(!r||!sym(r.z)||!int(r.at,9e15)||!Number.isInteger(r.m)||r.m<0||r.m>6)continue
  const x={at:r.at,m:r.m,z:r.z,desc:str(r.desc),choice:str(r.choice),ok:r.ok===null?null:r.ok===true,help:!!r.help,exam:!!r.exam,zone:int(r.zone,8)}
  if(r.runId)x.runId=str(r.runId,48)
  if(r.round)x.round={size:int(r.round.size,20),correct:int(r.round.correct,20),skipped:int(r.round.skipped,20)}
  out.training.log.push(x)
 }
 for(let i=0;i<=8;i++)if(int(raw.training?.stars?.[i]))out.training.stars[i]=raw.training.stars[i]
 return out
}
function snapshot(){
 const state=JSON.parse(localStorage.getItem(keys[0])||'{"stage":1,"records":{}}')
 return clean({...state,training:window.trainingBackup()})
}
function combine(a,b){
 const out=clean(a),other=clean(b)
 out.stage=Math.max(out.stage,other.stage)
 if(other.partnerAt>out.partnerAt||other.partnerAt===out.partnerAt&&other.companion>(out.companion||0)){out.companion=other.companion;out.partnerAt=other.partnerAt}
 out.attempts=Math.max(out.attempts,other.attempts)
 out.discoveries=[...new Set([...out.discoveries,...other.discoveries])]
 for(const [z,r] of Object.entries(other.records)){
  const old=out.records[z]
  if(!old){out.records[z]=r;continue}
  for(const k of ['read','write','blend']){
   const t=r.times[k]||0,p=old.times[k]||0
   if(r[k]&&(t>p||t===p&&r[k]>old[k])){old[k]=r[k];old.times[k]=t}
  }
  if(r.last>old.last)old.last=r.last
 }
 const join=(a,b,id)=>Array.from(new Map([...a,...b].map(r=>[id(r),r])).values())
 Atlas.merge(out,other)
 out.preferences=Lab.merge(out.preferences,other.preferences)
 out.awards=Lab.awarded([...out.awards,...other.awards])
 out.school=join(out.school,other.school,r=>r.id).sort((x,y)=>y.at-x.at||x.id.localeCompare(y.id)).slice(0,1000)
 out.journal=join(out.journal,other.journal,r=>r.mission+'|'+r.date).sort((x,y)=>x.date.localeCompare(y.date))
 out.hunt=join(out.hunt,other.hunt,r=>r.at+'|'+r.target).sort((x,y)=>y.at-x.at).slice(0,2000)
 const A=out.training,B=other.training
 const all=join(A.log,B.log,r=>[r.runId,r.at,r.z,r.m].join('|')).sort((x,y)=>y.at-x.at)
 for(let i=0;i<=8;i++){
  const sum=l=>l.filter(x=>x.ok&&x.zone===i&&x.runId).length
  const total=Math.max(A.stars[i]||0,B.stars[i]||0,sum(all)+Math.max(0,(A.stars[i]||0)-sum(A.log),(B.stars[i]||0)-sum(B.log)))
  if(total)A.stars[i]=total
 }
 A.log=all.slice(0,2000)
 return out
}
function persist(data){
 const {training,...base}=clean(data)
 const before=keys.map(k=>localStorage.getItem(k))
 try{
  for(const [i,v] of [base,training.log,training.stars].entries())localStorage.setItem(keys[i],JSON.stringify(v))
 }catch(e){
  before.forEach((v,i)=>{if(v===null)localStorage.removeItem(keys[i]);else localStorage.setItem(keys[i],v)})
  throw e
 }
}
const report=msg=>{$('sync-info').textContent=msg}
function count(d){return '第 '+d.stage+' 區 · 故事 '+new Set(d.journal.map(j=>j.mission)).size+' 個 · 尋寶 '+d.hunt.length+' 題 · 聲調與配對 '+d.training.log.length+' 筆 · 小一與練習室 '+d.school.length+' 題 · 總表 '+d.atlas.length+' 項'}
function hasData(d){return !!(d.stage>1||Object.keys(d.preferences).length||d.awards.length||Object.keys(d.atlasTimes).length||d.atlas.length||d.school.length||d.journal.length||d.hunt.length||d.training.log.length||d.companion||Object.keys(d.records).length||Object.keys(d.training.stars).length)}
function openPanel(){
 const panel=$('sync-panel')
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 $('merge-area').hidden=true
 $('sync-info').textContent=''
 try{$('local-summary').textContent=count(snapshot())}catch{report('讀不到本機紀錄，請確認瀏覽器允許儲存。')}
}
function b64(arr){
 let s=''
 for(let i=0;i<arr.length;i+=8192)s+=String.fromCharCode(...arr.subarray(i,i+8192))
 return btoa(s).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function bytes(s){return Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))}
function qr(url,id){
 const code=qrcode(0,'M');code.addData(url);code.make()
 $(id).innerHTML=code.createSvgTag({cellSize:4,margin:16,scalable:true})
}
function fileOf(d){return new File([JSON.stringify(d)],'注音進度-'+new Date().toISOString().slice(0,10)+'.json',{type:'application/json'})}
function saveFile(file){
 const a=document.createElement('a');a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function shareFile(){
 try{
  let d=snapshot();if(!hasData(d))return report('這台目前沒有可傳送的紀錄。')
  const f=fileOf(d)
  if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:'注音探險隊進度'})
  else saveFile(f)
 }catch(e){if(e.name!=='AbortError')report('分享失敗，請使用「下載進度檔」。')}
}
let pending=null
function review(raw){
 pending=clean(raw)
 if(!hasData(pending))throw Error('空白')
 const current=snapshot()
 $('merge-area').hidden=false
 $('remote-summary').textContent=count(pending)
 $('combined-summary').textContent=count(combine(current,pending))
 report('請確認是同一個孩子。合併後保留兩邊的作答，重複項目只算一次。')
}
$('sync-open').onclick=openPanel
$('sync-close').onclick=()=>$('sync-panel').close()

$('sync-share').onclick=shareFile
$('sync-download').onclick=()=>saveFile(fileOf(snapshot()))
$('sync-file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return
 $('merge-area').hidden=true
 try{if(f.size>3000000)throw Error();review(JSON.parse(await f.text()))}
 catch{report('檔案無法讀取或沒有進度，請選擇注音探險隊的 JSON 進度檔。')}
}
$('sync-apply').onclick=()=>{
 if(!pending)return
 try{persist(combine(snapshot(),pending));location.replace(location.pathname+location.search+'#synced');location.reload()}
 catch{report('無法合併，請先確認瀏覽器儲存空間。')}
}

if(location.hash==='#synced'){history.replaceState(null,'',location.pathname+location.search);openPanel();report('✓ 已合併並儲存到這台裝置。')}
const endpoint='https://iting-zhuyin-progress.belovedmarigold64.chatgpt.site/sync'
const pairKey='zh-device-pair-1'
const encode=s=>new TextEncoder().encode(s)
const decode=b=>new TextDecoder().decode(b)
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const stable=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x)
let linked='',candidate='',busy=false,again=false,timer=0,lastRev=null,cache=null
try{linked=localStorage.getItem(pairKey)||''}catch{}
// The server holds only an encrypted link to the existing family record.
// Neither the account ID nor the password is included in a sync request.
const accountKey='zh-family-login-v1'
let account='',logging=false,pendingLogin=null,creating=false
try{if(linked)account=localStorage.getItem(accountKey)||''}catch{}
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const accountLabel=id=>id.match(/.{1,4}/g)?.join('-')||''
const familyNote=t=>{$('family-msg').textContent=t}
function familyUI(view='start'){
 $('family').hidden=!!candidate
 for(const name of ['start','form','review','active'])$('family-'+name).hidden=(linked&&account?'active':view)!==name
 $('family-number').value=accountLabel(account)
 $('family-msg').textContent=''
 $('family-form').reset()
 $('family-pass').value='';$('family-pass2').value=''
 $('family-id').value=''
 if(view!=='review')pendingLogin=null
}
function form(create){
 if(logging)return
 creating=create;familyUI('form')
 $('family-id').readOnly=create
 if(create)$('family-id').value=accountLabel(Array.from(random(16),x=>alphabet[x%32]).join(''))
 $('family-pass').autocomplete=create?'new-password':'current-password'
 $('family-pass2').required=create
 $('family-again').hidden=!create
 $('family-hint').textContent=create?'帳號已產生。請儲存帳號，設定至少 12 個字元的專用密碼。無法用信箱重設。建立後會記住登入，沿用本機與已配對的進度。':'帳號中的橫線可以省略。下一步會先顯示雲端紀錄。'
 $('family-submit').textContent=create?'建立並記住登入':'查看雲端紀錄'
 $(create?'family-pass':'family-id').focus()
}
async function credentials(id,password){
 const base=await crypto.subtle.importKey('raw',encode(password),'PBKDF2',false,['deriveBits'])
 const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encode('zh-family-v1/'+id),iterations:600000},base,512))
 return [b64(bits.slice(0,32)),b64(bits.slice(32))]
}
function remember(id){
 localStorage.setItem(accountKey,id);account=id;familyUI()
 status('已同步');familyNote('✓ 登入成功，已記住這台裝置。')
}
async function transact(task){
 if(logging||busy)return familyNote('同步中，請稍後再試。')
 logging=true
 for(const b of $('sync-panel').querySelectorAll('button'))b.disabled=true
 familyNote('正在連線，請稍候…')
 try{await task()}catch(e){
  familyNote(e.name==='QuotaExceededError'?'儲存空間不足，請先備份進度。':'未能連線或完成登入，請檢查網路後再試。')
 }finally{
  logging=false
  for(const b of $('sync-panel').querySelectorAll('button'))b.disabled=false
  if(again&&linked){again=false;schedule(100)}
 }
}
$('family-new').onclick=()=>form(true)
$('family-in').onclick=()=>form(false)
$('family-no').onclick=$('family-cancel').onclick=()=>familyUI()
$('family-form').onsubmit=e=>{
 e.preventDefault()
 const id=$('family-id').value.toUpperCase().replace(/[-\s]/g,''),password=$('family-pass').value
 if(!/^[A-HJ-NP-Z2-9]{16}$/.test(id))return familyNote('請確認家庭帳號的 16 個英數字。')
 if(creating&&(password.trim().length<12||password!==$('family-pass2').value))return familyNote('密碼至少 12 個字元，兩次輸入要一致。')
 transact(async()=>{
  const [token,secret]=await credentials(id,password)
  if(creating){
   if(!linked){
    candidate=b64(random(32))+'.'+b64(random(32))
    await run(candidate,true,true)
    if(!linked){familyUI();return familyNote('未建立帳號，請檢查同步狀態再試。')}
   }else if(!await run('',false,true))return familyNote('請等原進度同步完成再試。')
   const data=await seal({pair:linked},secret)
   const saved=await request({action:'write',token,data,rev:null})
   if(!saved.rev)return familyNote('這組帳號已存在。請取消後重新建立。')
   remember(id)
  }else{
   const from=await request({action:'read',token,since:null})
   if(!from.rev)return familyNote('帳號或密碼不符，請重新確認。')
   const code=await unseal(from.data,secret,true)
   if(!valid(code))throw Error('invalid')
   if(linked&&linked!==code)return familyNote('本機已配對到另一份進度。為避免混合，請改用原先的帳號。')
   const remote=await request({action:'read',token:code.split('.')[0],since:null})
   if(!remote.rev)throw Error('missing')
   const progress=await unseal(remote.data,code.split('.')[1])
   pendingLogin={code,id}
   familyUI('review');$('family-remote').textContent=count(progress)
  }
 })
}
$('family-yes').onclick=()=>transact(async()=>{
 if(!pendingLogin)return
 const {code,id}=pendingLogin
 candidate=code
 if(await run(code,false,true))remember(id)
 else{candidate='';controls();familyNote('未完成同步，請重新登入。')}
})
$('family-copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(accountLabel(account));familyNote('已複製帳號，請妥善保存。')}
 catch{$('family-number').select();familyNote('請長按複製帳號。')}
}
$('family-out').onclick=()=>$('cloud-off').click()
$('sync-panel').addEventListener('cancel',e=>{if(logging)e.preventDefault()})

const linkOf=code=>location.origin+location.pathname+'?v=family1#pair='+code
function valid(code){return /^[\w-]{43}\.[\w-]{43}$/.test(code)}
function status(msg){
 $('cloud-status').textContent=msg
 $('sync-open').textContent=linked?(account?'已登入 · ':'⇄ ')+msg:'登入／同步'
}
function controls(){
 familyUI()
 $('unpaired').hidden=!!linked||!!candidate
 $('linked').hidden=!linked||!!candidate
 $('pair-review').hidden=!candidate
 $('pair-show').hidden=true
 $('pair-qr').replaceChildren()
 $('secret-text').value=''
}
function reveal(){
 if(!linked)return
 const url=linkOf(linked)
 $('pair-show').hidden=false
 $('secret-text').value=url
 try{qr(url,'pair-qr')}catch{$('pair-qr').textContent='請改用下方的配對連結。'}
}
async function request(body){
 const ctrl=new AbortController(),deadline=setTimeout(()=>ctrl.abort(),15000)
 try{
 const res=await fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),signal:ctrl.signal})
 if(res.status===409)return {conflict:true}
 if(!res.ok)throw Error('remote')
 const data=await res.json()
 if(data.rev!==null&&typeof data.rev!=='string')throw Error('remote')
 return data
 }finally{clearTimeout(deadline)}
}
async function seal(data,secret){
 const iv=random(12)
 const key=await crypto.subtle.importKey('raw',bytes(secret),'AES-GCM',false,['encrypt'])
 const payload=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,encode(JSON.stringify(data)))
 return 'v1.'+b64(iv)+'.'+b64(new Uint8Array(payload))
}
async function unseal(data,secret,accountLink=false){
 try{
 const [v,iv,body]=data.split('.')
 if(v!=='v1')throw Error()
 const key=await crypto.subtle.importKey('raw',bytes(secret),'AES-GCM',false,['decrypt'])
 const value=JSON.parse(decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},key,bytes(body))))
  return accountLink?value.pair:clean(value)
 }catch{throw Error('bad-key')}
}
function schedule(ms=500){
 if(!linked)return
 clearTimeout(timer)
 timer=setTimeout(()=>run(),ms)
}
async function run(initial='',create=false,login=false){
 if(logging&&!login){again=true;return}
 const code=initial||linked
 if(!valid(code))return
 if(busy){again=true;return}
 busy=true
 const current=()=>initial?candidate===code:linked===code
 const [token,secret]=code.split('.')
 status('同步中…')
 try{
 for(let i=0;i<4;i++){
  const from=await request({action:'read',token,since:initial?null:lastRev})
  if(!current())return
  if(!from.rev&&!create)throw Error('missing')
  const remote=from.same?cache:from.rev?await unseal(from.data,secret):null
  if(!current())return
  if(!$('save-alert').hidden||!$('tone-alert').hidden)throw Error('storage')
  const here=snapshot(),merged=remote?combine(here,remote):here
  let rev=from.rev
  if(!remote||stable(remote)!==stable(merged)){
   const payload=await seal(merged,secret)
   if(!current())return
   const response=await request({action:'write',token,rev,data:payload})
   if(response.conflict)continue
   if(!response.rev)throw Error('remote')
   rev=response.rev
  }
  if(!current())return
  if(!initial&&localStorage.getItem(pairKey)!==code){location.reload();return}
  const latest=snapshot(),final=combine(latest,merged)
  if(!$('save-alert').hidden||!$('tone-alert').hidden)throw Error('storage')
  if(stable(latest)!==stable(final)){
   persist(final)
   window.dispatchEvent(new Event('progress-merged'))
  }
  if(initial){
   localStorage.setItem(pairKey,code)
   linked=code;candidate='';controls();report('✓ 已配對，之後開啟這個網站就會自動同步。')
   if(create&&!login)reveal()
  }
  cache=merged;lastRev=rev
  if(stable(final)!==stable(merged))again=true
  $('local-summary').textContent=count(final)
  status('已同步 '+new Date().toTimeString().slice(0,5))
  return true
 }
 throw Error('remote')
 }catch(e){
 if(!current())return
 if(initial&&create){candidate='';controls()}
 const reason=(e.name==='QuotaExceededError'?'本機儲存空間不足':'')||({'bad-key':'無法解密，請檢查配對連結',missing:'找不到配對，請重新掃碼',storage:'本機儲存空間不足'})[e.message]||(initial?'連線失敗，請重試':'待同步，連線後自動重試')
 status(reason)
 }finally{busy=false;if(again){again=false;schedule(150)}}
}
function acceptCode(value){
 let code=value.trim().split('#pair=').pop()
 if(!valid(code))return report('請貼上完整配對連結。')
 if(linked&&linked!==code)return report('本機已配對其他進度，請先解除配對。')
 if(linked===code){run();return}
 candidate=code;controls()
 report('確認兩台都是同一位孩子使用，才合併進度。若不認識連結來源，請取消。')
}
$('cloud-create').onclick=()=>{
 if(busy||linked)return
 candidate=b64(random(32))+'.'+b64(random(32))
 run(candidate,true)
}
$('cloud-link').onclick=reveal
$('cloud-copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(linkOf(linked));report('已複製，請只傳給自己的裝置。')}catch{$('secret-text').select();report('請長按選取的連結並複製。')}
}
$('cloud-enter').onclick=()=>{acceptCode($('cloud-code').value);$('cloud-code').value=''}
$('cloud-confirm').onclick=()=>run(candidate)
$('cloud-cancel').onclick=()=>{candidate='';controls();report('已取消。')}
$('cloud-now').onclick=()=>run()
$('cloud-off').onclick=()=>{
 if(!confirm('要停止這台裝置的同步嗎？本機和其他裝置的紀錄會保留，原配對連結仍可使用。'))return
 localStorage.removeItem(accountKey);account='';localStorage.removeItem(pairKey);linked='';candidate='';cache=null;lastRev=null
 controls();status('尚未配對');report('已停止這台裝置的同步。')
}
$('sync-panel').addEventListener('close',()=>{
 if(!busy)candidate=''
 $('cloud-code').value=''
 controls()
})
window.addEventListener('progress-saved',()=>{if(linked){status('準備同步');schedule()}})
window.addEventListener('storage',e=>{if(e.key===accountKey||e.key===pairKey&&linked!==e.newValue)location.reload()})
window.addEventListener('online',()=>schedule(0))
window.addEventListener('pageshow',()=>schedule(100))
document.addEventListener('visibilitychange',()=>{if(linked){if(document.hidden)run();else schedule(0)}})
setInterval(()=>{if(linked&&!document.hidden&&!busy)run()},30000)
controls()
status(linked?'準備同步':'尚未配對')
function handlePair(){
 if(!location.hash.startsWith('#pair='))return false
 const code=location.hash.slice(6)
 history.replaceState(null,'',location.pathname+location.search)
 openPanel();acceptCode(code)
 return true
}
window.addEventListener('hashchange',()=>location.hash==='#login'?openPanel():handlePair())
if(!handlePair()){schedule(100);if(location.hash==='#login')openPanel()}

})()
