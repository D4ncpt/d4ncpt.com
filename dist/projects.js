// Each entry has a stable route. The descriptions distinguish personal work from team conclusions.
const cases = [
{
 id:"ma",filters:"finance research modeling slides chart demo",tag:"M&A",kind:["Course project · FIN 405","课程项目 · FIN 405"],title:["TE Connectivity × Littelfuse", "TE Connectivity × Littelfuse 模拟并购"],
 summary:["I led a three-person valuation team in a simulated acquisition. We forecast Littelfuse’s cash flows, checked our estimates against similar deals and tested how much TE could justify paying.", "在模拟收购中，我带领三人小组预测 Littelfuse 的现金流，参照同行和历史交易核对估值，再测算不同融资条件下 TE 能承受的报价。"],
 scope:["Course project · FIN 405 · Jan–May 2026","课程项目 · FIN 405 · 2026 年 1–5 月"],
 story:[
 ["Our FIN 405 team spent a semester evaluating a hypothetical acquisition of Littelfuse by TE Connectivity. I led the three-person valuation team. Our first question was what Littelfuse would be worth on its own.", "在 FIN 405 课程里，我们用一个学期模拟了 TE Connectivity 收购 Littelfuse 的过程。我带领三人估值小组，先估算如果交易没有发生，Littelfuse 独立经营值多少钱。"],
 ["I projected free cash flow and discounted it at the weighted average cost of capital. I then built an adjusted present value model to separate the value of operations from the effects of financing. We compared the results with trading multiples for similar companies and prices paid in past acquisitions.", "我先预测自由现金流，用加权平均资本成本折现（DCF）。接着，我搭建调整现值模型（APV），把经营价值和融资带来的影响分开看。我们再对照可比公司的交易倍数和同类收购的成交价格，核对估值区间。"],
 ["I tested different financing terms and acquisition premiums. The harder question was which benefits would last long enough to justify the price.","我调整过融资条件和收购溢价。真正难判断的是，两家公司合并能带来哪些收益，这些收益又能持续多久。"]
 ],source:["FIN 405 · Group 17, final presentation, spring 2026. Classroom proposal only.","FIN 405 第 17 组期末汇报，2026 年春季。课程模拟交易。"]
},
{
 id:"events",filters:"technology leadership software operations demo",tag:"UCSA",kind:["Ticketing · Interactive demo","票务系统 · 双屏演示"],title:["UCSA Mid-Autumn ticketing and check-in", "UCSA 中秋晚会领票与签到"],
 summary:["I built a QR ticket that worked at both venues. Guests checked in once and kept the same pass for the show. Check-in took about 10–15 minutes, down from the 30–40 we used to set aside.", "庙会和演出分在两个场地，观众只需签到一次。我把领票、入场和礼品领取记录放在同一张电子票上，签到从以往预留的 30–40 分钟缩短到约 10–15 分钟。"],
 scope:["Product design, development and on-site coordination · October 2026", "产品设计、开发与现场统筹 · 2026 年 10 月"],
 story:[
 ["I didn’t appreciate how much work went into checking people in until I worked the desk myself. At our Mid-Autumn Festival, the fair and the performances take place in different venues. In the past, four or five of us worked a single check-in desk. We checked each booking and typed names into Apple Notes. When the crowd moved to the second venue, we had to look up those names and check the bookings all over again. In the rush, it was easy to hand someone a second raffle ticket.", "在签到台站过才知道，签个到能有多繁琐。中秋晚会的庙会和演出在两个不同的场地。以前，一个签到台需要四五个人，逐一核对购票记录，再把名字记进苹果备忘录。从庙会环节转场到演出环节，工作人员又得搜一遍名字、核对一次购票记录。人一多，很难看出谁已经领过抽奖券。"],
 ["I sketched out what each person would need from the same ticket. Could guests find their code while walking up to the door? Could a volunteer scan it with one hand while handing out gifts with the other? After the event, could our team tell how many people had actually come? I also thought about where a sponsor’s logo could go without getting in the way of the code.", "设计这张票时，我把自己换到几个不同的位置上。观众走到门口，能一眼找到二维码吗？志愿者一只手要发礼品，另一只手拿手机能完成核销吗？散场后，负责统计的部长能分清多少人领了票、多少人真的来了吗？我还会考虑，赞助商的标志放在哪里，既看得见，又不影响扫码？"],
 ["At the second door, volunteers only needed to know who had checked in and what they had collected. For the 2026 festival, I used AI to help build a system that put both answers on the ticket.", "到了第二个场地，工作人员其实只需要确认两件事。这个人签过到吗？抽奖券和礼品领过了吗？筹备 2026 年中秋晚会时，我借助 AI 开发了这套票务系统，让工作人员在同一张电子票上就能看到首次签到时间和领取记录。"],
 ["Guests registered in advance and received a QR code. That gave us a headcount for ordering gifts. At the fair, volunteers scanned the code with a phone and confirmed the handoff. At the show, guests could walk in with the updated pass or a screenshot. A repeat scan showed the original check-in time. Guests arriving for the first time could still collect their raffle ticket and gift.", "观众提前登记领票，拿到专属二维码，我们也能据此估算礼品数量。庙会签到时，工作人员用手机扫码，确认发放后，观众的票面同步更新。转场时，出示已签到的页面或截图就能入场。再扫一次也能看到首次签到时间，避免重复发放。只来参加演出的观众则照常扫码、领取抽奖券和礼品。"],
 ["We used to set aside 30–40 minutes for check-in. That day we finished in about 10–15. Afterwards, I could compare registrations with actual attendance and see how many people came to the show without counting returning guests twice.", "以往我们要预留 30–40 分钟签到，这次大约 10–15 分钟就完成了。过去散场后，大家只能凭印象估算人数。现在我能对照领票人数和实际到场人数，单独查看演出入场人数，也不会把转场的同学算成两位观众。"]
 ]
},
{
 id:"aviation",tag:"Aviation",filters:"finance modeling internship",kind:["Aircraft leasing · Beijing","飞机租赁 · 北京"],title:["Cinda Financial Leasing","信达金融租赁"],
 scope:["Aviation Division · Summer internship · Jun–Aug 2026","航空业务部 · 暑期实习 · 2026 年 6–8 月"],
 summary:["I compared projected returns on a ten-year aircraft lease with and without a tax rebate.", "我参与更新十年期飞机租赁模型，对比有无退税时的项目回报。"],
 story:[
 ["At Cinda’s aviation division, I worked with my mentor to update a ten-year aircraft lease model. I mapped rental income and loan repayments to their payment dates, then compared IRR and ROE with and without the tax rebate.", "在信达金融租赁航空业务部，我跟随导师更新了十年期飞机租赁模型，按收付日期测算租金收入和贷款偿付，并比较有无退税时的内部收益率（IRR）与净资产收益率（ROE）。"],
 ["I reviewed lessee credit and asset information to support the team’s risk assessment. I compiled pricing and terms for 17 aircraft and engine transactions in Excel. While preparing a 40-page lease file, I spotted two pages that still used an earlier valuation and updated both.", "我结合承租人的信用状况和租赁资产资料，协助团队判断交易风险。我还用 Excel 整理了 17 笔飞机及发动机交易的定价、日期和条款。汇编一份 40 页的租赁材料时，我发现其中两页仍采用旧估值，随后更新了这两页。"]
 ]
},
{
 id:"bonds",tag:"Bonds",filters:"finance writing data internship",kind:["Bond review · Wuhan","债券内核 · 武汉"],title:["Tianfeng Securities","天风证券"],
 scope:["Investment Banking Internal Review · Summer internship · Jul–Aug 2024","投行内核部 · 暑期实习 · 2024 年 7–8 月"],
 summary:["I reviewed issuer credit risk and indexed bond-related cases from over 1,300 regulatory notices.", "我分析发债企业的信用风险，从 1,300 多条监管公告中筛选债券相关案例并建立索引。"],
 story:[
 ["One of my first assignments was to check whether the rules in a departmental reference document had changed. I spent three or four days going through the original notices and handed back an updated copy. That was how I learned to find my way around regulatory websites.","刚到投行内核部，带教交给我一份部门常用的法规材料，让我看看哪些规定有了变化。我花了三四天，逐条找回原始公告，交回一版更新稿。后来再上证监会的网站找资料，我就知道从哪里查起了。"],
 ["I screened more than 1,300 penalty announcements in Excel and indexed dozens of cases relevant to bonds. A reviewer could then refer to a short list of cases during compliance checks.","我用 Excel 筛查了 1,300 多条监管处罚公告，把其中与债券相关的数十个案例单独编入索引，供团队在合规审核时查阅。"],
 ["For an agricultural issuer, I compared leverage and debt service capacity with peers. For an energy issuer, I read operating disclosures alongside regulatory filings and wrote a memo on compliance and downside risks.","审核一家农业企业时，我把它的杠杆水平和偿债能力与同行对照。为另一家能源企业写风险备忘录时，我结合经营披露和监管文件，整理合规问题与可能影响经营的风险。"]
 ]
},
{
 id:"hotel",filters:"research data chart demo",tag:"Hotel",kind:["Tableau · MIS 301","Tableau · MIS 301"],title:["Hotel bookings in Tableau","用 Tableau 分析酒店预订"],
 summary:["I used Tableau to compare booking channels, cancellations and length of stay at city and resort hotels.", "我用 Tableau 把城市酒店和度假酒店的客群构成放在一起，再对照取消率和预订时长，看看订单量能告诉我们多少。"],
 scope:["Team 14 · Hotel bookings analysis","第 14 组 · 酒店预订分析"],
 story:[
 ["In our MIS 301 project, I wanted to know whether more bookings meant more nights occupied. In Tableau, I put the two hotel types side by side and used the same colors for the same market segments. Each label shows a booking count.", "做 MIS 301 小组项目时，我想弄清楚，订单多的酒店，最后住进来的人也更多吗？我在 Tableau 里把城市酒店和度假酒店并排放在一张工作表上。两边用同一种颜色表示同一类客群，标签标出各自的订单数。"],
 ["We then compared cancellation rates and the number of nights booked. City hotel guests booked 3.05 nights on average, compared with 4.32 at resorts. City hotels also had a higher cancellation rate, 26.88% versus 18.08%.", "接着我们按酒店类型比较取消率和平均预订晚数。城市酒店每单平均订 3.05 晚，度假酒店是 4.32 晚。城市酒店的取消率也更高，分别是 26.88% 和 18.08%。"],
 ["A reservation count alone can’t tell a manager how many rooms to staff for. We also looked at when guests booked and which channels they used, so we could compare similar reservations.", "如果要拿这些数据排班，我还得知道客人提前多久订房、通过什么渠道预订。我们又按这两个维度拆开订单，比较预订条件相近的客人。"]
 ],source:["MIS 301 team presentation and Tableau workbook · Figures refer to the class dataset.","MIS 301 团队演示与 Tableau 工作簿 · 数字仅代表课程数据集。"]
},
{
 id:"isea",filters:"leadership operations demo website checklist",tag:"ISEA",kind:["ISEA · Recruiting","ISEA · 招聘活动"],title:["ISEA virtual career fair", "「云帆职海」北美线上秋招"],
 summary:["I turned an earlier proposal into a two-day virtual fair. My team worked with 60 employers to arrange 200 interviews.", "我从上一年留下的方案出发，带队筹办两天的线上秋招，对接 60 家企业，协调 200 场面试。"],
 scope:["ISEA · Project lead · October 2026", "ISEA · 项目负责人 · 2026 年 10 月"],
 story:[
 ["ISEA led the October 21–22 fair with UCSA as a co-host. I led the project team at ISEA. I started with an earlier proposal and worked backwards from the interviews to map out what employers, candidates and volunteers would each need.", "10 月 21 日至 22 日，ISEA 牵头、UCSA 参与主办和执行了这场面向北美高校学生和应届毕业生的线上招聘会。我在 ISEA 带队筹办，接手时只有上一年的初稿。我从面试当天往回推，梳理企业、学生和志愿者分别需要在什么时候拿到哪些信息。"],
 ["When two employers advertised the same role, a job title alone left us guessing. I gave every opening a code that paired the employer with the position. Students copied their ranked codes into the form by October 19, and staff could match each choice to the right interview without emailing students for clarification.","两家公司都招分析师时，报名表上只写「分析师」，工作人员就得回头问学生想去哪家。我把公司编号和岗位序号合成一个代码。10 月 19 日报名截止前，学生在网站上排好志愿，复制编号填表。工作人员拿着同一份清单就能查到对应的公司、岗位和志愿顺序，直接安排面试。"],
 ["On October 20, students received their matches by email. Employer presentations ran from 8 to 9 p.m. Eastern on October 21, followed by interviews until 11. On October 22, interviews ran from 8 to 11 p.m.","10 月 20 日，同学通过邮件收到匹配结果。美东时间 21 日晚 8 点至 9 点是企业宣讲，接着面试到 11 点。22 日晚 8 点至 11 点全部用于面试。"],
 ["I designed and filled out the four schedules myself. Each employer stayed in one Zoom room. Student liaisons sent reminders 15 and 5 minutes ahead, then waited for the employer team to confirm that the interviewer was in the room. I staggered the closing reminders so a volunteer covering several rooms could reach each one in time.", "四张表从设计到排期都由我独立完成。每家企业固定在一间 Zoom 分组会议室，学生按场次轮换。学生对接组提前 15 分钟和 5 分钟提醒同学，等企业对接组确认面试官到位后再带人进房。一个工作人员要照看几间房时，我把临近结束的提醒错开到不同分钟，让他能逐间通知。"],
 ["Across both days, our team coordinated 200 interviews with 60 employers. The schedule above covers the second evening only.", "两天里，团队与 60 家企业协调了 200 场面试。上面展示的是第二晚的现场排期。"]
 ],source:["ISEA · October 2026. Registration has closed.","ISEA · 2026 年 10 月，活动已结束。"]
},
{
 id:"schedule",tag:"ISEA",filters:"leadership operations technology data checklist demo",kind:["ISEA · Live operations","ISEA · 面试现场"],title:["Four-way interview schedule","面试四方协作表"],
 summary:["I scheduled 53 interviews in 15 Zoom rooms for the second evening. Switch roles to see who needed to be where, down to the minute.","第二晚，15 间 Zoom 会议室要安排 53 场面试。我独立编排了四方协作表，学生、企业和两组工作人员都能查到自己下一分钟该去哪儿。"],
 scope:["ISEA · Schedule design and coordination · Oct 22, 2026","ISEA · 独立设计与排期 · 2026 年 10 月 22 日"],
 story:[
 ["An 8 p.m. interview starts at four different times. The student needs a reminder, the interviewer needs the right room, and two liaisons need to know when to let the student in.","同样是晚上八点的面试，四方开始忙的时间却不一样。学生要提前收到提醒，企业要进对房间，学生对接组还得等企业对接组确认面试官到场，才能把同学送进去。"],
 ["I kept each employer in one room and scheduled the students around them. Where one volunteer covered several rooms, I staggered the wrap-up reminders by a few minutes. That volunteer could actually make each stop.","我给每家企业固定一个房间，学生按自己的场次轮换。有的志愿者要同时照看几间房，我把每场快结束时的提醒错开几分钟，让他来得及一间间去通知。"]
 ]
},
{
 id:"shortlist",filters:"technology leadership software checklist demo",tag:"ISEA",kind:["ISEA · Website","ISEA · 网站"],title:["Job search and interview preferences","秋招岗位检索与志愿排序"],
 summary:["I built a way to compare openings, save jobs and copy ranked job codes into an application form.", "我把查找企业、比较岗位、收藏和排序放在同一页，让同学按志愿顺序复制岗位编号去填表。"],
 scope:["ISEA · Design and development · October 2026","ISEA · 设计与开发 · 2026 年 10 月"],
 story:[
 ["When our team at ISEA coordinated 200 interviews, one question on the application form kept coming up. How should students tell us which job they wanted? A single employer could list 30 openings. If a student wrote only “analyst,” we had to ask which company. If they gave us just the company, we had to ask which role. Even complete answers were hard to sort when some started with the job title and others with the employer.","在 ISEA 带队协调 200 场面试时，我才发现，报名表上「意向岗位」这几个字，能让排期的同学多花多少时间。一家企业可能一次开放二三十个岗位。有人只填「分析师」，我们得追问是哪家公司。有人只填公司名，又得问具体想去哪一个岗位。即使两项都写了，有人把公司放在前面，有人先写岗位，汇总时还得逐条拆开。"],
 ["I assigned each employer a code and numbered its openings. In this example, E001-01 and E002-01 are both analyst roles at similarly named AI companies. E001-02 is a different job at the first company.","我给企业编了号，再给它的岗位排顺序。拿上面的例子来说，Mira AI 和 Miro AI 只差一个字母，也都招分析师。E001-01 和 E002-01 能区分这两份工作，而 E001-02 指向第一家公司的另一个岗位。"],
 ["Students ranked up to five preferred roles and five backups, with a limit of two per employer across both lists. They copied both lists into the form at once. Staff could look up the same codes, group applicants by employer and keep each student’s ranking intact.","同学可以分别排出最多五个首选和五个备选，同一家公司合计最多选两个岗位。排好后一次复制到信息收集表。工作人员拿到编号就能对照同一份岗位清单，按企业分组安排面试，同时保留每个人的志愿顺序，省去了来回确认公司和岗位的步骤。"]
 ]
},
{
 id:"portal",filters:"leadership technology software website",tag:"UCSA",kind:["UCSA · Website","UCSA · 网站"],title:["UCSA’s bilingual website","UCSA 中英双语官网"],
 summary:["I built UCSA’s bilingual website so students could browse events and open a page for each one, even after registration closed.", "我为 UCSA 搭了中英双语官网。同学可以从首页找到近期活动，也能点进往届活动，翻到当时的节目单、场地和参加方式。"],
 scope:["UCSA · Design and development · 2026","UCSA · 设计与开发 · 2026 年"],
 story:[
 ["We used to announce our events on WeChat. It worked well for reaching people that week. Looking up a performance from last semester meant scrolling back through months of posts.", "以前办活动，我们会在微信公众号上发推文。刚发出来时大家都看得到，可要找上学期中秋晚会的节目单，就得记得推文叫什么，或者翻好几个月的历史消息。"],
 ["I built a bilingual home for UCSA with a page for every event. We can still share the link on WeChat. When the next event takes over the homepage, the old link still works and the page moves into the archive.", "于是我给学联做了一个中英双语官网，每场活动都有自己的页面。公众号照常发，推文里可以直接附上活动链接。首页换上新活动以后，旧链接仍然有效，从官网的往期活动里也能找到。"],
 ["For Mid-Autumn, I split the page by venue. Students could look up the booths in the HUB lobby in the afternoon, then check the program at Freeman Hall that evening.", "比如中秋这场，下午在 HUB 大厅逛庙会，晚上要转去 Freeman Hall 看演出。我把两个场地的安排分开写，下午能查摊位和玩法，晚上打开同一个链接就能看节目单。"]
 ]
},
{
 id:"health",filters:"research strategy writing report",tag:"CTP",kind:["Strategy · CTP","战略 · CTP"],title:["Digital health strategy","医院数字化转型"],
 summary:["I proposed a three-stage rollout for telehealth and clinical decision support in a hospital case study.", "我为医院案例设计了分三个阶段推行远程医疗和临床决策支持工具的方案。"],
 scope:["Consultant Training Program · Individual case report","咨询师训练计划 · 个人案例报告"],
 story:[
 ["The hospital in this case wanted to extend telehealth and integrate decision support into its electronic records. The first decision was where to start without disrupting a full day of appointments.","案例中的医院计划扩大远程医疗服务，并在电子病历中整合决策支持工具。第一步是选出试点，让门诊能照常接诊。"],
 ["In a twelve-page report, I proposed a department pilot, a wider rollout across the hospital and later coordination with insurers. Each stage addressed a different question, from whether clinicians would use the tools to whether the economics worked at scale.","在这份 12 页的报告里，我建议先在一个科室试用，再推广到全院，最后对接保险机构。每个阶段都要回答一个问题，从医生能否把工具融入日常操作，到大规模应用后医院能否承担成本。"],
 ["I grouped the risks into patient privacy, clinical adoption, financing and compliance. That made it possible to discuss a pause at any stage without abandoning the entire plan.","我把风险分成患者隐私、医护采纳、资金和合规四类。这样，某个环节遇到问题时，团队可以先暂缓下一阶段，保留已验证的部分。"]
 ],source:["CTP · Individual strategy report, 12 pages.","CTP · 个人战略分析报告，共 12 页。"]
},
{
 id:"ops",filters:"technology software leadership checklist demo",tag:"OPS",kind:["Prototype · Staffing","原型 · 人员协作"],title:["UCSA OPS","UCSA OPS"],
 summary:["A prototype that gives volunteers their current station and shift checklist in one view.", "我为志愿者设计的排班原型，将最新岗位和当班任务放在同一页。"],
 scope:["Volunteer shift checklist · Prototype","志愿者交接清单 · 交互原型"],
 story:[
 ["An assignment might be in a group message from yesterday, with a change of venue buried in a later reply. A volunteer arriving at the event needs the latest assignment and the remaining tasks in one place.","昨天的群消息里有岗位表，后面某条回复又更新了场地。志愿者到了现场，只想知道自己现在该去哪里，还有什么事没做。"],
 ["I put the assigned station at the top of the screen. Underneath, volunteers can check off each task and see what’s left before handing over to the next shift.","我把当班岗位放在最上面，下面列出要做的事。志愿者每做完一项就打个勾，交班时一眼就能看出还剩什么。"]
 ]
},
{
 id:"market",filters:"strategy technology data production",tag:"Switchx3",kind:["Venture · Singapore","创业 · 新加坡"],title:["Switchx3 campus marketplace", "Switchx3 校园二手交易平台"],
 summary:["I co-founded a secondhand marketplace at my high school in Singapore. We used student feedback and sales data to improve listings and pricing. Monthly sales exceeded S$2,000.", "我和同学在新加坡创办了校园二手交易平台。我们根据交易数据和学生反馈调整上架流程与定价方式，月成交额超过 2,000 新元。"],
 scope:["High school · Singapore · 2020–2023", "高中 · 新加坡 · 2020–2023 年"],
 story:[
 ["At school in Singapore, I co-founded Switchx3, a marketplace for students to buy and sell secondhand items on campus. My work covered the steps a seller took to list something and how buyers found it.","在新加坡读高中时，我和同学一起创办了 Switchx3，让学生在校园内交易二手物品。我参与设计了卖家发布商品和买家寻找商品的流程。"],
 ["We used transaction records and feedback to improve pricing and listing. Monthly gross merchandise value reached more than S$2,000. That figure measures the value traded between students, before any platform revenue.","我们结合交易记录和反馈调整定价与上架流程。平台月成交总额超过 2,000 新元，这个数字统计的是学生之间的交易金额。"]
 ]
},
{
 id:"studios",tag:"Live",filters:"leadership media production demo",kind:["Broadcasting · Singapore","校园直播 · 新加坡"],title:["Stamford Studios","Stamford Studios 校园直播"],
 scope:["Stamford American International School · Student leader","新加坡斯坦福美国国际学校 · 学生负责人"],
 summary:["I led our school broadcast team. We took a camera into the cafeteria for interviews, then cut to those clips during the morning bulletin.", "我带队做高中部早间直播。我们扛着相机去食堂找同学采访，剪好以后，第二天在各班点名时播给大家看。"],
 story:[
 ["I joined Stamford Studios as a crew member and later led the student team behind the High School Bulletin at Stamford American International School in Singapore.", "在新加坡斯坦福美国国际学校，我从 Stamford Studios 的普通成员做起，后来担任学生负责人，带队制作高中部新闻节目 High School Bulletin。"],
 ["We gathered announcements from teachers and clubs, filmed student interviews and streamed the bulletin to homerooms via OBS and YouTube. I also worked with the student council’s media team on event filming, editing and equipment planning.", "早上八点半，同学们在班里点名，我们在准备开播。前一天晚上，我们就得把老师和社团交来的通知、校园新闻和采访片段排好顺序。直播时，我们用 OBS 切换画面，通过 YouTube 播到各个教室。我也和学生会媒体部合作拍摄活动、剪辑宣传片，并整理器材采购需求。"]
 ]
},
{
 id:"finals",tag:"Stage",filters:"leadership operations production",kind:["Live events · Penn State","活动现场 · Penn State"],title:["CUSA singing competition", "CUSA 好声音决赛"],
 scope:["CUSA · Event-day volunteer","CUSA · 决赛现场协助"],
 summary:["I went to help friends at the final. At the check-in desk, we had two websites, a voting code that kept changing and only so many phones.", "决赛那天，我本来只是去给朋友搭把手。到了签到台才发现，买票一个网站，投票另一个网站，还有一个隔一会儿就变的验证码。"],
 story:[
 ["I hadn’t seen the plan before I got to the theater, so I asked the team to walk me through check-in. To vote, guests needed a code that kept changing. We were also using the same phones to show people how to get to the ticketing and voting sites.", "前期策划我没参与。到了剧院，我先请朋友带我走了一遍签到流程。观众要买票、注册投票账号，还得找工作人员拿一个会刷新的验证码。工作人员刚把购票链接翻出来，下一位又要看验证码。"],
 ["I asked the theater if we could use their printer. We put a copy of both QR codes at each end of the table, leaving the phones free for the changing code. When the line grew, we checked live payment records instead of typing long order IDs into the ticketing site.", "我问剧院能不能借用一下打印机。把两个网站的二维码在签到桌两头各贴一份，手机就只用来显示动态码了。后来排队的人多起来，我们让观众打开支付记录，当面核对，不用再往后台敲一长串订单号。"],
 ["While we had the printer, I asked what we’d be handing the winners. The prizes were still in the mail. With the team’s go-ahead, I put the product photos on three certificates. At least the winners would have something to hold up for the photo.", "趁着能打印，我又问了一句，待会儿颁奖，拿什么给前三名？奖品还在路上。跟主办方商量后，我拿下单时的商品图做了三张奖状。这样合影的时候，大家手里也有东西可举。"],
 ["We still owed a sponsor a video slot. The judges needed a few minutes to count votes after the last song, so I wrote a short introduction for the host and arranged playback with the theater. When the video ended, we went straight to the results.", "赞助商还有一段视频没放。我看了眼流程，最后一首歌唱完，评委正好需要几分钟统分。我给主持人写了几句串词，跟剧院确认好播放时间。短片放完，接着就能揭晓名次。"]
 ]
},
{
 id:"coins",tag:"Coins",filters:"writing slides",kind:["Financial education · Lesson design","金融教育 · 课程设计"],title:["100 Tianfeng coins","100 枚天风币"],
 scope:["Tianfeng Securities · Financial literacy lesson","天风证券 · 橙才计划金融启蒙课件"],
 summary:["I designed a budgeting exercise for children using 100 tokens and 15 spending decisions. The planned workshop was canceled.", "我设计了一份儿童预算课件，学生用 100 枚天风币完成 15 轮消费选择。原定的授课行程后来取消。"],
 story:[
 ["I designed a budgeting lesson for children during my internship at Tianfeng Securities. Before seeing the shopping list, each child would choose one thing they really wanted. They could take all 100 coins up front or keep 50 aside until the halfway break.","在天风证券实习时，我为小朋友设计了一堂预算课。还没看到购物清单，每个人先选一样自己最喜欢的东西。100 枚天风币可以一次拿完，也可以先拿 50 枚，剩下的等中场再领。"],
 ["Ice cream came first. Over 15 rounds, children would decide whether to buy each item, with no going back. By the time a required textbook appeared, the coins they’d spent on earlier choices mattered.","第一轮是冰淇淋。接下来一共 15 轮，每轮都得选买还是不买，决定了就不能反悔。等到学校指定的课本出现时，前面那些零零碎碎的花销就有了分量。"],
 ["In the worked example, Xiaoming spent 71 coins. He got all five essentials and still scored a bonus for the ice cream he’d picked as his favorite. I wanted the class to see that a good budget could make room for a treat they cared about.","课件里的小明花了 71 枚，买齐五样必需品，还因为买到了事先选好的冰淇淋拿到了额外加分。我想让小朋友看到，预算安排得好，照样有钱留给自己真正喜欢的东西。"]
 ],source:["I completed the 31-slide lesson. The planned visit was canceled, so I didn’t teach it in person.","31 页课件已完成。原定的支教行程取消，课程未现场开讲。"]
}
];

