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
const pages=['刷题练习','知识库','复习本','学习统计','整卷题库'],icons=['practice','book','review','stat','list'],key=pack?'lare-prep-offline-2026-v1':'lare-demo-v2';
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
const defaultType=pack?0:3;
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
const forumYear=b=>b.forum?.source.match(/\b20\d{2}\b/)?.[0]||'';
const forumOnly=typeof location!=='undefined'&&location.hash==='#forum';
const privateDownload='https://github.com/yitongcodes/lare-prep-personal/releases/latest/download/LARE-Study-Pack.json';
function transferBar(){
 return '<div class="transfer">'+(bundledCollection?'':ext(privateDownload,'下载私有题库 ↗')+btn('import','更新题库','skip'))+btn('arExport','导出整卷进度','skip')+btn('arRestore','导入整卷进度','skip')+'</div>'
}
function progressFile(){
 return JSON.stringify({version:'lare-records-1',records:av.records})
}
function readRecords(data){
 if(data?.version!=='lare-records-1'||!data.records||typeof data.records!=='object'||Array.isArray(data.records))throw Error();
 const merged={};let count=0;
 for(let id of libraryPack.items.flatMap(b=>[b.id,...(b.aliases||[])])){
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
 if(!count)throw Error();return {merged:{...av.records,...migrateRecords(merged,libraryPack.items)},count}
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
   const {merged,count}=readRecords(JSON.parse(await f.text()));
   if(!window.confirm('导入 '+count+' 道题的记录？同一题的进度、笔记和收藏将以文件为准，其他题目保留。'))return;
   localStorage.setItem(reviewKey,JSON.stringify({...av,records:merged,pick:[],show:false}));
   Object.assign(av,{records:merged,pick:[],show:false});draw();toast('已导入 '+count+' 道题的记录')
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
 libraryPack=validPack(JSON.parse(await file.text()));if(forumOnly)Object.assign(av,{community:true,year:'',s:'',d:'',mode:'',text:'',id:'',pick:[],show:false});page=4;draw(true);
 try{await cacheArchive(libraryPack);toast('题库已保存在此浏览器中')}catch{toast('浏览器未能保存文件，本次可继续使用')}
}catch{toast('请选择 LARE-Study-Pack.json 个人题库文件')}}
const rowName=r=>codes[r.s]+' · '+r.l+' · Q'+r.n;
const linkFile=(u,t)=>typeof u==='string'&&/^https:\/\/drive\.google\.com\/[A-Za-z0-9_?=/.&-]+$/.test(u)?ext(u,t):'';
function progressArchive(){
 if(!libraryPack)return '';
 const a=libraryPack.items, done=a.filter(b=>av.records[b.id]?.n), graded=done.filter(b=>b.a);
 let total=0,ok=0;for(let b of graded){let h=av.records[b.id];total+=h.n;ok+=h.correct||0}
 return '<h3>整卷练习</h3><div class="metrics"><div><b>'+done.length+' / '+a.length+'</b>已练题目</div><div><b>'+(total?Math.round(ok/total*100)+'%':'—')+'</b>自动判分正确率</div><div><b>'+done.filter(b=>!b.a).length+'</b>已自测</div></div>'+btn('page:4','继续整卷练习','outline')
}
function selectBox(id,title,vals,val){return '<label class="select"><select aria-label="'+title+'" data-arc="'+id+'">'+vals.map(([k,v])=>'<option value="'+esc(k)+'" '+(String(k)===val?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'+icon('down',16)+'</label>'}
function archivePage(){
 if(!libraryPack)return '<section class="card box"><h2>打开个人整卷题库</h2><p>首次使用请先登录获授权的 GitHub 账号，'+ext(privateDownload,'下载 LARE-Study-Pack.json ↗')+'，再选择该文件。导入内容只保存在此浏览器。</p>'+btn('import','选择个人题库','primary')+'<p class="muted">使用内置题库可直接进入刷题练习或知识库。带有原卷的个人离线版打开即用。</p></section>';
 migrateRecords(av.records,libraryPack.items);const all=libraryPack.items,forums=all.filter(b=>b.forum),years=[...new Set(forums.map(forumYear).filter(Boolean))].sort().reverse();
 if(!forums.length)av.community=false;
 if(!years.includes(av.year))av.year='';
 let papers=new Map();
 for(let b of all)if(!av.community||b.forum)for(let r of b.src)if(!av.s||String(r.s)===av.s)papers.set(r.d,codes[r.s]+' · '+r.l);
 if(!papers.has(av.d))av.d='';
  
 return '<section class="card arcTools">'+(forums.length?'<div class="forumBar">'+btn('arForum',icon('book',17)+'论坛回忆 · '+forums.length+' 题',av.community?'primary':'outline','aria-pressed="'+!!av.community+'"')+(av.community?selectBox('year','分享年份',[['','全部年份'],...years.map(y=>[y,y+' 年'])],av.year)+'<span>配套模拟题 · 再点返回全部</span>':'<span>考后分享与备考讨论</span>')+btn('arSources','查看原帖','skip')+'</div>':'')+'<div class="arcFilters">'+selectBox('s','科目',[['','全部科目'],...codes.map((c,i)=>[i,c])],av.s)+selectBox('d','试卷',[['','全部试卷'],...papers],av.d)+selectBox('mode','学习范围',[['','所有题目'],['new','未作答'],['auto','自动判分'],['self','对照自测'],['wrong','错题和待复习'],['star','已收藏'],['note','有笔记'],['fig','看图题']],av.mode)+'<label class="search">'+icon('search',17)+'<input id="arcText" aria-label="检索整卷题库" placeholder="搜索题目、考点或 Q25" value="'+esc(av.text)+'"></label></div><div id="arcSummary"></div>'+transferBar()+'</section><div id="arcBody"></div>'
}
const findSource=b=>b.src.find(x=>(!av.d||x.d===av.d)&&(!av.s||String(x.s)===av.s))||b.src[0];
function refreshRows(reset=false){
 if(page!==4||!libraryPack)return;
 let term=av.text.trim().toLowerCase(),num=/^q\s*\d+$/.test(term)?+term.slice(1):0;
 activeRows=libraryPack.items.filter(b=>{if(av.community&&(!b.forum||av.year&&forumYear(b)!==av.year))return false;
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
 if(a==='arForum'){Object.assign(av,{community:!av.community,year:'',s:'',d:'',mode:'',text:'',id:'',show:false,pick:[]});draw();return}
 if(a==='arSources'){let refs=[...new Map(libraryPack.items.filter(t=>t.forum&&(!av.community||!av.year||forumYear(t)===av.year)).sort((a,b)=>forumYear(b).localeCompare(forumYear(a))).map(t=>[t.forum.note,t.forum])).values()];modal('考生回忆与原帖','<div class="detail"><p>按发帖年份整理，包含考后回忆、模拟题讨论和备考建议。题干、选项与答案均为另写的模拟练习。</p>'+refs.map(x=>'<p><b>'+esc(x.kind)+'</b> · '+ext(x.url,esc(x.source)+' ↗')+'</p><p>'+esc(x.note)+'</p>').join('<hr>')+'</div>');return}
 if(a==='arClear'){Object.assign(av,{community:false,year:'',s:'',d:'',mode:'',text:'',id:''});draw();return}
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
document.addEventListener('change',e=>{let k=e.target.dataset.arc;if(['s','d','mode','year'].includes(k)){av[k]=e.target.value;if(k==='s')av.d='';av.id='';draw()}});
if(bundledCollection||forumOnly||(typeof location!=='undefined'&&location.hash==='#archive')){page=4;if(forumOnly&&!av.community)Object.assign(av,{community:true,s:'',d:'',mode:'',text:'',id:'',show:false,pick:[]})}
if(!bundledCollection&&typeof indexedDB!=='undefined')cacheArchive().then(v=>{if(v&&!libraryPack){libraryPack=validPack(v);if(page===4||page===3)draw()}}).catch(()=>{});


function hero(){
let ttl=page?pages[page]:'快速刷题';
let body=[(pack?btn('bank',icon('book',17)+(S.kind<0?'新旧混合':types[S.kind])+icon('down',15),'picker'):btn('import',icon('book',17)+'导入题库','picker upload'))+btn('subjects',icon('layers',17)+(S.mode|| (S.s<0?'四科混合':codes[S.s]))+icon('down',15),'picker')+btn('count',icon('list',17)+S.qs.length+' 题'+icon('down',15),'picker'),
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
$('nav').innerHTML=pages.map((p,i)=>btn('page:'+i,icon(icons[i],19)+p,page===i?'active':'',page===i?'aria-current="page"':'')).join('');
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
function library(){return '<section class="card box">'+(page===1&&pack?'<div class="tabs">'+[-1,0,1,2,3,4].map(i=>btn('libraryType:'+i,i<0?'全部资料':types[i],libtype===i?'on':'')).join('')+'</div>':'')+(page===2?'<div class="tabs">'+lists().map((a,i)=>btn('tab:'+i,labels[i]+' '+a.length,i===tab?'on':'')).join('')+'</div>':'')+'<div class="row filters"><label class="search">'+icon('search',19)+'<input aria-label="搜索" placeholder="搜索英文术语、中文考点或题目" value="'+esc(query)+'"></label><div class="select"><select aria-label="按科目筛选" id="filter">'+['全部科目',...codes].map((x,i)=>'<option value="'+(i-1)+'" '+(filter===i-1?'selected':'')+'>'+x+'</option>').join('')+'</select>'+icon('down',16)+'</div></div><div id="results">'+results()+'</div></section>'}
function filtered(){return (page===2?lists()[tab]:ids(-1).filter(i=>libtype<0||bank[i].kind===libtype).sort((a,b)=>bank[a].kind-bank[b].kind)).map(id=>bank[id]).filter(b=>(filter<0||b.s===filter)&&[b.zh,b.term,b.q,b.en,b.ex,b.cn,sourceName(b),...b.options,db.notes[b.id],codes[b.s]].join(' ').toLowerCase().includes(query.trim().toLowerCase()))}
function results(){let a=filtered();return !a.length?'<div class="empty">'+icon(page===1?'search':'review',32)+'<h3>'+(query||filter>=0||page===1&&libtype>=0?'没有匹配的内容':'还没有'+labels[tab])+'</h3><p>'+(query||filter>=0||page===1&&libtype>=0?'试试其他关键词或科目。':['答错的题会自动收录，重练答对后移出。','点击题目右上角的书签即可收藏。','遇到拿不准的题，点击“不确定”即可标记。','答题后，可在解析下方写下复盘笔记。'][tab])+'</p>'+btn(query||filter>=0||page===1&&libtype>=0?'clear':'page:0',query||filter>=0||page===1&&libtype>=0?'清除筛选':'去刷题','outline')+'</div>':'<div class="row found"><span>共 '+a.length+(page===1?' 条考点记录':' 道题')+'</span>'+btn('drill','练习所选范围 · '+Math.min(10,a.length)+' 题','primary')+'</div><div class="entries">'+a.map(b=>'<section><div class="row"><span class="tag">'+codes[b.s]+' · '+(b.kind===1?(b.adapted?'旧版改编':'旧版精选'):types[b.kind])+'</span>'+bmark(b.id)+'</div><button class="entry" data-a="detail:'+b.id+'"><strong>'+b.term+'</strong><span>'+b.zh+'</span><p>'+esc(page===2?(tab===3?db.notes[b.id]:b.q):b.ex)+'</p></button></section>').join('')+'</div>'}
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
if(a.startsWith('ar'))return archiveAction(a,k);switch(a){
case 'page':libtype=-1;page=k;query='';filter=-1;tab=0;draw(true);break;
case 'keys':keys();break;case 'guide':guide();break;case 'close':dlg.close();break;
case 'import':$('#packfile').click();break;
case 'bank':modal('选择题库','<div class="menu">'+[0,1,-1,2,3,4].map(i=>btn('source:'+i,'<span>'+(i<0?'新旧混合':types[i])+'<small>'+(['新版资料中的练习题','旧版考点与场景改编题','根据讲义编写的补充题','看中文定义选英文术语','公开备考方向 · 原创案例与计算题'][i]||'从新旧资料中轮换抽取')+' · '+poolIds(S.s,i).length+' 题</small></span>'+(S.kind===i?icon('check'):''))).join('')+'</div><p>按当前科目组题，优先抽取练习次数少的题。</p>');break;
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
draw();
