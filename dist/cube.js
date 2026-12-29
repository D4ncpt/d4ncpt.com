// Right-handed coordinates, +Z toward the viewer. Keep the logical pieces on
// integer coordinates so that animation and camera motion cannot alter a solve.
const cubeLimit=5*60*1000
const cubeSession='daniel.cube.v1'
const faceAxes={F:[2,1],R:[0,1],U:[1,1],B:[2,-1],L:[0,-1],D:[1,-1]}
const cubeColors={F:'#a48be8',R:'#69c9b2',U:'#fff9ec',B:'#f4ae70',L:'#77b3f9',D:'#ee7288'}
function newPieces(){
 const pieces=[]
 for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
  if(!(x||y||z))continue
  const pos=[x,y,z]
  const faces=Object.entries(faceAxes).map(([key,[axis,side]])=>{
   const normal=[0,0,0];normal[axis]=side
   return {normal,color:pos[axis]===side?key:null}
  })
  pieces.push({pos,faces})
 }
 return pieces
}
function spin(v,axis,angle){
 const a=(axis+1)%3,b=(axis+2)%3,r=v.slice(),c=Math.cos(angle),s=Math.sin(angle)
 r[a]=v[a]*c-v[b]*s;r[b]=v[b]*c+v[a]*s
 return r
}
function rotation(key,rev){
 const whole=key==='Q'||key==='E'
 const [axis,side]=whole?[1,key==='Q'?1:-1]:faceAxes[key]
 return {whole,axis,side,quarter:(rev?1:-1)*side*Math.PI/2}
}
function turnLayer(pieces,key,reverse=false){
 const {axis,side,whole,quarter:angle}=rotation(key,reverse)
 const quarter=v=>spin(v,axis,angle).map(n=>Math.round(n)||0)
 for(const p of pieces)if(whole||p.pos[axis]===side){
  p.pos=quarter(p.pos)
  for(const f of p.faces)f.normal=quarter(f.normal)
 }
}
function cubeSolved(pieces){
 // A solved puzzle stays solved when its orientation changes.
 const colors=new Map()
 for(const p of pieces)for(const {color,normal} of p.faces){
  if(!color)continue
  const side=normal.join(',')
  if(colors.has(side)&&colors.get(side)!==color)return false
  colors.set(side,color)
 }
 return true
}
function createCube(box){
 const canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d')
 const find=s=>box.querySelector(s)
 const timer=find('.cube-clock'),tools=find('.cube-tools'),msg=find('.cube-message')
 const scramble=find('.shuffle'),reverse=find('.reverse'),reset=find('.cube-reset')
 const help=find('.cube-help'),bulb=help.querySelector('summary')
 const left=find('.spin-left'),right=find('.spin-right')
 const faceKeys=Object.keys(faceAxes)
 const now=()=>performance.timeOrigin+performance.now()
 let sequence=[]
 const ended=()=>state==='done'||state==='timeout'||state==='stopped'
 let yaw=-.64,pitch=.49,pieces=newPieces(),hit=[],drag=null,w=0,h=0
 let visible=true,state='idle',started=0,elapsed=0,moves=0,flipped=false
 let animation=null,frame=0
 const queue=[]
 const moving=()=>!lowMotion.matches
 const rotate=v=>spin(spin(v,1,yaw),0,pitch)
 const eyeDistance=16
 function projector(center,axis,world,unit){
  return (x,y)=>{
   const v=center.slice()
   v[(axis+1)%3]+=x;v[(axis+2)%3]+=y
   const [u,t,z]=world(v),scale=unit*eyeDistance/(eyeDistance-z)
   return [w/2+scale*u,h/2-scale*t]
  }
 }
 // Round in the face plane. Even edge-on, the projected curve and both
 // tangent points stay inside the tile, unlike a fixed screen-space arc.
 function shape(point,r,round=0){
  const path=new Path2D()
  path.moveTo(...point(0,-r))
  const inner=r-round
  for(const [x,y,entryX,entryY,exitX,exitY] of [
   [r,-r,inner,-r,r,-inner],
   [r,r,r,inner,inner,r],
   [-r,r,-inner,r,-r,inner],
   [-r,-r,-r,-inner,-inner,-r]
  ]){
   path.lineTo(...point(entryX,entryY))
   if(round)path.quadraticCurveTo(...point(x,y),...point(exitX,exitY))
  }
  path.closePath()
  return path
 }
 function draw(){
  if(!visible||!w||!h)return
  ctx.clearRect(0,0,w,h)
  hit=[]
  const unit=Math.min(w,h)*.183
  const dark=root.classList.contains('dark')
  const split=animation&&!animation.whole
  // The two solid parts stay on opposite sides of the cut throughout a turn.
  // Paint the far part first, even when individual tile depths interleave.
  let order=[!!animation]
  if(split){
   const outward=[0,0,0]
   outward[animation.axis]=animation.side
   const near=rotate(outward)[2]*eyeDistance>.5
   order=[!near,near]
  }
  ctx.lineJoin='round'
  for(const active of order){
   const world=active?v=>rotate(spin(v,animation.axis,animation.angle)):rotate
   ctx.fillStyle='#231e30';ctx.strokeStyle=dark?'#443951':'#231e30';ctx.lineWidth=unit*.028
   if(split&&active===order[0]){
    const cut=[0,0,0]
    cut[animation.axis]=.5*animation.side
    const cap=shape(projector(cut,animation.axis,world,unit),1.5)
    ctx.fill(cap)
    hit.push({key:null,path:cap})
   }
   const tiles=[]
   for(const p of pieces){
    if(split&&(p.pos[animation.axis]===animation.side)!==active)continue
    for(const f of p.faces){
     if(!f.color)continue
     const normal=world(f.normal)
     // Each exterior face is 1.5 units from the origin, even mid-turn.
     if(normal[2]*eyeDistance<=1.5+1e-7)continue
     const axis=f.normal.findIndex(Boolean)
     const center=p.pos.map((n,i)=>n+.5*f.normal[i])
     const point=projector(center,axis,world,unit)
     const outer=shape(point,.5)
     ctx.stroke(outer);ctx.fill(outer)
     const key=active&&axis!==animation.axis?null:faceKeys.find(k=>f.normal[faceAxes[k][0]]===faceAxes[k][1])
     hit.push({key,path:outer})
     tiles.push({point,normal,outer,key,face:f.color,middle:p.pos.filter(Boolean).length===1})
    }
   }
   for(const {point,normal,outer,key,face,middle} of tiles){
    const path=shape(point,.465,.115),[x,y]=point(0,0)
    ctx.save()
    ctx.clip(outer)
    ctx.fillStyle=cubeColors[face];ctx.fill(path)
    const shade=ctx.createLinearGradient(x,y-unit/2,x,y+unit/2)
    shade.addColorStop(0,'rgba(255,255,255,.17)')
    shade.addColorStop(1,'rgba(27,14,55,'+(.055+Math.max(0,normal[0])*.16)+')')
    ctx.fillStyle=shade;ctx.fill(path)
    ctx.clip(path)
    ctx.lineWidth=1.4;ctx.strokeStyle='#ffffff66';ctx.stroke(path)
    if(key&&middle&&state!=='idle'&&normal[2]>.42){
     ctx.font='600 '+unit*.27+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.fillStyle='#221934bc';ctx.fillText(key,x,y)
    }
    ctx.restore()
   }
  }
 }
 function resize(){
  const dpr=Math.min(devicePixelRatio||1,2.5)
  w=canvas.clientWidth;h=canvas.clientHeight
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  ctx.setTransform(dpr,0,0,dpr,0,0)
  draw()
 }
 function clock(){
  if(state==='running')elapsed=Math.min(cubeLimit,Math.max(0,now()-started))
  const cs=Math.floor(elapsed/10)
  timer.textContent=Math.floor(cs/6000)+':'+String(Math.floor(cs/100)%60).padStart(2,'0')+'.'+String(cs%100).padStart(2,'0')
 }
 function render(){
  tools.hidden=state==='idle'
  find('.cube-faces').hidden=ended()
  timer.hidden=state==='idle'||state==='practice'
  left.hidden=right.hidden=state==='idle'
  scramble.hidden=state==='running'
  reset.hidden=state==='idle'||ended()
  reset.textContent=state==='running'?label('End round','结束本局'):label('Reset','复位')
  for(const [item,name] of [[bulb,label('Cube controls','魔方按键')],[left,label('Rotate cube left 90° (Q)','魔方整体左转 90° (Q)')],[right,label('Rotate cube right 90° (E)','魔方整体右转 90° (E)')]]){
   item.title=name;item.setAttribute('aria-label',name)
  }
  reverse.setAttribute('aria-pressed',String(flipped))
  scramble.textContent=ended()?label('Try again →','再来一局 →'):state==='idle'?label('Scramble & try →','打乱试试 →'):label('Scramble','重新打乱')
  const count=moves+label(' turns',' 步')
  const message=state==='ready'?label('First turn starts the timer · 5 min limit','转动第一面开始计时 · 限时 5 分钟'):
   state==='done'?label('Solved! ','已复原！')+count:
   state==='timeout'?label('Time’s up · ','时间到 · ')+count:
   state==='stopped'?label('Round ended · ','本局已结束 · ')+count:
   state==='running'||state==='practice'?count:''
  if(msg.textContent!==message)msg.textContent=message
  canvas.setAttribute('aria-label',label('3D puzzle. Drag to look around, tap to turn a face.','三阶魔方。拖动查看，点一下转动该面。'))
  clock()
 }
 function schedule(){
  if(!frame&&visible&&(animation||queue.length||state==='running'))frame=requestAnimationFrame(tick)
 }
 function applyMove({key,rev,at}){
  turnLayer(pieces,key,rev)
  sequence.push(rev?key.toLowerCase():key)
  if(key==='Q'||key==='E')return
  moves++
  if(cubeSolved(pieces)){
   if(state==='running'){state='done';elapsed=at-started}
   else state='idle'
   queue.length=0
  }
 }
 // Count a move by its input time, even when its animation crosses the deadline.
 function settle(){
  if(animation){applyMove(animation);animation=null}
  while(queue.length)applyMove(queue.shift())
 }
 function expire(){
  if(state!=='running'||now()-started<cubeLimit)return false
  settle()
  if(state==='running'){state='timeout';elapsed=cubeLimit}
  render();draw()
  return true
 }
 function tick(timestamp){
  frame=0
  if(!visible||expire())return
  if(!animation&&queue.length){
   const move=queue.shift()
   animation={...move,...rotation(move.key,move.rev),time:timestamp,angle:0}
  }
  if(animation){
   const a=animation
   const fraction=moving()?Math.min(1,(timestamp-a.time)/(queue.length?75:a.whole?215:145)):1
   a.angle=a.quarter*(1-(1-fraction)**3)
   if(fraction===1){
    applyMove(a)
    animation=null
    render()
   }
   draw()
  }
  if(state==='running')clock()
  schedule()
 }
 function turn(key,rev=false){
  if(!visible||queue.length>=24||expire())return
  const at=now()
  if(key!=='Q'&&key!=='E'){
   if(ended())return
   if(state==='ready'){state='running';started=at}
   if(state==='idle'){state='practice';moves=0}
  }
  help.open=false
  queue.push({key,rev,at});render();schedule()
 }
 function start(mix){
  queue.length=0;animation=null;pieces=newPieces();moves=elapsed=started=0;flipped=false
  sequence=[];yaw=-.64;pitch=.49
  if(mix){
   let last
   for(let i=0;i<24;i++){
    const options=faceKeys.filter(k=>faceAxes[k][0]!==last)
    const key=options[Math.floor(Math.random()*options.length)]
    last=faceAxes[key][0]
    const rev=Math.random()<.5
    sequence.push(rev?key.toLowerCase():key);turnLayer(pieces,key,rev)
   }
   if(cubeSolved(pieces)){turnLayer(pieces,'U');sequence.push('U')}
  }
  state=mix?'ready':'idle'
  render();draw()
 }
 // One puzzle per tab. A reload resumes the same scramble and original deadline.
 function save(){
  settle();expire()
  try{
   if(state==='idle')sessionStorage.removeItem(cubeSession)
   else sessionStorage.setItem(cubeSession,JSON.stringify({state,started,elapsed,moves,flipped,yaw,pitch,turns:sequence.join('')}))
  }catch{}
 }
 function restore(){
  try{
   const data=JSON.parse(sessionStorage.getItem(cubeSession))
   if(!data||!['ready','running','done','timeout','stopped','practice'].includes(data.state)||
      ![data.started,data.elapsed,data.moves,data.yaw,data.pitch].every(Number.isFinite)||
      typeof data.turns!=='string'||data.turns.length>20000||!/^[urfldbeq]+$/i.test(data.turns))return
   sequence=[...data.turns]
   for(const k of sequence)turnLayer(pieces,k.toUpperCase(),k!==k.toUpperCase())
   ;({state,started,elapsed,moves,flipped,yaw,pitch}=data)
   expire()
  }catch{}
 }
 restore()
 window.addEventListener('pagehide',save)
 window.addEventListener('pageshow',()=>{if(visible){expire();render();draw();schedule()}})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&visible)expire()})
 document.addEventListener('pointerdown',e=>{if(!help.contains(e.target))help.open=false})
 document.addEventListener('keydown',e=>{if(visible&&help.open&&e.key==='Escape'){help.open=false;bulb.focus()}})
 scramble.onclick=()=>start(true)
 reset.onclick=()=>{
  if(expire())return
  if(state!=='running'){start(false);return}
  settle()
  if(state==='running'){clock();state='stopped'}
  render();draw()
 }
 left.onclick=()=>turn('Q')
 right.onclick=()=>turn('E')
 reverse.onclick=()=>{flipped=!flipped;render()}
 find('.cube-faces').onclick=e=>{
  const key=e.target.closest('[data-turn]')?.dataset.turn
  if(key)turn(key,flipped!==e.shiftKey)
 }
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  const r=canvas.getBoundingClientRect(),scale=canvas.width/w
  const key=[...hit].reverse().find(t=>ctx.isPointInPath(t.path,(e.clientX-r.left)*scale,(e.clientY-r.top)*scale))?.key
  drag={x:e.clientX,y:e.clientY,yaw,pitch,key,moved:false}
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&Math.hypot(dx,dy)<5)return
  drag.moved=true
  yaw=drag.yaw+dx*5/w;pitch=Math.max(-1.55,Math.min(1.55,drag.pitch+dy*5/h))
  draw()
 }
 canvas.onpointerup=e=>{
  if(!drag||!e.isPrimary)return
  if(!drag.moved&&drag.key)turn(drag.key,e.shiftKey!==flipped)
  drag=null
 }
 canvas.onlostpointercapture=()=>{drag=null}
 document.addEventListener('keydown',e=>{
  if(!visible||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.target.matches('input,textarea,select,[contenteditable]'))return
  const key=e.key.toUpperCase().replace(/^T$/,'U')
  if(faceKeys.includes(key)){e.preventDefault();if(!e.repeat)turn(key,e.shiftKey);return}
  if(key==='Q'||key==='E'){e.preventDefault();if(!e.repeat)turn(key);return}
  else if(e.target===canvas&&key.startsWith('ARROW')){
   if(key==='ARROWLEFT'||key==='ARROWRIGHT')yaw+=key==='ARROWLEFT'?-.25:.25
   else pitch=Math.max(-1.55,Math.min(1.55,pitch+(key==='ARROWUP'?-.25:.25)))
  }else return
  e.preventDefault();draw()
 })
 new ResizeObserver(resize).observe(canvas)
 return {refresh(active){
  visible=active
  if(visible){expire();render();resize();schedule()}
  else {cancelAnimationFrame(frame);frame=0;drag=null;help.open=false;save()}
 }}
}
