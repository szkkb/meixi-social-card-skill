#!/usr/bin/env node
// Offline, static composition. Keep the review text in section nodes.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import {objective} from './xhs-goal.cjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>fs.readFileSync(p,'utf8');
const need=(ok,msg)=>{if(!ok)throw Error(msg);};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>String(n).padStart(2,'0');
const filled=v=>typeof v==='string'&&v.trim().length>0;
const coords=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(x=>Number.isFinite(x)&&x>=0);
function pos(a) {
  need(coords(a,2),'填写坐标 [x,y]');
  return `left:${a[0]}px;top:${a[1]}px`;
}

const stories=['D','E','C','B','daily','A','rate'];
const sceneStory=story=>story==='E'||story==='rate';
const amountText=/(?:[¥￥$]\s*\d|(?:人民币|RMB|USD)\s*\d|\d[\d,.]*\s*(?:元|美元|美金|人民币|块钱|RMB|USD))/i;
// An incident date or an ongoing wait is not a claim of completed delivery.
const deliveryTime=/\d+\s*[天日](?:后|内|就|才|已|完成|成功|顺利|被|\s)*(?:签收|送达|到货|收到了)|(?:签收|送达|到货)(?:用时|耗时|用了|需要|只需|花了|时效|只用|\s)*\d+\s*[天日]/;

// A published per-weight rate is not a bill. Check each surface independently:
// a unit on page two cannot correct a misleading price on the cover.
function checkRate(proof,fields,photoText,advise) {
  if(![proof.amount,proof.route,proof.scope].every(filled))return advise(false,
    '核实单价、线路与适用条件');
  const money=/(?:[¥$]|人民币|RMB|USD)\d+(?:\.\d+)?(?:元)?|\d+(?:\.\d+)?(?:美元|美金|人民币|元|块钱|RMB|USD)/gi;
  const unit='千克|克|斤|磅|lb|g';
  const before=new RegExp('每('+unit+')('+money.source+')','gi');
  const after=new RegExp('('+money.source+')每('+unit+')','gi');
  const compact=s=>s.normalize('NFKC').replace(/\s/g,'').replace(/公斤|kg/gi,'千克')
    .replace(before,'$2/$1').replace(after,'$1/$2');
  const amount=compact(proof.amount);
  advise(new RegExp('^(?:'+money.source+')/(?:'+unit+')$','i').test(amount),'单价须带币种和计费单位');
  const copy=fields.map(compact);
  advise([amount,compact(proof.route),compact(proof.scope)].every(v=>copy.some(s=>s.includes(v))),
    '写明已核实的完整单价、线路和适用条件');
  for(const s of [...copy,compact(photoText)]){
    for(const hit of s.matchAll(money)){
      advise(s.startsWith(amount,hit.index),
        '每处金额都要带上核实过的计费单位，不能把单价写成整票总价');
    }
  }
}

// The topic can be reviewed before the first photo exists. No private files are read here.
export function topicBrief({keyword,experiment={},topic={}}) {
  const lines=[objective(experiment.goal).summary];
  const add=(label,value)=>{if(filled(value))lines.push(label+'　'+value.trim());};
  add('参考词',keyword);
  add('受众',topic.audience);
  add('切入点',topic.decision||experiment.motive);
  if(Array.isArray(topic.signals))for(const signal of new Set(topic.signals))add('观察',signal);
  add('取舍',topic.reason);
  add('补拍',topic.shoot);
  add('验证',experiment.prediction);
  return lines.join('\n');
}

