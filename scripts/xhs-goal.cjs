// Planning and reporting share one objective. Keep it out of reader-facing copy.
const goals={
  扩大曝光:{metric:'自然曝光及后续增量',surface:'推荐',focus:'选圈外人也能看懂、愿意停下来的切入点'},
  搜索获客:{metric:'可归因的搜索私信',surface:'搜索',focus:'回答有寄件意向的人会搜的具体问题，给出下一步'},
  增粉:{metric:'新增关注',surface:'推荐',focus:'让读者看到持续关注这个账号的价值'}
};
const aliases=new Map([
  ['首轮曝光与后续新增曝光','扩大曝光'],['自然曝光','扩大曝光'],['曝光','扩大曝光'],
  ['私信','搜索获客'],['搜索私信','搜索获客'],['搜索咨询','搜索获客'],
  ['涨粉','增粉'],['新增关注','增粉']
]);
function objective(input){
  const raw=typeof input==='string'?input.trim():'';
  const goal=aliases.get(raw)||raw||'扩大曝光';
  const info=Object.hasOwn(goals,goal)?goals[goal]:{metric:'按简报复盘',surface:'',focus:'按作者目标选切入点'};
  return {goal,...info,summary:'本篇主目标　'+goal+'　·　'+info.metric+'　·　'+info.focus};
}
module.exports={objective};
