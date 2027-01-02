// node tests/entry-performance.mjs --reading-speed
// Compare warmed interactions on the same machine. Mobile profiles slow the CPU, not the network.
import assert from 'node:assert/strict';
export async function readingSpeed({request,evaluate,pageErrors}){
  const origin=await evaluate('location.origin');
  const slow=[];
  const profiles=[[1366,900,1],[768,1024,2],[390,844,4]];
  const only=process.argv.find(s=>s.startsWith('--width='));
  const selected=only?profiles.filter(([width])=>width===Number(only.split('=')[1])):profiles;
  assert.ok(selected.length,'expected --width=1366, 768 or 390');
  for(const [width,height,rate] of selected){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:width<500?2:1,mobile:rate>1});
    await request('Emulation.setCPUThrottlingRate',{rate});
    const url=origin+'/stories.html?speed='+width;
    await request('Page.navigate',{url});
    for(let n=0;n<150;n++){
      if(await evaluate('location.href==='+JSON.stringify(url)+'&&!!document.querySelector("#shelf a")').catch(()=>false))break;
      await new Promise(r=>setTimeout(r,80));
    }
    const result=await evaluate('('+probe.toString()+')()');
    console.log(width,rate+'x',JSON.stringify(result));
    assert.deepEqual(pageErrors,[]);
    for(const [name,ms] of Object.entries({drag:50,steadyDrag:50,lookup:100,catalog:100,switches:200,picker:200,filter:100})){
      if(result[name].p95>=ms)slow.push(width+' '+name+' '+result[name].p95+'ms');
    }
  }
  assert.deepEqual(slow,[],'slow interactions');
}
async function probe(){
  const one=s=>document.querySelector(s);
  const frame=()=>new Promise(r=>requestAnimationFrame(r));
  const click=s=>one(s).click();
  const input=(s,v)=>{const el=one(s);el.value=v;el.dispatchEvent(new Event('input'));};
  async function measure(items,fn,prepare){
    const samples=[],intervals=[],slowFrames=[];
    for(const item of items){
      prepare?.(item);
      if(items.length<=10)await new Promise(r=>setTimeout(r,240));
      await frame();
      const t=performance.now();
      fn(item);
      void document.documentElement.offsetHeight;
      samples.push(performance.now()-t);
      await frame();
      const elapsed=performance.now()-t;
      intervals.push(elapsed);
      if(elapsed>150)slowFrames.push([item,Math.round(elapsed)]);
    }
    const p95=list=>Math.round(list.sort((a,b)=>a-b)[Math.ceil(list.length*.95)-1]*10)/10;
    return {ms:items.length<=10?samples.map(Math.round):undefined,p95:p95(samples),nextFrame:p95(intervals),slowFrames:slowFrames.length?slowFrames:undefined};
  }
  const longTasks=[];
  const observer=new PerformanceObserver(list=>{
    for(const task of list.getEntries())longTasks.push(Math.round(task.duration));
  });
  if(PerformanceObserver.supportedEntryTypes.includes('longtask'))observer.observe({type:'longtask'});
  await document.fonts.ready;
  const terms=['天','天使','天使長','天使','亞瑟','北歐','創世','雷','眾神',''];
  const catalog=await measure(terms,v=>{
    input('#query',v);
    if(one('#query').hasAttribute('aria-busy'))return;
    const cards=[...one('#books').children];
    if(cards.length!==Math.min(shownBooks.length,batchSize)||cards.some((card,i)=>card!==bookCards.get(shownBooks[i].id)))throw Error('catalog order '+v);
  });
  input('#query','魯特');input('#query','阿丹');input('#query','創世記');
  for(let i=0;i<240&&one('#query').hasAttribute('aria-busy');i++)await frame();
  if(!shownBooks.some(s=>s.id==='eastgate'))throw Error('stale catalog results');
  input('#query','');
  const first=one('#books .book');
  for(let i=0;i<120&&!first.querySelector('img[src]');i++)await frame();
  const cover=first.querySelector('.scene'),coin=first.querySelector('.coin');
  if(cover.getAttribute('src')!==scene(shownBooks[0])||coin.getAttribute('src')!==portrait(shownBooks[0],shownBooks[0].cover))throw Error('stale cover');
  await Promise.all([cover.decode(),coin.decode()]);
  const switches=await measure(['versions','themes','routes','sources','timeline','world','relics','quiz','themes','sources'],v=>click('#explore [data-view="'+v+'"]'));
  const lookup=await measure(terms,v=>input('#sourceQuery',v));
  const picker=await measure(['timeline','world','quiz','relics','routes','themes','versions'],
    ()=>click('.guide-menu summary'),v=>click('#explore [data-view="'+v+'"]'));
  const filter=await measure(['火','水','石','牛','山','河','月','城','天',''],v=>input('.guide-search input',v));
  click('#explore [data-view=timeline]');
  click('.chronMode a:last-child');
  click('.eraCurrent');
  click('.periods a[href*="year=1592"]');
  const drag=await measure(Array.from({length:90},(_,i)=>1510+i*4),v=>input('.eraAxis input',v));
  if(one('.eraDial input').value!=='1866')throw Error('drag did not move');
  one('.eraAxis input').dispatchEvent(new Event('change'));
  if(new URL(location).searchParams.get('year')!=='1866'||!one('.eraStory .visit'))throw Error('year not committed');
  // 保留上方同一幀連續切換的壓力測試，再單獨量測四次點擊及已開啟年表的拖曳。
  const openYears=await measure(['#explore [data-view=timeline]','.chronMode a:last-child','.eraCurrent','.periods a[href*="year=1592"]'],click);
  await new Promise(r=>setTimeout(r,260));
  const steadyDrag=await measure(Array.from({length:90},(_,i)=>1510+i*4),v=>input('.eraAxis input',v));
  if(one('.eraDial input').value!=='1866')throw Error('steady drag did not move');
  observer.disconnect();
  return {catalog,switches,lookup,picker,filter,drag,openYears,steadyDrag,longestTasks:longTasks.sort((a,b)=>b-a).slice(0,5)};
}