export function blueprint(story='D',target) {
  const {goal,surface}=objective(target);
  need(stories.includes(story),'选 D 寄件决策、E 亲历、C 现场实测、B 两种装法、daily 仓库日常、A 试算或实付、rate 授权单价');
  const view=file=>({file,at:[50,50],subject:'',value:'',unit:'kg',focus:[],label:[]});
  const cover={shots:[view('scale.jpg')],hook:'',at:[70,960]};
  const pages=[{layout:'record',file:'warehouse.jpg',record:'measure.jpg',height:660,heading:'',body:''}];
  const proof={};
  if(sceneStory(story)){
    cover.shots=[{file:'warehouse.jpg',subject:'',at:[50,50]}];
    pages.length=0;
    if(story==='rate')Object.assign(proof,{priceAuthorized:false,amount:'',route:'',scope:''});
  }
  if(story==='D'){
    cover.shots=[{file:'warehouse.jpg',subject:'',at:[50,50]}];
    cover.at=[110,230];
    pages[0]={layout:'questions',heading:'',items:Array.from({length:3},()=>({stage:'',question:''}))};
  }
  if(story==='A'){
    Object.assign(proof,{priceAuthorized:false,kind:'试算',route:'',amount:'',scope:''});
    pages[0].record='quote.png';
  }
  if(story==='B'){
    cover.shots.push(view('second.jpg'));
    pages.splice(0,1,...cover.shots.map(s=>({layout:'detail',file:s.file,height:970,heading:'',body:''})));
  }
  if(story==='C')pages.length=0;
  if(story==='daily'){pages.length=0;cover.shots=[{file:'warehouse.jpg',subject:''}];}
  const files=[...cover.shots.map(s=>s.file),...pages.flatMap(p=>[p.file,p.record]).filter(Boolean)];
  const assets=Object.fromEntries(files.map(f=>[f,{source:'',stage:'',safe:'',cleared:false}]));
  if(sceneStory(story))assets[cover.shots[0].file].role='配图';
  return {story,keyword:'美国集运',...(story==='D'?{topic:{audience:'',decision:'',signals:[],reason:'',shoot:''}}:{}),title:'',experiment:{goal,account:'',stance:'商家现场',surface,
    motive:'',evidence:[],variable:'',prediction:''},proof,assets,covers:[cover],pages};
}