const organizations={
 ucsa:{
  name:['United Chinese Student Association at Penn State','宾州州立大学中国学联联盟'],
  role:['President and Head of Outreach','主席兼外联负责人'],
  intro:[
   ['I joined the Chinese Student Association at Penn State Harrisburg as a freshman. I started on the events team, became vice chair and then chair. When we wanted to put on events beyond our own campus, our Harrisburg team reached out to students at Abington, York and other campuses. Together we formed UCSA.','大一时，我加入了 Penn State Harrisburg 校区的中国学生会（CSA），从活动部成员做起，先后担任副部长和部长。为了让不同校区的同学能一起办活动，我们从 Harrisburg 牵头，联系了 Abington、York 等校区的学生组织，共同组建了 UCSA。'],
   ['We later brought UCSA to University Park, where CUSA and CSSA were already active. As our events grew, UCSA became one of the largest Chinese student organizations at Penn State. As president, I coordinate the teams behind each event. I also turned our plans and check-in sheets into reusable templates in a shared Google Drive so the next team could pick up where we left off.','后来，我们把 UCSA 带到 University Park 主校区。当时，CUSA、CSSA 和 UCSA 都在主校区办活动。随着我们承办的活动越来越多、规模越来越大，UCSA 逐渐成为宾州州立大学规模最大的中国学生社团之一。现在我担任主席，负责跨部门协调和现场统筹。我也把历次活动方案和签到表整理成模板，放进共享 Google Drive，方便下一届接手。'],
   ['I built relationships with more than 20 student organizations and approached over 20 potential sponsors. Together we secured more than $20,000 in funding and venue support.','我负责联系校外学联和论坛组织，与 20 多个学生组织建立了合作关系。我也向 20 多家潜在赞助方介绍过我们的活动，和团队一起争取到超过 2 万美元的资金及场地支持。']
  ],
  collaborations:[
   ['North American student welcome conference','北美新生起航大会','We helped organize a summer welcome event for more than 500 participants.','我们参与筹备了这场暑期迎新活动，超过 500 人参加。'],
   ['North American Leaders’ Night','北美领航者之夜','We worked with other student groups to plan an evening cruise.','我们与其他学生组织共同筹备了这场游轮交流活动。'],
   ['2026 New York China–U.S. Summit','2026 纽约中美峰会','We helped organize the summit at NYU and sent a student delegation.','我们参与筹备了在纽约大学举行的峰会，并组织学生代表团赴会。','https://ucsa-events.vercel.app/events/nyu-summit-2026'],
   ['ISEA virtual career fair','「云帆职海」北美线上秋招','UCSA co-hosted the fair. I led the project team at ISEA, coordinating 200 interviews with 60 employers.','UCSA 参与主办和执行。我在牵头方 ISEA 带队，与 60 家企业协调了 200 场面试。','#work/isea']
  ],ids:['portal','events','ops']
 },
 isea:{
  name:['ISEA · Career development for international students in North America','北美留学生发展联合会'],
  role:['Deputy Director, Venture & Career Development','创投与发展部副部长'],
  intro:[
   ['ISEA is a nonprofit that connects international students at North American universities with employers. Its virtual career fair lets students across campuses explore openings and interview without traveling.','ISEA 是面向北美高校留学生的非营利组织。通过线上招聘会，不同学校的学生可以集中了解招聘企业和岗位，直接参加远程面试。'],
   ['As deputy director, I led the 2026 fall fair. I coordinated employer outreach and interview scheduling with my team and built the website students used to choose roles.','我担任创投与发展部副部长，负责 2026 年「云帆职海」线上秋招。我带队推进企业对接、志愿收集和面试排期，也开发了学生查岗位、排志愿的网站。']
  ],ids:['isea','shortlist','schedule']
 }
}
const externalPages={
 ucsa:['https://ucsa-events.vercel.app/','UCSA website','UCSA 官网'],
 events:['https://ucsa-events.vercel.app/events/mid-autumn-2026','Mid-Autumn archive','中秋活动回顾'],
 isea:['https://isea-careerfair-roan.vercel.app/','Career fair archive','秋招网站存档']
}
