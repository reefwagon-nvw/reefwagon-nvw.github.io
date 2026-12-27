// 原作地址留空时自动隐藏链接。后续填入 https 地址即可。
const projects=[
{type:'视频新闻报道',name:'视频新闻报道',art:1,org:'澎湃新闻 · 美数课',metric:'5 条精选报道 · 数据动画'},
{art:2,type:'实践项目',name:'外宣现场 · 2025三场国际活动',org:'上海市政府新闻办 · 市委外宣办',metric:'新闻中心保障 · 外宾接待',cover:'media.webp',word:'',url:'',story:[
['全球文明对话部长级会议·文明互鉴上海行','参与外宾接待，从机场接送、住宿餐食、参访路线到晚宴座次，逐项核对行程，协调现场衔接。'],
['世界中国学大会','2025 年 10 月，在上海参与大会会务保障。'],
['第八届中国国际进口博览会','2025 年 11 月，在进博会新闻中心参与会期服务保障。实习期间还参与外媒统筹及多国政要接待工作。']],extra:'IMG_4188.webp'},
 {art:3,type:'内容运营',name:'腾讯旗下AI产品·DramaBuddy',org:'阅文集团',metric:'展会宣发 · 产品测评 · 客户专访',cover:'work/27.webp'},
{art:4,type:'广告编导',name:'广告推广·海外广告编导',org:'蓝色光标',metric:'AI 商业视觉创作 · 海外短视频广告',cover:'work/23.webp'},
{art:5,type:'文字创作',name:'文字创作·校园里的故事',org:'青春上政',metric:'校园推文 · 文创策划 · 歌词改编',cover:'work/image2.jpeg'},
{art:0,type:'自媒体视频创作',name:'视频剪辑·流量之外的内容表达',org:'B 站个人创作',metric:'15 条投稿 · 126 万+ 播放',cover:'work/25.webp'}];
const timeline=[
['2026.06 — 2026.08','阅文集团 · AI 漫剧市场商务',[
['客户合作','面向漫剧制作公司，了解团队的创作流程、算力需求和 IP 偏好，协调内部资源，制定合作方案。对接腾讯侧 API 算力需求，筛选可承接订单的制作团队，跟进稿件评级和免费 IP 授权。'],
['产品传播','采访客户团队，围绕海外项目的接单和制作过程撰写公众号专访，阅读量屡超2,000。参与世界人工智能大会（WAIC）展台海报及线上宣传物料的策划与设计。'],['商务运营','负责 B 端客户准入、对公充值、收入上报及增值税发票开具，维护产品报价体系，跟进阶梯式返赠与项目补贴政策。参与充值协议及版权购销合同的拟定、审批与归档，梳理商务管理与财务结算标准化流程（SOP）。']]],
['2025.04 — 2025.12','上海市人民政府新闻办公室（市委外宣办）· 研究室',[
['国际活动','在第八届进博会新闻中心参与简讯编校、外媒服务和现场保障。在第二届世界中国学大会，协助开幕式及主分论坛会务工作。参与全球文明对话部长级会议“文明互鉴上海行”，配合团队衔接机场接送、住宿餐食、参访路线及晚宴座次。期间协助接待意大利、波兰、塞尔维亚等国政要。'],
['内参与专报','参与编校并向市委、市政府寄送《上海外宣工作》《外媒涉沪舆情专报》等内参材料，共 360 余期、40 万余字。协助完成上海新闻发布与国际传播实践工作总结。'],
['课题调研','参与“上海市国际传播能力建设五年规划前期研究”和“地方国际传播经验与上海借鉴策略研究”。整理两项课题的调研资料，统计智库专家信息，联络相关人员。'],
['研修班组织','参与两期“2025 上海国际传播能力建设研修班”的组织工作，对接各区宣传部、政府新闻办、融媒体中心，以及市属委办局、新闻媒体、央国企和高校的 110 余名负责人及业务骨干。'],
['党务工作','协助秘书处研究室党支部整理“三会一课”记录，更新党建品牌资料。']]],
['2024.10 — 2026.01','上外中国国际舆情研究中心 · 秘书',[
['日常工作','筹备上海品牌文化国际传播论坛等活动，负责物料准备、会场安排及现场拍摄。每月汇总学生提交的舆情材料，整理财务报表并上报，核对劳务发放清单。'],
['专项项目｜上海入境游客调查','对接国家统计局上海调查总队，协助招募学生调查员，协调外滩、田子坊和新天地三个点位的走访安排。跟进样本国籍分布，提醒调查员避免重复填报、追问低分原因，配合现场跟访。项目共回收有效问卷 1,600 余份，我按调查员汇总有效问卷数，协助核算劳务费。']]],
['2024.09 — 2024.12','上外就业指导中心 · 助管','整理 2024 届毕业生就业去向数据，协助收发三方协议、核对工作坊考勤，筹备来访会议资料并制作部门年终总结。学期考核 10 分（满分 10 分）。'],
['2024.04 — 2024.07','蓝色光标·海外广告编导',[
['海外选题','结合 TikTok、Facebook 上的消费趋势和不同市场的受众偏好，为时装、家电及宠物品牌策划选题，使用 Midjourney 和 ChatGPT 辅助设计画面和撰写本地化脚本。'],
['拍摄与剪辑','独立完成品牌信息流广告的拍摄和剪辑，累计投放 150 余条短视频，全网播放量超过 10 万。']]],
['2023.02 — 2023.07','澎湃新闻 · 数据新闻部「美数课」编导',[
['数据报道','参与制作 9 条数据动画深度报道，从数据采集、建模分析到脚本分镜、实地拍摄和成片剪辑，报道覆盖城市规划、公共健康与生态保护等议题，累计曝光超过 1,000 万。'],
['独立选题','为回答“上海最热的区域是哪里”，用 ArcGIS 处理夏季卫星遥感影像，反演地表温度，再结合实地勘察设计分镜。报道获澎湃新闻官网 1,000 余次点赞，登上哔哩哔哩首页推荐位。']]],
['2021.04 — 2021.12','共青团上海市委员会宣传部 · 上海市青年文学艺术联合会',[
['青年大学习运营与数据管理','定期统计各区、高校及企事业单位的学习人数与覆盖率，对比各期排名变化，编制阶段性学习情况通报。参与“智慧团建”党史学习教育数据核查和线上题库整理。'],
['青年文化活动','参与“红色大寻访”“老洋房阅读之旅”等活动的筹备，协助撰写活动脚本、整理文艺作品，跟进人员联络与现场会务。'],
['机关行政与财务','协助整理青文联年度财务预决算和审计材料，办理经费报销、季度对账，参与内部文件签发及部门考勤管理。']]],
['2020.09 — 2021.06','上海政法学院 · 校学生会新媒体工作部部长','兼任青春上政融媒体中心主任。带领部门在年终述职评比中获评“最佳部门”。任内校园公众号在“青春上海”学校类周榜上榜率达 90%，单篇最高阅读量 2 万。团队在 B 站开展 10 场云课堂直播，最高同时在线 5,000 余人。'],
['2019 — 2020 学年','上海政法学院 · 经济管理学院宣传部','受聘为院团委、学生会宣传部长期志愿者，任期一年。']
];
const $=s=>document.querySelector(s),dlg=$('dialog');
function openPage(label,title,html){$('#label').textContent=label;$('article').innerHTML='<h3>'+title+'</h3>'+html;dlg.showModal();dlg.scrollTop=0}
function note(){openPage('FIELD NOTES / 01','在秩序的缝隙里，自由生长。','<p>我想生命应是璀璨如歌的，用自己的灵感包装枯燥的日常，为特定的灵感主题做短片编导，或是成为一个对世界有领悟力的哲学家，都很好。</p><img src="IMG_5317.webp" alt="海边的傍晚">')}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const cardArt=['24','25','26']
const photo=(n,t)=>'<button class="shot" onclick="zoomShot(this)" aria-label="放大'+t+'"><img loading="lazy" src="work/'+(String(n).includes('.')?n:n+'.webp')+'" alt="'+t+'"><span>'+t+'</span></button>'
function zoomShot(btn){
 const img=btn.querySelector('img'),pop=document.createElement('dialog')
 pop.className='viewer'
 pop.innerHTML='<form class="flex" method="dialog"><small>'+img.alt+'</small><button aria-label="关闭大图">×</button></form><button class="inspect" aria-label="切换原图大小"><img alt="'+img.alt+'" src="'+img.src+'"></button>'
 document.body.append(pop);pop.onclose=()=>pop.remove()
 pop.onclick=e=>{if(e.target===pop)pop.close();else if(e.target.closest('.inspect'))pop.classList.toggle('full')}
 pop.showModal()
}
dlg.addEventListener('close',()=>{dlg.querySelectorAll('video').forEach(v=>v.pause())})
const copyStory=p=>p.story.map(([h,t])=>'<strong>'+h+'</strong><p>'+t+'</p>').join('')
const detailCue='<svg class="detailCue" aria-hidden="true" focusable="false" viewBox="0 0 27 14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l5 5-5 5M11 2l5 5-5 5M20 2l5 5-5 5"/></svg>'
projects.forEach((p,i)=>{
 const b=document.createElement(p.art===0?'div':'button');b.className='card'
 const art=p.art===0?cardArt.map(n=>'<img src="work/'+n+'.webp" alt="">').join(''):p.art===1?'<div class="heatTitle">上海最热的<br>区域是哪里？<em>LANDSAT 8　/　SHANGHAI</em></div><div class="prints"><img src="work/4.webp" alt=""><img src="work/1.webp" alt=""><img src="work/0.webp" alt=""></div>':'<img loading="lazy" src="'+p.cover+'" alt="">'
 b.innerHTML='<div class="art a'+p.art+'">'+art+'<small>'+p.type+'</small></div><div class="flex"><strong>'+p.name+'</strong>'+detailCue+'</div><p>'+p.org+'　'+p.metric+'</p>'
 b.onclick=[showClips,showReports,()=>location.href='events.html',showDrama,showSilk,showWriting][p.art]
 if(p.art===0){
 const info=document.createElement('button');info.style.width='100%';info.append(b.querySelector('.flex'),b.querySelector('p'));info.onclick=b.onclick;b.onclick=null;b.append(info)
 b.querySelectorAll('img').forEach((img,i)=>{
 const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';a.href='https://www.bilibili.com/video/'+['BV1CmpczUEag','BV1du4y1z7Gx','BV1894y1e7uJ'][i]+'/';img.alt=['主舞的威严','舞台盛宴','祈祷再次相见'][i]+' · B 站观看';img.replaceWith(a);a.append(img)
 })
 setupReel(b.querySelector(".a0"))
 }
 $('.grid').append(b)
})
;['全部',...projects.map(p=>p.type)].forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',i===0);b.onclick=()=>{for(const el of $('.filters').children)el.setAttribute('aria-pressed',el===b);[...$('.grid').children].forEach((el,j)=>el.hidden=!!i&&i!==j+1)};$('.filters').append(b)});
const outbound=(url,t)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+t+'</a>'
const reports=[
['上海地表温度','上海最热的区域是哪里？',0,23794359,'<strong>独立选题、策划、模型设计、脚本及分镜</strong><p>上海最热的地方，会在市中心吗？这篇报道始于初夏，来源于高峰路上炎热的行道。但是，体感温度和地表实际温度一致吗？二者又会有怎么样的联系？这与上海的城市建设又有何关联？</p><p>为了解答这些疑惑，我选取了2022 年 7 至 9 月的 Landsat 8 卫星遥感影像，借助国外研究者公开的地表温度反演代码，在 ArcGIS、ArcMap 中计算并绘制上海夏季平均地表温度分布图，问题落在具体的地块上，比较上海不同区域的地表温度。</p><p>地图显示，最热的片区在市中心以外。结合实地勘察，把温度分布转化为分镜，本篇报道让观众从熟悉的街景出发，看到城市建设与地表热环境的关系。</p><strong>澎湃新闻首页获赞1,000+，全网曝光总量达千万，获B站首页推荐</strong>'],
['脊柱健康','86 万帧动作捕捉画面，暴露了哪些脊柱健康问题？',1,23148528,'<p>同样坐在办公桌前，低头、前倾、侧身有什么不同？数据团队通过 86 万帧动作捕捉同事们日常工作中的坐姿画面，观察日常姿势里的脊柱健康问题。</p><strong>2023 中国数据内容大会 · 数据视频类专业组年度案例</strong>','https://awards.data-viz.cn/2023/view/prize.html'],
['城市地铁','城市地铁是如何运送千万客流的？',4,22952064,'<p>从上海地铁的千万级日客流出发，用动画呈现列车发车间隔、线路运力和乘客出行之间的关系。</p><strong>第三届新视听媒体融合创新创意大赛 · 内容创新赛道三等奖</strong>','https://gdj.beijing.gov.cn/zwxx/tzgg2/202401/t20240131_3550603.html'],
['熊猫丫丫','丫丫要回来了，797 条数据看外交熊猫都去哪了？',5,22600115,'<p>“丫丫”要回家了。彼时，关于旅美大熊猫“丫丫”的消息牵动着无数人的心。而在“丫丫”之外，还有多少只大熊猫旅居海外？它们又都去了哪里，过着怎样的生活？带着这些好奇，我们梳理了797条数据，沿着161只大熊猫的海外足迹，回望中国的“熊猫外交”。</p>'],
['查尔斯三世','查尔斯三世加冕，70 年王储之路',2,22977120,'<p>74岁这一年，查尔斯三世终于迎来了自己的加冕典礼。从年仅3岁成为英国王位第一顺位继承人，到正式加冕为王，这漫长的70年间，他经历了什么？我们试着沿着时间的脉络，回看这位英国历史上在位时间最长的王储，如何一步步走向王座。</p>']]
function links(r){return '<div class="links">'+outbound('https://m.thepaper.cn/newsDetail_forward_'+r[3],'查看作品')+(r[5]?outbound(r[5],'获奖记录'):'')+'</div>'}
document.querySelectorAll('#awards .award').forEach((e,i)=>{if(i<2)e.querySelector('span').insertAdjacentHTML('beforeend',links(reports[2-i]))})
function showReports(){
openPage('澎湃新闻　/　美数课','视频新闻报道','<div class="switch">'+reports.map(r=>'<button>'+r[0]+'</button>').join('')+'</div><div id="report" aria-live="polite"></div>')
const buttons=[...dlg.querySelectorAll('.switch button')]
buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
 const r=reports[i]
 $('#report').innerHTML='<h4>'+r[1]+'</h4><div class="spread">'+photo(r[2],'完整海报')+'<div>'+(i?'<small>参与制作</small>':'')+r[4]+links(r)+'</div></div>'
});buttons[0].click()
}
const wx=(key,text='阅读原文')=>outbound('https://mp.weixin.qq.com/s/'+key,text)
function showWriting(){
 const posts=[
 [2,'“上帝视角”鸟瞰全校，祝福上政生日快乐！','策划、选题、文字图片润色','QODpoZraTXwZshKbQCWguA','换一个高度，看看每天走过的路。校庆这天，我们用一组航拍照片，向上政送上生日祝福。'],
 [4,'当CIIE遇上SHUPL，梦幻文创联动！','选题、文创作品构思及设计审核','RM_5r78hTtPsvwBIIXBLKA','如果把进博会的记忆带回校园，会是什么模样？从一只帆布包开始，把上政和进博会画在一起。'],
 [5,'呼~是冬天呀','选题、文案、排版设计','-nwhsdqZ3wAe2i86ADX3Xw','从冬天的穿搭写起，记录季节更替时，校园里那些细微的变化。'],
 [6,'我为毕业的你 备了一份礼','选题、撰稿、服装构思','mquVNQ09mIRYL0HpKhjhJQ','把熟悉的校舍留在画里，也为即将离开校园的同学构思一份可以穿在身上的毕业礼。'],
 [1,'想见你 · 上政版','填词、文案','Hnhe_RIgzWpyV4NHNi5EGw','这条视频作为疫情期间的产物，综合了全校师生的现有素材，改编填词《想见你想见你想见你》，构成了特殊时期对校园的思念。']]
 openPage('青春上政　/　校学生会新媒体工作部','文字创作·校园里的故事',`
 <div class="leaf"><div>${photo('image3.jpeg','第二届进博会 · 上政“小叶子”')}</div><div><small>2019.11.10　/　选题、撰稿、编排</small>
 <h4>今夜，欢迎回家！<br>我们的“小叶子”！</h4>
 <p>进博会落幕的那个晚上，校门口站满了等待志愿者回家的同学。我把这篇推文分成了“前夜”“定格”“归来”，从开幕前等天亮的那群人，写到闭幕那晚等他们回来的人。</p>
 <div class="links">${wx('uem78HKS6S2RZ1274rZYpg')}</div></div></div>
 <div class="excerpt"><div><small>原文节选　/　归来</small><blockquote>灯牌上能够写下的字太少<br>如何能写尽对你们这两个月以来日日夜夜的感激与骄傲<br><br>我们没有看过的“三点的上政”、“四点的国际会展中心”<br>你们替我们看了<br>我们没能到达的风景<br>有你们在前方为我们到达</blockquote></div>${photo('leaf.jpg','文案原稿 · 点击放大')}</div>
 <div class="writing">${posts.map(([n,title,role,id,intro])=>`<div>${n===1?wx(id,'<img src="work/song.webp" alt="想见你，上政 · 视频封面"><h4>想见你 · 上政版</h4>'):photo('image'+n+'.jpeg',title)}<small>${role}</small><p>${intro}</p><div class="links">${wx(id)}${n===1?outbound('https://b23.tv/U7JbtHd','观看视频'):''}</div></div>`).join('')}</div>`)
}
function showClips(){
 const clips=[
 ['BV1CmpczUEag','专业人士舞蹈reaction编排｜以人声入乐，以节奏叙事','搜集国内外专业舞蹈博主的 Reaction 素材，将来自不同语言、不同视角的评价重新编排。梳理评价时机、语气轻重、情绪分量，与背景音乐的节奏和起伏相呼应。让人声成为音乐的一部分，串联起一场跨越语言的舞蹈赏析。'],
 ['BV1du4y1z7Gx','成长向舞台混剪｜以歌词为线，缝制盛宴','构思时选用了电影《马戏之王》中《The Greatest Show》作为背景音乐。要展现一个人的舞台魅力，“酷”和“帅”似乎太常见了。我想讲述一个在时间上有纵深、在舞台上有广度的故事。</p><p>纵向串联过去的锤炼与伤痛、如今的荣光与自信，横向铺陈不同时期、不同风格的舞台。以歌词推进人物叙事，以舞蹈动作衔接音乐节奏，让画面承接起情绪的攀升。</p><p>一个人可以凭借出色的舞技赢得掌声，但当我试着用“伟大”去形容一个人对舞台的热爱时，又该用怎样的镜头，去承载这个词的分量？'],
 ['BV1894y1e7uJ','独白式叙事｜构建跨时空对话，祈祷再次相见','创作契机源于人物即将暂别舞台，标题灵感取自电影《祈祷落幕时》。将离别之际最朴素的愿望——再次相见，作为整支视频的情感落点。</p><p>以人物在不同时期的采访、舞台发言等原声素材为叙事线索，穿插创作者视角的文字回应，通过声音与画面的交替，构建一场跨越时空的双向对话，唤起受众共同的情感记忆。</p><p>相较于其他作品，这支视频的播放量并不突出，但较高的赞播比与评论区中的情感反馈，体现了内容在垂直受众中的共鸣程度，也让我进一步思考视频创作中流量与内容价值的关系。']]
 openPage('B 站个人创作','视频剪辑·流量之外的内容表达',`
 <h4>短视频时代，为什么还要剪三分钟的长视频？</h4>
 <p>在十几秒就能看完一条视频的今天，三分钟似乎显得有些奢侈。足够吸睛的镜头、恰到好处的卡点，或许就足够带来可观的播放量。但如果想要通过一支视频，让素未谋面的人也能感受到一个人纯粹的魅力与美好，三分钟有些不够。</p>
 <p>视频创作就如同讲故事。在剪辑前反复听一首歌，脑海中构思出每段旋律对应的画面，情绪如何递进，故事怎样转折，都是需要精雕细琢的。这样，哪怕没有精湛的技巧、优秀的设备，也一定能传递出情感。</p>
 <div class="films">${clips.map(([id,t,c],i)=>{
 const url='https://www.bilibili.com/video/'+id+'/'
 return '<div class="film"><div>'+outbound(url,'<img src="work/'+cardArt[i]+'.webp" alt="'+t+'"><small>0'+(i+1)+'　/　'+['11.4','23.2','1.2'][i]+' 万+ 播放　 B 站观看 ↗</small>')+'</div><div><h4>'+outbound(url,t)+'</h4><p>'+c+'</p></div></div>'
 }).join('')}</div>
 <div class="closing"><h4>让音乐传递情绪，让情绪传递故事</h4>
 <p>比起一条视频被多少人刷到，我更在意<mark>有多少人愿意为它停留</mark>，又有多少人愿意将它收藏起来，在未来不断想起，然后点开。</p>
 <p>那些自发的投币、收藏，铺满屏幕的弹幕，和评论区里观众认真写下的感受，都是我在创作过程中获得的<mark>最具体的成就感</mark>。</p>
 </div><strong class="numbers">15条投稿｜126万+播放｜15.4万获赞｜2600+弹幕｜4100+粉丝</strong>`)
}
const campusPics={7:['director','融媒体中心主任聘书'],8:['media','宣传部长期志愿者聘书']}
for(const [group,ids] of [['jobs',[0,1,4,5,6]],['campus',[2,3,7,8]]]){
for(const n of ids){
const [date,title,body]=timeline[n],el=document.createElement('details')
el.open=true
el.innerHTML='<summary><small>'+date+'</small>'+title+'</summary>'+(typeof body==='string'?'<p>'+body+'</p>':body.map(([k,v])=>'<p><b>'+k+'</b>'+v+'</p>').join(''))
if(group==='campus'){
 const [org,role]=[['上外中国国际舆情研究中心','中心秘书'],['上外就业指导中心','助管'],['上海政法学院 · 校学生会','新媒体工作部部长'],['上海政法学院 · 经济管理学院宣传部','长期志愿者']][[2,3,7,8].indexOf(n)]
 el.querySelector('summary').innerHTML='<small>'+date+'</small><strong>'+role+'</strong><span>'+org+'</span>'
}
el.querySelector('summary').insertAdjacentHTML('beforeend',detailCue)
if(n===1)el.querySelector('p').insertAdjacentHTML('afterend','<a class="more" href="events.html">查看三场活动的现场记录 ↗</a>')
const albums={
0:[[10,'阅文集团']],1:[['../IMG_4859.webp','新闻中心 · 现场留影']],7:[['image1.jpeg','最佳短视频奖 · 领奖现场']],
2:[[9,'中国国际舆情研究中心官网']],

5:[[7,'编辑部合影'],[3,'取景与拍摄'],[6,'实习留影']]}
const entry={7:['showWriting','阅读校园推文'],0:['showDrama','查看漫剧助手宣传作品'],4:['showSilk','查看海外广告作品 ↗'],5:['showReports','查看五条视频新闻报道']}
if(albums[n])el.insertAdjacentHTML('beforeend','<div class="album row'+n+'">'+albums[n].map(pair=>photo(...pair)).join('')+'</div>')
if(entry[n])el.insertAdjacentHTML('beforeend','<button class="more" onclick="'+entry[n][0]+'()">'+entry[n][1]+'</button>')
if(campusPics[n]){
const [id,caption]=campusPics[n],pic=document.createElement('button')
pic.className='doc'
pic.innerHTML='<img loading="lazy" src="proof/'+id+'.jpg" alt=""><span>'+caption+'　↗</span>'
pic.onclick=()=>openPage('CAMPUS　/　ARCHIVE',caption,'<a href="proof/'+id+'.jpg" target="_blank"><img src="proof/'+id+'.jpg" alt="'+caption+'，点击放大"></a>')
el.append(pic)
}
$('#'+group).append(el)
}}
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));$('nav').onclick=()=>{$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')};
$('#copy').onclick=async()=>{const email=$('footer a').href.slice(7);try{await navigator.clipboard.writeText(email);$('#copy').textContent='已复制 ✓'}catch{prompt('复制邮箱',email)}};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(ent=>ent.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');io.unobserve(e.target)}}));document.querySelectorAll('.card,h2').forEach(e=>io.observe(e));$('.hero').onmousemove=e=>$('.face').style.transform='translateX('+((e.clientX/innerWidth-.5)*15)+'px)'}
const certificates=[
['video','第五届上海共青团新媒体影响力大赛 · 最佳短视频奖','团队作品《想见你，上政》 · 2021.01'],
'个人荣誉',
['grant','优秀学生三等奖学金','上海政法学院 · 2019—2020 学年'],
['star','锦年奖 · 校园文化之星','上海政法学院 · 2020'],
['trainee','校团委、校学生会长期志愿者培训班积极学员','上海政法学院 · 2019—2020 学年'],
'志愿服务',
['expo','第三届中国国际进口博览会志愿者服务证书','会期志愿服务 · 2020.11'],
['welcome','迎新优秀志愿者','上海政法学院 · 2020.09'],
['school','35 周年校庆会务志愿者','上海政法学院 · 服务 28 小时 · 2019.12'],
'校园聘书',
['director','青春上政融媒体中心主任聘书','上海政法学院第七届学生会 · 2020.09—2021.06'],
['media','宣传部长期志愿者聘书','上海政法学院经济管理学院团委、学生会 · 任期一年']];
for(const item of certificates){
if(item==='个人荣誉'){
 $('#proofs').insertAdjacentHTML('beforeend','<h3 class="sub">个人荣誉</h3>'+['2026.10','2025.10','2024.09'].map((time,i)=>'<div class="scholar"><small>'+time+'</small><div>上海外国语大学　<strong>研究生'+(i===2?'新生奖学金':'学业奖学金二等奖')+'</strong></div></div>').join(''));continue}
if(typeof item==='string'){$('#proofs').insertAdjacentHTML('beforeend','<h3 class="sub">'+item+'</h3>');continue}
const [id,name,info]=item,el=document.createElement('button'),src='proof/'+id+'.jpg';
el.className='proof';el.innerHTML='<img loading="lazy" alt="" src="'+src+'"><span>'+name+'<small>'+info+'</small></span><em>查看 ↗</em>';
el.onclick=()=>openPage('CERTIFICATE　/　'+id.toUpperCase(),name,'<p>'+info+'</p><a href="'+src+'" target="_blank"><img src="'+src+'" alt="'+name+'，点击放大"></a>');$('#proofs').append(el)}
function showSilk(){
 const ads=[[24,'Swiftie Tee 转场广告'],[28,'真丝鞋带广告'],[29,'玫瑰花相框广告'],[23,'折叠假人广告']]
 openPage('蓝色光标　/　海外广告编导','广告推广·海外广告编导','<h4>AI商业视觉创作｜VAZASILK 真丝花饰</h4><p>蓝标广告实习期间，围绕真丝花饰的海外推广需求，使用 Midjourney 进行产品场景图创作。从模特形象、妆容、服装搭配到光影走向、面料褶皱与画面构图，通过多轮提示词调整与画面筛选，探索不同视觉风格下的产品表现力。</p><p>以低饱和暖色调和局部特写突出真丝的细腻质感，结合不同佩戴场景，呈现花饰与人物气质之间的关系。</p><div class="silks">'+['蜜桃粉','象牙白','酒红','琥珀金'].map((t,i)=>photo(20+i,t)).join('')+'</div><div class="motion"><video playsinline preload="none" controls poster="work/logo.jpg" src="work/silk.mp4" aria-label="VAZASILK 动态标识"></video><div><small>VAZASILK / 00:03</small><h4>品牌 Logo 片尾</h4>丝面上的光影渐渐移开，品牌标识在画面中央显现。</div></div>'+`
 <section class="petStory">${photo('pet.webp','宠物版画 · 定制产品场景图')}<div><small>AI 商业视觉创作　/　定制化产品</small><h4>赋予日常物件以情感</h4><p>一张朝夕相伴的宠物肖像、一只刻有纪念日期的玻璃杯、一条承载特殊回忆的手链……定制化产品的魅力，或许就在于每一件看似普通的物品背后，都有一个独属于某个人的故事。</p><p>围绕海外市场的个性化定制需求，借助 Midjourney 进行产品视觉创作，结合不同的家居环境、光影氛围与使用场景，呈现产品背后的情感价值。</p></div></section>
 <h4>海外短视频广告｜从创意构思到成片</h4>
 <p>围绕海外市场的产品推广需求，参与广告创意策划、拍摄与后期剪辑，联络海外达人，跟进拍摄需求与素材交付。结合不同产品的使用场景与视觉特点，设计转场、镜头语言及剪辑节奏，将产品卖点融入短视频内容。</p>
 <div class="adfilms">${ads.map(([id,t])=>`<figure><div class="screen"><video controls playsinline preload="none" poster="work/ad${id}.jpg" src="work/ad${id}.mp4" aria-label="${t}"></video><button class="adPlay" aria-label="播放${t}" onclick="this.previousElementSibling.play()">▶</button></div><figcaption>${t}</figcaption></figure>`).join('')}</div>`)

}

function showDrama(){
 const p=projects.find(x=>x.art===3)
 const demo=(id,t)=>'<div><video playsinline controls preload="metadata" src="work/'+id+'.mp4" poster="work/'+id+'.jpg" aria-label="'+t+'"></video><small>'+t+'</small></div>'
 openPage(p.org,p.name,`
 <div class="leadAd">${photo(12,'WAIC · 参展邀请海报')}<div><strong>在世界人工智能大会，以 DramaBuddy 的名字亮相时的海报</strong>
 <p>在上海世博展览馆的腾讯展区，阅文漫剧助手有了自己的展台。这也是产品转型后，第一次以 DramaBuddy 的名字与大家见面。</p>
 </div></div>
 <div class="booth">${photo(27,'阅文展台')}${photo(28,'现场体验')}${photo(29,'腾讯展区导览')}</div>
 <h4>功能介绍｜产品宣推素材</h4>
 <p>“这里的表情再夸张一些”“分镜节奏再紧凑一些”……根据产品受众的需求，在设计宣推方案时纳入考量，将散落在聊天记录里的灵感意见放回对应的画面中，介绍「无限画布」等新功能，触达用户喜好。</p>
 <div class="posters">${photo(14,'无限画布 · 实时协作')}${photo(16,'从故事板到剧集管理')}</div>
 <h4>产品调研与测试｜从试用到成片</h4>
 <p>同步产品测试与宣传，在 DramaBuddy 测试空间试用「一键转绘」等新功能，对照原片查看人物、场景和分镜的变化，将测试结果剪成直观的功能演示视频。</p>
 <div class="links">${outbound('https://weixin.qq.com/sph/AtY9PBv7z9','在视频号观看一键转绘')}</div>
 <p>Seedance 2.0 发布之初，我反复调整提示词、抽卡、筛选素材，将测试结果剪成两支宣传短片。一支用 30 秒长镜头展示连续运镜时不同场景如何衔接，另一支对照主体替换前后的画面，让创作者直观看到，换掉一个角色后，原有的动作、机位和背景能保留到什么程度。</p>
 <div class="demo">${demo(854,'一叶入梦城 · 30 秒长镜头')}${demo(1088,'猫狗主体替换对比 · 单主体视频编辑')}</div>
 <div class="clients"><h4>客户专访｜落实工作闭环</h4>
<p>商务合作结束后，创作团队真正用上了哪些功能，又在哪一步遇到了难题——定期对客户进行回访，将访谈中谈到的制作细节和项目成果整理成公众号专访，提升产品专业性和可行性。</p>
<div class="client"><small>01　/　成都心视觉　 ·　 海外 IP 合作</small>
<h5>工作室如何成功拿下阅文海外IP合作权</h5>
<p>成都心视觉通过 DramaBuddy 接到了阅文海外漫剧《The Duke’s Masked Wife》的制作订单。我在专访中结合角色设定图，记录海外导演团队如何为当地观众调整服装、表演和镜头节奏，再通过平台统一审核、复用角色和场景素材。</p>
<div class="casepics">${photo('xin4.png','海外导演团队')}${photo('xin6.png','角色设定')}${photo('xin7.png','创作画布')}</div>
<dl class="stats"><div><dt>阅读</dt><dd>1,459</dd></div><div><dt>点赞</dt><dd>22</dd></div><div><dt>转发</dt><dd>68</dd></div><div><dt>推荐</dt><dd>11</dd></div></dl><div class="links">${wx('aphu31YYye2GiruNLFsBlQ','阅读成都心视觉专访')}</div></div>
<div class="client"><small>02　/　湖北优阅　 ·　 IP 改编</small>
<h5>《我家娘子，不对劲》登顶漫榜的背后</h5>
<p>一部小说改成漫剧，不同镜头里用的角色，怎么保证都是最新版本？我回访了湖北优阅总制片人跑跑，从原著拆解、角色库搭建写到分镜批注，结合团队实际使用的项目界面，还原一部漫剧的制作过程。</p>
<blockquote>“以前素材分散在不同地方，大家经常需要确认哪一个版本最新。现在都在项目里，打开就能用。”<br><small>—— 湖北优阅总制片人跑跑</small></blockquote>
<div class="casepics">${photo('you8.png','漫剧海报')}${photo('you4.png','角色素材库')}${photo('you1.png','火龙漫剧榜单')}</div>
<div class="result"><b>TOP 1</b> 火龙漫剧 APP 漫榜排名</div><dl class="stats"><div><dt>阅读</dt><dd>2,166</dd></div><div><dt>点赞</dt><dd>21</dd></div><div><dt>转发</dt><dd>124</dd></div><div><dt>推荐</dt><dd>11</dd></div></dl><div class="links">${wx('9Ax8kOj5ivmzJY-txxu8Ww','阅读湖北优阅专访')}</div></div>
</div>`)
}

dlg.addEventListener('play', e=>{if(e.target.matches('video'))dlg.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})},true)
for(const ev of ['play','pause','ended'])dlg.addEventListener(ev,e=>{if(e.target.matches('.screen video'))e.target.classList.toggle('playing',ev==='play')},true)

