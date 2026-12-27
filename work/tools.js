const kit=[
['ArcGIS','01 / SPATIAL DATA','把上海的夏天画成一张地图','从整座城市到一块具体的地皮，运用 Landsat 8 卫星影像反演地表温度，将高温区域叠加到地图上，再对照卫星底图与实地勘察的记录，寻找值得写进分镜的地点。','<path fill="#bde8ff" d="M20 52L90 25 154 50 220 24V126L154 152 90 130 20 155Z"/><path fill="#ff653d" d="M90 25L154 50V152L90 130Z"/><path d="M23 120Q62 47 117 91T215 49" stroke="white" stroke-width="9" fill="none"/><circle cx="117" cy="91" r="13"/>'],
['Excel','02 / DATA','让问卷和表格可以核对','在外籍人士入境旅游调查和就业指导中心助管工作中，整理问卷、核对记录、按类别汇总统计，方便团队检查和使用数据。','<rect x="40" y="22" width="160" height="136" rx="7"/><path fill="#63c99a" d="M40 57V22H200V57Z"/><path d="M41 90H199M41 124H199M92 57V158M145 57V158"/><path fill="#ff6633" d="M92 90H145V124H92Z"/>'],
['后羿采集器','03 / COLLECTION','采集网页里的结构化信息','按任务选择需要采集的字段，整理成表格，核对来源和重复记录，为进一步分析准备数据。','<path fill="#bde8ff" d="M17 31H221L142 102V140L103 157V102Z"/><path d="M51 58H188M80 80H161"/><circle cx="160" cy="48" r="14" fill="#ff6333"/>'],
['Photoshop','04 / DESIGN','从一张主视觉到多种版式','制作公众号配图和展会宣传物料时，处理主体与背景、安排标题层级，再按横版、竖版等尺寸调整构图。','<path fill="#ff673c" d="M17 110L120 65L221 110L120 157Z"/><path fill="#bde8ff" d="M17 82L120 37L221 82L120 129Z"/><path d="M17 57L120 12L221 57L120 104Z"/><path fill="#163ecb" d="M133 48L201 82L172 86L187 113L168 120L153 92L136 108Z"/>'],
['Premiere Pro','05 / EDITING','安排长视频的节奏','剪人物视频时，我先确定音乐的情绪变化，再在时间线上调整镜头次序、动作衔接和声音进入的时机。','<rect x="16" y="34" width="207" height="113"/><path fill="#b9a8ff" d="M29 55H113V85H29ZM119 55H207V85H119Z"/><path fill="#bce9f9" d="M29 97H207V126H29Z"/><path d="M149 16V157M141 16H157L149 32Z" fill="#ff5a27"/>'],
['剪映','06 / SHORT VIDEO','为不同平台剪短片','从选素材、卡节奏到加字幕，检查竖屏画面里的人物位置和文字可读性，再导出适合平台的版本。','<rect x="73" y="12" width="94" height="155" rx="12" fill="#bce9f9"/><path fill="#ff6038" d="M103 49L147 76L103 103Z"/><path d="M91 126H149M98 140H142"/>'],
['Midjourney','07 / VISUALS','先试画面，再定分镜','用文字描述构图、光影和色彩，比较不同的视觉方案，为脚本与宣传物料寻找合适的画面方向。','<rect x="34" y="29" width="172" height="121" fill="#bce9f9"/><circle cx="153" cy="64" r="24" fill="#ff6436"/><path d="M34 150L86 68L139 126L168 92L206 150Z"/>'],
['ChatGPT','08 / WRITING','在动笔前多试几个角度','围绕同一个产品功能或采访主题，尝试不同的提纲、提问顺序和开场，再结合原始资料核对细节、调整措辞。','<path fill="#ff6739" d="M75 68H219V138H199V164L165 138H75Z"/><path d="M22 21H177V101H86L49 133V101H22Z"/><path d="M45 48H149M45 70H120"/>']];
const icons=document.querySelector('#icons'),stage=document.querySelector('#stage');
function art(i){return '<svg viewBox="0 0 240 180" aria-hidden="true" stroke="#101c32" stroke-width="4" stroke-linejoin="round" fill="#faf8ef">'+kit[i][4]+'</svg>'}
icons.innerHTML=kit.map(([name],i)=>i?'<div>'+art(i)+name+'</div>':'').join('')
const map=document.querySelector('#map'),maps=document.querySelector('#maps')
;[[31,'遥感影像与制图'],[30,'分区点位对照'],[32,'局部热区叠加']].forEach(([id,name],i)=>{
 const b=document.createElement('button');b.textContent=name
 b.onclick=()=>{map.src='work/'+id+'.webp';map.alt=name;for(const el of maps.children)el.setAttribute('aria-pressed',el===b)}
 maps.append(b);if(!i)b.click()
})
const full=document.createElement('a');full.target='_blank';full.rel='noopener';full.textContent='查看大图';maps.after(full)
function sync(){full.href=map.src}
maps.addEventListener('click',sync);sync()
