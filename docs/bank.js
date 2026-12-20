const sections=['场地调查、分析与项目管理','规划与设计','施工文件与施工管理','竖向设计、排水与雨洪管理'];
const names=['Inventory, Analysis, and Project Management','Planning and Design','Construction Documentation and Administration','Grading, Drainage, and Stormwater Management'];
const codes=['IAP','PD','CDA','GDSW'];
const demo=[
[0,'Tree canopy','树冠覆盖率','A 2,000 m² garden has 500 m² of mapped canopy. What is its canopy cover?','一座 2,000 平方米的花园有 500 平方米树冠投影，树冠覆盖率是多少？',['10%','25%','40%','50%'],[1],'Divide the projected canopy area by the total area. Count overlapping crowns only once.','树冠投影并集面积除以总面积。500 ÷ 2,000 = 25%，重叠部分只计一次。'],
[1,'Rest stops','休息节点','Which placement keeps a bench accessible without blocking a busy walk?','怎样布置长椅既便于使用又不阻挡通行？',['Across the walk','On a raised lawn','In a level recess beside the walk','At the bottom of a stair only'],[2],'A level recess provides access while preserving the clear travel route.','与步道平接的侧向凹位便于到达，同时保留连续通行净宽。'],
[2,'Drawing scale','图纸比例','At 1 to 200, how long is a line representing 8 meters?','比例尺 1 比 200，实际距离 8 米在图上多长？',['4 mm','16 mm','40 mm','160 mm'],[2],'Convert 8 meters to 8,000 millimeters, then divide by 200.','8 米换成 8,000 毫米，除以 200 得图上长度 40 毫米。'],
[3,'Cross slope','横坡','A 2 m wide path falls 30 mm across its width. What is the cross slope?','宽 2 米的步道横向下降 30 毫米，横坡为多少？',['1.5%','3%','6%','15%'],[0],'Use the same units for drop and width. Divide 30 by 2,000 and multiply by 100.','将宽度统一为 2,000 毫米。30 ÷ 2,000 × 100% = 1.5%。'],
[0,'Field notes','踏勘记录','Which TWO details help repeat a shade observation?','哪两项记录能帮助复现遮荫观察？',['Date and time','Survey position','Bench purchase price','Office mailing address'],[0,1],'The sun changes position over time. Record when and where shade was observed.','太阳位置随时间变化，复查时要知道观察的日期、时刻与地点。'],
[1,'Seasonal use','季节性使用','Which feature best supports both a weekend market and weekday open play?','哪种设计最有利于场地兼顾周末市集与平日自由活动？',['Permanent stalls over the whole site','A flexible surface with removable stalls','A fenced service yard','A dense grove without paths'],[1],'Removable stalls free the surface for other uses outside market hours.','可拆卸摊位可以在非市集时段腾出连续的活动场地。'],
[2,'Material takeoff','材料算量','A 30 m edge needs sections exactly 1.5 m long. How many sections are needed without waste?','一段 30 米长的收边采用 1.5 米长的标准件，不计损耗需要几件？',['10','15','20','45'],[2],'Divide the required length by the usable length of each piece.','总长除以每件有效长度，30 ÷ 1.5 = 20 件。'],
[3,'Storage depth','蓄水深度','A flat rectangular tank has a base area of 20 m². What depth stores 8 m³?','平底矩形水池底面积 20 平方米，储水 8 立方米需多少水深？',['0.2 m','0.4 m','1.6 m','2.5 m'],[1],'For vertical sides, depth equals volume divided by base area.','直壁平底水池的水深等于体积除以底面积，即 8 ÷ 20 = 0.4 米。']
].map(([s,term,zh,q,cn,options,answer,en,ex],id)=>({s,term,zh,q,cn,options,answer,en,ex,id,kind:3}));
const embedded=null;
const storagePack='lare-private-v2';
function validate(p){
 if(p.version!==2||!Array.isArray(p.bank)||p.bank.length!==208||p.guides?.length!==4||p.papers?.length!==16)throw Error('pack');
 const safe=x=>typeof x==='string'&&x.length<1800&&!/[<>]/.test(x);
 const link=u=>typeof u==='string'&&/^https:\/\/drive\.google\.com\/[a-zA-Z0-9_?=\-\/]+$/.test(u);
 if(!p.guides.every(link)||!p.papers.every(v=>safe(v.label)&&link(v.a)&&link(v.q)))throw Error('links');
 for(let [i,b] of p.bank.entries()){
 if(b.id!==i||![0,1,2,3].includes(b.s)||![0,1,2].includes(b.kind)||!Array.isArray(b.options)||b.options.length<2||b.options.length>6||![b.q,b.cn,b.en,b.ex,b.term,b.zh,b.ref,...b.options].every(safe)||!Array.isArray(b.answer)||!b.answer.length||new Set(b.answer).size!==b.answer.length||!b.answer.every(x=>Number.isInteger(x)&&x>=0&&x<b.options.length))throw Error('data');
 if(b.kind!==2&&(!Number.isInteger(b.doc)||!p.papers[b.doc]||!safe(String(b.n))))throw Error('source');
 }
 for(let s=0;s<4;s++)for(let k=0;k<3;k++)if(p.bank.filter(b=>b.s===s&&b.kind===k).length!==[20,12,20][k])throw Error('size');
 return p
}
let pack=embedded;
if(!pack)try{pack=validate(JSON.parse(localStorage.getItem(storagePack)))}catch{}
const bank=pack?pack.bank:demo,guides=pack?.guides||[],papers=pack?.papers||[];
bank.forEach(b=>b.multi=b.answer.length>1);
const types=['新版原卷','旧版精选','讲义拓展','示例题'];
function sourceName(b){
 if(b.kind===3)return '独立示例';
 if(b.kind===2)return '讲义拓展 · § '+b.ref;
 return (b.kind===1?(b.adapted?'旧版改编 · ':'旧版 · '):'')+papers[b.doc].label+' · '+(typeof b.n==='number'?'Q':'')+b.n
}
function sourceBlock(b){
 if(b.kind===3)return '<small>公开示例题 · 导入个人题库后可查看资料出处</small>';
 const d=papers[b.doc];
 return '<div class="sources"><b>'+sourceName(b)+'</b><div class="source">'+icon('book',16)+(d?ext(d.q,d.a===d.q?'打开原资料':'题卷')+(d.a===d.q?'':ext(d.a,'答案卷')):'')+ext(guides[b.s],codes[b.s]+' 相关讲义 § '+b.ref)+'</div>'+(b.doc===7?'<small>此套文件名与内容相反，已按实际内容链接。</small>':'')+(b.kind===1?'<small>旧版资料按现行科目归类。数值限于题设，合同和规范请以项目适用版本为准。</small>':'')+'</div>'
}
function documentMenu(){
 if(!pack)return '<p>当前使用 8 道独立示例。点击首页“导入题库”，选择自己的 JSON 文件。内容只在本机浏览器中读取，不上传。</p>';
 return '<h3>个人资料库</h3><p>新版原卷 80 题，旧版精选 48 题，讲义拓展 80 题。原卷保留题号和选项顺序，已清理排版。旧版含 38 道原题和 10 道改编题。拓展题单独组题。解析为双语学习笔记。</p>'+sections.map((s,i)=>'<p>'+ext(guides[i],codes[i]+' · '+s)+'</p>').join('')+'<details><summary>查看练习卷和旧版资料</summary>'+papers.map(d=>'<p>'+ext(d.q,d.label)+(d.q!==d.a?'　'+ext(d.a,'答案'):'')+'</p>').join('')+'</details><p>§ 表示相关讲义的章节号，Q 为原卷题号。打开原资料需联网并拥有相应权限。</p>'
}
async function readPackage(file){
 if(!file)return;
 try{if(file.size>3000000)throw Error();const p=validate(JSON.parse(await file.text()));localStorage.setItem(storagePack,JSON.stringify(p));location.reload()}catch{toast('导入失败，请检查题库格式或浏览器存储权限')}
}

