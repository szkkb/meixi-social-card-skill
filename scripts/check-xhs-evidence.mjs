// Runs in the validator's browser context. Geometry cannot certify a reading or its provenance.
export function checkEvidence(card) {
  if(!card.dataset.recipe?.startsWith('EV-'))return [];
  const errors=[], box=card.getBoundingClientRect();
  if(box.width!==1080||box.height!==1440)errors.push('尺寸须为 1080×1440');
  for(const img of card.querySelectorAll('img')){
    if(!img.complete||!img.naturalWidth||!img.naturalHeight)errors.push('照片解码失败');
    if(!['cover','contain'].includes(getComputedStyle(img).objectFit))errors.push('照片不可拉伸');
  }
  if(card.matches('.ev-questions')){
    if(card.scrollHeight>card.clientHeight||card.scrollWidth>card.clientWidth)errors.push('提问页溢出');
    for(const n of card.querySelectorAll('li,h2,h3,p')){
      if(n.getBoundingClientRect().bottom>box.bottom-32||n.scrollWidth>n.clientWidth)errors.push('提问页超出安全区');
    }
  }
  if(card.dataset.role!=='cover')return [...new Set(errors)];
  if(!card.dataset.feedTitle?.trim()||card.dataset.surface!=='photo')errors.push('缺少外显标题或静态图文标记');
  const count=card.dataset.recipe==='EV-B'?2:1;
  const reads=card.querySelectorAll('.ev-read,.ev-zoom');
  if(card.querySelectorAll('img.shot').length!==count)errors.push('检查首图的图片数量');
  if(reads.length!==card.querySelectorAll('.ev-focus').length)errors.push('读数与圈注数量不一致');
  for(const read of reads){
    const r=read.getBoundingClientRect();
    const text=read.dataset.reading||read.textContent;
    if(!/^\d+(\.\d+)?\s*(kg|g|斤|公斤|cm|件|箱|双)$/.test(text.trim()))errors.push('实测值或单位缺失');
    if(read.matches('.ev-zoom')){
      const img=card.querySelector('img');
      if(img.naturalWidth*4!==img.naturalHeight*3||!getComputedStyle(read).backgroundImage.includes(img.src))errors.push('放大必须取自同张 3:4 原片');
      if(r.width/6<64||r.height/6<22)errors.push('180px 下的放大窗太小');
    }else if(parseFloat(getComputedStyle(read).fontSize)/6<16||!read.querySelector('small')||
      parseFloat(getComputedStyle(read.querySelector('small')).fontSize)/6<10)errors.push('180px 下读数小于 16px 或单位小于 10px');
  }
  const seen=[];
  for(const n of card.querySelectorAll('.ev-focus,.ev-zoom,.ev-read,.ev-hook')){
    const r=n.getBoundingClientRect();
    if(!r.width||!r.height||getComputedStyle(n).visibility==='hidden'||getComputedStyle(n).opacity==='0')errors.push('核心元素被隐藏');
    if(r.top<box.top||r.left<box.left||r.right>box.right||r.bottom>box.bottom)errors.push('核心元素超出画面');
    if(r.right>box.left+850&&r.top<box.top+210)errors.push('右上角会遮住证据或文字');
    if(r.top<box.top+180||r.bottom>box.top+1260)errors.push('主页方裁会切到读数或提问');
    if(seen.some(b=>b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top))errors.push('读数、圈注或标题互相遮挡');
    seen.push(r);
  }
  return [...new Set(errors)];
}
