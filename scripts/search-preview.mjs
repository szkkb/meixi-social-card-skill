import fs from 'node:fs';
import path from 'node:path';

// Composite at the phone screenshot's real column width. Never synthesize rank or engagement.
export function searchPreview(dir,covers,pageCount,esc) {
  const {keyword,date,slot}=JSON.parse(fs.readFileSync(path.join(dir,'search.json'),'utf8'));
  const file=path.join(dir,'assets','search.png');
  if(fs.realpathSync(file)!==file)throw Error('请提供已脱敏的本地搜索截图');
  const png=fs.readFileSync(file);
  if(png.toString('hex',0,8)!=='89504e470d0a1a0a')throw Error('需要 PNG 搜索截图');
  const w=png.readUInt32BE(16),h=png.readUInt32BE(20);
  const [x,y,width,height]=slot;
  if(!keyword||!date||!covers.length||!covers.every(c=>c.feedTitle.includes(keyword))||
    slot.length!==4||!slot.every(Number.isInteger)||width<120||height<width*1.73||
    Math.min(x,y)<0||x+width>w||y+height>h)throw Error('检查搜索词、截图日期和替换区域');
  const scale=180/width;
  const badge=pageCount>1?`<small>1/${pageCount}</small>`:'';
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>真实搜索页 · 本地合成</title>
  <style>
    *{box-sizing:border-box}body{font:14px/1.5 system-ui;margin:0;background:#f2f1ec;color:#172027}
    main{display:flex;justify-content:center;flex-wrap:wrap;gap:30px;padding:26px}
    h1{font-size:20px;margin:0 0 8px}p{margin:0 0 16px;color:#5d656a}
    .phone{position:relative;width:${w*scale}px;height:${h*scale}px;background:url("assets/search.png") 0 0 / 100% 100% no-repeat}
    article{background:white;position:absolute;left:${x*scale}px;top:${y*scale}px;width:180px;height:${height*scale}px;border-radius:5px;overflow:hidden}
    img{display:block;width:180px;height:240px}b{display:block;padding:8px 10px 0;font-size:14px;line-height:23px;font-weight:600}
    small{position:absolute;right:6px;top:6px;border-radius:20px;background:#111a;color:white;padding:1px 7px;font-size:11px}
    footer{padding:8px 10px;color:#666;font-size:12px}aside{width:205px}
    section{display:flex;gap:18px}aside img{object-fit:cover}aside .square{height:180px;margin-bottom:16px}
    .guard{width:180px;position:relative;margin-bottom:14px}.guard:after{content:"";position:absolute;right:0;top:0;width:38.33px;height:35px;background:#ed322e55}
    button{background:#152433;color:white;border:0;border-radius:7px;padding:10px;font:inherit;cursor:pointer}
    .hidden{visibility:hidden}
  </style><main>${covers.map(c=>`<div><h1>${esc(keyword)}　·　${esc(c.id)}</h1>
  <p>${esc(date)} 手机搜索实拍，单格替换测试。位置和账号行仅作示意。</p>
  <section><div class="phone"><article><img src="${esc(c.imgRel)}">${badge}
  <b>${esc(c.feedTitle)}</b><footer>本号预览</footer></article></div>
  <aside><h1>180px 双列</h1><div class="guard"><img src="${esc(c.imgRel)}">${badge}</div>
  <p>红色标出角标遮挡范围</p><h1>主页方裁</h1><img class="square" src="${esc(c.imgRel)}">
  <p>闪看后记录认出的场景和问题。有读数再核单位。人工反馈待填写。</p>
  <button onclick="glance(this)">闪看 0.6 秒</button></aside></section></div>`).join('')}</main>
  <script>
  function glance(btn){
    const section=btn.closest('section'), items=section.querySelectorAll('.phone,aside img');
    if(btn.dataset.off){items.forEach(i=>i.classList.remove('hidden'));btn.dataset.off='';btn.textContent='闪看 0.6 秒';return;}
    btn.disabled=true;items.forEach(i=>i.classList.add('hidden'));
    setTimeout(()=>section.querySelector('.phone').classList.remove('hidden'),500);
    setTimeout(()=>{items.forEach(i=>i.classList.add('hidden'));btn.textContent='恢复画面';btn.dataset.off='1';btn.disabled=false},1100);
  }</script></html>`;
}
