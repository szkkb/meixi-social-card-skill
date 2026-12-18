// 本文件所有重量、金额、日期和时效均为虚构占位测试值，不代表报价或承诺。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {blueprint,compose,topicBrief} from './xhs-evidence.mjs';
import {checkEvidence} from './check-xhs-evidence.mjs';
import {chromium} from 'playwright';

const base=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'xhs-proof-')));
const stories=['D','E','daily','A','B','C','rate'];
test.after(()=>fs.rmSync(base,{recursive:true,force:true}));
function sample(story){
  const dir=fs.mkdtempSync(path.join(base,story));
  fs.mkdirSync(path.join(dir,'assets'));
  const p=blueprint(story);
  p.keyword='TEST'; p.title='TEST';
  Object.assign(p.experiment,{account:'fixture',motive:'unit',variable:'unit',prediction:'unit',evidence:['one','two']});
  for(const [file,meta] of Object.entries(p.assets)){
    Object.assign(meta,{source:file,stage:'test',safe:'test',cleared:true});
    fs.writeFileSync(path.join(dir,'assets',file),file);
  }
  if(story==='D'){
    p.topic={audience:'test',decision:'test',signals:['one','two'],reason:'test',shoot:'test'};
    p.covers[0].hook='TEST?';
    for(const row of p.pages[0].items)Object.assign(row,{stage:'Stage',question:'Question?'});
  }
  if(story==='A')Object.assign(p.proof,{priceAuthorized:true,sameShipment:true,verified:true,amount:'123.45',scope:'test',route:'route'});
  if(story==='rate'){
    Object.assign(p.proof,{priceAuthorized:true,verified:true,amount:'38元/千克',route:'TEST',scope:'10千克'});
    p.covers[0].hook='10 千克\n38 元每千克';
  }
  if(['E','rate'].includes(story))p.experiment.evidence=['fixture-source'];
  if(story==='B')Object.assign(p.proof,{sameGoods:true,sameTerms:true,dimensions:['w','h'],basis:'test',verified:true});
  for(const shot of p.covers[0].shots) {
    shot.subject='test';
    if(['A','B','C'].includes(story))Object.assign(shot,{value:'1.23',focus:[100,300,190,100],label:[70,490]});
  }
  for(const page of p.pages)page.heading='TEST';
  fs.writeFileSync(path.join(dir,'配文.md'),story==='A'?'test route 试算 123.45':'F1 F2');
  const notes=[];
  return {p,dir,notes,build:()=>{notes.length=0;return compose(p,dir,m=>notes.push(m));}};
}
for(const story of stories)test('compile '+story,()=>{
  const {build}=sample(story);
  const html=build();
  assert.match(html,/data-role="cover"/);
  assert.ok(html.includes('data-recipe="EV-'+story+'"'));
  assert.doesNotMatch(html,/<script|https?:\/\//);
});
test('creative decisions and research notes never gate composition',()=>{
  for(const story of stories){
    const {p,build}=sample(story);
    delete p.experiment;
    delete p.topic;
    p.title='Unexpected angle';
    p.pages=[];
    for(const shot of p.covers[0].shots){
      delete p.assets[shot.file].role;
      delete p.assets[shot.file].stage;
      delete shot.value;
    }
    assert.doesNotThrow(build,story);
  }
});
test('individual goals steer planning without appearing on the cover',()=>{
  for(const [goal,signal] of [['扩大曝光','自然曝光'],['搜索获客','搜索私信'],['增粉','新增关注']]){
    const plan=blueprint('E',goal);
    assert.equal(plan.experiment.goal,goal);
    assert.ok(topicBrief(plan).includes(signal));
    const {p,build}=sample('C');
    Object.assign(p.experiment,{goal,stance:'故事',evidence:[]});
    assert.ok(!build().includes(goal));
  }
  assert.equal(blueprint().experiment.goal,'扩大曝光');
  assert.match(topicBrief({experiment:{goal:'首轮曝光与后续新增曝光'}}),/扩大曝光/);
});
test('an incident can use a different box with one firsthand source and no scale',()=>{
  const {p,build,dir,notes}=sample('E');
  p.experiment.surface='推荐';
  p.experiment.evidence=['fixture-firsthand'];
  p.assets['warehouse.jpg'].source='fixture-other-box';
  p.title='TEST UPS';
  fs.writeFileSync(path.join(dir,'配文.md'),'UPS 12月3日 第2天还没签收');
  const html=build();
  assert.doesNotMatch(html,/class="ev-(read|zoom|focus|hook)"|fixture-firsthand|fixture-other-box|配图/);
  assert.ok(!p.topic&&p.pages.length===0);
  p.covers[0].hook='UPS';
  assert.match(build(),/class="ev-hook"/);
  p.experiment.evidence=[];
  assert.doesNotThrow(build);
  p.experiment.evidence=['fixture-firsthand'];
  fs.writeFileSync(path.join(dir,'配文.md'),'3天送达');
  assert.doesNotThrow(build);
  assert.match(notes.join(),/签收/);
  p.proof.carrierReceipt='fixture-receipt';
  assert.doesNotThrow(build);
  fs.writeFileSync(path.join(dir,'配文.md'),'38元每千克');
  assert.throws(build,/价格/);
});
test('a record caption can be reviewed without rejecting the illustrative photo',()=>{
  const {p,build,dir,notes}=sample('E');
  const shot=p.covers[0].shots[0];

  p.pages=[{layout:'record',file:shot.file,heading:'TEST',height:600,record:'notice.png'}];
  const record=p.assets['notice.png']={...p.assets[shot.file],source:'fixture-notice'};
  fs.writeFileSync(path.join(dir,'assets','notice.png'),'fixture');
  assert.doesNotThrow(build);
  assert.match(notes.join(),/原件/);
  record.role='原件';
  assert.doesNotThrow(build);
  record.cleared=false;
  assert.throws(build,/脱敏/);
});
test('a per-weight quote keeps publication consent separate from rate reminders',()=>{
  const {p,build,notes}=sample('rate');
  assert.equal(blueprint('rate').proof.priceAuthorized,false);
  p.proof.priceAuthorized=false;
  assert.throws(build,/授权/);
  p.proof.priceAuthorized=true;
  p.proof.verified=false;
  assert.doesNotThrow(build);
  p.proof.verified=true;
  for(const hook of ['10 千克，38 元每千克','10 kg 每公斤38元','10千克 38元/kg']){
    p.covers[0].hook=hook;
    assert.doesNotThrow(build);
    assert.deepEqual(notes,[]);
  }
  p.covers[0].hook='38元/千克';
  assert.doesNotThrow(build); assert.match(notes.join(),/适用条件/);
  p.proof.amount='38元';
  assert.doesNotThrow(build); assert.match(notes.join(),/单位/);
});
test('a truthful caption cannot fix a misleading price on another surface',()=>{
  const {p,build,dir,notes}=sample('rate');
  const caption=path.join(dir,'配文.md');
  fs.writeFileSync(caption,'TEST 10千克，38元每千克');
  for(const hook of ['10千克，只要38元','10千克\n￥38','10千克 38元/斤','10千克 138元/千克']){
    p.covers[0].hook=hook;
    assert.doesNotThrow(build); assert.match(notes.join(),/计费单位/);
  }
  p.covers[0].hook='';
  p.title='TEST 10千克38元';
  assert.doesNotThrow(build); assert.match(notes.join(),/计费单位/);
  p.title='TEST';
  p.pages=[{layout:'detail',file:'warehouse.jpg',height:900,heading:'38元',body:'每千克'}];
  assert.doesNotThrow(build); assert.match(notes.join(),/计费单位/);
  p.pages[0].heading='*38元*每千克';
  assert.doesNotThrow(build);
  p.pages=[];
  fs.writeFileSync(path.join(dir,'图内原文.txt'),'１０千克 ３８元');
  assert.doesNotThrow(build); assert.match(notes.join(),/计费单位/);
});
test('select a broad topic before media is available',()=>{
  assert.equal(blueprint().story,'D');
  const {p}=sample('D');
  delete p.assets;delete p.pages;delete p.title;delete p.covers;
  assert.match(topicBrief(p),/补拍/);
  p.topic.signals=['same','same '];
  assert.doesNotThrow(()=>topicBrief(p));
  p.topic.signals=[];
  assert.doesNotThrow(()=>topicBrief(p));
});
test('price requires explicit permission and a supported format',()=>{
  const a=sample('A'),b=sample('B'),d=sample('D');
  delete a.p.proof.priceAuthorized;
  assert.throws(a.build,/授权/);
  b.p.proof.fees=['F1','F2'];
  assert.throws(b.build,/授权/);
  b.p.proof.priceAuthorized=true;
  assert.doesNotThrow(b.build);
  d.p.covers[0].hook='多少钱？';
  assert.doesNotThrow(d.build);
  d.p.covers[0].hook='TEST';
  fs.writeFileSync(path.join(d.dir,'图内原文.txt'),'试算合计 ￥ 99');
  assert.throws(d.build,/价格/);
  fs.writeFileSync(path.join(d.dir,'图内原文.txt'),'10 kg');
  d.p.pages[0].items[1].question='99 元？';
  assert.throws(d.build,/价格/);
});
test('same-shipment flags are optional, contradictory bill wording prompts review',()=>{
  const {p,build,notes}=sample('A');
  p.proof.sameShipment=false;
  assert.doesNotThrow(build);
  p.proof.sameShipment=true;
  p.pages[0].body='实付';
  assert.doesNotThrow(build); assert.match(notes.join(),/试算/);
});
test('comparison context stays editorial and repeated images are advisory',()=>{
  const {p,dir,build,notes}=sample('B');
  p.proof.sameTerms=false;
  assert.doesNotThrow(build);
  p.proof.sameTerms=true;
  fs.copyFileSync(path.join(dir,'assets/scale.jpg'),path.join(dir,'assets/second.jpg'));
  assert.doesNotThrow(build); assert.match(notes.join(),/同一张/);
});
test('reject unverified photo, unit, wrong zoom crop, or unsupported rate',()=>{
  const {p,build,dir}=sample('C'),s=p.covers[0].shots[0];
  p.assets[s.file].cleared=false;
  assert.throws(build,/脱敏/);
  p.assets[s.file].cleared=true;
  s.unit='';
  assert.throws(build,/单位/);
  s.unit='kg';s.zoom=[1,1,50,30,3];
  assert.throws(build,/圈内/);
  delete s.zoom;
  fs.writeFileSync(path.join(dir,'配文.md'),'¥99');
  assert.throws(build,/价格/);
});
test('feed pairs exact PNGs and refuses fallback',()=>{
  const {p,dir,build}=sample('daily');
  p.covers.push(structuredClone(p.covers[0]));
  fs.writeFileSync(path.join(dir,'index.html'),build());
  fs.mkdirSync(path.join(dir,'output'));
  const feed=()=>execFileSync(process.execPath,[fileURLToPath(new URL('build-feed-preview.mjs',import.meta.url)),dir],{stdio:'pipe'});
  fs.writeFileSync(path.join(dir,'output/xhs-01a.png'),'');
  assert.throws(feed,/xhs-01b/);
  fs.writeFileSync(path.join(dir,'output/xhs-01b.png'),'');
  feed();
  const out=fs.readFileSync(path.join(dir,'feed-preview.html'),'utf8');
  assert.match(out,/xhs-01a\.png/);assert.match(out,/xhs-01b\.png/);
  assert.match(out,/重合率不适用/);
});
test('offline 1080×1440 geometry and negative controls',{skip:!process.env.XHS_BROWSER_TEST},async()=>{
  const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser=await chromium.launch(fs.existsSync(mac)?{executablePath:mac}:{});
  try {
    const page=await browser.newPage({viewport:{width:1080,height:1440}});
    await page.goto(new URL('../assets/template-xhs-evidence.html',import.meta.url).href);
    for(const story of stories){
      const panel=page.locator('article').filter({has:page.locator('code',{hasText:new RegExp('新编号 '+story)})});
      const id=await panel.getAttribute('class');
      await page.locator('label[for="'+id+'"]').click();
      assert.equal(await page.locator('article:visible').count(),1);
      assert.ok(await panel.isVisible(),story);
    }
    for(const story of stories){
      const {p,build,dir}=sample(story);
      let n=0;
      for(const file of Object.keys(p.assets)){
        await page.setContent(`<body style="background:rgb(30,80,${n++*50})"></body>`);
        await page.screenshot({path:path.join(dir,'assets',file),clip:{x:0,y:0,width:1080,height:file==='measure.jpg'||file==='quote.png'?390:1440}});
      }
      const index=path.join(dir,'index.html');
      fs.writeFileSync(index,build());
      await page.goto(pathToFileURL(index).href);
      for(const card of await page.$$('section.card'))assert.deepEqual(await card.evaluate(checkEvidence),[],story);
      if(story==='E'){
        const card=page.locator('section.card').first();
        await card.locator('img.shot').evaluate(n=>n.remove());
        assert.match((await card.evaluate(checkEvidence)).join(),/图片数量/);
      }
      if(story==='D'){
        const sheet=page.locator('.ev-questions');
        await sheet.locator('p').last().evaluate(n=>n.textContent='too long '.repeat(100));
        assert.match((await sheet.evaluate(checkEvidence)).join(),/提问页/);
      }
      if(story==='C'){
        const card=page.locator('section.card').first();
        await card.locator('.ev-read').evaluate(n=>n.style.top='300px');
        assert.match((await card.evaluate(checkEvidence)).join(),/遮挡/);
        await card.locator('.ev-read').evaluate(n=>n.style.top='10px');
        assert.match((await card.evaluate(checkEvidence)).join(),/方裁/);
      }
    }
  } finally { await browser.close(); }
});
