// 22 Oct 2026, on-site revision. Times are minutes after midnight ET.
// All identifiers are replaced. No source text, names, Zoom IDs or private notes.
const fairInterviews = [
 // Start, end, student, room, student liaison, employer liaison, contact, verify, admit interviewer, wrap reminder, job aliases
 [1200, 1210, 2, 2, 2, 2, 1185, 1193, 1195, 1208, [13]],
 [1200, 1215, 1, 1, 1, 1, 1185, 1193, 1195, 1213, [1]],
 [1205, 1220, 3, 3, 1, 3, 1190, 1198, 1200, 1218, [2]],
 [1210, 1220, 4, 2, 3, 2, 0, 1205, 0, 1218, [13]],
 [1220, 1230, 5, 2, 4, 2, 0, 1215, 0, 1228, [13, 4]],
 [1225, 1240, 6, 4, 4, 1, 1210, 1218, 1220, 1238, [26]],
 [1230, 1240, 1, 2, 1, 2, 0, 1225, 0, 1238, [0]],
 [1240, 1250, 7, 2, 4, 2, 0, 1235, 0, 1248, [8, 16]],
 [1240, 1255, 3, 5, 1, 2, 1225, 1233, 1235, 1253, [3]],
 [1245, 1260, 8, 6, 3, 2, 1230, 1238, 1240, 1258, [15]],
 [1250, 1260, 9, 2, 1, 2, 0, 1245, 0, 1257, [4]],
 [1255, 1270, 10, 5, 1, 2, 0, 1250, 0, 1266, [3, 5]],
 [1255, 1270, 11, 7, 3, 2, 1240, 1248, 1250, 1268, [12]],
 [1260, 1270, 12, 2, 3, 2, 0, 1255, 0, 1267, [4]],
 [1265, 1280, 13, 8, 1, 4, 1250, 1258, 1260, 1278, [6, 7]],
 [1265, 1280, 14, 4, 2, 1, 0, 1260, 0, 1278, [24]],
 [1270, 1280, 3, 2, 1, 2, 0, 1265, 0, 1278, [8]],
 [1270, 1285, 6, 5, 4, 2, 0, 1265, 0, 1283, [29]],
 [1270, 1285, 15, 9, 2, 3, 1255, 1263, 1265, 1283, [25]],
 [1275, 1285, 10, 10, 1, 1, 1260, 1268, 1270, 1283, [9, 10]],
 [1275, 1290, 16, 11, 3, 5, 1260, 1268, 1270, 1288, [14]],
 [1285, 1295, 15, 10, 2, 1, 0, 1280, 0, 1293, [19, 9]],
 [1285, 1300, 6, 12, 4, 5, 1270, 1278, 1280, 1298, [30]],
 [1290, 1300, 11, 2, 3, 2, 0, 1285, 0, 1298, [8, 13, 16]],
 [1290, 1305, 14, 7, 2, 2, 0, 1285, 0, 1303, [12]],
 [1295, 1305, 17, 10, 4, 1, 0, 1290, 0, 1303, [9, 31]],
 [1295, 1310, 8, 11, 3, 5, 0, 1290, 0, 1308, [17]],
 [1295, 1310, 10, 13, 1, 6, 1280, 1288, 1290, 1308, [11]],
 [1300, 1310, 16, 2, 3, 2, 0, 1295, 0, 1308, [16, 18]],
 [1305, 1315, 18, 10, 4, 1, 0, 1300, 0, 1313, [0]],
 [1305, 1320, 15, 4, 2, 1, 0, 1300, 0, 1318, [26]],
 [1305, 1320, 17, 6, 4, 2, 0, 1300, 0, 1318, [15]],
 [1310, 1320, 6, 2, 4, 2, 0, 1305, 0, 1317, [16, 23]],
 [1310, 1325, 13, 7, 1, 2, 0, 1305, 0, 1323, [12]],
 [1315, 1325, 16, 10, 3, 1, 0, 1310, 0, 1323, [19]],
 [1315, 1330, 14, 1, 2, 1, 0, 1310, 0, 1328, [1]],
 [1320, 1330, 7, 14, 4, 4, 1305, 1313, 1315, 1328, [22]],
 [1320, 1330, 10, 2, 1, 2, 0, 1315, 0, 1328, [4, 13]],
 [1325, 1340, 3, 11, 1, 5, 0, 1320, 0, 1338, [14]],
 [1325, 1340, 5, 3, 4, 3, 0, 1320, 0, 1338, [32, 33]],
 [1330, 1340, 15, 2, 2, 2, 0, 1325, 0, 1338, [4]],
 [1330, 1340, 16, 14, 3, 4, 0, 1325, 0, 1338, [20]],
 [1330, 1345, 17, 15, 4, 1, 1315, 1323, 1325, 1343, [34]],
 [1340, 1350, 4, 14, 3, 4, 0, 1335, 0, 1348, [21, 22]],
 [1350, 1360, 2, 14, 2, 4, 0, 1345, 0, 1358, [27]],
 [1350, 1360, 19, 2, 3, 2, 0, 1345, 0, 1358, [4, 23]],
 [1355, 1370, 15, 6, 2, 2, 0, 1350, 0, 1368, [28, 15]],
 [1360, 1370, 18, 2, 4, 2, 0, 1355, 0, 1367, [0]],
 [1360, 1370, 20, 14, 4, 4, 0, 1355, 0, 1368, [27]],
 [1365, 1380, 7, 12, 4, 5, 0, 1360, 0, 1378, [35]],
 [1365, 1380, 14, 13, 2, 6, 0, 1360, 0, 1378, [11]],
 [1370, 1380, 17, 2, 4, 2, 0, 1365, 0, 1378, [4]],
 [1370, 1380, 21, 14, 2, 4, 0, 1365, 0, 1378, [20, 27]]
]
const fairBreaks = [[1, 1215, 1315, 0], [2, 1280, 1290, 1], [2, 1340, 1350, 0], [3, 1220, 1325, 0], [4, 1240, 1265, 0], [4, 1280, 1300, 1], [4, 1300, 1305, 0], [6, 1260, 1280, 0], [6, 1280, 1300, 1], [6, 1300, 1305, 0], [6, 1320, 1355, 0], [7, 1270, 1290, 0], [7, 1305, 1310, 0], [11, 1290, 1295, 0], [11, 1310, 1325, 0], [12, 1300, 1365, 0], [13, 1310, 1365, 0]]

