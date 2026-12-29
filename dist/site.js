const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const root=document.documentElement, zh=()=>root.lang==='zh-Hans'
const dual=(en,cn)=>'<span lang="en">'+en+'</span><span lang="zh-Hans">'+cn+'</span>'
const label=(en,cn)=>zh()?cn:en
let view='',cube=null, filter='all', shown=cases
try{
 if(localStorage.getItem('daniel.language')==='zh-Hans')root.lang='zh-Hans'
}catch{}

const workLink=p=>'#work/'+p.id
const findCase=id=>cases.find(p=>p.id===id)
const projectRow=(date,title,href,summary)=>'<article class="project"><div class="byline">'+dual(...date)+'</div><div><h2><a href="'+href+'">'+dual(...title)+' <span aria-hidden="true">→</span></a></h2><p>'+dual(...summary)+'</p></div></article>'
const timeline=[
 [['Senior · 2026–27','大四 · 2026–27'],['ISEA · Virtual career fair','ISEA · 北美线上秋招'],'#org/isea',findCase('isea').summary],
 [['Senior · 2026–27','大四 · 2026–27'],['UCSA · Website and ticketing','UCSA · 官网与中秋票务'],'#org/ucsa',findCase('portal').summary],
 [['Junior · 2025–26<br>FIN 405 course project','大三 · 2025–26<br>FIN 405 课程项目'],'ma'],
 [['Junior · 2025–26<br>Consultant Training Program','大三 · 2025–26<br>咨询师训练计划'],'health'],
 [['Sophomore · 2024–25','大二 · 2024–25'],['From the events team to UCSA','从活动部到跨校区学联'],'#org/ucsa',['As events chair at Harrisburg, I took on planning and on-site coordination. Our team then brought other campuses together to form UCSA.','成为 Harrisburg 活动部部长后，我开始统筹活动策划和现场分工。后来，我们牵头联系其他校区的学生会，一起组建了 UCSA。']],
 [['Freshman · 2023–24','大一 · 2023–24'],'coins'],
 [['High school · Singapore','高中 · 新加坡'],'studios'],
 [['High school · Singapore','高中 · 新加坡'],'market']
]
const selected=timeline.filter(row=>!row[2]).map(row=>findCase(row[1]))
$('#selected').innerHTML=timeline.map(([date,id,href,summary])=>{
 if(href)return projectRow(date,id,href,summary)
 const p=findCase(id)
 return projectRow(date,p.title,workLink(p),p.summary)
}).join('')
const linkOut=key=>{
 const [url,en,cn]=externalPages[key]
 return '<a class="more" href="'+url+'" target="_blank" rel="noopener noreferrer">'+dual(en,cn)+' ↗</a>'
}
const orgFor=id=>Object.keys(organizations).find(k=>organizations[k].ids.includes(id))
function showOrg(key){
 const org=organizations[key]
 const [back,en,cn]=parentLinks[orgOrigin]||[galleryUrl(),'Portfolio','作品集']
 const collaborations=org.collaborations?'<h2>'+dual('Cross-campus events','校际合作')+'</h2><dl class="partners">'+org.collaborations.map(([en,cn,description,detail,url])=>{
  const title=dual(en,cn)
  const link=url?.startsWith('https:')?'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a>':url?'<a href="'+url+'">'+title+' →</a>':title
  return '<div><dt>'+link+'</dt><dd>'+dual(description,detail)+'</dd></div>'
 }).join('')+'</dl>':''
 $('#organization').innerHTML='<article class="read case"><a class="more" href="'+back+'">← '+dual(en,cn)+'</a><h1 class="page-title">'+key.toUpperCase()+'</h1><h3>'+dual(...org.name)+'</h3><small>'+dual(...org.role)+'</small>'+
 org.intro.map(t=>'<p>'+dual(...t)+'</p>').join('')+linkOut(key)+'<h2>'+dual('Projects','项目')+'</h2>'+ '<div class="org-tiles">'+org.ids.map(findCase).map(workRow).join('')+'</div>'+collaborations+'</article>'
}
// The preview server supplies local names. Only list approved public files here.
const publicDocuments=[]
const documents=new Set([...publicDocuments,...(root.dataset.documents||'').split(' ')])
for(const [name,css,text] of [['Daniel-EN.pdf','enfile','English PDF'],['Daniel-ZH.pdf','cnfile','中文 PDF']]){
 if(!documents.has(name))continue
 const link=document.createElement('a')
 link.className='pdf '+css
 link.href=name;link.target='_blank';link.rel='noopener';link.textContent=text+' ↗'
 $('.files').append(link)
 $('.files').hidden=false
}
let refreshDemo
const leadsWithDemo=p=>['events','isea','shortlist','schedule','studios'].includes(p.id)
// Only the sample role codes live here. No applicant data or live submissions.
function mountPreferences(box){
 const roles=[
  ['E001-01','Mira AI','Analyst','分析师'],['E002-01','Miro AI','Analyst','分析师'],
  ['E001-02','Mira AI','Product intern','产品实习生'],['E001-03','Mira AI','Data intern','数据实习生'],
  ['E002-02','Miro AI','Engineer','工程师'],['E003-01','Elm','Analyst','分析师'],
  ['E004-01','Lark','Strategy intern','战略实习生'],['E005-01','Stone','Research','行业研究'],
  ['E006-01','Fern','Designer','设计师'],['E007-01','Bay','Operations','运营'],['E008-01','Echo','Operations','运营']
 ]
 const lists=[['E001-01','E002-01'],[]]
 let round=0,query=''
 const name=([id,firm,en,cn])=>firm+' · '+label(en,cn)
 const heading=i=>i?label('Backup','备选岗位'):label('Preferred','首选岗位')
 const codes=()=>lists.map((list,i)=>heading(i)+label(': ','：')+(list.map((id,k)=>(k+1)+'. '+id).join(label(', ','；'))||label('None','未选择'))).join('\n')
 const role=id=>roles.find(r=>r[0]===id)
 function draw(){
  box.querySelectorAll('[data-op=round]').forEach((b,i)=>b.textContent=heading(i)+' '+lists[i].length+'/5')
  const ranked=lists[round]
  const matches=roles.filter(r=>r.join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const item=r=>'<span><code>'+r[0]+'</code> '+name(r)+'</span>'
  const button=(act,id,mark,title,disabled=false)=>'<button type="button" data-op="'+act+'" data-id="'+id+'" aria-label="'+title+'" title="'+title+'" '+(disabled?'disabled':'')+'>'+mark+'</button>'
  box.querySelector('.openings').innerHTML=matches.map(r=>{
   const added=ranked.includes(r[0])
   return '<li>'+item(r)+button('add',r[0],added?'✓':lists[1-round].includes(r[0])?'⇄':'+',(lists[1-round].includes(r[0])?label('Move here ','移到本组'):label(added?'Added ':'Add ',added?'已添加':'添加'))+name(r),added)+'</li>'
  }).join('')||'<li>'+label('No matches','没有匹配的岗位')+'</li>'
  box.querySelector('.ranked').innerHTML=ranked.map((id,i)=>{
   const r=role(id)
   return '<li><b>'+(i+1)+'</b>'+item(r)+button('up',id,'↑',label('Move up ','上移')+name(r),i===0)+button('down',id,'↓',label('Move down ','下移')+name(r),i===ranked.length-1)+button('remove',id,'×',label('Remove ','移除')+name(r))+'</li>'
  }).join('')||'<li>'+label('Add a role with + to start this round.','点岗位旁的 + 添加本轮志愿。')+'</li>'
  box.querySelector('.codes').textContent=codes()
  box.querySelector('[data-op=copy]').disabled=!lists.some(list=>list.length)
  box.querySelector('.copy-status').textContent=''
  box.querySelector('.copied').textContent=''
 }
 function render(){
  const hint=label('Company, role or code','搜索公司、岗位或编号')
  box.innerHTML='<div class="fair-top"><strong>'+label('Choose interview preferences','选择面试志愿')+'</strong><div>'+[0,1].map(i=>'<button data-op="round" data-id="'+i+'" aria-pressed="'+(round===i)+'">'+heading(i)+' '+lists[i].length+'/5'+'</button>').join('')+'</div></div>'+
   '<small>'+label('Sample roles · Rank up to five per list and two per company overall. ⇄ moves a role between lists.','示例岗位 · 首选、备选各最多 5 个，同一家企业合计最多 2 个。点 ⇄ 可将岗位移到当前组。')+'</small>'+
   '<span role="status" class="copy-status"></span><div class="fair-columns"><div><input type="search" aria-label="'+hint+'" placeholder="'+hint+'"><ul class="openings"></ul></div>'+
   '<div><strong>'+label('My preferences','我的志愿')+'</strong><ol class="ranked"></ol></div></div>'+
   '<div class="fair-copy"><span>'+label('Application codes','填表编号')+'</span> <code class="codes" aria-live="polite"></code><button data-op="copy">'+label('Copy codes','复制编号')+'</button><span class="copied" role="status"></span></div>'
  const input=box.querySelector('input')
  input.value=query
  input.oninput=()=>{query=input.value;draw()}
  draw()
 }
 box.onclick=async e=>{
  const button=e.target.closest('button')
  if(!button||button.disabled)return
  const {op,id}=button.dataset, ranked=lists[round], i=ranked.indexOf(id)
  if(op==='round'){
   round=Number(id);render()
   box.querySelector('[aria-pressed=true]').focus({preventScroll:true})
   return
  }
  if(op==='copy'){
   const status=box.querySelector('.copied')
   try{
    await navigator.clipboard.writeText(codes())
    status.textContent=label('Copied','已复制')
   }catch{status.textContent=label('Select the codes above to copy them manually.','请选择上方的编号手动复制。')}
   return
  }
  if(op==='add'&&i<0){
   const status=box.querySelector('.copy-status')
   if(ranked.length>=5){status.textContent=label('This list is full. Remove a role first.','本组已满 5 个，请先移除一个岗位。');return}
   const other=lists[1-round],from=other.indexOf(id)
   if(from<0&&lists.flat().filter(code=>code.split('-')[0]===id.split('-')[0]).length>=2){
    status.textContent=label('Two roles already selected for this company.','同一家企业最多选择 2 个岗位。');return
   }
   if(from>=0)other.splice(from,1)
   ranked.push(id)
  }
  if(op==='remove'&&i>=0)ranked.splice(i,1)
  const j=i+(op==='up'?-1:1)
  if(['up','down'].includes(op)&&i>=0&&j>=0&&j<ranked.length)
   [ranked[i],ranked[j]]=[ranked[j],ranked[i]]
  draw()
  const target=box.querySelector('button[data-id="'+id+'"][data-op="'+op+'"]:enabled')||box.querySelector('button[data-id="'+id+'"]:enabled')
  target?.focus({preventScroll:true})
 }
 render()
 return render
}
function demo(p){
 const box=$('#demo')
 const btn=(act,en,cn)=>'<button data-action="'+act+'">'+dual(en,cn)+'</button>'

 const note='<h2>'+dual('Try the workflow','试一试')+'</h2><small>'+dual('Sample shift','模拟班次')+'</small>'
 if(p.id==='studios'){
  refreshDemo=mountStudio(box)
 }else if(p.id==='ma'){
  refreshDemo=mountSynergy(box)
 }else if(p.id==='events'){
  refreshDemo=mountTicketDemo(box)
 }else if(p.id==='isea'||p.id==='schedule'){
  refreshDemo=mountSchedule(box)
 }else if(p.id==='shortlist'){
  refreshDemo=mountPreferences(box)
 }else if(p.id==='ops'){
  box.innerHTML=note+'<p>'+dual('East entrance · Evening shift','东门 · 晚班')+'</p>'+[['Test the scanner','测试扫码设备'],['Check the guest list','核对来宾名单'],['Confirm handover','确认交接']].map(v=>'<label><input type="checkbox"> '+dual(...v)+'</label>').join('')+'<output aria-live="polite"></output>'
  const draw=()=>box.querySelector('output').innerHTML=box.querySelectorAll('input:checked').length+' / 3 '+dual('complete','完成')
  box.onchange=draw;draw()
 }else if(p.id==='hotel'){
  box.innerHTML='<h2>'+dual('Explore the class results','切换指标看差异')+'</h2>'+btn('rate','Cancellation rate','取消率')+btn('stay','Length of stay','入住时长')+'<div aria-live="polite"></div>'
  const draw=rate=>{for(const b of box.querySelectorAll('button'))b.setAttribute('aria-pressed',String((b.dataset.action==='rate')===rate));box.querySelector('div').innerHTML=(rate?[26.88,18.08]:[3.05,4.32]).map((v,i)=>'<div class="bar">'+(i?dual('Resort','度假'):dual('City','城市'))+'<meter min="0" max="'+(rate?100:5)+'" value="'+v+'"></meter><span>'+v+(rate?'%':dual(' nights',' 晚'))+'</span></div>').join('')}
  box.querySelectorAll('button').forEach(el=>el.onclick=()=>draw(el.dataset.action==='rate'));draw(true)
 }else box.hidden=true
}
let origin='portfolio',orgOrigin='projects'
const parentLinks={
 about:['#top','About','关于我'],
 resume:['#resume','Résumé','简历'],
 ucsa:['#org/ucsa','UCSA','UCSA'],isea:['#org/isea','ISEA','ISEA'],
 projects:['#projects','Projects','项目']
}
function caseBody(p){
 const excerpt=p.id==='ma'?['FIN405','View team slides 4–6','查看小组演示第 4–6 页']:p.id==='health'?['CTP','Read pages 8–9 of my report','阅读我的报告第 8–9 页']:null
 const file=excerpt&&documents.has(excerpt[0]+'-excerpt.pdf')?'<a class="more" href="'+excerpt[0]+'-excerpt.pdf" target="_blank" rel="noopener">'+dual(excerpt[1],excerpt[2])+' ↗</a>':''
 const references=[p.source&&dual(...p.source),file].filter(Boolean)
 const footer=references.length?'<p class="source">'+references.join('<br>')+'</p>':''
 const key=orgFor(p.id)
 const dest=({portal:'ucsa',events:'events',shortlist:'isea',isea:'isea'})[p.id]
 const links=(key&&origin!==key?'<a class="more" href="#org/'+key+'">'+dual('About ','了解 ')+key.toUpperCase()+'</a>':'')+(dest?linkOut(dest):'')
 const preview=p.id==='portal'?'<a class="archive" href="ucsa-archive.png" target="_blank" rel="noopener"><img src="ucsa-archive.png" width="1280" height="1848" alt="UCSA · 2026 Mid-Autumn Festival"></a>':''
 const launch='<div id="demo" class="'+(p.id==='schedule'?'isea':p.id)+'"></div>'
 const paragraphs=p.story.map(t=>'<p>'+dual(...t)+'</p>')
 if(p.id==='schedule')paragraphs.push('<a class="more" href="#work/isea">'+dual('How the fair worked →','回到云帆职海线上秋招 →')+'</a>')
 if(p.id==='ma'){
  const step=(en,cn)=>'<h2>'+dual(en,cn)+'</h2>'
  return paragraphs[0]+step('Valuing Littelfuse on its own','先看 Littelfuse 独立经营值多少')+paragraphs[1]+valuationChart()+
   '<p>'+dual('Our two exit-multiple models put Littelfuse at roughly $302 to $368 per share. Our team proposed $425. What would TE have to gain from buying the company to justify paying the difference?','按退出倍数估算，两种模型给出的每股价值都在 302 至 368 美元之间。小组提出的模拟报价是 425 美元。站在买方 TE 的角度，多付的这笔钱，收购以后能赚回来吗？')+'</p>'+
   step('Where the savings came from','把协同收益逐项拆开')+paragraphs[2]+
   '<p>'+dual('We modeled cross-selling, purchasing savings, shared overhead and capital spending separately. For example, both companies buy electronic components. Could a larger combined order bring down unit costs? In our model, purchasing accounted for 40% of the annual benefit by 2030.','我们把交叉销售、采购成本、管理费用和资本开支分开估算。比如，两家公司都采购电子元件，合并下单能不能压低单价？在我们对 2030 年的估算里，采购节省占当年协同收益的 40%。')+'</p>'+
   launch+step('Presenting the offer','向买方汇报')+
   '<p>'+dual('Our proposed funding mix was 5% cash, 75% new debt and 20% equity. When we presented to TE’s M&A team, we focused on the assumptions behind the price. Of the $2.239 billion in projected synergy value, $1.657 billion depended on benefits continuing beyond 2030.','我们把现金、新增债务和发行股票的比例分别设为 5%、75% 和 20%。向 TE 并购团队汇报时，我们重点解释了报价中有多少取决于长期假设。预计协同收益的现值为 22.39 亿美元，其中 16.57 亿来自 2030 年之后。')+'</p>'+
   footer
 }
 if(p.id==='hotel')return paragraphs[0]+specimen(p)+launch+paragraphs.slice(1).join('')+footer
 if(p.id==='isea')return specimen(p)+paragraphs.slice(0,3).join('')+'<a class="more" href="#work/shortlist">'+dual('Try the preference list →','试用面试志愿清单 →')+'</a>'+launch+paragraphs.slice(3).join('')+'<div class="exits">'+links+'</div>'+footer
 if(p.id==='shortlist')paragraphs.push('<a class="more" href="#work/schedule">'+dual('See the interview schedule →','查看秋招现场排期 →')+'</a>')
 return (leadsWithDemo(p)?launch:'')+paragraphs.join('')+specimen(p)+(links?'<div class="exits">'+links+'</div>':'')+preview+(leadsWithDemo(p)?'':launch)+footer
}
function showWork(p){
 const [back,en,cn]=parentLinks[origin]||[galleryUrl(),'Portfolio','作品集']
 const group=organizations[origin]?.ids.map(findCase) || (origin==='projects'?selected:origin==='portfolio'?shown:[])
 const matches=group.includes(p)?group:[p]
 const next=matches[(matches.indexOf(p)+1)%matches.length]
 $('#detail').innerHTML='<article class="read case"><a class="more" href="'+back+'">← '+dual(en,cn)+'</a><h1 class="page-title">'+dual(...p.title)+'</h1><small>'+dual(...p.scope)+'</small>'+caseBody(p)+(matches.length>1?'<a class="more" href="'+workLink(next)+'">'+dual('Next','下一篇')+' · '+dual(...next.title)+' →</a>':'')+'</article>'
 demo(p)
}
const cvNav=$('.cv-nav'),cvSections=$$('.cv>section'),cvEntries=$$('.cv-entry')
function setResume(section,part){
 const focused=cvSections.find(el=>el.id==='cv-'+section)
 const prefix=focused?'#resume/'+section:'#resume'
 const key=focused?part:section
 for(const a of cvNav.querySelectorAll('a')){
  if(a.hash===prefix)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 let target
 for(const row of cvEntries){
  const id=row.id.slice(4),open=key===id
  const trigger=row.querySelector('.cv-toggle'),extra=row.querySelector('.cv-extra')
  const base=prefix+'/'
  trigger.setAttribute('aria-expanded',String(open))
  trigger.href=base+(open?'row-':'')+id
  extra.hidden=!open
  extra.replaceChildren()
  if(key==='row-'+id||open)target=row
  if(open){
   const p=findCase(id)
   extra.innerHTML=caseBody(p)+'<a class="more" href="'+base+'row-'+key+'">↑ '+dual('Collapse details','收起详情')+'</a>'
   demo(p)
  }
 }
 return target||focused
}
function releaseSection(){
 if(view!=='resume'||!cvSections.some(el=>location.hash==='#resume/'+el.id.slice(3)))return
 resumeAnchorY=null
 history.replaceState(null,'','#resume')
 for(const row of cvEntries)row.querySelector('.cv-toggle').href='#resume/'+row.id.slice(4)
 cvNav.querySelector('[aria-current]')?.removeAttribute('aria-current')
 cvNav.querySelector('a').setAttribute('aria-current','page')
}
window.addEventListener('wheel',e=>{if(e.deltaY&&!e.ctrlKey)releaseSection()},{passive:true})
window.addEventListener('touchmove',releaseSection,{passive:true})
window.addEventListener('keydown',e=>{
 if(['PageUp','PageDown','Home','End','ArrowDown','ArrowUp',' '].includes(e.key))releaseSection()
})
// Dragging the scrollbar does not send a wheel, touch or keyboard event.
let resumeAnchorY=null
window.addEventListener('scroll',()=>{
 if(resumeAnchorY!==null&&Math.abs(scrollY-resumeAnchorY)>3)releaseSection()
},{passive:true})
const fields={
 all:['All','全部'], finance:['Financial Analysis','金融分析'], technology:['Products','产品开发'],
 leadership:['Student Orgs','学生组织'], research:['Research','研究']
}
const skills={operations:['Event operations','活动执行'],media:['Media','媒体制作'],modeling:['Modeling','金融建模'],software:['Development','开发'],data:['Data analysis','数据分析'],writing:['Writing','写作'],strategy:['Strategy','战略']}
const formats={
 website:['Websites','网站'],report:['Reports','报告'],slides:['Slides','演示文稿'],
 checklist:['Lists & schedules','清单与排期表'],chart:['Charts','数据图表'],demo:['Interactive demos','互动演示'],
 internship:['Internship notes','实习笔记'],production:['Recaps & notes','复盘与手记']
}
const labels={...fields,...skills,...formats}
const galleryUrl=(key=filter)=>'#portfolio'+(key==='all'?'':'/'+key)
const filters=$('#filters')
function controls(){
 const link=([key,t])=>'<a '+(key===filter?'aria-current="true"':'')+' href="'+galleryUrl(key)+'">'+label(...t)+'</a>'
 const menu=(group,title)=>{
  const active=Object.hasOwn(group,filter)
  return '<details class="filter-menu"><summary'+(active?' class="selected"':'')+'>'+label(...title)+(active?' · '+label(...group[filter]):'')+'</summary><div>'+Object.entries(group).map(link).join('')+'</div></details>'
 }
 filters.innerHTML=Object.entries(fields).map(link).join('')+'<div>'+menu(skills,['Skills','技能'])+menu(formats,['Format','形式'])+'</div>'
}
function closeFilters(except){
 for(const menu of filters.querySelectorAll('details[open]')){
  if(menu!==except)menu.open=false
 }
}
document.addEventListener('click',e=>closeFilters(e.target.closest('.filter-menu')))
filters.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  filters.querySelector('details[open] summary')?.focus()
  closeFilters()
 }
})
filters.addEventListener('focusout',e=>{if(e.relatedTarget&&!filters.contains(e.relatedTarget))closeFilters()})

