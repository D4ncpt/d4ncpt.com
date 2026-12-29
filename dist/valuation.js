// Course presentation, slide 6. The price markers use the original classroom assumptions.
const valuationRanges = [
 ['APV · 16–20× EBITDA','APV · 16–20× EBITDA',302.11,364.91],
 ['WACC · 16–20× EBITDA','WACC · 16–20× EBITDA',302.42,367.87],
 ['52-week range','52 周股价',150.07,391.68],
 ['Comparables','可比估值',278,504.26],
 ['WACC · 2.5–3.5% growth','WACC · 增长率 2.5–3.5%',141.53,156.15],
 ['APV · 2.5–3.5% growth','APV · 增长率 2.5–3.5%',146.86,161.17]
]
function valuationChart(){
 const pos=x=>(x-100)/450*100
 const bars=valuationRanges.map(([en,cn,lo,hi],i)=>
  '<div class="valuation-row"><div>'+dual(en,cn)+'</div><svg viewBox="0 0 450 24" preserveAspectRatio="none" aria-hidden="true">'+
  '<rect x="'+(lo-100)+'" width="'+(hi-lo)+'" y="6" height="12" rx="3" fill="'+(i<2?'#7552bf':i<4?'#568980':'#a7a6bd')+'"/>'+
  '<path d="M285.95 0V24" stroke="#615b72" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M325 0V24" stroke="#c85833" stroke-width="2"/></svg>'+
  '<span>$'+lo.toFixed(2)+' – '+hi.toFixed(2)+'</span></div>').join('')
 return '<div class="valuation"><div class="valuation-top"><strong>Littelfuse</strong>'+dual('USD / share','美元 / 股')+'</div>'+
 '<div class="valuation-legend"><span>'+dual('Apr 15 close','4 月 15 日股价')+' $385.95</span><b>'+dual('Offer','模拟报价')+' $425</b></div>'+bars+
 '<div class="valuation-axis"><svg viewBox="0 0 450 20" aria-hidden="true">'+[100,200,300,400,500].map(v=>'<text x="'+pos(v)*4.5+'" y="16" fill="#655d75" font-size="16">'+v+'</text>').join('')+'</svg></div></div>'
}

// Illustrative reconstruction of the classroom team's slide 5 (USD millions).
// Keep its simplified convention, which does not provide a net debt bridge.
function mountSynergy(box){
 box.innerHTML='<label for="synergy-share">'+dual('How much of the projected benefit materializes?','预计协同收益能兑现多少？')+' <b></b></label>'+
  '<input id="synergy-share" type="range" min="0" max="100" step="1" value="100">'+
  '<output for="synergy-share"></output><small>'+dual('Illustration using the class slide’s simplified calculation. Add realized synergies to the standalone value and tax shield, then divide by shares.','按课堂演示的简化口径，把独立经营价值、税盾和兑现的协同收益相加，再除以股数。这里只改变协同收益的兑现比例。')+'</small>'
 const slider=box.querySelector('input')
 function update(){
  const rate=Number(slider.value)
  const price=(8736+201+2239*rate/100)/25.16
  const gap=price-425
  box.querySelector('b').textContent=rate+'%'
  box.querySelector('output').textContent=label('Modeled ceiling ','模型上限为每股 ')+ '$'+price.toFixed(2)+
   label(' · $','，比模拟报价 ')+(zh()?(gap>=0?'高 $':'低 $'):'')+Math.abs(gap).toFixed(2)+
   label(gap>=0?' above the $425 offer':' below the $425 offer','。')
 }
 slider.oninput=update
 update()
 return update
}