export function compose(plan,dir,notify=msg=>console.warn('编辑提示 · '+msg)) {
  const {story,title,proof={},covers,pages,assets}=plan;
  need(stories.includes(story),'未知模板');
  need(filled(title)&&[...title].length<=20,'外显标题不能为空，最多 20 字');
  need(covers?.length>=1&&covers.length<=3&&Array.isArray(pages)&&pages.length<5,'选 1–3 款封面、0–4 张内页');
  const notes=new Set();
  const advise=(ok,message)=>{if(!ok)notes.add(message);};
  // Public pricing requires permission. Editorial judgements never depend on proof flags.
  const quote=story==='A'||story==='rate'||(story==='B'&&proof.fees?.some(filled));
  if(quote)need(proof.priceAuthorized===true,'默认不公开价格，须作者对本稿明确授权');
  const used=new Map();
  function photo(file,at=[50,50],height,cls='') {
    need(/^[\w-]+\.(png|jpe?g|webp)$/i.test(file),'照片用英文文件名，放在 assets/ 中');
    const meta=assets[file],src=path.resolve(dir,'assets',file);
    need(meta?.cleared===true&&[meta.source,meta.safe].every(filled),'未登记素材授权、来源与脱敏范围 '+file);
    if(cls==='record'&&meta.role==='配图')advise(false,'留意记录栏是否会让读者把配图误认成当事原件');
    need(fs.realpathSync(src)===src&&fs.statSync(src).isFile(),'照片必须为本任务内普通文件');
    const hash=createHash('sha256').update(fs.readFileSync(src)).digest('hex');
    used.set(file,hash);
    need(coords(at,2)&&at.every(v=>v<=100),'at 为两个 0–100 的百分数');
    if(height!==undefined)need(Number.isInteger(height)&&height>=300&&height<=1270,'核对照片高度');
    const style=`object-position:${at[0]}% ${at[1]}%${height?';height:'+height+'px':''}`;
    return `<img class="shot ${cls}" src="assets/${file}" alt="" data-sha256="${hash}" style="${style}">`;
  }
  function blocks(lines,tag,cls,at) {
    if(!lines)return '';
    const arr=lines.split('\n');
    need(arr.length<=2&&arr.every(filled),'短注或问句最多两行');
    return `<${tag} class="${cls}" style="${pos(at)}">${arr.map(x=>'<span>'+esc(x)+'</span>').join('')}</${tag}>`;
  }
  function coverShot(s) {
    const description=filled(s.subject)?'<!-- '+esc(s.subject).replaceAll('--','—')+' -->':'';
    const html=description+photo(s.file,s.at);
    if(s.value==null||s.value==='')return html;
    need(/^\d+(?:\.\d+)?$/.test(s.value)&&/^(kg|g|斤|公斤|cm|件|箱|双)$/.test(s.unit),'逐字抄录实测数字与单位');
    need(coords(s.focus,4)&&s.focus[2]>50&&s.focus[3]>30,'标出拍到的实际读数区域 [x,y,w,h]');
    const [x,y,w,h]=s.focus;
    const focus=`<i class="ev-focus" style="${pos([x,y])};width:${w}px;height:${h}px"></i>`;
    if(s.zoom){
      need(story!=='B'&&coords(s.zoom,5),'放大须用 3:4 单张原片和 [左,上,宽,高,倍数]');
      const [l,t,width,height,z]=s.zoom;
      need(l>=x&&t>=y&&l+width<=x+w&&t+height<=y+h&&z>1,'放大范围须落在圈内');
      const bg=`background-image:url("assets/${s.file}");background-size:${1080*z}px ${1440*z}px;background-position:-${l*z}px -${t*z}px`;
      return html+focus+`<div class="ev-zoom" data-reading="${esc(s.value)} ${esc(s.unit)}" style='${pos(s.label)};width:${width*z}px;height:${height*z}px;${bg}'></div>`;
    }
    return html+focus+`<div class="ev-read" style="${pos(s.label)}">${esc(s.value)} <small>${esc(s.unit)}</small></div>`;
  }
  const cards=covers.map((c,i)=>{
    const pair=story==='B';
    need(c.shots?.length===(pair?2:1),'B 需要两张原片，其余只用一张');
    const shots=c.shots.map(coverShot);
    if(pair)advise(used.get(c.shots[0].file)!==used.get(c.shots[1].file),'两侧用了同一张照片，留意是否会让人误认成两次实测');
    const media=pair?`<div class="ev-split">${shots.map(x=>'<figure>'+x+'</figure>').join('')}</div>`:shots[0];
    const id='xhs-01'+(covers.length===1?'':String.fromCharCode(97+i));
    return `<section class="card ${pair?'ev-pair':''}" id="${id}" data-role="cover" data-surface="photo" data-recipe="EV-${story}" data-feed-title="${esc(title)}">
${media}${blocks(c.hook,'h1',c.onBox?'ev-hook on-box':'ev-hook',c.at)}
</section>`;
  });

  for(const [i,p] of pages.entries()){
    if(p.layout==='questions'){
      need(filled(p.heading)&&Array.isArray(p.items)&&p.items.length>=2&&p.items.length<=4&&
        p.items.every(item=>filled(item.stage)&&filled(item.question)),'D 提问页须有标题和 2–4 组场景与原话');
      const rows=p.items.map((item,j)=>'<li><b>'+pad(j+1)+'</b><div><h3>'+esc(item.stage)+'</h3><p>'+esc(item.question)+'</p></div></li>');
      cards.push('<section class="card ev-questions" id="xhs-'+pad(i+2)+'" data-recipe="EV-IN"><h2>'+esc(p.heading)+'</h2><ol>'+rows.join('')+'</ol></section>');
      continue;
    }
    need(['photo','detail','record'].includes(p.layout),'内页选 photo、detail 或 record');
    need(filled(p.heading),'内页填写可验的短注');
    const full=p.layout==='photo';
    need(full||p.height,'填写主体照片高度');
    let media=photo(p.file,p.at,full?undefined:p.height);
    if(full)media+=blocks(p.heading,'div','ev-note',p.noteAt);
    else{
      const heading=esc(p.heading).replace(/\*([^*]+)\*/g,'<em>$1</em>');
      media+=`<div class="ev-caption"><h2>${heading}</h2>${p.body?'<p>'+esc(p.body)+'</p>':''}</div>`;
      if(p.layout==='record')media+=photo(p.record,[50,50],undefined,'record');
    }
    cards.push(`<section class="card ev-${p.layout}" id="xhs-${pad(i+2)}" data-recipe="EV-IN">${media}</section>`);
  }
  const transcript=path.join(dir,'图内原文.txt');
  const caption=read(path.join(dir,'配文.md'));
  const visible=[title,...cards.map(s=>s.replace(/<[^>]*>/g,'')),caption].join('\n');
  const photoText=fs.existsSync(transcript)?read(transcript):'';
  if(proof.priceAuthorized!==true)need(!amountText.test((visible+'\n'+photoText).normalize('NFKC').replace(/\s/g,'')),
    '默认不公开价格，核对本稿公开授权与各处金额');
  if(story==='rate'){
    const copy=[title,...covers.map(c=>c.hook||''),...pages.flatMap(p=>p.layout==='photo'?[p.heading]:
      [p.heading.replace(/\*([^*]+)\*/g,'$1'),p.body||'']),caption];
    checkRate(proof,copy,photoText,advise);
  }
  if(story==='A'&&proof.kind==='试算'){
    advise(!/实付|成交价|花了|已签收|已送达/.test(visible),'核对试算与实际付款、签收表述，避免误读');
    if(filled(proof.amount)){
      for(const s of [title,...covers.map(c=>c.hook||''),...pages.map(p=>p.heading+' '+p.body)]){
        if(s.includes(proof.amount))advise(/试算|预估/.test(s),'金额附近是否能看出试算性质');
      }
    }
  }
  if(deliveryTime.test(visible))advise(filled(proof.carrierReceipt),'若写签收时效，留意实际签收与预计到达的区别');
  for(const note of notes)notify(note);
  let seed=read(path.join(root,'assets/template-xhs-evidence.html'))
    .replace(/<!-- RECIPE_GUIDE -->[\s\S]*?<!-- \/RECIPE_GUIDE -->\n/,'');
  if(story==='daily'){
    const old=read(path.join(root,'assets/template-xhs-card.html'));
    seed=seed.replace('</head>',()=>old.match(/<style id="warehouse-daily">[\s\S]*?<\/style>/)[0]+'</head>');
  }
  return seed.replace('<!-- TITLE -->',()=>esc(title)).replace('<!-- POSTERS_HERE -->',()=>cards.join('\n'));
}

