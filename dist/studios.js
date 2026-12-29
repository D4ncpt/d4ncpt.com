// Illustrative broadcast graphics only. No stream, camera, recording or external media.
function studioFrame(scene){
 const graphics=[
  '<path d="M0 60L302 0 109 180H0Z" fill="#392b63"/><path d="M246 0h74v180H111Z" fill="#7364ac"/><circle cx="244" cy="73" r="45" fill="none" stroke="#d4c3f9" stroke-width="13"/><path d="M199 77h15l7-10 9 23 13-49 11 62 10-32 6 6h19" fill="none" stroke="#eee4ff" stroke-width="3"/><text x="19" y="68" font-size="25">High School</text><text x="18" y="97" font-size="29" font-weight="700">Bulletin</text>',
  '<path d="M0 0h320v180H0z" fill="#347071"/><path d="M0 0h320v87H0z" fill="#a6d3c7"/><path d="M0 12h320M0 75h320M32 0v88m60 0V0m64 0v88m60 0V0m60 0v88" stroke="#61978c" stroke-width="6"/><path d="M0 123L320 96v16L0 139z" fill="#efba82"/><g transform="rotate(-28 165 91)"><rect x="152" y="66" width="25" height="109" fill="#202439" rx="6"/><rect x="139" y="62" width="51" height="34" fill="#665294" rx="4"/><text x="164" y="83" text-anchor="middle" font-size="12">STUDIO</text><rect x="143" y="18" width="43" height="50" rx="20" fill="#24273b"/><path d="M152 32h25m-29 8h33m-33 8h33" stroke="#787991" stroke-width="2"/></g>',
  '<path d="M0 0h320v180H0z" fill="#253854"/><circle cx="291" cy="126" r="95" fill="#36597b"/><circle cx="295" cy="143" r="62" fill="#5a8394"/><text x="22" y="67" font-size="22">Have a good day,</text><text x="21" y="97" font-weight="700" font-size="27">Stamford!</text>'
 ]
 return '<svg viewBox="0 0 320 180" aria-hidden="true" fill="white" font-family="system-ui,sans-serif"><rect width="320" height="180" fill="#28213f"/>'+graphics[scene]+'<rect y="141" width="320" height="39" fill="#181628" opacity=".94"/><rect y="141" width="6" height="39" fill="#b6edcf"/><text x="18" y="165" font-size="11" font-weight="600" letter-spacing="1">'+['MORNING BULLETIN','CAFETERIA INTERVIEWS','END OF BROADCAST'][scene]+'</text></svg>'
}
function mountStudio(box){
 let live=0,next=1
 const names=[['Opening','开场'],['Cafeteria interviews','食堂采访'],['Sign-off','片尾']]
 function render(){
  const monitor=(i,onAir)=>'<div><b>'+ (onAir?dual('On air','正在播出'):dual('Preview','预览'))+'</b>'+studioFrame(i)+'</div>'
  box.innerHTML='<small>'+dual('Simulated control room','模拟导播台')+'</small><p>'+dual('The opening is on air. Cue the cafeteria interviews on the left, then cut to them. The classrooms see only the program on the right.','左边准备下一段，右边是各班正在看的画面。试试把食堂采访切进直播，再接上片尾。')+'</p>'+
   '<div class="studio-pair">'+monitor(next,false)+monitor(live,true)+'</div><div class="studio-controls">'+
   names.map((name,i)=>'<button type="button" data-cue="'+i+'" aria-pressed="'+(i===next)+'">'+dual(...name)+'</button>').join('')+
   '<button type="button" data-cut '+(next===live?'disabled':'')+'>'+dual('Cut to air →','切到直播 →')+'</button></div><div role="status">'+dual('On air · ','正在播出 · ')+dual(...names[live])+'</div>'
 }
 box.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  const cut=b.hasAttribute('data-cut')
  if(cut){live=next;next=(live+1)%names.length}
  else next=Number(b.dataset.cue)
  render()
  box.querySelector(cut?'[data-cut]':'[aria-pressed=true]').focus({preventScroll:true})
 }
 render()
 return render
}