// All views follow the same selected interview. Times stay in ET internally.
function mountSchedule(box){
 const num=n=>String(n).padStart(2,'0')
 let role=0,slot=0,beijing=false
 const people=[
  ['Student','学生'],['Employer','企业'],['Student liaison','学生对接组'],['Employer liaison','企业对接组']
 ]
 const who=(i,id)=>label(...people[i])+' '+num(id)
 const clock=m=>num(Math.floor((m+(beijing?720:0))/60)%24)+':'+num(m%60)
 const span=(a,b)=>clock(a)+'–'+clock(b)
 const room=n=>label('Room ','房间 ')+num(n)
 const station=n=>who(1,n)+' · '+room(n)
 const identity=(r,i)=>r[i+2]
 const jobs=r=>r[10].map(j=>j?'J'+num(j):label('TBC','待确认')).join(' / ')
 const assignments=(i,id)=>fairInterviews.map((r,k)=>({r,k})).filter(({r})=>identity(r,i)===id)
 function actions(r){
  const [start,end,student,company,,,contact,verify,enter,wrap]=r
  const main=label('Zoom lobby','Zoom 主会议')
  const fixed=room(company)
  const guest=who(0,student)
  if(role===0)return [
   [start-5,main,label('Join five minutes early. Set your Zoom name and wait for the host.','提前 5 分钟到场，改好 Zoom 昵称，等工作人员带你进房。')],
   [start,fixed,label('Interview with ','面试企业为 ')+who(1,company)+' · '+label('Job ','岗位 ')+jobs(r)],
   [end,main,label('Leave the breakout room and check your next interview.','离开分组房间，返回主会议，查看下一场安排。')]
  ]
  if(role===1)return [
   ...(enter?[[enter,main,label('Confirm your name with the liaison and enter your assigned room.','向企业对接组确认昵称，进入分配好的固定房间。')]]:[]),
   [start,fixed,label('Interview ','面试 ')+guest+' · '+label('Job ','岗位 ')+jobs(r)],
   [wrap,fixed,label('Expect the liaison’s wrap-up reminder.','工作人员进房提醒，准备结束本场面试。')],
   [end,fixed,nextGuest(r)]
  ]
  if(role===2)return [
   [start-15,guest,label('Send the 15-minute reminder.','发送面试前 15 分钟提醒。')],
   [start-5,main,label('Remind the student to join. Check with the employer liaison that the interviewer is in the room.','提醒学生进入主会议，向企业对接组确认面试官已在房内。')],
   [start,fixed,label('Move the student only once the interviewer is present.','确认面试官到位后，把学生带进企业房间。')],
   [end,main,label('Bring the student back and confirm any follow-up.','接回学生，确认是否需要后续联系。')]
  ]
  return [
   ...(contact?[[contact,who(1,company),label('Contact the interviewer before the first session.','首场前联系面试官，确认能否准时到场。')]]:[]),
   [verify,enter?main:fixed,enter?label('Verify the interviewer’s name and Zoom display name.','核对面试官姓名和 Zoom 昵称。'):label('Check that the interviewer is still in the room.','确认面试官仍在固定房间内。')],
   ...(enter?[[enter,fixed,label('Move the interviewer in and notify the student liaison.','将面试官带入固定房间，通知学生对接组。')]]:[]),
   [start,fixed,label('Expect ','本场学生为 ')+guest],
   [wrap,fixed,label('Enter the room to give a wrap-up reminder.','进房提醒面试即将结束。')],
   [end,fixed,nextGuest(r)]
  ]
 }
 function nextGuest(r){
  const next=fairInterviews.find(x=>x[3]===r[3]&&x[0]>=r[1])
  return next?label('Stay in the room. Next up at ','留在原房间。下一场 ')+clock(next[0])+' · '+who(0,next[2]):label('Last interview for this employer.','这家企业今天的面试已结束。')
 }
 function render(){
  const current=fairInterviews[slot]
  const [start,end,student,company]=current
  const selected=identity(current,role)
  const ids=[...new Set(fairInterviews.map(r=>identity(r,role)))].sort((a,b)=>a-b)
  const choices=assignments(role,selected)
  const rows=choices.map(({r,k})=>({start:r[0],html:'<button type="button" data-slot="'+k+'" aria-pressed="'+(slot===k)+'"><time>'+span(r[0],r[1])+'</time><span>'+
   (role===0?station(r[3]):role===1?who(0,r[2]):who(0,r[2])+' · '+room(r[3]))+'</span></button>'}))
  if(role===1)for(const [id,from,to,intermission] of fairBreaks){
   if(id===company)rows.push({start:from,html:'<div class="pause"><time>'+span(from,to)+'</time>'+label(intermission?'Break':'Changeover',intermission?'中场休息':'休息 / 切换')+'</div>'})
  }
  const times=actions(current).map(([m,place,task])=>'<tr><th scope="row">'+clock(m)+'</th><td>'+place+'</td><td>'+task+'</td></tr>').join('')
  const intro=label('I designed this four-way schedule for the live Zoom interviews. Pick a session, then switch roles to follow the same interview.','这是我为现场调度独立设计、编排的四方表。选一场面试，切换视角，就能看到四方各自的时间和任务。')
  box.innerHTML='<div class="plan-title"><strong>'+label('Interview schedule','四方协作表')+'</strong><span>'+label('Oct 22, 2026 · 53 interviews · 15 Zoom rooms','2026 年 10 月 22 日 · 53 场面试 · 15 个固定房间')+'</span></div><p>'+intro+'</p>'+
   '<div class="plan-tools"><div class="plan-tabs" role="group" aria-label="'+label('View as','切换视角')+'">'+people.map((n,i)=>'<button data-role="'+i+'" aria-pressed="'+(role===i)+'">'+label(...n)+'</button>').join('')+'</div>'+
   '<button class="zone" title="'+label('Switch time zone','切换时区')+'">'+(beijing?label('Oct 23 · Beijing','10 月 23 日 · 北京时间'):label('Oct 22 · ET','10 月 22 日 · 美东时间'))+' ⇄</button></div>'+
   '<div class="plan-grid"><div class="plan-list"><select aria-label="'+label('Choose a schedule','选择排期')+'">'+ids.map(id=>'<option value="'+id+'" '+(id===selected?'selected':'')+'>'+who(role,id)+' · '+assignments(role,id).length+label(' interviews',' 场')+'</option>').join('')+'</select>'+
   '<div class="plan-rows">'+rows.sort((a,b)=>a.start-b.start).map(x=>x.html).join('')+'</div></div>'+
   '<div class="plan-table" aria-live="polite"><strong>'+span(start,end)+' · '+who(0,student)+' · '+station(company)+'</strong><table><thead><tr><th>'+label('Time','时间')+'</th><th>'+label('Where / who','地点或对接人')+'</th><th>'+label('Action','执行事项')+'</th></tr></thead><tbody>'+times+'</tbody></table></div></div>'
  const list=box.querySelector('.plan-rows'),active=list.querySelector('[aria-pressed=true]')
  list.scrollTop=Math.max(0,active.offsetTop-list.clientHeight/2+active.offsetHeight/2)
 }
 box.onchange=e=>{
  if(e.target.matches('select')){
   slot=assignments(role,Number(e.target.value))[0].k
   render()
   box.querySelector('select').focus({preventScroll:true})
  }
 }
 box.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  let selector
  if(b.hasAttribute('data-role')){
   role=Number(b.dataset.role);selector='.plan-tabs [aria-pressed=true]'
  }else if(b.hasAttribute('data-slot')){
   slot=Number(b.dataset.slot);selector='.plan-rows [aria-pressed=true]'
  }else{beijing=!beijing;selector='.zone'}
  render()
  box.querySelector(selector).focus({preventScroll:true})
 }
 render()
 return render
}