// Show the deliverable itself. Text excerpts stand in for private or unavailable files.
const exhibits={
 isea:['Event website & schedule','活动网站与排期表','images/isea-homepage.jpg'],
 ma:['Valuation ranges','估值区间对比'],
 schedule:['Four-way schedule · Interactive','四方协作表 · 互动演示'],
 events:['Ticketing demo','双端票务演示'],
 health:['Consulting report','咨询报告','images/health.jpg'],
 shortlist:['Ranked list demo','志愿清单演示'],
 hotel:['Tableau chart','Tableau 图表','images/hotel.png'],
 portal:['UCSA website','学联官网','ucsa-archive.png'],
 aviation:['Internship notes','实习笔记'],
 bonds:['Internship notes','实习笔记'],
 ops:['Shift checklist demo','交接清单演示'],
 coins:['Lesson slides','教学课件','images/coins.jpg'],
 market:['Venture retrospective','创业复盘'],
 studios:['Control room simulation','模拟导播台'],
 finals:['Event recap','现场复盘']
}
function exhibitFace(p){
 const src=exhibits[p.id]?.[2]
 if(src)return '<img src="'+src+'" alt="" loading="lazy">'
 const list=(title,rows)=>'<div class="sheet"><strong>'+title+'</strong>'+rows.map(([key,value])=>'<div><b>'+key+'</b>'+value+'</div>').join('')+'</div>'
 if(p.id==='studios')return studioFrame(0)
 if(p.id==='ma')return valuationChart()
 if(p.id==='schedule')return '<div class="sheet plan-face"><strong>ISEA　/　'+dual('Interview schedule','面试四方协作表')+'</strong>'+[
  ['19:45','Student liaison','学生对接组','Notify student','提醒学生'],
  ['19:53','Employer liaison','企业对接组','Check name','核对昵称'],
  ['19:55','Employer','企业','Room 02','进入房间 02'],
  ['20:00','Student','学生','Interview','开始面试']
 ].map(([time,en,cn,act,task])=>'<div><b>'+time+'</b>'+dual(en,cn)+dual(act,task)+'</div>').join('')+'</div>'
 if(p.id==='shortlist')return list(dual('Interview preferences','面试志愿排序'),[
  ['01　E001-01','Mira AI · '+dual('Analyst','分析师')],
  ['02　E002-01','Miro AI · '+dual('Analyst','分析师')],
  ['03　E001-02','Mira AI · '+dual('Product','产品实习生')]])
 if(p.id==='ops')return list(dual('East entrance · Evening shift','东门 · 晚班交接'),[
  ['☑',dual('Test the scanner','测试扫码设备')],['☑',dual('Check the guest list','核对来宾名单')],['☐',dual('Confirm handover','确认交接')]])
 if(p.id==='events')return '<div class="passes"><div>'+dual('Guest','观众')+'<img src="ucsa/sample-1.svg" alt="">UCSA · 2026</div><div>'+dual('Staff','工作人员')+'<b>✓</b>'+dual('Checked in','已核销')+'</div></div>'
 return '<div class="notepage"><b>'+p.tag+'　/　'+dual(...(exhibits[p.id]||p.kind))+'</b><strong>'+dual(...p.title)+'</strong>'+dual(...p.summary)+'</div>'
}
function tile(p){
 return '<a class="tile" href="'+workLink(p)+'"><div class="surface '+p.id+'" aria-hidden="true">'+exhibitFace(p)+'</div><strong>'+dual(...p.title)+'</strong><small>'+dual(...(exhibits[p.id]||p.kind))+'</small><span class="synopsis">'+dual(...p.summary)+'</span></a>'
}
function specimen(p){
 const src=exhibits[p.id]?.[2]
 if(!src||p.id==='portal')return ''
 const fair=p.id==='isea'
 const caption=fair?'<div class="shot-buttons">'+[['Homepage','原站首页'],['Application steps','报名流程']].map((t,i)=>'<button type="button" data-shot="'+i+'" aria-pressed="'+(!i)+'">'+dual(...t)+'</button>').join('')+'</div>':dual(...exhibits[p.id])
 return '<figure class="specimen '+p.id+'"><a href="'+src+'" target="_blank" rel="noopener"><img src="'+src+'" alt="'+(fair?'ISEA':p.tag)+'"></a><figcaption>'+caption+'<a href="'+src+'" target="_blank" rel="noopener">'+dual('Enlarge','放大查看')+' ↗</a></figcaption></figure>'
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-shot]')
 if(!btn)return
 const fig=btn.closest('figure'),process=btn.dataset.shot==='1'
 const url='images/isea-'+(process?'process':'homepage')+'.jpg'
 for(const a of fig.querySelectorAll('a'))a.href=url
 for(const b of fig.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===btn))
 const img=fig.querySelector('img')
 img.src=url
 img.alt='ISEA · '+btn.innerText
})
function workRow(p){
 return '<a class="tile" href="'+workLink(p)+'"><div class="surface '+p.id+'" aria-hidden="true">'+exhibitFace(p)+'</div><strong>'+dual(...p.title)+' <span class="arrow">→</span></strong><div class="summary">'+dual(...p.summary)+'</div></a>'
}
function gallery(){
 const featured={
  leadership:['isea','events','finals','studios'],
  technology:['events','shortlist','portal']
 }
 const order=[...(featured[filter]||[]),...Object.keys(exhibits)]
 shown=cases.filter(p=>filter==='all'||p.filters.split(' ').includes(filter)).sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))
 $('#allwork').innerHTML=shown.map(tile).join('')
}
function activeNav(){
 const current=view==='organization'||(view==='detail'&&Object.hasOwn(organizations,origin))?orgOrigin:view==='detail'?origin:view
 const hash=current==='about'?'#top':'#'+current
 for(const a of $$('.nav-link')){
  const on=a.hash===hash
  a.classList.toggle('active',on)
  if(on)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
}
function refresh(){
 const title=view==='lost'?label('Welcome!','欢迎光临'):$('[data-view] h1 span[lang="'+root.lang+'"]')?.textContent
 const fullName=label('Chun Pak (Daniel) Tsang','曾隽栢（Daniel）')
 document.title=title&&!['welcome','about'].includes(view)?title+' · '+fullName:fullName
 $('#language').setAttribute('aria-label',label('中文','English'))
 hint.placeholder=label('One thing I’d like to see…','我最想看到的是……')
 siteNote.placeholder=label('Hi Daniel, …','Hi Daniel，……')
 themeLabel();contactLabels();refreshDemo?.()
 cvNav.setAttribute('aria-label',label('Résumé sections','简历章节'))
 $('.nav-links').setAttribute('aria-label',label('Navigation','导航'))
 $('.site-logo').title=label('Home','主页')
 $('.site-logo').setAttribute('aria-label',fullName+' · '+$('.site-logo').title)
 if(view==='portfolio')controls()
 activeNav()
 cube?.refresh(view==='welcome')
}
const icon=(body,size=21)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+body+'</svg>'
const themes={
 system:['System','跟随系统',icon('<rect x="2" y="3.5" width="20" height="14" rx="2"/><path d="M12 18v3m-4 0h8"/>')],
 light:['Light','浅色',icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>')],
 dark:['Dark','深色',icon('<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>')]
}
const systemTheme=matchMedia('(prefers-color-scheme: dark)')
let appearance='system'
try{
 const stored=localStorage.getItem('daniel.appearance')
 if(Object.hasOwn(themes,stored))appearance=stored
}catch{}
const themeButton=$('#theme')
const themeOrder=['system','light','dark']
const nextTheme=()=>themeOrder[(themeOrder.indexOf(appearance)+1)%themeOrder.length]
function themeLabel(){
 const current=label(...themes[appearance]),next=label(...themes[nextTheme()])
 themeButton.title=label('Theme · '+current+' → '+next,'外观 · '+current+' → '+next)
 themeButton.setAttribute('aria-label',label('Theme: '+current+'. Switch to '+next,'当前'+current+'，切换至'+next))
}
function applyTheme(){
 root.classList.toggle('dark',appearance==='dark'||(appearance==='system'&&systemTheme.matches))
 themeButton.innerHTML=themes[appearance][2]
 themeLabel();cube?.refresh(view==='welcome');refreshDemo?.()
}
themeButton.onclick=()=>{
 appearance=nextTheme()
 try{localStorage.setItem('daniel.appearance',appearance)}catch{}
 applyTheme()
}
systemTheme.addEventListener?.('change',()=>{if(appearance==='system')applyTheme()})
applyTheme()

const channels=[
 {name:['Email','邮箱'],key:'email',svg:icon('<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>')},
 {name:['LinkedIn','LinkedIn'],key:'linkedin',host:'www.linkedin.com',svg:icon('<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2zM5 9v10h3V9zm1.5-4.8a1.8 1.8 0 1 0 .01 3.6 1.8 1.8 0 0 0-.01-3.6zM10 9v10h3v-5.4c0-2.9 3.1-2.9 3.1-.1V19h3v-6c0-5-4.6-4.8-6.2-2.6V9z"/>')},
 {name:['Instagram','Instagram'],key:'instagram',host:'www.instagram.com',svg:icon('<rect x="2.5" y="2.5" width="19" height="19" rx="5.4"/><circle cx="12" cy="12" r="4.55"/><circle cx="17.85" cy="6.2" r="1.2" fill="currentColor" stroke="none"/>')},
 {name:['WeChat','微信'],key:'wechat',svg:icon('<g stroke="none" fill="currentColor" fill-rule="evenodd"><path d="M8.9 2.9c4.1 0 7.3 2.6 7.8 5.9C12.3 8.4 8.4 11 8.4 15c0 .5.1 1 .2 1.4-1 0-2-.2-3-.6l-3.2 1 .9-2.8A6.1 6.1 0 0 1 1 9.7c0-3.8 3.5-6.8 7.9-6.8Zm-2.8 4a1 1 0 1 0 .01 2 1 1 0 0 0-.01-2Zm5.5 0a1 1 0 1 0 .01 2 1 1 0 0 0-.01-2Z"/><path d="M16.5 9.8c3.6 0 6.5 2.4 6.5 5.4 0 1.5-.7 2.8-2.1 3.9l.7 2.2-2.6-1c-.8.3-1.7.4-2.5.4-3.7 0-6.7-2.4-6.7-5.5s3-5.4 6.7-5.4Zm-2.4 2.9a.9.9 0 1 0 .01 1.8.9.9 0 0 0-.01-1.8Zm4.6 0a.9.9 0 1 0 .01 1.8.9.9 0 0 0-.01-1.8Z"/></g>',24)}
]
const assistant={name:['Qianyu','千玉'],key:'qianyu',svg:channels[0].svg}
const isEmail=c=>c.key==='email'||c===assistant
const card=$('#contact-card')
// Older local previews serve static files only. Keep their optional contact assets out of Git.
const localPreview=location.origin==='http://127.0.0.1:4176' && root.hasAttribute('data-documents')
const hosted = location.hostname === 'd4ncpt.com' || location.hostname === 'www.d4ncpt.com' || location.hostname === 'd4ncpt.vercel.app'
const contactAPI=root.dataset.contactApi || (hosted ? '/api/contact?channel=' : '')
async function contactValue(c){
 let value
 if(contactAPI){
  const res=await fetch(contactAPI+c.key,{method:'POST',headers:{'X-Contact-Request':'1'},mode:'same-origin',cache:'no-store',redirect:'error'})
  if(!res.ok)throw Error('Contact unavailable')
  value=(await res.text()).trim()
 }else if(localPreview){
  const res=await fetch('./local-preview/'+c.key+'.js',{mode:'same-origin',cache:'no-store',redirect:'error'})
  if(!res.ok)throw Error('Local preview unavailable')
  value=atob(await res.json())
 }else if(c.key==='instagram'){
  value='https://www.instagram.com/'+['dan','4am'].join('_')+'/'
 }else throw Error('No channel')
 if(!value||/[\r\n]/.test(value))throw Error('Invalid contact')
 if(isEmail(c)&&!/^[^\s@?:]+@[^\s@?:]+$/.test(value))throw Error('Invalid email')
 if(c.host){
  const link=new URL(value)
  if(link.protocol!=='https:'||link.hostname!==c.host)throw Error('Unexpected destination')
 }
 return value
}
function contactRow(c,compact=false){
 const row=document.createElement('div')
 row.className='channel'
 const email=isEmail(c)
 const action=email?dual('Send email ↗','发邮件 ↗'):dual('Open ↗','打开 ↗')
 const copy=c.host?dual('Copy link','复制链接'):email?dual('Copy email','复制邮箱'):dual('Copy ID','复制微信号')
 row.innerHTML=(compact?'':c.svg+'<strong>'+dual(...c.name)+'</strong>')+
  '<div class="contact-actions">'+(c.host||email?'<button class="open-channel">'+action+'</button>':'')+
  '<button class="copy-channel" aria-live="polite">'+copy+'</button></div><div class="contact-status" role="status" hidden></div>'
 const btn=row.querySelector('.copy-channel'),open=row.querySelector('.open-channel'),notice=row.querySelector('.contact-status')
 let timer
 function reset(){
  clearTimeout(timer)
  btn.innerHTML=copy
  notice.replaceChildren();notice.hidden=true
 }
 function unavailable(){
  notice.hidden=false
  notice.innerHTML=dual('Couldn’t load this contact. Please try again.','暂时无法读取，请重试。')
 }
 if(open)open.onclick=async()=>{
  reset()
  open.disabled=true
  try{
   const value=await contactValue(c)
   location.assign(email?'mailto:'+value:value)
  }catch{unavailable()}
  finally{open.disabled=false}
 }
 btn.onclick=async()=>{
  reset()
  btn.disabled=true
  const pending=contactValue(c)
  try{
   // Start the write during the tap, including on browsers with short activation windows.
   if(navigator.clipboard?.write&&typeof ClipboardItem!=='undefined'){
    const blob=pending.then(value=>new Blob([value],{type:'text/plain'}))
    await navigator.clipboard.write([new ClipboardItem({'text/plain':blob})])
   }else{
    const value=await pending
    await navigator.clipboard.writeText(value)
   }
   btn.innerHTML=dual('Copied','已复制')
   timer=setTimeout(reset,2100)
  }catch{
   try{
    const value=await pending
    if(!row.isConnected||row.closest('[hidden]')||(compact&&!card.open))return
    notice.hidden=false
    notice.innerHTML=dual('Select and copy manually','请手动复制')+'<input readonly>'
    const field=notice.querySelector('input')
    field.value=value;field.setAttribute('aria-label',label(...c.name))
    field.focus();field.select()
    timer=setTimeout(reset,15000)
   }catch{unavailable()}
  }finally{btn.disabled=false}
 }
 return row
}
function openCard(c){
 $('#card-title').innerHTML=c.svg+dual(...c.name)
 $('#card-content').replaceChildren(contactRow(c,true))
 if(c===assistant){
  const row=$('#card-content .channel')
  const link=document.createElement('a')
  link.className='assistant-email'
  link.textContent=label('Loading…','加载中…')
  row.querySelector('.open-channel').replaceWith(link)
  contactValue(c).then(address=>{
   link.textContent=address
   link.href='mailto:'+address
  }).catch(()=>{link.textContent=label('Please try again.','请稍后重试。')})
 }
 if(c.key==='wechat')$('#card-content').insertAdjacentHTML('beforeend','<small>'+dual('Search the copied ID in WeChat to add me.','复制微信号，在微信「添加朋友」里搜索。')+'</small>')
 card.showModal()
}
if(hosted||(contactAPI&&root.hasAttribute('data-assistant'))||(!contactAPI&&localPreview)){
 $('#assistant-contact').hidden=false
 $('#assistant-contact button').onclick=()=>openCard(assistant)
}
const contactChannels=contactAPI||localPreview?channels:channels.filter(c=>c.key==='instagram')
if(contactChannels.length===1){
 $('#resume-network').hidden=true
}else $('#resume-network').onclick=()=>openCard(channels.find(c=>c.key==='linkedin'))
for(const c of contactChannels){
 $('#channels').append(contactRow(c))
 const button=document.createElement('button')
 button.innerHTML=c.svg
 button.setAttribute('aria-haspopup','dialog')
 button.onclick=()=>openCard(c)
 $('.socials').append(button)
}
card.onclose=()=>$('#card-content').replaceChildren()
$('#dismiss').onclick=()=>card.close()
card.onclick=e=>{
 if(e.target!==card)return
 const b=card.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)card.close()
}
function contactLabels(){
 $('#dismiss').setAttribute('aria-label',label('Close','关闭'))
 $$('.socials button').forEach((b,i)=>{
  b.title=label(...contactChannels[i].name)
  b.setAttribute('aria-label',b.title)
 })
}
// Keep the five optional entrances separate from direct links to the site.
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)')
let typingTimer,helloStep=0
function startGreeting(){
 clearTimeout(typingTimer)
 if(view!=='intro')return
 const target=$('#typed-hello')
 const words=['Hello,','你好，']
 let index=zh()?1:0,count=words[index].length,removing=true
 target.textContent=words[index]
 if(lowMotion.matches){
  target.textContent=zh()?'你好，':'Hello,'
  return
 }
 function tick(){
  count+=removing?-1:1
  if(count===0){
   index=1-index
   count=1
   removing=false
  }else if(count===words[index].length)removing=true
  target.textContent=words[index].slice(0,count)
  typingTimer=setTimeout(tick,count===words[index].length?1700:removing?85:150)
 }
 typingTimer=setTimeout(tick,1600)
}
lowMotion.addEventListener?.('change',startGreeting)
function greetFriend(){
 const lines=[
  ['Oh, it’s you.','原来是你。'],
  ['Yes, this is the next page.','没点错，这就是下一页。'],
  ['I can keep this up.','怎么，你也不赶时间？'],
  ['We could’ve just met for coffee.','咱俩要不还是出来喝杯咖啡吧。'],
  ['One more and we’re back where we started.','再点一下，咱俩就重新认识了。']
 ]
 const step=helloStep%lines.length
 // The joke gets two turns before the shortcuts appear.
 $('#friend').classList.toggle('first-hellos',helloStep<2)
 const title=$('#friend h1')
 title.innerHTML=dual('Hello'+', hello'.repeat(step)+'.','你好'.repeat(step+1)+'。')
 $('#friend-line').innerHTML=dual(...lines[step])
 if(!lowMotion.matches)title.animate([{opacity:.2,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260})
}
$('#next-hello').onclick=()=>{helloStep++;greetFriend()}

const hint=$('#hint'),siteNote=$('#site-note')
const hintAPI=root.dataset.hintApi
if(!hintAPI){
 hint.hidden=true
 $('#hr .hint-line').classList.add('offline')
 $('#hr label').parentElement.remove()
 $('#skip-hint').innerHTML=dual('About me →','关于我 →')
 $('#site-feedback').innerHTML='<p>'+dual('Ideas or bugs? <a href="#contact">Let me know.</a>','有建议或发现了 bug？欢迎<a href="#contact">告诉我</a>。')+'</p>'
}
function bindMessage(field,button,status,isInterview){
 if(!hintAPI)return
 function update(){
  const empty=!field.value.trim()
  button.disabled=field.readOnly||empty
  if(isInterview)button.hidden=empty
  status.replaceChildren()
 }
 field.oninput=update
 update()
 button.onclick=async()=>{
  const text=field.value.trim()
  if(field.readOnly||!text)return
  field.readOnly=button.disabled=true
  status.innerHTML=dual('Sending…','发送中…')
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),8000)
  try{
   const message=isInterview?text:'[网站留言] '+text
   const response=await fetch(hintAPI,{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message}),
    mode:'same-origin',credentials:'omit',redirect:'error',signal:controller.signal
   })
   if(response.status===429){
    status.innerHTML=dual('Please wait a minute before trying again.','请稍等一分钟再试。')
    return
   }
   if(![200,201].includes(response.status))throw Error()
   field.value=''
   update()
   if(!isInterview){
    status.innerHTML=dual('Got it. Thanks for writing!','收到啦，谢谢你给我留言！')
   }else if(view==='hr'){
    history.pushState(null,'','#top')
    route()
    $('#about h1').innerHTML=dual('Thanks for the hint!','提示收到了，谢谢您！')
   }
  }catch{
   status.innerHTML=dual('Couldn’t confirm delivery. Please try again.','未能确认送达，请再试一次。')
  }finally{
   clearTimeout(timer)
   field.readOnly=false
   button.disabled=!field.value.trim()
  }
 }
}
bindMessage(hint,$('#send-hint'),$('#hint-status'),true)
bindMessage(siteNote,$('#send-note'),$('#note-status'),false)
function enterView(previous){
 $('.choose-again').hidden=!$('#'+view)?.classList.contains('detour')
 if(previous==='hr'&&view!=='hr'&&!hint.readOnly){
  hint.value=''
  hint.oninput?.()
 }
 if(previous==='colophon'&&view!=='colophon'&&!siteNote.readOnly){
  siteNote.value=''
  siteNote.oninput?.()
 }
 startGreeting()
 if(view==='friend'){helloStep=0;greetFriend()}
 if(view==='about'&&previous==='hr'){
  const title=$('#about h1')
  title.innerHTML=dual('Welcome to my site.','欢迎来到我的主页。')
  if(!lowMotion.matches)title.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:460})
 }else $('#about h1').innerHTML=$('.logo-name').innerHTML
}
function route(){
 const previous=view
 refreshDemo=undefined
 const hash=location.hash
 let [path,key,part]=hash.slice(1).split('/')
 refreshDemo=null
 if(path==='resume'&&['events','isea'].includes(key)){path='org';key=orgFor(key)}
 if(view==='resume'&&path!=='resume')parentLinks.resume[0]=$('.cv-nav [aria-current]')?.hash||'#resume'
 if(card.open)card.close()
 for(const status of $$('#channels .contact-status')){
  status.replaceChildren();status.hidden=true
 }
 const item=path==='work'?cases.find(p=>p.id===key):null
 const org=path==='org'&&Object.hasOwn(organizations,key)?key:null
 if(org&&view!=='organization'&&view!=='detail')orgOrigin=['resume','about','portfolio'].includes(view)?view:'projects'
 if(org&&view==='detail'&&!Object.hasOwn(organizations,origin))orgOrigin=origin
 if(item&&view!=='detail')origin=view==='organization'?$('#organization').dataset.org:Object.hasOwn(parentLinks,view)?view:'portfolio'
 if(item&&Object.hasOwn(organizations,origin)&&!organizations[origin].ids.includes(key)&&!organizations[origin].collaborations?.some(row=>row[4]===workLink(item)))origin='portfolio'
 view=org?'organization':item?'detail':path==='resume'?'resume':path==='index'||path==='portfolio'?'portfolio':
  ({'':'welcome','#welcome':'welcome','#projects':'projects','#story':'about','#intro':'intro','#lost':'lost','#hr':'hr','#friend':'friend','#idle':'idle','#site':'colophon','#contact':'contact'})[hash]||'about'
 if(view==='portfolio'){
  filter=Object.hasOwn(labels,key)?key:'all'
 }
 if(view!=='portfolio'&&!item&&!org){filter='all';shown=cases}
 $('#detail').replaceChildren()
 $('#organization').replaceChildren()
 const cvTarget=setResume(view==='resume'?key:null,part)
 if(org){$('#organization').dataset.org=org;showOrg(org)}
 if(item)showWork(item)
 for(const s of $$('.page-main > section')){
  s.hidden=s.id!==view
  s.toggleAttribute('data-view',!s.hidden)
 }
 enterView(previous)
 if(view==='welcome'&&!cube){
  if(typeof ResizeObserver!=='undefined' && $('#art canvas').getContext('2d'))cube=createCube($('#art'))
  else $('#art').hidden=true
 }

 if(view==='portfolio')gallery()
 const dest=cvTarget||(item&&part==='demo'&&!$('#demo').hidden?$('#demo'):null)
 const focus=(dest?.matches('.cv-entry')&&dest.querySelector('.cv-toggle'))||dest||$('#top')
 if(focus===dest)focus.tabIndex=-1
 focus.focus({preventScroll:true})

 if(dest)dest.scrollIntoView({block:'start'})
 else scrollTo(0,0)
 resumeAnchorY=cvSections.includes(dest)?scrollY:null
 refresh()
}
$('#language').onclick=()=>{
 root.lang=zh()?'en':'zh-Hans'
 try{localStorage.setItem('daniel.language',root.lang)}catch{}
 refresh()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 if(a.hash!==location.hash){
  if(view==='resume'||view==='portfolio')history.replaceState({resumeY:scrollY},'',location.hash)
  history.pushState(null,'',a.hash)
 }
 route()
})
window.addEventListener('hashchange',()=>{
 route()
 if(['resume','portfolio'].includes(view)&&Number.isFinite(history.state?.resumeY))scrollTo(0,history.state.resumeY)
})
route()