function setupReel(view){
 const track=document.createElement('div'),bar=document.createElement('div')
 track.className='reelTrack'
 track.append(...view.querySelectorAll('a'))
 view.replaceChildren(track)
 view.setAttribute('role','region')
 view.setAttribute('aria-label','舞台剪辑封面，点击前往 B 站')
 bar.className='reelControls'
 bar.innerHTML='<button aria-label="上一张封面">‹</button><button aria-label="暂停轮播"></button><button aria-label="下一张封面">›</button>'
 view.after(bar)
 const [prev,toggle,next]=bar.children
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width: 650px)')
 let paused=reduce.matches,visible=false,busy=false,timer,start
 const refresh=()=>{
  toggle.textContent=paused?'▶':'Ⅱ'
  toggle.setAttribute('aria-label',paused?'播放轮播':'暂停轮播')
  Array.from(track.children).forEach((a,i)=>a.inert=mobile.matches&&i!==0)
 }
 function schedule(){
  clearTimeout(timer)
  if(!paused&&visible&&!document.hidden)timer=setTimeout(()=>{
   if(!view.matches(':hover,:focus-within')&&!dlg.open&&!start)move(1)
   schedule()
  },4500)
 }
 async function move(dir){
  if(busy||!view.offsetWidth)return
  busy=true
  const width=track.firstElementChild.offsetWidth+6
  const copy=(dir>0?track.firstElementChild:track.lastElementChild).cloneNode(true)
  copy.inert=true
  if(dir>0)track.append(copy);else track.prepend(copy)
  if(!reduce.matches){
   const frames=[{transform:'translateX(0)'},{transform:'translateX(-'+width+'px)'}]
   await track.animate(dir>0?frames:frames.reverse(),{duration:650,easing:'cubic-bezier(.22,.7,.24,1)'}).finished.catch(()=>{})
  }
  copy.remove()
  if(dir>0)track.append(track.firstElementChild);else track.prepend(track.lastElementChild)
  busy=false;refresh()
 }
 function step(dir){move(dir);schedule()}
 prev.onclick=()=>step(-1);next.onclick=()=>step(1)
 toggle.onclick=()=>{paused=!paused;refresh();schedule()}
 view.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
 view.addEventListener('touchcancel',()=>start=null)
 view.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){if(e.cancelable)e.preventDefault();step(dx<0?1:-1)}
 },{passive:false})
 document.addEventListener('visibilitychange',schedule)
 mobile.addEventListener('change',refresh)
 reduce.addEventListener('change',()=>{paused=reduce.matches;refresh();schedule()})
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.25}).observe(view)
 refresh()
}
