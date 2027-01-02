// node tests/entry-performance.mjs --home-speed
import assert from 'node:assert/strict';
export async function homeSpeed({request,evaluate,pageErrors}){
  for(const [width,height,rate] of [[1366,900,1],[768,1024,2],[390,844,4]]){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:width<500?2:1,mobile:rate>1});
    await request('Emulation.setCPUThrottlingRate',{rate});
    await request('Page.navigate',{url:'http://127.0.0.1:7788/?speed='+width});
    for(let i=0;i<200;i++){
      if(await evaluate('location.search==="?speed='+width+'"&&typeof appReady!=="undefined"&&appReady').catch(()=>false))break;
      await new Promise(r=>setTimeout(r,80));
    }
    const result=await evaluate('('+probe.toString()+')()');
    console.log(width,rate+'x',JSON.stringify(result));
    assert.deepEqual(pageErrors,[]);
    assert.ok(result.count&&result.ok);
  }
}
async function probe(){
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),frame=()=>new Promise(r=>requestAnimationFrame(r));
  const p95=list=>Math.round(list.sort((a,b)=>a-b)[Math.ceil(list.length*.95)-1]);
  await document.fonts.ready;
  await wait(450);
  const initial=wheelIndex,turns=[],intervals=[],long=[];
  const observer=new PerformanceObserver(o=>o.getEntries().forEach(t=>long.push(Math.round(t.duration))));
  observer.observe({type:'longtask'});
  let t=await frame();
  for(let i=0;i<5;i++){
    const start=performance.now();
    document.getElementById('wheelNext').click();
    turns.push(performance.now()-start);
    do{const now=await frame();intervals.push(now-t);t=now;}while(performance.now()-start<440);
  }
  const drag=[];
  wheelDragStart(350);
  for(let i=1;i<=40;i++){
    wheelDragMove(350-6*i);
    const now=await frame();drag.push(now-t);t=now;
  }
  wheelDragEnd();
  await wait(720);
  const ok=wheelIndex===initial+7&&wheelCards[wheelIndex%WHEEL_N].classList.contains('front');
  const start=performance.now();
  atlasOpen.click();
  const sync=Math.round(performance.now()-start);
  await frame();await frame();
  const open=Math.round(performance.now()-start);
  const count=atlasBody.querySelectorAll('.atlas-item').length;
  const search=performance.now();
  atlasQuery.value='天照';atlasQuery.dispatchEvent(new Event('input',{bubbles:true}));
  const input=Math.round(performance.now()-search);
  for(let i=0;i<300&&atlasQuery.hasAttribute('aria-busy');i++)await frame();
  if(!atlasResults.length||atlasResults.length===atlasRows.length)throw Error('search');
  const found=atlasResults.length,results=Math.round(performance.now()-search);
  atlasQuery.value='希臘';atlasQuery.dispatchEvent(new Event('input',{bubbles:true}));
  atlasQuery.value='天照';atlasQuery.dispatchEvent(new Event('input',{bubbles:true}));
  if(atlasResults.length!==found||document.documentElement.scrollWidth>innerWidth+1)throw Error('stale search or overflow');
  atlasQuery.value='';
  atlasRecent.click();
  if(atlasResults.length!==atlasRows.length-atlasRecentStart)throw Error('recent');
  atlasQuery.value='涅墨亞獅 迦爾納';atlasQuery.dispatchEvent(new Event('input',{bubbles:true}));
  if(!atlasResults.length)throw Error('new cross');
  atlas.querySelector('[data-mode=map]').click();
  if(!atlasBody.querySelector('.atlas-branch'))throw Error('map');
  const star=()=>getComputedStyle(document.querySelector('.star-type svg')).color.match(/\d+/g).map(Number);
  const dark=star();toggleTheme();const light=star();toggleTheme();
  if(![dark,light].every(([r,g,b])=>b>g&&b>r))throw Error('star color');
  atlas.close();
  await wait(200);
  observer.disconnect();
  return {ok,turn:p95(turns),frames:intervals.length,p95:p95(intervals),max:Math.round(Math.max(...intervals)),drag:p95(drag),count,sync,open,input,results,found,long:long.sort((a,b)=>b-a).slice(0,5)};
}
