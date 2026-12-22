const $=s=>document.querySelector(s), main=$('main'), dlg=$('dialog');
const paths={
practice:'M5 4h9M5 4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M9 15l1-4L19 2l3 3-9 9-4 1z',
book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
review:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z',
stat:'M4 20V10m8 10V4m8 16v-7',guide:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.7 2.5Q12 12.5 12 14m0 3h.01',
keys:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2z M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15.5h8',
down:'M6 9l6 6 6-6',layers:'M2 7l10-5 10 5-10 5L2 7zm0 5 10 5 10-5M2 17l10 5 10-5',list:'M8 6h13M8 12h13M8 18h13M3 6h.4M3 12h.4M3 18h.4',
translate:'M2 5h13M8 2v3m4 0Q10 14 3 17M5 9q2 5 7 7m0 5 5-13 5 13m-8-4h6',clock:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8v5l3 2M9 1h6',
check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5 5 19',flag:'M5 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',refresh:'M20 11a8 8 0 0 0-14-5L3 9m0-6v6h6M4 13a8 8 0 0 0 14 5l3-3m0 6v-6h-6',
bulb:'M9 18h6m-5 3h4M9 15c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8Z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6',
leaf:'M3 21l12-12M6 18Q-2 3 21 3q0 21-15 15',pause:'M8 6v12M16 6v12',play:'M6 4l13 8-13 8Z',note:'M4 4h16v13H9l-5 4zM8 9h8M8 12h5',
shuffle:'M3 6h3c5 0 7 12 12 12h3M3 18h3q2 0 4-3M14 9q2-3 4-3h3M18 3l3 3-3 3m0 6 3 3-3 3',target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1'
};
function icon(n,size=18,fill=false){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
const pages=['刷题练习','知识库','复习本','学习统计','整卷题库','学习计划'],icons=['practice','book','review','stat','list','target'],key=pack?'lare-prep-offline-2026-v1':'lare-demo-v2';
let db={saved:[],unsure:[],hist:{},notes:{},session:null,days:{}},page=0,filter=-1,tab=0,query='',translation=false,word=pack?88:4,libtype=-1,paused=false,toastTimer;
try{Object.assign(db,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function toast(t){clearTimeout(toastTimer);$('#toast').textContent=t;$('#toast').className='show';toastTimer=setTimeout(()=>$('#toast').className='',2300)}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{toast('浏览器存储不可用，进度仅在本页有效')}}
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const ids=s=>bank.filter(b=>s<0||b.s===s).map(b=>b.id);
const wrong=()=>bank.filter(b=>db.hist[b.id]?.last===false).map(b=>b.id);
const stamp=()=>new Date().toLocaleDateString('sv-SE');
let S=db.session;
const defaultType=pack?-1:3;
const poolIds=(s,k)=>ids(s).filter(i=>k<0?bank[i].kind<2:bank[i].kind===k);
function group(s,n,kind=S?.kind??defaultType){
 let a=poolIds(s,kind);n=Math.min(n,a.length);
 const pool=k=>mix(a.filter(i=>bank[i].s===k)).sort((x,y)=>(db.hist[x]?.n||0)-(db.hist[y]?.n||0));
 if(s>=0)return pool(s).slice(0,n);
 let res=[],ps=[0,1,2,3].map(pool);
 while(res.length<n){for(let k of mix([0,1,2,3]))if(res.length<n&&ps[k].length)res.push(ps[k].shift())}return res
}
function start(arr,s=-1,mode='',kind=defaultType){
 S=db.session={qs:arr.map(id=>({id,order:bank[id].kind===2?mix([0,1,2,3]):bank[id].options.map((_,i)=>i),picked:[]})),s,mode,kind,pos:0,seconds:0,done:false};page=0;translation=false;paused=false;save()
}
if(!S||!S.qs?.length||S.qs.some(x=>!bank[x.id]))start(pack?[80,106,127,153,93,110,122,155,87,149]:[0,1,2,3,4,5,6,7]);
if(S.kind==null){S.kind=2;if(!S.qs.some(q=>q.ok!=null||q.picked.length))start(group(-1,10,0),-1,'',0);else save()}
const current=()=>S.qs[S.pos], answered=()=>S.qs.filter(x=>x.ok!=null).length, correct=()=>S.qs.filter(x=>x.ok).length;
function time(){return [Math.floor(S.seconds/60),S.seconds%60].map(n=>String(n).padStart(2,'0')).join(':')}
setInterval(()=>{if(!page&&!paused&&!S.done&&!document.hidden&&!dlg.open){S.seconds++;if($('#time'))$('#time').textContent=time();if(S.seconds%5===0)save()}},1000);
window.addEventListener('pagehide',save);
const btn=(a,t,c='',extra='')=>'<button class="'+c+'" data-a="'+a+'" '+extra+'>'+t+'</button>';
const ext=(u,t)=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+t+'</a>';
const bmark=id=>btn('save:'+id,icon('review',21,db.saved.includes(id)),db.saved.includes(id)?'saved square':'square','aria-label="'+(db.saved.includes(id)?'取消收藏':'收藏题目')+'" title="'+(db.saved.includes(id)?'取消收藏':'收藏题目')+'" aria-pressed="'+db.saved.includes(id)+'"');
function modal(t,body){dlg.innerHTML='<div class="row"><h2 id="dlgtitle">'+t+'</h2>'+btn('close',icon('close',22),'square','aria-label="关闭"')+'</div>'+body;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
$('button[data-a="keys"]').innerHTML=icon('keys',21);$('button[data-a="guide"]').innerHTML=icon('guide',18)+'备考指南';
const bundledCollection=null;
let libraryPack=bundledCollection, archiveView={},activeRows=[],picked=[],revealed=false,focusCard,searchTimer;
const reviewKey='lare-archive-v1', letters='ABCDEFGHIJKLMN';
try{archiveView=JSON.parse(localStorage.getItem(reviewKey)||'{}')}catch{}
let av=Object.assign({records:{},s:'',d:'',mode:'',text:'',id:'',pick:[],show:false},archiveView);
function storeView(){try{localStorage.setItem(reviewKey,JSON.stringify(av))}catch{toast('本次进度未保存，请检查存储空间')}}
const forumOnly=typeof location!=='undefined'&&location.hash==='#forum';
const privateDownload='https://github.com/yitongcodes/lare-prep-personal/releases/latest/download/LARE-Study-Pack.json';
function transferBar(){
 return '<div class="transfer">'+(bundledCollection?'':ext(privateDownload,'下载私有题库 ↗')+btn('import','更新题库','skip'))+btn('arExport','导出整卷进度','skip')+btn('arRestore','导入整卷进度','skip')+'</div>'
}
function progressFile(){
 return JSON.stringify({version:'lare-records-1',records:av.records,plan})
}
function readRecords(data){
 if(data?.version!=='lare-records-1'||!data.records||typeof data.records!=='object'||Array.isArray(data.records))throw Error();
 const merged={};let count=0;
 for(let id of (libraryPack?.items||[]).flatMap(b=>[b.id,...(b.aliases||[])])){
  const v=data.records[id];if(v===undefined)continue;
  if(!v||typeof v!=='object'||Array.isArray(v))throw Error();
  const h={};
  for(let k of ['n','correct'])if(v[k]!==undefined){if(!Number.isSafeInteger(v[k])||v[k]<0)throw Error();h[k]=v[k]}
  if((h.correct||0)>(h.n||0))throw Error();
  for(let k of ['last','star'])if(v[k]!==undefined){if(typeof v[k]!=='boolean')throw Error();h[k]=v[k]}
  if(v.date!==undefined){if(typeof v.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v.date))throw Error();h.date=v.date}
  if(v.note!==undefined){if(typeof v.note!=='string')throw Error();h.note=v.note}
  if(!Object.keys(h).length)continue;
  merged[id]=h;count++
 }
 const incoming=data.plan?cleanPlan(data.plan):null;if(!count&&!Object.keys(incoming?.days||{}).length)throw Error();return {merged:{...av.records,...migrateRecords(merged,libraryPack?.items||[])},count,incoming}
}
function transferProgress(saveFile){
 const a=document.createElement(saveFile?'a':'input');
 if(saveFile){
  const url=URL.createObjectURL(new Blob([progressFile()],{type:'application/json'}));
  a.href=url;a.download='LARE-progress-'+stamp()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);return
 }
 a.type='file';a.accept='.json,application/json';
 a.onchange=async()=>{const f=a.files[0];if(!f)return;
  try{
   const {merged,count,incoming}=readRecords(JSON.parse(await f.text()));
   if(!window.confirm((incoming?'将用文件中的学习计划替换本机计划。':'')+'导入 '+count+' 道整卷题的记录？同一题的进度、笔记和收藏将以文件为准，其他题目保留。'))return;
   localStorage.setItem(reviewKey,JSON.stringify({...av,plan:incoming||plan,records:merged,pick:[],show:false}));
   if(incoming){plan=av.plan=incoming;day=nextDay();screen=-1;running=false}Object.assign(av,{records:merged,pick:[],show:false});draw();toast('学习进度已导入')
  }catch{toast('未导入。请检查进度文件、题库版本和浏览器空间。')}
 };a.click()
}
function migrateRecords(records,items){
 for(const b of items){
  for(const alias of b.aliases||[]){
   const other=records[alias];if(!other)continue;
   const current=records[b.id];
   if(!current)records[b.id]=other;
   else{
    const last=(other.date||'')>(current.date||'')?other:current;
    records[b.id]={...other,...current,...(last.date?{last:last.last,date:last.date}:{}),n:(current.n||0)+(other.n||0),correct:(current.correct||0)+(other.correct||0),star:!!(current.star||other.star),note:[...new Set([current.note,other.note].filter(Boolean))].join('\n')}
   }
   delete records[alias]
  }
 }
 return records
}

function validPack(p){
 if(p?.version!=='lare-collection-1'||!Array.isArray(p.items)||!p.items.length||!p.docs)throw Error();
 for(const b of p.items){
 if(!/^[a-f0-9]{12}$/.test(b.id)||!Array.isArray(b.o)||b.o.length>14||!Array.isArray(b.src)||!b.src.length||![b.q,b.a,b.ex,...b.o].every(x=>typeof x==='string')||!Array.from(b.a).every(k=>letters.slice(0,b.o.length).includes(k)))throw Error();
 if(b.aliases&&(!Array.isArray(b.aliases)||b.aliases.some(x=>typeof x!=='string'||!/^[a-f0-9]{12}$/.test(x))))throw Error();
 if(b.forum&&(![b.forum.source,b.forum.kind,b.forum.note,b.forum.english,b.forum.zh,b.forum.title,b.cn,b.forum.url].every(x=>typeof x==='string')||!/^https:\/\/(?:www\.reddit\.com\/r\/LandscapeArchitecture\/comments\/|groups\.google\.com\/g\/lare-exam\/c\/)[a-zA-Z0-9_/-]+$/.test(b.forum.url)))throw Error();
 for(const r of b.src)if(!/^[a-z0-9]+$/.test(r.d)||![0,1,2,3].includes(r.s)||!Number.isInteger(r.n)||!p.docs[r.d])throw Error();
 } return p
}
async function cacheArchive(data){
 const idb=await new Promise((ok,bad)=>{let r=indexedDB.open('lare-originals',1);r.onupgradeneeded=()=>r.result.createObjectStore('data');r.onsuccess=()=>ok(r.result);r.onerror=bad});
 return new Promise((ok,bad)=>{let t=idb.transaction('data',data?'readwrite':'readonly'),o=t.objectStore('data'),r=data?o.put(data,'current'):o.get('current');t.oncomplete=()=>{idb.close();ok(r.result)};t.onabort=bad;t.onerror=bad})
}
async function readPackage(file){if(!file)return;try{
 libraryPack=validPack(JSON.parse(await file.text()));if(forumOnly)Object.assign(av,{community:true,s:'',d:'',mode:'',text:'',id:'',pick:[],show:false});page=page===5?5:4;draw(true);
 try{await cacheArchive(libraryPack);toast('题库已保存在此浏览器中')}catch{toast('浏览器未能保存文件，本次可继续使用')}
}catch{toast('请选择 LARE-Study-Pack.json 个人题库文件')}}
const paperLabel=r=>r.l.replace(/^2013 · /,'分科练习 A · ').replace(/^2014 · /,'分科练习 B · ').replace('旧卷','综合卷');
const rowName=r=>codes[r.s]+' · '+paperLabel(r)+' · Q'+r.n;
const linkFile=(u,t)=>typeof u==='string'&&/^https:\/\/drive\.google\.com\/[A-Za-z0-9_?=/.&-]+$/.test(u)?ext(u,t):'';
function progressArchive(){
 if(!libraryPack)return '';
 const a=libraryPack.items, done=a.filter(b=>av.records[b.id]?.n), graded=done.filter(b=>b.a);
 let total=0,ok=0;for(let b of graded){let h=av.records[b.id];total+=h.n;ok+=h.correct||0}
 return '<h3>整卷练习</h3><div class="metrics"><div><b>'+done.length+' / '+a.length+'</b>已练题目</div><div><b>'+(total?Math.round(ok/total*100)+'%':'—')+'</b>自动判分正确率</div><div><b>'+done.filter(b=>!b.a).length+'</b>已自测</div></div>'+btn('page:4','继续整卷练习','outline')
}
function selectBox(id,title,vals,val){return '<label class="select"><select aria-label="'+title+'" data-arc="'+id+'">'+vals.map(([k,v])=>'<option value="'+esc(k)+'" '+(String(k)===val?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'+icon('down',16)+'</label>'}
function archivePage(){
 if(!libraryPack)return '<section class="card box"><h2>个人整卷题库</h2><p>登录个人学习室即可在线使用全部题目，跨设备同步记录。</p><a class="primary openRoom" href="https://lare-personal-studio.acousticrhea5.chatgpt.site/">登录个人学习室</a><details><summary>本地文件模式</summary><p>首次使用请先登录获授权的 GitHub 账号，'+ext(privateDownload,'下载 LARE-Study-Pack.json ↗')+'，再选择该文件。导入内容只保存在此浏览器。</p>'+btn('import','选择个人题库','primary')+'<p class="muted">使用内置题库可直接进入刷题练习或知识库。带有原卷的个人离线版打开即用。</p></details></section>';
 migrateRecords(av.records,libraryPack.items);const all=libraryPack.items,forums=all.filter(b=>b.forum);
 if(!forums.length)av.community=false;
 let papers=new Map();
 for(let b of all)if(!av.community||b.forum)for(let r of b.src)if(!av.s||String(r.s)===av.s)papers.set(r.d,codes[r.s]+' · '+paperLabel(r));
 if(!papers.has(av.d))av.d='';
  
 return '<section class="card arcTools">'+(forums.length?'<div class="forumBar">'+btn('arForum',icon('book',17)+'论坛回忆 · '+forums.length+' 题',av.community?'primary':'outline','aria-pressed="'+!!av.community+'"')+(av.community?'<span>配套模拟题 · 再点返回全部</span>':'<span>考后分享与备考讨论</span>')+btn('arSources','查看原帖','skip')+'</div>':'')+'<div class="arcFilters">'+selectBox('s','科目',[['','全部科目'],...codes.map((c,i)=>[i,c])],av.s)+selectBox('d','试卷',[['','全部试卷'],...papers],av.d)+selectBox('mode','学习范围',[['','所有题目'],['new','未作答'],['auto','自动判分'],['self','对照自测'],['wrong','错题和待复习'],['star','已收藏'],['note','有笔记'],['fig','看图题']],av.mode)+'<label class="search">'+icon('search',17)+'<input id="arcText" aria-label="检索整卷题库" placeholder="搜索题目、考点或 Q25" value="'+esc(av.text)+'"></label></div><div id="arcSummary"></div>'+transferBar()+'</section><div id="arcBody"></div>'
}
const findSource=b=>b.src.find(x=>(!av.d||x.d===av.d)&&(!av.s||String(x.s)===av.s))||b.src[0];
function refreshRows(reset=false){
 if(page!==4||!libraryPack)return;
 let term=av.text.trim().toLowerCase(),num=/^q\s*\d+$/.test(term)?+term.slice(1):0;
 activeRows=libraryPack.items.filter(b=>{if(av.community&&!b.forum)return false;
  if(!b.src.some(x=>(!av.s||av.s===String(x.s))&&(!av.d||av.d===x.d)&&(!num||x.n===num)))return false;
  let h=av.records[b.id]||{},x=bank[b.study??b.related];
  if(av.mode&&!({new:!h.n,auto:b.a,self:!b.a,wrong:h.last===false,star:h.star,note:h.note,fig:b.fig})[av.mode])return false;
  return !term||num||[b.q,b.cn,b.ex,b.forum?.title,...b.o,x?.term,x?.zh,x?.ex,h.note,...b.src.map(rowName)].join(' ').toLowerCase().includes(term)
 });
 if(av.d)activeRows.sort((a,b)=>findSource(a).n-findSource(b).n);
 if(reset||!activeRows.some(b=>b.id===av.id)){av.id=(activeRows.find(b=>!av.records[b.id]?.n)||activeRows[0])?.id||'';av.pick=[];av.show=false}
 showArchive()
}
function showArchive(){
 const b=focusCard=activeRows.find(x=>x.id===av.id),pos=activeRows.indexOf(b),len=activeRows.length,done=activeRows.filter(x=>av.records[x.id]?.n).length;
 storeView();
 $('#arcSummary').innerHTML='<div class="row arcRow"><span>共 '+len+' 题　已练 '+done+'　自动判分 '+activeRows.filter(x=>x.a).length+'</span><div class="actions">'+btn('arClear','清空筛选','skip')+(len?btn('arRandom',icon('shuffle',15)+'随机未做','skip'):'')+'</div></div>';
 if(!b){$('#arcBody').innerHTML='<section class="card empty">这个范围内没有题目。试试其他筛选条件。</section>';return}
 let r=findSource(b),d=libraryPack.docs[r.d],h=av.records[b.id]||{},x=bank[b.study??b.related],auto=!!b.a,lock=av.show,answers=av.pick,correct=answers.slice().sort().join('')===b.a;
 const options=b.o.map((o,i)=>{let v=letters[i],sel=answers.includes(v),yes=lock&&b.a.includes(v);
 return btn('arPick:'+i,'<b>'+v+'</b><span>'+esc(o)+'</span>','option'+(yes?' good':sel?(lock&&auto?' bad':' picked'):'')+(!auto||b.a.length>1?' multi':''),'aria-pressed="'+sel+'" '+(lock?'disabled':''))}).join('');
 const label=auto?(b.a.length>1?'多选 · 选 '+b.a.length+' 项':'单选题'):'对照自测';
 let notes=x?'<div class="arcNote"><b>'+(b.study==null?'相关考点 · ':'')+esc(x.term)+' · '+esc(x.zh)+'</b><p>'+esc(x.ex)+'</p></div>':'';
 let sourceLinks=b.src.map(v=>{let doc=libraryPack.docs[v.d];return '<p>'+esc(rowName(v))+'　'+linkFile(doc.url,doc.paper?'答案卷':'原资料')+' '+linkFile(doc.key,'解答图')+'</p>'}).join('');
 if(b.forum)sourceLinks='<b>'+esc(b.forum.kind)+'</b> · '+ext(b.forum.url,esc(b.forum.source)+' ↗')+'<p>'+esc(b.forum.note)+'</p>';
 let feedback=lock?'<section class="feedback '+(auto&&!correct?'miss':'')+'" id="arcFeedback"><strong>'+(auto?(correct?'回答正确':'回答有误')+'　正确答案 '+b.a.split('').join('、'):'核对思路 · 自测不计入正确率')+'</strong>'+(b.forum?'<h3>'+esc(b.forum.title)+'</h3><p lang="en">'+esc(b.forum.english)+'</p><p>'+esc(b.forum.zh)+'</p>':b.ex?'<p lang="en">'+esc(b.ex)+'</p>':'')+notes+'<div class="sources">'+sourceLinks+'</div>'+(!auto?'<div class="buttons">'+btn('arMark:0','待复习','outline')+btn('arMark:1','已掌握','primary')+'</div>':'')+'</section>':'';
 let start=Math.floor(pos/20)*20;
 $('#arcBody').innerHTML='<div class="layout arc"><article class="card question" id="fullQ"><div class="row"><span class="tag">'+esc(rowName(r))+'</span><div class="actions"><span>'+label+'</span>'+btn('arStar',icon('review',20,!!h.star),'square','aria-label="收藏整卷题目" aria-pressed="'+!!h.star+'"')+'</div></div><h2 lang="en">'+esc(b.q)+'</h2>'+(b.forum?'<details class="fCn" '+(av.translationFor===b.id?'open':'')+'><summary>中文题意</summary><p>'+esc(b.cn)+'</p></details>':'')+(b.fig?'<p class="arcLink">结合原图作答　'+linkFile(d.paper||d.url,'打开原图 ↗')+'</p>':'')+'<div class="options">'+options+'</div>'+feedback+'<div class="row bottom">'+btn('arPrev','上一题','prev',pos?'':'disabled')+'<div class="actions">'+btn('arNext',lock?'下一题':'跳过','skip')+(!lock?btn('arSubmit',auto?'提交答案':'查看解析','primary'):auto?btn('arReset','重做','outline'):'')+'</div></div></article><aside><section class="card progress"><div class="row"><h2>题目导航</h2><span>'+(pos+1)+' / '+len+'</span></div><div class="grid navNums">'+activeRows.slice(start,start+20).map((y,i)=>btn('arJump:'+(start+i),String(av.d?findSource(y).n:start+i+1),y.id===b.id?'at':av.records[y.id]?.last===false?'bad':av.records[y.id]?.n?'good':'')).join('')+'</div><div class="row arcRow">'+btn('arJump:'+Math.max(0,start-20),'前一页','skip',start===0?'disabled':'')+btn('arJump:'+Math.min(len-1,start+20),'后一页','skip',start+20>=len?'disabled':'')+'</div><label class="arcNote">复盘笔记<textarea id="arcMemo" placeholder="记录自己的判断依据…">'+esc(h.note||'')+'</textarea></label><div class="muted">'+(h.n?'已练 '+h.n+' 次 · '+(h.last?'上次通过':'待复习'):'尚未作答')+'</div></section></aside></div>'
}
function archiveAction(a,k){
 if(focusCard?.forum)av.translationFor=$('.fCn')?.open?focusCard.id:'';
 let b=focusCard,idx=activeRows.indexOf(b),len=activeRows.length;
 function go(i){if(!len)return;av.id=activeRows[(i+len)%len].id;av.pick=[];av.show=false;showArchive();$('#fullQ')?.scrollIntoView?.({block:'start'})}
 if(a==='arExport'||a==='arRestore'){transferProgress(a==='arExport');return}
 if(a==='arForum'){Object.assign(av,{community:!av.community,s:'',d:'',mode:'',text:'',id:'',show:false,pick:[]});draw();return}
 if(a==='arSources'){let refs=[...new Map(libraryPack.items.filter(t=>t.forum).map(t=>[t.forum.note,t.forum])).values()];modal('考生回忆与原帖','<div class="detail"><p>包含考后回忆、模拟题讨论和备考建议。题干、选项与答案均为另写的模拟练习。</p>'+refs.map(x=>'<p><b>'+esc(x.kind)+'</b> · '+ext(x.url,esc(x.source)+' ↗')+'</p><p>'+esc(x.note)+'</p>').join('<hr>')+'</div>');return}
 if(a==='arClear'){Object.assign(av,{community:false,s:'',d:'',mode:'',text:'',id:''});draw();return}
 if(!b)return;
 const record=()=>av.records[b.id]??={};
 function mark(ok){let h=record();h.n=(h.n||0)+1;h.correct=(h.correct||0)+Number(ok);h.last=ok;h.date=stamp();storeView()}
 switch(a){
 case 'arPick':if(av.show)return;let l=letters[k];av.pick=b.a.length===1?[l]:av.pick.includes(l)?av.pick.filter(x=>x!==l):[...av.pick,l];break;
 case 'arReset':av.show=false;av.pick=[];break;
 case 'arStar':record().star=!record().star;break;
 case 'arSubmit':if(av.show)return;if(b.a&&av.pick.length!==b.a.length)return toast('请选择 '+b.a.length+' 项');av.show=true;if(b.a)mark(av.pick.slice().sort().join('')===b.a);showArchive();$('#arcFeedback')?.scrollIntoView?.({block:'nearest'});return;
 case 'arMark':if(!av.show||b.a)return;mark(!!k);return go(idx+1);
 case 'arNext':return go(idx+1);
 case 'arPrev':return go(idx-1);
 case 'arJump':return go(k);
 case 'arRandom':{let todo=activeRows.filter(x=>!av.records[x.id]?.n&&x!==b);if(!todo.length)return toast('当前范围没有其他未做题');return go(activeRows.indexOf(mix(todo)[0]))}
 } showArchive()
}
document.addEventListener('input',e=>{let t=e.target;if(t.id==='arcMemo'&&focusCard){(av.records[focusCard.id]??={}).note=t.value;storeView()}if(t.id==='arcText'){av.text=t.value;clearTimeout(searchTimer);searchTimer=setTimeout(()=>refreshRows(true),180)}});
document.addEventListener('change',e=>{let k=e.target.dataset.arc;if(['s','d','mode'].includes(k)){av[k]=e.target.value;if(k==='s')av.d='';av.id='';draw()}});
if(bundledCollection||forumOnly||(typeof location!=='undefined'&&location.hash==='#archive')){page=4;if(forumOnly&&!av.community)Object.assign(av,{community:true,s:'',d:'',mode:'',text:'',id:'',show:false,pick:[]})}
if(!bundledCollection&&typeof indexedDB!=='undefined')cacheArchive().then(v=>{if(v&&!libraryPack){libraryPack=validPack(v);if(page===4||page===3||page===5)draw()}}).catch(()=>{});


function hero(){
let ttl=page?pages[page]:'快速刷题';
let body=[(pack?btn('bank',icon('book',17)+(S.kind<2?'综合练习':types[S.kind])+icon('down',15),'picker'):btn('import',icon('book',17)+'导入题库','picker upload'))+btn('subjects',icon('layers',17)+(S.mode|| (S.s<0?'四科混合':codes[S.s]))+icon('down',15),'picker')+btn('count',icon('list',17)+S.qs.length+' 题'+icon('down',15),'picker'),
'按科目浏览，搜索中英文考点与解析。','集中复习错题、收藏和不确定的题目。','查看各科练习表现，找出下一步的复习重点。',libraryPack?'原卷与专项练习 · '+libraryPack.items.length+' 道去重题目':'按试卷、科目与题号练习个人资料'][page];
return '<section class="hero"><div class="land"></div><div class="intro"><h1>'+ttl+'</h1><div class="controls">'+body+'</div></div></section>'}
function diagram(id){if(!pack)return '';
let v='';
if(id===61){for(let i=0;i<4;i++){let dx=[22,16,6,12][i];v+='<g transform="translate('+(i*130+9)+' 5)"><rect width="112" height="90" rx="7" fill="#e8f1e8"/>';for(let j=-2;j<=2;j++)v+='<path d="M'+(55+j*dx)+' 0 q -14 25 0 48 t 0 42" fill="none" stroke="#438069" stroke-width="1.6"/>';v+='<text x="56" y="112">Zone '+('ABCDEF'[i])+'</text></g>'}}
if(id===65)v='<path d="M55 10V108H501" stroke="#455d57" fill="none"/><path d="M55 106C114 106 102 18 172 18S216 103 489 106" fill="none" stroke="#127259" stroke-width="3"/><path d="M55 106C193 106 190 52 283 52S390 105 489 106" fill="none" stroke="#a96330" stroke-width="3" stroke-dasharray="7 4"/><text x="28" y="24">Flow</text><text x="461" y="126">Time</text>';
if(id===78)v='<path d="M85 22H437V103H85Z M85 22L437 103M437 22L85 103" fill="none" stroke="#799c8c" stroke-dasharray="5 4"/>'+['A 101.10','B 99.80','C 100.90','D 101.20','Rim 100.00'].map((t,i)=>'<g transform="translate('+[85,437,437,85,261][i]+' '+[22,22,103,103,62][i]+')"><rect x="-54" y="-14" width="108" height="28" rx="5" fill="'+(i===4?'#c9e1d4':'#e3ede5')+'"/><text y="5">'+t+'</text></g>').join('');
return v?'<svg class="diagram" role="img" aria-label="'+({61:'Contour spacing in zones A, B, C and D is 22, 16, 6 and 12 map units',65:'Solid curve peaks at an earlier time and greater discharge than dashed curve',78:'Rim 100.00, A 101.10, B 99.80, C 100.90, D 101.20'})[id]+'" viewBox="0 0 520 134" text-anchor="middle">'+v+'</svg>':''}
function right(q){return q.order.map((v,i)=>bank[q.id].answer.includes(v)?'ABCDEF'[i]:'').filter(Boolean).join('、')}
function explanation(b){return '<h3>'+b.term+' <span>· '+b.zh+'</span></h3><p lang="en">'+b.en+'</p><p>'+b.ex+'</p>'+sourceBlock(b)}
function question(){
let q=current(),b=bank[q.id],locked=q.ok!=null,u=db.unsure.includes(q.id);
let choices=q.order.map((v,i)=>{let chosen=q.picked.includes(v),yes=b.answer.includes(v),cl=locked?(yes?' good':chosen?' bad':''):chosen?' picked':'';
return btn('answer:'+v,'<b>'+'ABCDEF'[i]+'</b><span>'+b.options[v]+'</span>'+(locked&&(yes||chosen)?icon(yes?'check':'close',20):''),'option'+cl+(b.multi?' multi':''),'aria-pressed="'+chosen+'" '+(locked?'disabled':''))}).join('');
let result=locked?'<section class="feedback '+(q.ok?'':'miss')+'" tabindex="-1" role="status"><strong>'+icon(q.ok?'check':'close',18)+(q.ok?'回答正确':'回答有误')+'　正确答案 '+right(q)+'</strong>'+explanation(b)+'<label>复盘笔记<textarea placeholder="用一句话写下判断依据或易错点…" data-note="'+q.id+'">'+esc(db.notes[q.id]||'')+'</textarea></label></section>':'';
return '<article class="card question" id="quiz"><div class="row meta"><div class="tags"><span class="tag">'+codes[b.s]+'<span class="longname"> · '+sections[b.s]+'</span></span><span class="position">'+(S.pos+1)+'/'+S.qs.length+'</span><span>'+(b.multi?'多选题 · 选 '+b.answer.length+' 项':b.options.length===2?'判断题':'单选题')+'</span></div><div class="actions">'+(b.kind===3?'':btn('translate',icon('translate',19)+(translation?'隐藏译文':'中文翻译'),translation?'saved':'','aria-pressed="'+translation+'"'))+'<i></i>'+bmark(q.id)+'</div></div><div class="origin">'+sourceName(b)+'</div><h2 lang="en">'+b.q+'</h2>'+(translation?'<p class="cn">'+b.cn+'</p>':'')+diagram(q.id)+'<div class="options">'+choices+'</div>'+result+
'<div class="row bottom">'+btn('unsure',icon('flag',18,u)+(u?'已标记不确定':'不确定'),u?'uncertain':'','aria-pressed="'+u+'"')+'<div class="actions">'+(S.pos>0?btn('prev','上一题','prev'):'')+(!locked?btn('skip','跳过','skip'):'')+btn(locked?'next':'submit',locked?(answered()===S.qs.length?'查看结果':'下一题'):'提交答案','primary')+'</div></div></article>'}
function panel(){
let n=answered(),len=S.qs.length;
return '<aside><section class="card progress"><div class="row"><h2>答题进度</h2>'+btn('pause',icon('clock',17)+'<span id="time">'+time()+'</span>'+icon(paused?'play':'pause',15),'timer','aria-label="'+(paused?'继续计时':'暂停计时')+'"')+'</div><div class="row pct"><span>已答 <b>'+n+'</b> / '+len+'</span><span>'+Math.round(n/len*100)+'%</span></div><div class="track"><div style="width:'+n/len*100+'%"></div></div><div class="grid">'+S.qs.map((q,i)=>btn('jump:'+i,(i+1)+(db.unsure.includes(q.id)?'<em></em>':''),(q.ok==null?'':q.ok?'good':'bad')+(S.pos===i?' here':''),'aria-label="第 '+(i+1)+' 题，'+(q.ok==null?'未答':q.ok?'答对':'答错')+'"')).join('')+'</div><div class="legend"><span>当前</span><span>答对</span><span>答错</span><span>未答</span></div>'+btn('end','结束本组','outline full')+'</section>'+flash()+'</aside>'}
function flash(){let pool=bank.filter(b=>!S.qs.some(q=>q.id===b.id)&&(b.kind===S.kind||S.kind<0&&b.kind<2));if(!pool.length)return '';if(!pool.some(b=>b.id===word))word=pool[0].id;let b=bank[word];return '<section class="card flash"><div class="row"><strong>'+icon('leaf',19)+'考点速记</strong>'+btn('word',icon('refresh',16)+'换一个')+'</div><button class="term" data-a="detail:'+b.id+'">'+b.term+'<small>'+b.zh+'</small></button><p>'+b.ex+'</p></section>'}
function draw(top=false){
$('nav').innerHTML=[5,0,1,2,3,4].map(i=>btn('page:'+i,icon(icons[i],19)+pages[i],page===i?'active':'',page===i?'aria-current="page"':'')).join('');
if(page===5){main.innerHTML=planPage();if(top)window.scrollTo(0,0);return}
main.innerHTML=hero()+(page===0?S.done?summary():'<div class="layout">'+question()+panel()+'</div>':page===4?archivePage():page===3?stats()+(libraryPack?'<section class="card box archiveStats">'+progressArchive()+'</section>':''):library());if(page===4)refreshRows();
if(top)window.scrollTo(0,0)}
function move(p){S.pos=p;translation=false;save();draw();if($('#quiz').getBoundingClientRect().top<0)$('#quiz').scrollIntoView({block:'start'})}
function submit(){
let q=current(),b=bank[q.id];if(q.ok!=null)return;
if(q.picked.length!==b.answer.length)return toast(b.multi?'请选择 '+b.answer.length+' 项答案':'请先选择一项答案');
q.ok=q.picked.every(v=>b.answer.includes(v));let h=db.hist[q.id]??={n:0,c:0};h.n++;h.c+=+q.ok;h.last=q.ok;db.days[stamp()]=(db.days[stamp()]||0)+1;save();draw();
let feedback=$('.feedback');if(feedback.getBoundingClientRect().bottom>innerHeight)feedback.scrollIntoView({block:'center',behavior:'smooth'})}
function next(){if(answered()===S.qs.length)return finish();let p=S.pos;do p=(p+1)%S.qs.length;while(S.qs[p].ok!=null);move(p)}
function finish(){S.done=true;save();draw(true)}

function summary(){
let n=answered(),bad=S.qs.filter(q=>q.ok===false).length;
return '<section class="card box"><div class="row"><h2>本组结果</h2><span>练习用时 '+time()+'</span></div><div class="metrics"><div><b>'+correct()+' / '+S.qs.length+'</b>答对</div><div><b>'+bad+'</b>答错</div><div><b>'+(S.qs.length-n)+'</b>未答</div></div><div class="buttons">'+btn('again','再来一组','primary')+(bad?btn('retry','重练本组错题','outline'):'')+(n<S.qs.length?btn('resume','继续未答题','outline'):'')+'</div><h3>逐题回顾</h3>'+S.qs.map((q,i)=>'<details><summary><span class="'+(q.ok==null?'':q.ok?'success':'error')+'">'+(i+1)+' · '+(q.ok==null?'未答':q.ok?'正确':'错误')+'</span> '+bank[q.id].q+'</summary>'+diagram(q.id)+q.order.map((v,j)=>'<p>'+'ABCDEF'[j]+'. '+bank[q.id].options[v]+(q.picked.includes(v)?'　✓ 你的选择':'')+'</p>').join('')+'<strong>正确答案 '+right(q)+'</strong>'+explanation(bank[q.id])+'</details>').join('')+'</section>'}
const lists=()=>[wrong(),db.saved,db.unsure,Object.keys(db.notes).filter(k=>db.notes[k].trim()).map(Number)],labels=['错题','收藏','不确定','笔记'];
function library(){return '<section class="card box">'+(page===1&&pack?'<div class="tabs">'+[-1,-2,2,3,4].map(i=>btn('libraryType:'+i,i===-1?'全部资料':i===-2?'综合练习':types[i],libtype===i?'on':'')).join('')+'</div>':'')+(page===2?'<div class="tabs">'+lists().map((a,i)=>btn('tab:'+i,labels[i]+' '+a.length,i===tab?'on':'')).join('')+'</div>':'')+'<div class="row filters"><label class="search">'+icon('search',19)+'<input aria-label="搜索" placeholder="搜索英文术语、中文考点或题目" value="'+esc(query)+'"></label><div class="select"><select aria-label="按科目筛选" id="filter">'+['全部科目',...codes].map((x,i)=>'<option value="'+(i-1)+'" '+(filter===i-1?'selected':'')+'>'+x+'</option>').join('')+'</select>'+icon('down',16)+'</div></div><div id="results">'+results()+'</div></section>'}
function filtered(){return (page===2?lists()[tab]:ids(-1).filter(i=>libtype===-1||(libtype===-2?bank[i].kind<2:bank[i].kind===libtype)).sort((a,b)=>bank[a].kind-bank[b].kind)).map(id=>bank[id]).filter(b=>(filter<0||b.s===filter)&&[b.zh,b.term,b.q,b.en,b.ex,b.cn,sourceName(b),...b.options,db.notes[b.id],codes[b.s]].join(' ').toLowerCase().includes(query.trim().toLowerCase()))}
function results(){let a=filtered();return !a.length?'<div class="empty">'+icon(page===1?'search':'review',32)+'<h3>'+(query||filter>=0||page===1&&libtype>=0?'没有匹配的内容':'还没有'+labels[tab])+'</h3><p>'+(query||filter>=0||page===1&&libtype>=0?'试试其他关键词或科目。':['答错的题会自动收录，重练答对后移出。','点击题目右上角的书签即可收藏。','遇到拿不准的题，点击“不确定”即可标记。','答题后，可在解析下方写下复盘笔记。'][tab])+'</p>'+btn(query||filter>=0||page===1&&libtype>=0?'clear':'page:0',query||filter>=0||page===1&&libtype>=0?'清除筛选':'去刷题','outline')+'</div>':'<div class="row found"><span>共 '+a.length+(page===1?' 条考点记录':' 道题')+'</span>'+btn('drill','练习所选范围 · '+Math.min(10,a.length)+' 题','primary')+'</div><div class="entries">'+a.map(b=>'<section><div class="row"><span class="tag">'+codes[b.s]+' · '+(b.kind<2?'综合练习':types[b.kind])+'</span>'+bmark(b.id)+'</div><button class="entry" data-a="detail:'+b.id+'"><strong>'+b.term+'</strong><span>'+b.zh+'</span><p>'+esc(page===2?(tab===3?db.notes[b.id]:b.q):b.ex)+'</p></button></section>').join('')+'</div>'}
function detail(id){let b=bank[id];modal('考点解析 · '+codes[b.s],'<div class="detail">'+explanation(b)+'<hr><h3>关联练习</h3><p>'+b.q+'</p>'+diagram(id)+'<p>'+b.cn+'</p><label>复盘笔记<textarea data-note="'+id+'" placeholder="记录自己的理解…">'+esc(db.notes[id]||'')+'</textarea></label><div class="buttons">'+btn('single:'+id,'练习这道题','primary')+bmark(id)+(db.unsure.includes(id)?btn('unmark:'+id,'移除不确定标记','outline'):'')+'</div></div>')}
function stats(){
const sum=a=>{let n=0,c=0,m=0;for(let id of a){let h=db.hist[id];if(h){n+=h.n;c+=h.c;m++}}return {n,c,m,rate:n?Math.round(c/n*100)+'%':'—'}};
let all=sum(ids(-1));return '<section class="card box"><div class="row"><h2>快速练习概览</h2><span>累计练习 '+Object.keys(db.days).length+' 天</span></div><div class="metrics"><div><b>'+(db.days[stamp()]||0)+'</b>今日作答</div><div><b>'+all.m+' / '+bank.length+'</b>已练题目</div><div><b>'+all.rate+'</b>累计正确率</div></div><h3>分科表现</h3>'+sections.map((sec,i)=>{let h=sum(ids(i));return '<div class="subject"><div><b>'+codes[i]+' · '+sec+'</b><small>'+names[i]+'</small><div class="track"><div style="width:'+(100*h.m/ids(i).length)+'%"></div></div><span>已练 '+h.m+' / '+ids(i).length+'　作答 '+h.n+' 次　正确率 '+h.rate+'</span></div>'+btn('set:'+i,'专项练习','outline')+'</div>'}).join('')+'<p class="muted">进度条按已练过的不同题目统计。正确率包含重复作答，不代表考试通过概率。记录仅保存在本浏览器中。</p></section>'}
function guide(){modal('备考指南','<div class="detail">'+(!embedded?btn('import','导入个人题库','outline')+'<p>导入只读取本地文件，题库和记录保存在当前浏览器中。请勿在共享设备上导入。</p>':'')+'<h3>先做一组，再定复习重点</h3><p>从四科混合开始，先读英文，留意题目问的是第一步、最佳方案，还是两项必要条件。需要时展开中文题意。多选题必须全部选对。</p><h3>用错题和猜对的题复盘</h3><p>拿不准就标记“不确定”，即使答对也能在复习本中找到。提交后，对照中英解析，用一句话记下判断依据。过几天再按错题或科目重练，错题答对后自动移出。</p>'+documentMenu()+'<hr><h3>整卷与模拟题怎么用</h3><p>整卷题库可按原卷和题号筛选。自动判分题采用整理后的答案键，自测题请结合解析或原图核查。两种练习单独统计，部分考点相同，不要将数量相加。旧资料的合同和规范表述需按当前项目核实。</p><p>专项模拟为原创训练，按公开考纲与课程主题编写。参考 '+ext('https://www.clarb.org/exam/how-to-prepare/','CLARB 备考及免费演示')+'、'+ext('https://learn.asla.org/lare-prep','ASLA 课程')+' 和 '+ext('https://www.reddit.com/r/LandscapeArchitecture/comments/1sb1p5b/grading_drainage_and_stormwater_management_lare/','考生计算题时间管理讨论')+'。先跳过耗时计算，复盘时写出单位换算与依据。</p><h3>考试范围与备考资源</h3><p>'+ext('https://www.clarb.org/wp-content/uploads/2026/09/CLARB-Candidate-Handbook.pdf#page=8','CLARB · 2026 考生手册')+'　按四科考纲检查知识缺口。这里的混合组按科目轮换，没有按正式考试权重组卷。</p><p>'+ext('https://www.clarb.org/resource/l-a-r-e-practice-exams/','CLARB · 官方练习')+'　用官方资源熟悉正式题型与操作。本应用提供单选、多选和读图练习，快速练习为学习与改编材料，正式考试操作请以官方演示为准。</p><p>'+ext('https://www.asla.org/become-a-la/getting-licensed/lare-prep-resources','ASLA · 备考中心')+' 和 '+ext('https://www.asla.org/news-insights/books-by-asla-members/lare-prep-books','推荐书目')+'　结合专项课程与参考书核对薄弱概念。</p><p>'+ext('https://www.reddit.com/r/LandscapeArchitecture/comments/1v19h72/lare_practice_exams/','Reddit · 考生复盘经验')+'　错题和猜对的题都值得写下理由。社区经验仅供参考。</p><p class="muted">非官方学习工具。专业判断需结合题设、适用法规和具体合同。练习记录仅保存在当前浏览器。</p></div>')}
function keys(){modal('键盘快捷键',[['A – F / 1 – 6','选择选项'],['Enter','提交答案或继续'],['T','显示或隐藏题意翻译'],['Shift + B','收藏或取消收藏'],['U','标记或取消不确定'],['Esc','关闭弹窗']].map(a=>'<div class="subject"><kbd>'+a[0]+'</kbd><span>'+a[1]+'</span></div>').join(''))}
let pending;
function replace(arr,s=-1,mode='',kind=S.kind){if(!arr.length)return toast('没有可用题目');pending={arr,s,mode,kind};if(!S.done&&(answered()||S.qs.some(q=>q.picked.length)))return modal('切换练习？','<p>将替换当前这组题。已提交的答题记录、错题、收藏和笔记会保留。</p><div class="buttons">'+btn('close','继续当前练习','outline')+btn('confirm','开始新练习','primary')+'</div>');confirmStart()}
function confirmStart(){dlg.close();start(pending.arr,pending.s,pending.mode,pending.kind);draw(true)}
function toggle(arr,id){if(arr.includes(id))arr.splice(arr.indexOf(id),1);else arr.push(id);save()}
function action(data){
let [a,v]=data.split(':'),k=Number(v),q=current(),b=bank[q.id];
if(a.startsWith('pl'))return planAction(a,k);
if(a==='arExport'||a==='arRestore')return transferProgress(a==='arExport');
if(a.startsWith('ar'))return archiveAction(a,k);switch(a){
case 'page':if(page===5){running=false;screen=-1;saveLesson()}libtype=-1;page=k;query='';filter=-1;tab=0;draw(true);break;
case 'keys':keys();break;case 'guide':guide();break;case 'close':dlg.close();break;
case 'import':$('#packfile').click();break;
case 'bank':modal('选择题库','<div class="menu">'+[-1,2,3,4].map(i=>btn('source:'+i,'<span>'+(i<0?'综合练习':types[i])+'<small>'+(['','','根据讲义编写的补充题','看中文定义选英文术语','公开备考方向 · 原创案例与计算题'][i]||'从各套练习中轮换抽取')+' · '+poolIds(S.s,i).length+' 题</small></span>'+(S.kind===i?icon('check'):''))).join('')+'</div><p>按当前科目组题，优先抽取练习次数少的题。</p>');break;
case 'source':replace(group(S.s,S.mode?10:S.qs.length,k),S.s,'',k);break;
case 'subjects':modal('选择练习科目','<div class="menu">'+[-1,0,1,2,3].map(i=>btn('set:'+i,'<span>'+(i<0?'四科混合':codes[i]+' · '+sections[i])+'<small>'+(i<0?'轮换练习全部四科':names[i])+'</small></span>'+(S.s===i&&!S.mode?icon('check'):''))).join('')+'</div>');break;
case 'count':modal('每组题量','<p>选择题量后重新组题，优先抽取练习次数少的题目。</p><div class="menu">'+[...new Set([5,10,15,20,Math.min(20,poolIds(S.s,S.kind).length)].filter(n=>n<=poolIds(S.s,S.kind).length))].sort((a,b)=>a-b).map(n=>btn('size:'+n,n+' 题'+(n===S.qs.length?icon('check'):''))).join('')+'</div>');break;
case 'size':replace(group(S.s,k),S.s);break;
case 'set':replace(group(k,[5,10,15,20].includes(S.qs.length)?S.qs.length:10),k);break;
case 'confirm':confirmStart();break;
case 'answer':if(q.ok!=null)break;if(b.multi){if(q.picked.length>=b.answer.length&&!q.picked.includes(k))return toast('已选满，请先取消一项');toggle(q.picked,k)}else q.picked=[k];save();draw();break;
case 'translate':if(b.kind===3)break;translation=!translation;draw();break;
case 'save':toggle(db.saved,k);toast(db.saved.includes(k)?'已加入收藏':'已取消收藏');draw();if(dlg.open)detail(k);break;
case 'unsure':toggle(db.unsure,q.id);toast(db.unsure.includes(q.id)?'已加入复习本 · 不确定':'已移除标记');draw();break;
case 'unmark':toggle(db.unsure,k);dlg.close();draw();break;
case 'submit':submit();break;case 'next':next();break;case 'skip':if(S.qs.filter(x=>x.ok==null).length===1)toast('只剩这一题，可作答或结束本组');else next();break;
case 'prev':move(S.pos-1);break;case 'jump':move(k);break;
case 'pause':paused=!paused;draw();toast(paused?'计时已暂停':'计时已继续');break;
case 'word':word=mix(poolIds(-1,S.kind).filter(i=>i!==word&&!S.qs.some(x=>x.id===i)))[0];$('.flash').outerHTML=flash();break;
case 'end':if(answered()===S.qs.length)finish();else modal('结束本组练习？','<p>还有 '+(S.qs.length-answered())+' 题未答。未答题不计入正确率，你可以在结果页继续作答。</p><div class="buttons">'+btn('close','继续练习','outline')+btn('finish','查看结果','primary')+'</div>');break;
case 'finish':dlg.close();finish();break;case 'again':replace(group(S.s,S.mode?10:S.qs.length),S.s);break;
case 'retry':replace(S.qs.filter(x=>x.ok===false).map(x=>x.id),S.s,'错题重练');break;
case 'resume':S.done=false;move(S.qs.findIndex(x=>x.ok==null));break;
case 'tab':tab=k;query='';filter=-1;draw();break;case 'libraryType':libtype=k;draw();break;case 'clear':libtype=-1;query='';filter=-1;draw();break;
case 'detail':detail(k);break;case 'single':replace([k],bank[k].s,'考点练习',bank[k].kind);break;
case 'drill':{let a=filtered();replace(mix(a.map(x=>x.id)).slice(0,10),filter,page===1?'考点练习':labels[tab]+'重练',a.every(b=>b.kind===a[0].kind)?a[0].kind:defaultType);break;}
}}
$('#packfile').addEventListener('change',e=>{readPackage(e.target.files[0]);e.target.value=''});
document.addEventListener('click',e=>{let el=e.target.closest('[data-a]');if(el&&!el.disabled)action(el.dataset.a)});
document.addEventListener('input',e=>{let t=e.target;if(t.matches('.search input')&&t.id!=='arcText'){query=t.value;$('#results').innerHTML=results()}if(t.dataset.note){db.notes[t.dataset.note]=t.value;save()}});
document.addEventListener('change',e=>{if(e.target.id==='filter'){filter=+e.target.value;$('#results').innerHTML=results()}});
dlg.addEventListener('close',()=>{if(page===2)draw()});
document.addEventListener('keydown',e=>{if(dlg.open||page||S.done||e.metaKey||e.ctrlKey||e.altKey||e.repeat||e.target.matches('input,textarea,select'))return;
let c=e.key.toLowerCase(),q=current();if(c==='enter'&&e.target.matches('button'))return;
let i='123456'.indexOf(c);if(i<0)i='abcdef'.indexOf(c);if(i>=q.order.length)i=-1;if(c==='f'&&q.order.length<6)i=-1;
let a=i>=0?'answer:'+q.order[i]:({t:'translate',f:'unsure',u:'unsure',enter:q.ok==null?'submit':'next'})[c];
if(c==='b'&&e.shiftKey)a='save:'+q.id;if(a){e.preventDefault();action(a)}});
const course=[["区分调查与分析",[0,2,573],"把一道题里的现场事实和推断各写一条。","inventory site survey reconnaissance"],["边界与测量基准",[1,85,571],"指出核对地界和高程各自需要的依据。","boundary survey datum benchmark parcel"],["地图比例与空间数据",[87,293,570],"说明地图分辨率如何影响选址结论。","scale map aerial gis resolution contour"],["管线与交通调查",[16,222,236],"标出一处地下冲突，列明开挖前还缺什么资料。","utility utilities traffic circulation pedestrian"],["法规与用地容量",[13,80,226],"算一遍容积率，再核对退界后的可建范围。","density setback zoning zoning ordinance floor area"],["地役权与许可",[6,279,282],"分清所有权、通行权和建设许可。","easement permit deed legal regulation"],["周测 · 核实资料来源",[91,261,273],"把本周误判分为数据缺失、单位错误和过度推断。","survey zoning inventory"],["土壤剖面与排水",[3,167,221],"比较砂土与黏土的排水行为，写出现场验证办法。","soil clay sand texture drainage infiltration"],["地形与微气候",[90,168,209],"画出坡向、日照和夜间冷空气的流向。","climate aspect slope wind solar frost"],["汇水区与洪泛区",[11,242,250],"沿山脊划分水界，核查道路或管涵是否改变汇流。","flood watershed drainage runoff divide"],["湿地识别与分类",[4,84,230],"按水源、土壤和优势植被区分湿地。","wetland bog fen marsh swamp"],["生境与植被演替",[14,169,292],"解释一道道路选线题如何影响生境连通。","habitat invasive vegetation succession wildlife"],["污染与环境调查",[237,271,211],"列出从历史记录调查进入现场取样的理由。","environmental contamination brownfield hazardous pollution"],["周测 · 生态适宜性",[233,244,288],"用一张机会与限制清单解释最容易误选的地块。","ecological soil impact suitability"],["识别利益相关方",[17,215,253],"找出决策方、受影响群体和容易被遗漏的人。","stakeholder engagement participation"],["抽样与参与偏差",[7,12,83],"为漏掉的人群选一种不同的招募方式。","survey outreach sample focus group"],["工作坊与沟通",[8,241,296],"比较收集意见、共同设计和正式听证的产出。","meeting charrette public workshop"],["文化与历史资源",[19,212,248],"举例说明保留、修缮和重建的差别。","historic cultural preservation archaeological"],["视域与感官影响",[15,220,234],"分别从观察点和受影响人群判断影响。","view visual noise air quality"],["社区与开发影响",[224,251,252],"解释一项开发对邻里交通或公共资源的影响。","community transit development context neighborhood"],["周测 · 综合叠图",[2,278,574],"先剔除硬性禁建区，再给剩余地块排序。","analysis overlay data suitability"],["任务书与工作范围",[18,210,232],"列清委托成果和需要另行授权的工作。","scope program proposal consultant"],["工作分解与资源",[264,267,572],"把项目拆成工作包，指出一个人员冲突。","schedule resource staffing project management"],["关键路径和时差",[9,162,568],"用两条并行路径解释延期是否传到竣工日。","critical path float duration milestone"],["合同、费用与风险",[223,245,274],"比较固定总价、限额计时和增加服务的风险。","contract fee budget liability"],["综合计时 A · 调查与生态",[219,259,265],"记录选择错误资料或混淆生态条件的题目。","site ecology inventory"],["综合计时 B · 管理与公众",[10,258,277],"复述两道错题的行动顺序与责任人。","project management public"],["科末复盘 · 场地分析",[233,266,575],"闭卷说明调查、分析、参与和管理各自的关键成果。","inventory management"],["尺度与规划类型",[23,182,325],"说明区域、社区和场地三个尺度分别要交付什么。","plan regional comprehensive policy"],["分区与设计导则",[309,339,342],"区分强制性指标和指导性建议。","zoning ordinance guideline land use"],["公平与公共服务",[326,351,378],"用真实步行距离识别服务空白。","equity access transit community"],["生态保护与韧性",[22,319,322],"为敏感生境划出保护范围和可接受穿越点。","habitat buffer riparian conservation"],["历史景观与再利用",[100,330,341],"比较保留历史特征与适应新用途的取舍。","historic reuse preservation brownfield"],["选址与尽职调查",[25,338,363],"列出两项否决条件，再比较候选地。","feasibility suitability selection constraint"],["周测 · 规划决策",[38,312,335],"把错误归入规划尺度、硬性条件或长期影响。","planning resources environment"],["需求与功能面积",[299,344,577],"将使用人数换算为空间需求，核查净面积与总面积。","program area space capacity"],["邻接与功能分区",[20,318,324],"画一张必须相邻和必须分开的关系图。","adjacency relationship diagram function"],["总体规划流程",[117,340,357],"按目标、备选方案、评价、实施排列成果。","master framework park open space"],["概念表达与比例",[108,345,373],"把不同图纸单位统一后复核方案尺寸。","concept scale drawing diagram"],["备选方案评价",[32,183,333],"用同一组指标为两套方案说明优缺点。","alternative evaluation performance criteria"],["分期与投资顺序",[107,114,581],"说明没有二期时，一期能否独立开放。","phase phasing implementation construction"],["周测 · 概念到实施",[112,334,359],"口述总体规划到分期建设的关键交付物。","design master plan"],["步行与车行冲突",[24,27,106],"追踪一条上学路线上的交叉冲突。","pedestrian road traffic intersection"],["通用设计与连续净宽",[28,116,576],"沿整条路线寻找最窄处和中断点。","accessible accessibility route path"],["游乐与公共安全",[21,33,118],"按监护视线、年龄分区和通行距离核查选址。","playground safety children surveillance"],["朝向与空间布置",[31,352,579],"旋转场地构件，重新核对净距、出入口与日照。","orientation solar shade sun dimension"],["后勤与停车组织",[37,111,578],"将装卸路线与公共入口分开，保留检修空间。","parking vehicle service access"],["视线与噪声",[30,36,308],"画出视线遮挡、照明范围与声源位置。","noise lighting visual view barrier"],["周测 · 场地综合布置",[26,303,360],"用安全、可达、维护三个条件检验方案。","layout site design"],["种植与灌溉分区",[29,353,369],"依据光照和需水量分区，说明植物选择。","plant irrigation tree landscape vegetation"],["材料与全寿命成本",[35,102,348],"比较初始成本、维护频率和更换周期。","material maintenance cost pavement"],["低影响开发",[113,329,355],"追踪径流从源头到末端的路径。","water runoff stormwater permeable"],["设计深化与估价",[101,305,306],"区分价值工程与简单删减，核对方案功能。","design development estimate budget value"],["综合计时 A · 规划",[336,382,386],"复盘选错计划类型或决策阶段的题目。","policy planning"],["综合计时 B · 设计",[317,364,368],"逐项说明最难的场地方案为何满足关键限制。","schematic site design"],["科末复盘 · 方案判断",[109,327,367],"选一套方案，闭卷说明目标、制约和评价证据。","design evaluation"],["图纸目录与索引",[51,434,468],"沿图号和索引找到一处平面与剖面的对应关系。","sheet drawing plan index"],["现状拆除与保护",[45,55,429],"确定先保护还是先拆除，标出禁止扰动区。","demolition protection tree existing"],["定位与坐标放线",[44,139,442],"用两个控制点说明如何把设计位置放到现场。","layout dimension coordinate stake"],["种植图与苗木表",[124,472,476],"核对平面数量、植物规格和现场验收。","plant tree nursery planting"],["照明与灌溉配合",[58,137,447],"寻找管线、灯具与根区的一处冲突。","lighting irrigation fixture sprinkler"],["图纸会审与比例",[50,129,585],"列出冲突的文件与修订号，明确澄清路径。","coordination discrepancy detail scale"],["周测 · 文件一致性",[120,439,475],"说明平面、节点、规格书分别控制哪些信息。","drawing plan coordination"],["材料分层与节点",[59,473,464],"从面层向下口述铺装各层的作用。","pavement paving section detail"],["混凝土与接缝",[49,438,466],"比较缩缝、施工缝和钢筋的作用。","concrete reinforcement joint"],["连接件与基础",[57,424,455],"为不同材料接触面选择合理的固定与隔离做法。","anchor metal footing foundation wood"],["台阶与扶手净距",[444,448,469],"将扶手突出量换算为墙面之间所需净距。","stair ramp accessible handrail"],["技术规格的结构",[48,423,461],"把材料、安装步骤和验收条件放入正确章节。","specification manual product execution"],["性能与替代品",[41,462,587],"写一个可测的验收指标并判断是否允许替代。","substitution performance mock material"],["周测 · 节点与选材",[131,445,449],"重画一道易错节点，注明尺寸、材料和固定方式。","detail materials construction"],["招标公告与投标须知",[190,453,122],"指出在哪里查投标流程，在哪里查技术要求。","bid advertisement instruction tender"],["补遗与报价比较",[40,56,584],"统一备选项和补遗范围后再比较报价。","addendum alternate bidder bid"],["担保、保险与责任",[126,185,186],"用一个违约情境说明各类担保谁受保护。","bond insurance liability indemnity"],["计价与工程量",[121,586,588],"区分损耗、实测数量、单价与总价风险。","estimate quantity price cost lump"],["开工前会议与权限",[52,192,430],"明确现场指令由谁发给谁，哪些人需留档。","meeting authority contractor communication"],["报审与样板",[42,432,589],"区分承包商复核、设计方审查与样板批准。","submittal shop drawing approval"],["周测 · 从招标到开工",[130,138,477],"按发标、澄清、授标、开工排序常见文件。","bidding contract"],["现场观察与整改",[46,428,134],"按发现、记录、通知和复验梳理不合格工作。","inspection observation correction request"],["变更与争议",[47,191,425],"辨别提出变更、授权施工和调整价款的文件。","change directive dispute claim"],["进度款与保留金",[53,189,591],"从累计完成额扣减保留金及前期已付金额。","payment retainage schedule values"],["实质竣工与移交",[43,54,590],"说明缺陷清单、竣工记录和最终付款的关系。","record completion closeout warranty"],["综合计时 A · 图纸与节点",[128,436,473],"用索引检查图纸间的缺漏，记录错选依据。","documentation construction drawing"],["综合计时 B · 合同管理",[184,187,188],"逐题标出事件时间、责任主体与下一动作。","contract administration payment"],["科末复盘 · 完整流程",[40,425,440],"闭卷复述从补遗到竣工图的文件链。","construction contract"],["比例、标高与单位",[69,510,596],"先统一比例和单位，再区分墙顶、地面和管内底。","elevation scale station grade"],["坡比与水平距离",[60,77,540],"把百分坡、坡比和高差互相换算。","slope ratio distance horizontal"],["等高线内插",[61,486,597],"沿最大坡降方向标出目标等高线的位置。","contour interpolation interval"],["山脊、山谷与浅沟",[70,531,549],"画出山脊和沟谷，分别标示流向。","swale ridge valley contour"],["固定控制点",[202,206,545],"从两个固定点反算允许的标高范围。","grade elevation minimum maximum"],["挖填方与路床",[71,517,532],"先扣结构厚度再判断挖填，统一土方体积口径。","cut fill excavation subgrade earthwork"],["周测 · 竖向计算",[72,488,501],"给每个中间结果补单位，检查挖填符号。","volume earthwork grading"],["无障碍坡道与平台",[484,493,537],"分开核对纵坡、横坡和水平平台占地。","walk ramp accessible cross slope"],["广场与道路排水",[78,151,497],"画出局部低点并核对水能否离开入口。","plaza low point road crown"],["管底与重力流",[62,496,516],"沿水流方向逐段检查进出管底和倒坡。","invert gravity sewer pipe"],["覆土与管道落差",[153,207,592],"区分外管顶与内底，核查最薄覆土位置。","cover pipe diameter crown"],["排水构件与出水口",[487,498,530],"为三个点位分别选进水、检查和穿越构件。","inlet catch basin culvert manhole"],["溢流与安全路径",[74,528,563],"假设进水口堵塞，找出最先漫出的鞍点。","overflow surface outlet drainage"],["周测 · 剖面找错",[483,495,526],"先标固定点，再逐段找倒坡、积水与覆土问题。","profile drainage slope"],["划分汇水范围",[196,514,561],"分别画天然分水界和管网实际服务边界。","watershed catchment impervious area"],["峰值流量与径流系数",[63,79,594],"按面积加权系数，核查雨强与面积单位。","rational peak intensity coefficient"],["径流体积与回收",[73,152,535],"将雨深换为长度，算出汇入量与溢出量。","rainfall volume cistern runoff"],["过程线与调蓄",[64,65,509],"区分削减峰值、延迟峰现和减少体积。","hydrograph detention retention peak"],["池体与有效容积",[203,565,595],"区分有效水深、安全超高与孔隙蓄水。","storage basin pond depth"],["入渗与排空时间",[66,148,598],"核实土壤、地下水和设施排空时间。","infiltration groundwater drawdown soil"],["周测 · 计算与单位",[147,508,593],"用数量级复核，把流量和体积的单位分开写。","hydrology runoff volume"],["生物滞留构件",[76,154,554],"按进水、预处理、过滤、排水和溢流画剖面。","bioretention pretreatment media underdrain"],["浅沟与均匀布水",[155,524,533],"找出集中流转成片流的位置并检查堰唇。","swale spreader filter vegetated"],["侵蚀与泥沙控制",[67,68,156],"分清源头防蚀、下游拦沙和稳定出入口。","erosion sediment silt construction"],["设施选择与维护",[75,529,552],"按场地限制选设施，说明失效征兆和维护动作。","roof permeable maintenance bmp"],["综合计时 A · 竖向",[200,481,599],"重画最难的剖面，写明控制点与单位。","grading elevation contour"],["综合计时 B · 雨洪",[158,518,560],"沿处理流程逐点核对流向、容积和溢流。","stormwater drainage"],["科末复盘 · 联合校核",[205,511,594],"用一张草图串起坡度、流向、无障碍和排水出口。","slope runoff drainage"]];
const weeks=["场地调查与数据核验","生态分析与环境风险","公众参与与环境背景","项目管理与综合演练","规划政策与场地策略","总体规划与概念方案","方案设计与使用安全","设计深化与方案核验","施工图与跨专业协调","构造详图与规格书","招投标与开工准备","施工管理与竣工移交","高程与等高线","竖向校核与排水系统","雨洪计算与调蓄","雨洪措施与综合演练"];
const mins=[10,45,5], phases=['知识点浏览','计时刷题','复盘'];
let plan=av.plan??={days:{}},screen=-1,running=false,slot=0,picks=[];
const dayNum=date=>Math.floor(Date.parse(date+'T12:00:00Z')/86400000);
const todayIndex=()=>Math.max(0,Math.min(111,plan.start?dayNum(stamp())-dayNum(plan.start):0));
const nextDay=()=>{let i=course.findIndex((_,j)=>!plan.days[j]?.done);return i<0?111:i};
let day=nextDay();
const lesson=()=>course[day],session=()=>plan.days[day];
const totalDone=(from=0,n=112)=>course.slice(from,from+n).filter((_,i)=>plan.days[i+from]?.done).length;
const sub=d=>Math.floor(d/28);
const goal=d=>d%7===6?[15,14,14,10][sub(d)]:d%28>=25?[25,22,22,16][sub(d)]:[22,20,20,14][sub(d)];
const dayLabel=d=>{let t=new Date(((dayNum(plan.start||stamp())+d)*86400+43200)*1000);return (t.getUTCMonth()+1)+'/'+t.getUTCDate()};
const clockText=n=>[Math.floor(n/60),n%60].map(i=>String(i).padStart(2,'0')).join(':');
const timeLeft=()=>Math.max(0,mins[screen]*60-(session()?.times[screen]||0));
function saveLesson(){av.plan=plan;storeView()}
function openDay(d,part=-1){
 day=Math.min(111,Math.max(0,d));screen=part;running=false;slot=0;picks=[];page=5;draw(true)
}
function getLesson(d=day){
 if(!plan.start)plan.start=stamp();
 return plan.days[d]??={times:[0,0,0],ids:[],answers:{},note:'',read:false,done:false}
}
function bankCard(b){return {id:'b'+b.id,s:b.s,q:b.q,cn:b.cn,o:b.options,a:b.answer.map(i=>letters[i]).join(''),ex:b.en+'\n'+b.ex,study:b.id,quick:true}}
const quickCards=bank.map(bankCard);
let lastCollection,byId;
function catalog(){
 if(!byId||lastCollection!==libraryPack){
  lastCollection=libraryPack;byId=new Map([...quickCards,...(libraryPack?.items||[])].map(b=>[b.id,b]));
  if(libraryPack){
    migrateRecords(av.records,libraryPack.items);
    let f=libraryPack.items.filter(b=>b.forum);
    if(f.length===83)f.forEach((b,i)=>{b.planDay??=[1,20,2,19,34,37,43,36,48,75,72,57,76,68,95,95,94,106,106,99,89,93,89,89,78,79,8,18,41,87,90,46,46,81,72,72,101,91,85,85,4,69,69,107,107,86,29,38,41,4,44,92,67,2,76,71,71,64,66,97,94,93,88,92,90,45,31,87,88,87,22,24,32,50,1,5,16,2,34,39,11,11,11][i]})
  }
 }return byId
}
function history(b){return b.quick?db.hist[b.study]:av.records[b.id]}
function getSet(d){
 const [,topics,,words]=course[d],s=sub(d),n=goal(d),weekly=d%7===6,mock=d%28===25||d%28===26;
 catalog();const candidates=libraryPack?libraryPack.items.filter(b=>b.src[0].s===s&&b.a&&!b.fig&&b.o.length>=2):quickCards.filter(b=>b.s===s);
 const seen=new Set(),due=new Map(),set=[];
 for(let [i,l] of Object.entries(plan.days))for(let id of l.ids){
  if(+i===d)continue;
  seen.add(id);let diff=d-Number(i),a=l.answers[id];
  if(!a||diff<1||sub(+i)!==s)continue;
  const wrong=!a.ok,points=(wrong?70:0)+([1,3,7].includes(diff)?25:0)+Math.max(0,15-diff);
  due.set(id,points)
 }
 const add=b=>{if(b&&set.length<n&&!set.includes(b))set.push(b)};
 const designated=candidates.filter(b=>b.planDay===d+1);designated.forEach(add);
 const ready=candidates.filter(b=>!b.planDay||b.planDay<=d+1);
 const review=ready.filter(b=>due.has(b.id)||history(b)?.last===false);
 const priority=b=>(due.get(b.id)||0)+(history(b)?.last===false?100:0);
 review.sort((a,b)=>priority(b)-priority(a)).slice(0,weekly?n:mock?0:Math.floor(n/4)).forEach(add);
 const terms=words.split(' ');
 function score(b){
  const id=b.study??b.related,body=(b.q+' '+(b.forum?.title||'')+' '+(bank[id]?.term||'')).toLowerCase();
  let weight=mock||weekly?0:(topics.includes(id)?35:0)+terms.reduce((v,w)=>v+(body.includes(w)?7:0),0);if(b.ex||bank[id])weight+=3;
  return weight-(seen.has(b.id)?110:0)-(history(b)?.n?10:0)+((parseInt(b.id.slice(-4),16)*31+d*109)%991)/991
 }
 ready.map(b=>[score(b),b]).sort((a,b)=>b[0]-a[0]).forEach(x=>add(x[1]));
 candidates.forEach(add);return set.map(b=>b.id)
}
function beginPhase(k){
 const l=getLesson();screen=k;running=true;picks=[];
 if(k===1){
  if(!l.ids.length)l.ids=getSet(day);
  if(l.ids.some(id=>!catalog().has(id))){screen=-1;running=false;toast('请先导入对应的个人题库，再继续这组练习');return}
  const i=l.ids.findIndex(id=>!l.answers[id]);slot=i<0?0:i;
 }
 if(!timeLeft())running=false;
 saveLesson();draw(true)
}
function planHero(){
 const n=totalDone(),s=sub(day);
 return '<section class="hero studyHero"><div class="land"></div><div class="intro"><div class="courseCap">LARE　/　16 周学习计划</div><h1>'+codes[s]+' · '+sections[s]+'</h1><div class="courseSummary">第 '+(Math.floor(day/7)+1)+' 周　·　已完成 '+n+' / 112 天　·　每天 60 分钟</div><div class="track"><div style="width:'+n/112*100+'%"></div></div></div></section>'
}
function planPage(){
 if(screen>=0)return phaseView();
 const w=Math.floor(day/7),s=sub(day),l=session(),[title,topics,prompt]=lesson(),n=l?.ids.length||goal(day),count=Object.keys(l?.answers||{}).length;
 const data=[topics.map(i=>bank[i].zh).join('、'),(day%7===6?'优先重做本周错题与间隔复习题':day%28>=25?'分科综合计时练习':'主题练习与间隔回练')+' · '+count+' / '+n+' 题',prompt];
 const done=[l?.read,count>=n||l?.timed,l?.done],focus=done.findIndex(v=>!v);
 const steps=phases.map((name,i)=>'<div class="taskRow '+(i===focus?'focus':'')+'"><span class="taskNum '+(done[i]?'complete':'')+'">'+(done[i]?icon('check',18):'0'+(i+1))+'</span><div><h3>'+name+'<small>'+mins[i]+' 分钟</small></h3><p>'+esc(data[i])+'</p></div>'+btn('plStage:'+i,(done[i]?'回看':(l?.times[i]||i===1&&count?'继续':'开始')),i===focus?'primary':'outline')+'</div>').join('');
 const nav=sections.map((t,i)=>btn('plDay:'+(i*28+Math.max(0,course.slice(i*28,i*28+28).findIndex((_,j)=>!plan.days[i*28+j]?.done))),'<strong>'+codes[i]+'</strong><span>第 '+(4*i+1)+'–'+(4*i+4)+' 周</span><small>'+totalDone(28*i,28)+' / 28 天</small>',s===i?'chosen':'','aria-label="'+t+'"')).join('');
 const tabs=weeks.slice(s*4,s*4+4).map((t,i)=>{const j=s*4+i;return btn('plDay:'+(j*7),'<b>第 '+(j+1)+' 周</b><span>'+t+'</span>',w===j?'chosen':'')}).join('');
 const rows=course.slice(w*7,w*7+7).map(([t],i)=>{let j=w*7+i;return btn('plDay:'+j,'<span>'+(plan.days[j]?.done?icon('check',17):dayLabel(j))+'</span><span>'+t+'</span>',j===day?'chosen':'','aria-pressed="'+(j===day)+'"')}).join('');
 return planHero()+(libraryPack?'':'<section class="onlineEntry"><div><strong>个人学习室</strong><p>用 ChatGPT 登录，继续 2,743 道个人练习、错题与复盘笔记。</p></div><a class="primary" href="https://lare-personal-studio.acousticrhea5.chatgpt.site/">登录并继续学习</a></section>')+'<div class="courseTabs">'+nav+'</div><div class="courseLayout"><section class="card dayCard"><div class="row"><span class="tag">'+(day===todayIndex()?'今天 · ':'')+'第 '+(day+1)+' 天　'+dayLabel(day)+'</span>'+btn('plToday','回到今天','skip')+'</div><h2>'+title+'</h2><p class="courseHint">'+(l?.done?'本日已完成。可以回看练习和复盘笔记。':day%7===6?'先回忆本周难点，再用错题检验。':'先看三个考点，再计时作答。45 分钟到点可直接复盘。')+'</p>'+steps+
 (l?.done?'<div class="doneLine">'+icon('check',20)+' 已完成 '+count+' 题'+(totalDone()<112?btn('plDay:'+nextDay(),'下一个未完成日','skip'):' · 全部计划已完成！')+'</div>':'')+
 '<div class="courseFoot">'+(libraryPack?'个人题库 · '+libraryPack.items.length+' 题':'当前为访客练习 · 600 题，仅保存在本机。'+btn('plImport','导入个人题库','skip')+' '+ext(privateDownload,'下载 ↗'))+'<div>'+btn('plDay:'+nextDay(),'继续未完成任务','skip')+'</div></div></section><aside class="card agenda"><div class="row"><h2>本科目进度</h2>'+btn('plDates',icon('clock',16)+' 调整起点','skip')+'</div><div class="weekTabs">'+tabs+'</div><div class="daysList">'+rows+'</div></aside></div><div class="courseBottom">'+btn('plAll','查看 16 周全表','outline')+btn('arExport','导出学习进度','skip')+btn('arRestore','导入学习进度','skip')+'</div>'
}
function phaseView(){
 const l=session(),[title,topics,prompt]=lesson();
 const header='<div class="studyBar card">'+btn('plDay:'+day,'‹ 返回计划','skip')+'<b>'+codes[sub(day)]+' · 第 '+(day+1)+' 天 · '+phases[screen]+'</b>'+btn('plPause',icon(running?'pause':'play',16)+'<span id="studyClock">'+clockText(timeLeft())+'</span>','timer','aria-label="暂停或继续计时"')+'</div>';
 const timeout=!timeLeft()?'<div class="timeNotice">'+(screen===1?'45 分钟已到，已保存作答。可以结束本组进入复盘。'+btn('plTimed','进入复盘','outline'):'本环节计时结束，可以继续下一步。')+'</div>':'';
 if(screen===0)return header+timeout+'<section class="card lesson"><h2>'+title+'</h2>'+topics.map(i=>{let b=bank[i];return '<article><h3>'+esc(b.term)+' <span>· '+esc(b.zh)+'</span></h3><p lang="en">'+esc(b.en)+'</p><p>'+esc(b.ex)+'</p></article>'}).join('')+'<div class="lessonPrompt">'+prompt+'</div>'+btn('plRead',l.ids.length?'已读 · 继续刷题':'已读 · 开始刷题','primary')+'</section>';
 if(screen===1)return header+timeout+dailyQuiz(l);
 const answers=Object.entries(l.answers),bad=answers.filter(([,a])=>!a.ok),ok=answers.length-bad.length;
 const complete=l.read&&l.ids.length&&(l.timed||answers.length===l.ids.length);
 return header+timeout+'<section class="card lesson"><h2>'+title+'</h2><p class="courseHint">本组已答 '+answers.length+' 题 · 正确 '+ok+' 题 · 待回看 '+bad.length+' 题</p>'+bad.map(([id,a])=>{const b=catalog().get(id);if(!b)return '';return '<details class="dailyMiss"><summary>'+esc(b.q)+'</summary><p>你的选择 '+esc(a.p)+'　正确答案 '+esc(b.a)+' · '+esc([...b.a].map(c=>b.o[letters.indexOf(c)]).join(' / '))+'</p><p>'+esc(b.ex)+'</p></details>'}).join('')+'<div class="lessonPrompt">'+prompt+'</div><label>一句话复盘<textarea id="lessonMemo" placeholder="我漏看了什么条件？下次如何判断？">'+esc(l.note)+'</textarea></label><div class="row">'+(complete?btn('plFinish',l.done?'保存并返回':'完成今天的学习','primary'):btn('plStage:'+(l.read?1:0),l.read?'继续本组练习':'先完成知识点浏览','outline'))+btn('plDay:'+day,'保存并返回','skip')+'</div></section>'
}
function dailyQuiz(l){
 const id=l.ids[slot],b=catalog().get(id),a=l.answers[id],chosen=a?[...a.p]:picks;
 if(!b)return '<p>请从整卷题库重新导入个人题库。</p>';
 const count=Object.keys(l.answers).length,done=count===l.ids.length,marked=b.a.length;
 const opts=b.o.map((o,i)=>{let c=letters[i],picked=chosen.includes(c);return btn('plPick:'+i,'<b>'+c+'</b><span>'+esc(o)+'</span>','option'+(a&&b.a.includes(c)?' good':picked?(a?' bad':' picked'):'')+(marked>1?' multi':''),'aria-pressed="'+picked+'" '+(a?'disabled':''))}).join('');
 const ref=b.quick?null:libraryPack?.docs[b.src[0].d],linked=bank[b.study??b.related];
 const feedback=!a?'':'<section class="feedback '+(a.ok?'':'miss')+'"><strong>'+(a.ok?'回答正确':'回答有误')+' · 正确答案 '+esc(b.a)+'</strong><p class="answerText">'+esc(b.ex)+'</p>'+(!b.quick&&linked?'<p>'+esc(linked.zh)+' · '+esc(linked.ex)+'</p>':'')+(b.forum?ext(b.forum.url,'查看原帖 ↗'):ref?linkFile(ref.url,'查阅原资料 ↗'):'')+'</section>';
 const nums=l.ids.map((v,i)=>btn('plJump:'+i,''+(i+1),slot===i?'at':l.answers[v]?.ok?'good':l.answers[v]?'bad':'')).join('');
 return '<div class="layout arc"><article class="card question"><div class="row"><span class="tag">'+(slot+1)+' / '+l.ids.length+'</span><span>'+(marked===1?'单选':'多选 · 选 '+marked+' 项')+'</span></div><h2 lang="en">'+esc(b.q)+'</h2>'+(b.quick?diagram(b.study):'')+(b.cn?'<details class="fCn"><summary>中文题意</summary><p>'+esc(b.cn)+'</p></details>':'')+'<div class="options">'+opts+'</div>'+feedback+'<div class="row bottom">'+btn('plDay:'+day,'稍后继续','skip')+'<div class="actions">'+(!a?btn('plNext','跳过','skip'):'')+btn(!a?'plSubmit':done?'plStage:2':'plNext',!a?'提交答案':done?'进入复盘':'下一题','primary')+'</div></div></article><aside><section class="card progress"><h2>'+lesson()[0]+'</h2><p class="courseHint">已答 '+count+' / '+l.ids.length+' · 正确 '+Object.values(l.answers).filter(x=>x.ok).length+'</p><div class="grid navNums">'+nums+'</div>'+btn('plStage:2','查看复盘','skip')+'</section></aside></div>'
}
function planAction(a,k){
 const l=session();
 if(a==='plDay')return openDay(k);
 if(a==='plToday')return openDay(todayIndex());
 if(a==='plImport')return $('#packfile').click();
 if(a==='plAll')return modal('16 周学习路线','<div class="routeMap">'+weeks.map((w,i)=>btn('plWeek:'+i,'<b>'+codes[Math.floor(i/4)]+'　W'+(i+1)+'</b> '+w+' <small>'+totalDone(i*7,7)+'/7</small>')).join('')+'</div>');
 if(a==='plWeek'){dlg.close();return openDay(k*7)}
 if(a==='plDates')return modal('计划起点','<p>从第一科第 1 天开始计算。调整起点会平移所有任务日期，保留已完成记录。</p><input type="date" id="studyStart" value="'+esc(plan.start||stamp())+'">'+btn('plDateSave','保存日期','primary'));
 if(a==='plDateSave'){
  const date=$('#studyStart').value;if(!/^\d{4}-\d\d-\d\d$/.test(date)||!Number.isFinite(dayNum(date)))return toast('请选择有效日期');
  plan.start=date;saveLesson();dlg.close();return openDay(day)
 }
 if(a==='plStage')return beginPhase(k);
 if(a==='plPause'){if(timeLeft()){running=!running;const el=$('#studyClock').parentElement;el.innerHTML=icon(running?'pause':'play',16)+'<span id="studyClock">'+clockText(timeLeft())+'</span>';saveLesson()}return}
 if(a==='plRead'){l.read=true;saveLesson();return beginPhase(1)}
 if(a==='plTimed'&&!timeLeft()){l.timed=true;saveLesson();return beginPhase(2)}
 if(a==='plFinish'){if(!l.read||!l.ids.length||!l.timed&&Object.keys(l.answers).length<l.ids.length)return;l.done=true;saveLesson();return openDay(day)}
 if(a==='plJump'){slot=k;picks=[];return draw(true)}
 if(a==='plNext'){
  for(let i=1;i<=l.ids.length;i++){let j=(slot+i)%l.ids.length;if(!l.answers[l.ids[j]]){slot=j;break}}
  picks=[];return draw(true)
 }
 const id=l.ids[slot],b=catalog().get(id);
 if(!b||l.answers[id])return;
 if(a==='plPick'){
  let c=letters[k];if(b.a.length===1)picks=[c];else if(picks.includes(c))picks=picks.filter(x=>x!==c);else if(picks.length<b.a.length)picks.push(c);else return toast('请先取消一个选项');
  const open=$('.fCn')?.open;draw();if(open&&$('.fCn'))$('.fCn').open=true;return
 }
 if(a==='plSubmit'){
  if(picks.length!==b.a.length)return toast('请选择 '+b.a.length+' 项');
  const p=picks.sort().join(''),ok=p===b.a;l.answers[id]={p,ok};
  if(b.quick){const h=db.hist[b.study]??={n:0,c:0};h.n++;h.c+=+ok;h.last=ok;db.days[stamp()]=(db.days[stamp()]||0)+1;save()}
  else{const h=av.records[id]??={};h.n=(h.n||0)+1;h.correct=(h.correct||0)+Number(ok);h.date=stamp();h.last=ok}
  saveLesson();draw();$('.feedback')?.scrollIntoView?.({block:'nearest'})
 }
}
function cleanPlan(x){
 if(!x||!x.days||typeof x.days!=='object'||(x.start!==undefined&&(!/^\d{4}-\d\d-\d\d$/.test(x.start)||!Number.isFinite(dayNum(x.start)))))throw Error();
 let r={start:x.start,days:{}};
 for(const [d,l] of Object.entries(x.days)){
  if(!/^(0|[1-9]\d{0,2})$/.test(d)||+d>111||!Array.isArray(l.ids)||l.ids.length>goal(+d)||new Set(l.ids).size!==l.ids.length||!Array.isArray(l.times)||l.times.length!==3||l.times.some((n,i)=>!Number.isInteger(n)||n<0||n>mins[i]*60)||typeof l.note!=='string')throw Error();
  const answers={};
  for(const id of l.ids){
   let b=catalog().get(id);if(!b||(b.quick?b.s:b.src[0].s)!==sub(+d))throw Error();
   let a=l.answers[id];if(a){if(typeof a.p!=='string'||!/^[A-N]+$/.test(a.p))throw Error();answers[id]={p:a.p,ok:a.p===b.a}}
  }
  r.days[d]={times:l.times,ids:l.ids,answers,read:!!l.read,done:!!l.done,timed:!!l.timed,note:l.note}
 }
 return r
}
document.addEventListener('input',e=>{if(e.target.id==='lessonMemo'&&session()){session().note=e.target.value;saveLesson()}});
setInterval(()=>{
 if(page!==5||!running||screen<0||document.hidden||dlg.open||!timeLeft())return;
 let l=session();l.times[screen]++;let c=$('#studyClock');if(c)c.textContent=clockText(timeLeft());
 if(l.times[screen]%5===0)saveLesson();
 if(!timeLeft()){running=false;saveLesson();if(screen===2){toast('5 分钟复盘计时结束，记得保存');return}draw()}
},1000);
window.addEventListener('pagehide',saveLesson);
if(typeof location!=='undefined'&&['#archive','#forum'].includes(location.hash))page=4;
else page=5;

draw();
