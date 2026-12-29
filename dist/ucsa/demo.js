'use strict'
// A local reenactment. Ticket IDs, people and event times are illustrative.
function mountTicketDemo(host){
const root=document.documentElement
const standalone=host.id==='ticket-flow'
const panel=host.attachShadow({mode:'open'})
panel.innerHTML=`
 <link rel="stylesheet" href="ucsa/demo.css">
 <div class="toolbar"><div id="session"></div><button id="reset" type="button"></button></div>
 <div id="guide" role="status" aria-live="polite"></div>
 <div id="tabs"></div>
 <div class="screens">
  <section id="guest" aria-labelledby="guest-title"></section>
  <section id="staff" aria-labelledby="staff-title"></section>
 </div>
 <div id="ledger" aria-live="polite"></div>
 <div id="note"></div>`
const el=id=>panel.getElementById(id)
const t=(en,cn)=>root.lang==='en'?en:cn
const samples=[
 {name:'Alex Chen',year:3,mail:'alex@example.test'},
 {name:'Jamie Lin',year:2,mail:'jamie@example.test'}
]
const years=[['First year','大一'],['Sophomore','大二'],['Junior','大三'],['Senior','大四'],['Graduate','研究生'],['Other','其他']]
function guestName(p){
 const text=document.createElement('span')
 text.textContent=p.name
 return text.innerHTML
}
const paths={
 staff:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M2 12h20',
 guest:'M4 20a8 7 0 0 1 16 0 M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 ok:'M5 12l5 5L20 6', reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 6v2m0 3v2m0 3v2',
 camera:'M3 8h4l2-3h6l2 3h4v12H3zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
const btn=(id,text,style='primary')=>'<button type="button" class="'+style+'" data-act="'+id+'">'+text+'</button>'
const compact=()=>host.getBoundingClientRect().width<690
let timer, records, index, evening, phase, active, proof, draft
function reset(){
 clearTimeout(timer)
 records=samples.map(person=>({...person,issued:false,first:'',returned:false}))
 draft=null;index=0; evening=false; phase='idle'; active='guest'; proof=''
}
function code(){return 'UCSA-26MID-00'+(index+1)}
function qr(){return '<img class="qr" src="ucsa/sample-'+(index+1)+'.svg" alt="'+t('Sample ticket QR code','演示电子票二维码')+'">'}
function transition(action){
 const person=records[index]
 if(action==='reset'){reset();return}
 if(action==='guest'||action==='staff'){active=action;return}
 if(phase==='scanning')return
 if(action==='change'){
  index=1-index;proof='';phase='idle';active='guest'
 }else if(action==='start'&&!person.issued){
  draft={...person};phase='form';active='guest'
 }else if(action==='issue'&&phase==='form'&&!person.issued){
  person.name=draft.name.trim();person.year=draft.year;draft=null
  person.issued=true;phase='idle';active=compact()?'guest':'staff'
 }else if(action==='scan'&&person.issued){
  phase='scanning';active='staff'
  timer=setTimeout(()=>{
   if(!host.isConnected)return
   phase=person.first?'repeat':'verify'
   render(true)
  },matchMedia('(prefers-reduced-motion: reduce)').matches?0:950)
 }else if(action==='confirm'&&phase==='verify'&&person.issued&&!person.first){
  // One handoff per invitation. Returning guests never write this field.
  person.first=evening?'19:06':'16:08'
  phase='done';active='staff'
 }else if(action==='evening'&&!evening&&phase!=='verify'){
  evening=true;phase='idle';proof='';active='guest'
 }else if((action==='live'||action==='snapshot')&&returning(person)&&!person.returned){
  proof=action;phase='proof';active='staff'
 }else if(action==='admit'&&phase==='proof'&&returning(person)&&!person.returned){
  person.returned=true;phase='admitted';active='staff'
 }else if(action==='cancel'){
  phase='idle';proof='';active=person.issued?'staff':'guest'
 }
}
const returning=p=>evening&&p.first==='16:08'
function guide(p){
 if(phase==='form')return t('Confirm the sample registration to get a ticket with a QR code.','确认示例报名信息，生成带二维码的电子票。')
 if(!p.issued)return t('Claim a ticket as a guest, then scan it as a volunteer.','先在观众端领票，再到工作人员端模拟扫码。')
 if(phase==='scanning')return t('Reading the sample QR code…','正在模拟识别电子票二维码…')
 if(phase==='verify')return t('The invitation is valid. Confirm the handoff to update both screens.','票有效。请工作人员确认签到和发放，两端的状态会同步更新。')
 if(phase==='proof')return t('Check the sign-in time on the pass and let the guest through.','核对凭证上的签到时间，直接放行，不再登记或发礼。')
 if(phase!=='repeat'&&returning(p)&&!p.returned)return t('The show is starting. Present a checked-in pass or a screenshot.','演出换了场地。出示庙会签到后的票面或截图即可入场。')
 if(phase==='repeat')return t('A second scan leaves attendance and gifts unchanged.','这张票已核销，重复扫码不会增加到场人数或发放数量。')
 if(!p.first)return t('Use the staff scanner. The camera is simulated.','点击工作人员端的「模拟扫码」，无需开启摄像头。')
 if(!evening)return t('Try scanning again, or move to the evening show with the same ticket.','可以再扫一次试试，也可以带着这张票转到下半场。')
 return t('Check the counts below. Switch guests to try another arrival.','看下方统计。你还可以换一位观众，体验另一种入场情况。')
}
function roleBar(role,p){
 const staff=role==='staff'
 const label=staff?t('Staff','工作人员'):t('Guest','观众')
 const status=staff?t('Check-in desk','签到台'):guestName(p)
 return '<div class="role"><h2 id="'+role+'-title">'+icon(role)+label+'</h2><span>'+status+'</span></div>'
}
function camera(p){
 const busy=phase==='scanning'
 return '<div class="lens '+(busy?'scanning':'')+'"><div class="aim"><i></i><i></i><i></i><i></i>'+
 (busy?qr()+'<b></b>':icon('camera'))+'</div><span>'+
 (busy?t('Scanning…','识别中…'):p.issued?t('Ticket ready','观众已出示电子票'):t('Waiting for a ticket','等待观众领票'))+'</span></div>'
}
function staffView(p){
 let body='',actions=''
 if(!p.issued||phase==='scanning'||phase==='idle'&&!p.first){
  body=camera(p)
  actions='<button class="primary" data-act="scan" '+(!p.issued||phase==='scanning'?'disabled':'')+'>'+icon('staff')+t('Simulate scan','模拟扫码')+'</button>'
 }else{
  const repeat=phase==='repeat', verify=phase==='verify', checking=phase==='proof'
  const heading=repeat?t('Already redeemed','该票已核销'):verify?t('Valid ticket','电子票有效'):
   checking?t('Check the pass','核对签到凭证'):p.returned?t('Admitted to the show','下半场已放行'):
   returning(p)?t('Returning guest','上半场已签到'):t('Check-in complete','签到成功')
  const desc=repeat?t('Raffle ticket and gift already issued. Do not issue again.','已领取抽奖券和中秋礼品，请勿重复发放。'):
   verify?t('One raffle ticket and one festival gift are available.','本次可发放一张抽奖券和一份中秋礼品。'):
   checking?(proof==='live'?t('Live pass','实时票面'):t('Screenshot','票面截图'))+t(' · Admit without a new gift.',' · 凭已签到记录放行，不重复发礼。'):
   p.returned?t('Same guest. Attendance and gift totals are unchanged.','同一位观众转场，实际到场人数和礼品数量不变。'):
   returning(p)?t('Ask to see the checked-in pass or screenshot.','请观众出示已签到页面或截图。'):t('Raffle ticket and festival gift issued.','抽奖券和中秋礼品已发放。')
  body='<div class="result '+(repeat?'warn':verify||checking?'pending':'')+'"><div class="seal">'+icon(repeat?'reset':checking||verify?'ticket':'ok')+'</div><h3>'+heading+'</h3><p>'+desc+'</p><div class="identity">'+guestName(p)+' · '+code()+(p.first?'<br>'+t('First check-in','首次签到')+' '+p.first:'')+'</div></div>'
  if(verify)actions=btn('confirm',t('Confirm check-in & handoff','确认签到并发放抽奖券和礼品'))+btn('cancel',t('Cancel','取消'),'plain')
  else if(checking)actions=btn('admit',t('Admit to the show','确认放行'))+btn('cancel',t('Cancel','取消'),'plain')
  else {
   if(!evening)actions=btn('evening',t('Move to the evening show →','转场至演出环节 →'))
   else if(returning(p)&&!p.returned)actions=btn('guest',t('Show pass as guest →','去观众端出示凭证 →'),'plain switch-side')
   else actions=btn('change',t('Switch guest','换一位观众'))
   actions+=btn('scan',icon('staff')+t('Scan again','再次扫码'),'plain')
  }
 }
 return roleBar('staff',p)+'<div class="body">'+body+'<div class="actions">'+actions+'</div></div>'
}
function guestView(p){
 let body
 if(phase==='form'){
  const field=(title,control)=>'<label class="field"><span>'+title+'</span>'+control+'</label>'
  body='<div class="body"><form class="form" autocomplete="off"><h3>'+t('Registration','填写报名信息')+'</h3><p>'+t('Use the sample details or edit them to try claiming a ticket.','可以直接用示例信息领票，也可以换个名字试试。')+'</p>'+
   field(t('Name','姓名'),'<input id="guestName" required maxlength="36" pattern=".*\\S.*" autocomplete="off">')+
   field(t('Year','年级'),'<select id="guestYear">'+years.map((y,i)=>'<option value="'+i+'">'+t(...y)+'</option>').join('')+'</select>')+
   field(t('Email','邮箱'),'<input id="guestMail" type="email" required maxlength="100" autocomplete="off">')+
   '<div class="actions"><button type="submit" class="primary">'+t('Confirm & get QR code','确认领取二维码')+'</button>'+btn('cancel',t('Back','返回'),'plain')+'</div></form></div>'
 }else if(!p.issued){
  body='<div class="poster"><div class="eyebrow">PENN STATE UCSA</div><h3>'+t('2026 Mid-Autumn<br>Festival Gala','2026 中秋晚会')+'</h3>'+
   '<p>'+t('October 2, 2026','2026 年 10 月 2 日')+'</p><div class="venues"><span>16:00</span>'+t('Fair · HUB Lobby','庙会 · HUB 大厅')+'<span>19:00</span>'+t('Show · Freeman Hall','演出 · Freeman Hall')+'</div>'+
   btn('start',icon('ticket')+t('Claim a ticket','领取电子票'),'gold')+'</div>'
 }else{
  const showProof=returning(p)&&!p.returned
  const state=p.first?t('Checked in','已签到')+' · '+p.first:t('Valid · Awaiting check-in','已领票 · 待签到')
  const status=p.first?t('Raffle ticket & gift collected','抽奖券与中秋礼品已领取'):t('Present this code at check-in','到场后请向工作人员出示此码')
  const controls=phase==='proof'?(proof==='snapshot'?t('Screenshot presented','已出示票面截图'):t('Live pass presented','已出示实时票面')):showProof?btn('live',t('Show live pass','出示实时票面'))+btn('snapshot',t('Use screenshot','出示截图'),'plain'):
    p.returned?t('Enjoy the show!','祝观演愉快！'):p.first?t('Keep this pass for re-entry.','转场时可以出示本页或截图。'):'<span class="desktop">'+t('Ready for the staff scanner','等待工作人员扫码')+'</span>'+btn('staff',t('Go to staff scanner →','去工作人员端扫码 →'),'primary switch-side')
  const screenshot=phase==='proof'&&proof==='snapshot'
  body='<div class="body"><div class="stub '+(p.first?'used':'')+(screenshot?' copy':'')+'"><div class="stub-title">'+(screenshot?t('Saved screenshot · Oct 2','票面截图 · 10 月 2 日'):t('Mid-Autumn Festival · Oct 2','中秋晚会 · 10 月 2 日'))+'</div>'+
    '<div class="stamp">'+icon(p.first?'ok':'ticket')+state+'</div>'+qr()+'<code>'+code()+'</code><p>'+status+'</p></div><div class="actions">'+controls+'</div></div>'
 }
 return roleBar('guest',p)+body
}
function render(focus=false){
 const p=records[index], busy=phase==='scanning'
 el('reset').innerHTML=icon('reset')+t('Start over','重新体验')
 host.classList.toggle('dark',root.classList.contains('dark'))
 if(standalone){
  const page=id=>document.getElementById(id)
  page('back').textContent=t('← Case study','← 项目介绍')
  page('locale').textContent=t('中文','EN')
  page('title').textContent=t('Mid-Autumn check-in','中秋晚会签到')
  page('label').textContent=t('UCSA  /  Interactive demo','UCSA  /  双屏演示')
  page('read').textContent=t('How I redesigned check-in →','查看签到流程改进 →')
  document.title=page('title').textContent+' · UCSA'
 }
 el('session').innerHTML=icon('time')+(evening?t('19:00 · Show · Freeman Hall','19:00 · 演出环节 · Freeman Hall'):t('16:00 · Fair · HUB Lobby','16:00 · 庙会环节 · HUB 大厅'))
 el('guide').textContent=guide(p)
 el('tabs').innerHTML=['guest','staff'].map(k=>btn(k,k==='staff'?t('Staff','工作人员'):t('Guest','观众'),k===active?'chosen':'')).join('')
 for(const tab of el('tabs').querySelectorAll('button'))tab.setAttribute('aria-pressed',String(tab.dataset.act===active))
 el('staff').innerHTML=staffView(p)
 el('guest').innerHTML=guestView(p)
 if(phase==='form'){
  const form=panel.querySelector('form')
  el('guestName').value=draft.name
  el('guestYear').value=draft.year
  el('guestMail').value=draft.mail
  form.oninput=()=>{
   draft.name=el('guestName').value
   draft.year=Number(el('guestYear').value)
   draft.mail=el('guestMail').value
  }
  form.onsubmit=event=>{
   event.preventDefault()
   form.oninput()
   handleAction('issue')
  }
 }
 for(const k of ['guest','staff'])el(k).classList.toggle('active',k===active)
 const stat=(title,n)=>'<div><dt>'+title+'</dt><dd>'+n+'</dd></div>'
 const count=fn=>records.filter(fn).length
 const checked=count(r=>r.first)
 el('ledger').innerHTML='<dl>'+stat(t('Tickets claimed','领票人数'),count(r=>r.issued))+stat(t('Unique arrivals','实际到场'),checked)+stat(t('Raffle tickets','已发抽奖券'),checked)+stat(t('Gifts issued','已发礼品'),checked)+stat(t('Show admissions','下半场入场'),count(r=>r.returned||r.first==='19:06'))+'</dl>'+
 (busy||phase==='verify'||phase==='proof'||phase==='form'||(evening&&p.first&&(!returning(p)||p.returned)&&(!compact()||active==='staff'))?'':btn('change',t('Switch to ','切换至 ')+guestName(records[1-index])+' ⇄','plain'))
 el('note').textContent=t('Try scanning a ticket without turning on your camera. No real contact details needed.','模拟扫码，无需开启摄像头，也不用填写真实联系方式。')
 if(focus&&!busy){
  const button=phase==='form'&&active==='guest'?el('guestName'):panel.querySelector('.active button.primary:not(:disabled),.active button.gold')
  if(button)button.focus({preventScroll:true})
 }
}
panel.addEventListener('click',event=>{
 const button=event.target.closest('button')
 if(!button||button.disabled||button.type==='submit'&&button.closest('form'))return
 handleAction(button.id||button.dataset.act,button)
})
function handleAction(action,button){
 transition(action)
 render(action!=='reset')
 if(action==='staff'||action==='guest'){
  const tab=el('tabs').querySelector('[aria-pressed="true"]')
  if(button.closest('#tabs'))tab?.focus({preventScroll:true})
 }
 if(compact()&&el('guide').getBoundingClientRect().top<(document.querySelector('.site-header')?.offsetHeight||0))
  el('guide').scrollIntoView({block:'start'})
}
reset()
render()
return render
}
const ticketHost=document.getElementById('ticket-flow')
if(ticketHost){
 const root=document.documentElement
 try{root.lang=localStorage.getItem('daniel.language')==='zh-Hans'?'zh-Hans':'en'}catch{}
 const update=mountTicketDemo(ticketHost)
 document.getElementById('locale').onclick=()=>{
  root.lang=root.lang==='en'?'zh-Hans':'en'
  try{localStorage.setItem('daniel.language',root.lang)}catch{}
  update()
 }
}