export async function render(dir,html,preview){
  const output=path.join(dir,'output');
  need(!fs.existsSync(path.join(dir,'清单.json'))&&!fs.existsSync(output),'已有出图，请另用新编号');
  const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser=await chromium.launch(fs.existsSync(chrome)?{executablePath:chrome}:{});
  try{
    const page=await browser.newPage({viewport:{width:1080,height:1440},deviceScaleFactor:1});
    await page.route(/^https?:/,r=>r.abort());
    await page.goto(pathToFileURL(path.join(dir,'index.html')).href);
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(x=>x.decode()));});
    const ids=await page.locator('section.card').evaluateAll(items=>items.map(x=>x.id));
    need(ids.length&&read(path.join(dir,'index.html'))===html,'源码变化，请复核');
    fs.mkdirSync(output);
    for(const [i,id] of ids.entries()){
      const node=page.locator('#'+id);
      const png=await node.screenshot({path:path.join(output,id+'.png')});
      need(png.readUInt32BE(16)===1080&&png.readUInt32BE(20)===1440,'卡片尺寸错误');
      if(preview)await node.screenshot({path:path.join(preview,pad(i+1)+'.jpg'),quality:90});
    }
    if(preview){
      const cols=ids.length===4?2:Math.min(3,ids.length);
      await page.setViewportSize({width:cols*394+22,height:Math.ceil(ids.length/cols)*518+22});
      await page.setContent(`<style>body{margin:22px;background:#ebeae7;display:grid;grid-template-columns:repeat(${cols},372px);gap:22px}
        img{display:block;width:372px;height:496px}</style>`+ids.map(id=>`<img src="${pathToFileURL(path.join(output,id+'.png')).href}">`).join(''));
      await page.evaluate(()=>Promise.all([...document.images].map(x=>x.decode())));
      await page.screenshot({path:path.join(preview,'00.jpg'),quality:93});
    }
  }finally{await browser.close();}
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const [action,arg,story,target]=process.argv.slice(2);
  need(arg,'xhs-evidence.mjs init|topic|compose|render <task-dir> [D|E|C|B|daily|A|rate] [主目标]');
  const dir=path.resolve(arg),planPath=path.join(dir,'evidence.json'),index=path.join(dir,'index.html');
  if(action==='init'){
    const plan=blueprint(story,target);
    console.log(objective(plan.experiment.goal).summary);
    fs.mkdirSync(dir);
    fs.mkdirSync(path.join(dir,'assets'));
    fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
    fs.writeFileSync(path.join(dir,'配文.md'),'');
  }else if(action==='topic'){
    console.log(topicBrief(JSON.parse(read(planPath))));
  }else{
    need(!fs.existsSync(path.join(dir,'清单.json'))&&!fs.existsSync(path.join(dir,'output')),'请另用新编号');
    const plan=JSON.parse(read(planPath));
    console.log(objective(plan.experiment?.goal).summary);
    const html=compose(plan,dir);
    if(action==='compose')fs.writeFileSync(index,html);
    else if(action==='render'){
      need(path.basename(path.dirname(dir))!=='任务','工作台任务请用 ./出片 图文预览 编号');
      need(read(index)===html,'素材或配方已改，请重新排版');
      await render(dir,html);
    }else throw Error('未知操作');
  }
}
