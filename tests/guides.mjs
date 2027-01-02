import assert from 'node:assert/strict';

// Run from the project's isolated browser profile with --guides.
export async function checkGuides({request,evaluate,pageErrors}){
  const base=await evaluate('location.origin');
  const wait=async predicate=>{
    for(let i=0;i<160;i++){
      if(await evaluate(predicate).catch(()=>false))return;
      await new Promise(r=>setTimeout(r,60));
    }
    throw Error(predicate+' '+await evaluate('location.href')+' '+pageErrors.join(' '));
  };
  const open=async(path,selector)=>{
    await request('Page.navigate',{url:base+'/'+path});
    await wait('location.href==='+JSON.stringify(base+'/'+path)+'&&!!document.querySelector('+JSON.stringify(selector)+')');
  };
  const click=async selector=>evaluate('document.querySelector('+JSON.stringify(selector)+').click()');
  await open('stories.html?view=routes','.map-head');
  assert.deepEqual(await evaluate('('+validate.toString()+')()'),[]);
  // Test actual pointer hit areas, including the already selected route.
  await request('Emulation.setDeviceMetricsOverride',{width:1280,height:840,deviceScaleFactor:1,mobile:false});
  const move=(x,y)=>request('Input.dispatchMouseEvent',{type:'mouseMoved',x,y});
  for(const theme of ['light','dark']){
    await move(0,0);
    await evaluate(`document.documentElement.dataset.theme='${theme}'`);
    await wait("!document.querySelector('#explore').getAnimations({subtree:true}).length");
    const tabs=await evaluate(`Array.from(document.querySelectorAll('#explore a'),a=>{
      const r=a.getBoundingClientRect();
      return [r.x+r.width/2,r.y+r.height/2,getComputedStyle(a).color];
    })`);
    const colors=new Set();
    for(const [x,y,baseColor] of tabs){
      await move(x,y);
      await wait("document.querySelector('#explore a:hover') && getComputedStyle(document.querySelector('#explore a:hover'),'::before').opacity==='1' && !document.querySelector('#explore a:hover').getAnimations({subtree:true}).length");
      const [text,stroke]=await evaluate(`[getComputedStyle(document.querySelector('#explore a:hover')).color,
        getComputedStyle(document.querySelector('#explore a:hover svg')).stroke]`);
      assert.notEqual(text,baseColor,theme+' hover feedback');
      assert.equal(stroke,text,theme+' icon follows title');
      colors.add(text);
    }
    assert.equal(colors.size,10,theme+' distinct navigation colors');
  }
  await move(0,0);
  await evaluate('delete document.documentElement.dataset.theme');
  await request('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await request('Emulation.setTouchEmulationEnabled',{enabled:true});
  const studyTab="document.querySelector('#explore a[data-view=study]')";
  const point=await evaluate(`(()=>{const r=${studyTab}.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
  await request('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
  await wait(`getComputedStyle(${studyTab}).color===getComputedStyle(${studyTab}).outlineColor`);
  await request('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
  await wait(`getComputedStyle(${studyTab},'::before').opacity==='0'`);
  assert.equal(await evaluate('document.body.dataset.page'),'routes','cancelled touch keeps route');
  await request('Emulation.setTouchEmulationEnabled',{enabled:false});
  const times=[];
  for(const [width,height] of [[320,568],[390,844],[667,375],[768,1024],[1280,840]]){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
    for(const view of ['themes','versions','routes','timeline','relics','world','quiz']){
      await click('#explore [data-view="'+view+'"]');
      assert.ok(await evaluate(`(()=>{
        const box=document.querySelector('.guide-menu details'),nav=box?.querySelector('nav');
        if(!nav||box.open||nav.children.length)return false;
        const open=()=>box.querySelector('summary').click();
        open();
        const input=box.querySelector('input');
        const type=value=>{input.value=value;input.dispatchEvent(new Event('input'));};
        const pager=box.querySelector('.guide-pages');
        if(!pager.hidden){
          const first=nav.firstElementChild.href;
          pager.lastElementChild.click();
          if(nav.firstElementChild.href===first)return false;
          pager.firstElementChild.click();
          if(nav.firstElementChild.href!==first)return false;
        }
        const item=nav.lastElementChild;
        if(!item||nav.scrollWidth>nav.clientWidth+1||nav.clientHeight>innerHeight*.4)return false;
        type('no-such-option-0000');
        if(nav.querySelector('a:not([hidden])'))return false;
        type(item.lastChild.textContent);
        if(!Array.from(nav.children).some(a=>a.href===item.href&&a.offsetWidth)||document.documentElement.scrollWidth>innerWidth)return false;
        input.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        if(box.open)return false;
        open();
        document.body.click();
        if(box.open)return false;
        open();
        input.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));
        if(!nav.contains(document.activeElement))return false;
        const dest=document.activeElement.href;
        input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
        return location.href===dest;
      })()`),view+' compact picker '+width);
    }
    for(const [view,selector] of [['paths','.chain'],['study','.desk'],['themes','.vista'],['versions','.take'],['routes','.map-head']]){
      const result=await evaluate(`(()=>{
        const now=performance.now();
        document.querySelector('#explore a[href*="${view}"]').click();
        return performance.now()-now;
      })()`);
      await wait('!!document.querySelector('+JSON.stringify(selector)+')');
      times.push(result);
      assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'),view+' overflow at '+width);
      const controls={versions:'.guide-menu summary,.players button',themes:'.guide-menu summary,.stations a',paths:'.finder input'}[view];
      if(controls)assert.ok(await evaluate(`(()=>{
        const items=document.querySelectorAll('${controls}');
        return items.length>1&&[...items].every(el=>parseFloat(getComputedStyle(el).borderTopLeftRadius)>=12);
      })()`),view+' rounded controls at '+width);
      if(['versions','themes','routes'].includes(view)){
        await click('.guide-menu summary');
        const menu=await evaluate(`(()=>{
          const nav=document.querySelector('.guide-menu details[open] nav');
          const active=nav.querySelectorAll('[aria-current=true]').length;
          const links=new Set();
          const next=document.querySelector('.guide-pages button:last-child');
          for(let n=0;n<80;n++){
            for(const a of nav.children)links.add(a.href);
            if(next.disabled)break;
            next.click();
          }
          return [links.size,active,
            nav.scrollWidth<=nav.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth];
        })()`);
        assert.deepEqual(menu,[await evaluate(view==='themes'?'trails.length':view==='routes'?'itineraries.length':'variants.length'),1,true],view+' menu '+width);
        await click('.guide-menu summary');
      }
      if(view==='versions'){
        assert.ok(await evaluate(`(()=>{
          const t=document.querySelectorAll('.take'),height=t[0].parentElement.offsetHeight;
          document.querySelector('[data-player="1"]').click();
          return t[0].parentElement.offsetHeight===height&&getComputedStyle(t[1]).visibility==='visible';
        })()`),'switch without jump');
      }
    }
  }
  await evaluate("document.querySelector('.stops a[href$=\"#boneletter\"]').closest('details').open=true");
  await click('.stops a[href$="#boneletter"]');
  await click('.chapter-menu summary');
  assert.equal(await evaluate("document.querySelectorAll('.chapter-menu button').length"),3);
  await click('.chapter-menu summary');
  await click('.closing a:last-child');
  assert.equal(await evaluate('location.hash'),'#horsedance');
  await click('.closing a:last-child');
  assert.equal(await evaluate('location.hash'),'#bruisedhorse');
  await click('.closing a:last-child');
  assert.equal(await evaluate('location.hash'),'#skyflask');
  await click('.closing a:first-child');
  assert.equal(await evaluate('location.hash'),'#bruisedhorse');
  await click('.closing a:first-child');
  await click('[data-keep="story:horsedance"]');
  await click('[data-keep="chapter:horsedance:2"]');
  await evaluate("document.querySelectorAll('article section')[1].scrollIntoView()");
  await wait("readingRoom.data.progress.some(([r,id,n])=>r==='west'&&id==='horsedance'&&n===2)");
  const scroll=await evaluate('scrollY');
  await click('.cast a');
  await wait("location.search.includes('node=')&&document.querySelector('#panel.open .room-tools button')");
  await click('#panel .room-tools button');
  await click('#panel .cross-return');
  await wait("location.hash==='#horsedance'&&location.search.includes('route=west')&&Math.abs(scrollY-"+scroll+")<3");
  await click('#explore a[href*=study]');
  await wait("document.querySelectorAll('.volume').length===3");
  await click('.volume a[href*="chapter"]');
  await wait("Math.abs(document.querySelectorAll('article section')[1].getBoundingClientRect().top)<3");
  await click('#explore a[href*=versions]');
  await click('.take a');
  await click('.entry-links a[href*=pair]');
  assert.ok(await evaluate("!!document.querySelector('.diptych details[open]')"));
  await click('#explore a[href*=themes]');
  await click('.stations a:nth-child(2)');
  await click('.question a.call');
  await click('.entry-links a[href*=stop]');
  assert.equal(await evaluate("new URL(location).searchParams.get('stop')"),'templeduel');
  await click('#explore a[href*=paths]');
  await wait("document.querySelector('.joint a[href$=\"#horsedance\"]')");
  await evaluate("const field=document.querySelector('.finder input');field.focus();field.value='小白龍';field.dispatchEvent(new Event('input'))");
  await wait("document.querySelector('.hits a').textContent.includes('白龍馬')");
  await click('#relation h2 a');
  await wait("location.search.includes('savedNode')&&document.querySelector('#panel.open .room-tools a[href*=\"view=paths&\"]')");
  await click('#panel .room-tools a[href*="view=paths&"]');
  await wait("!!document.querySelector('.chain')");
  await open('index.html?comparison=1155','#crossTitle');
  await click('.room-tools button[data-keep="echo:1155"]');
  await click('.room-tools a[href*=study]');
  await wait("document.querySelectorAll('.volume').length===4");
  assert.deepEqual(await evaluate('('+importCases.toString()+')()'),[]);
  assert.ok(await evaluate(`Object.values(companionReadings).every(([i,t])=>readingNetwork.echoes[i]?.[0]===t)&&
    readingNetwork.echoes.every(([,a,b])=>[...a,...b].every(i=>readingNetwork.nodes[i]))`),'guide citations & cross links');
  await click('#track');
  const before=await evaluate('JSON.stringify(readingRoom.data.progress)');
  await click('#explore a[href*=routes]');
  await click('.stops a');
  assert.equal(await evaluate('JSON.stringify(readingRoom.data.progress)'),before,'pause history');
  await evaluate("window.confirm=()=>true");
  await click('#explore a[href*=study]');
  await wait("!!document.querySelector('#eraseRoom')");
  await click('#eraseRoom');
  assert.equal(await evaluate("readingRoom.data.items.length+readingRoom.data.progress.length"),0);
  await click('#track');
  await request('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await click('#explore a[href*=routes]');
  assert.equal(await evaluate("document.querySelector('#guide').getAnimations({subtree:true}).length"),0);
  await open('stories.html?chapter=3#rockhands','.entry-links a[href*=rockhand]');
  assert.ok(await evaluate(`[...document.querySelectorAll('.entry-links a')].some(a=>{
    const q=new URL(a.href).searchParams;
    return q.get('key')==='argosails'&&q.get('at')==='6'&&q.get('edition')==='0';
  })`),'specific timeline chapter');
  await click('.entry-links a[href*="pair=rockhand"]');
  await wait("!!document.querySelector('.diptych[data-side=\"1\"] details:nth-of-type(3)[open]')");
  await open('stories.html?chapter=3#racingdog','.entry-links a[href*=fishgift]');
  assert.ok(await evaluate(`[['fishgift','3'],['medianroad','7'],['tobias','11']].every(([key,n])=>
    [...document.querySelectorAll('.entry-links a')].some(a=>{
      const arg=new URL(a.href).searchParams;
      return arg.get('key')===key&&arg.get('at')===n;
    }))`),'chapter-specific relic, map and timeline');
  await open('stories.html?view=versions&pair=pagodafather&side=1&row=2','.diptych details[open]');
  await click('.diptych details[open] .take:last-child a');
  await wait("location.hash==='#palmtower'&&!!document.querySelector('.entry-links a[href*=pagodafather]')");
  await click('.entry-links a[href*=pagodafather]');
  await wait("!!document.querySelector('.diptych[data-side=\"1\"] details:nth-of-type(3)[open]')");
  await click('.guide-menu summary');
  await evaluate(`(()=>{const input=document.querySelector('.guide-search input');input.value=variants.find(v=>v[0]==='forestpayment')[5];input.dispatchEvent(new Event('input'));})()`);
  await click('.guide-menu nav a[href*=forestpayment]');
  await wait("location.search.includes('pair=forestpayment')&&!!document.querySelector('.duet')");
  await click('.guide-menu>a:last-child');
  await wait("location.search.includes('pair=greensilver')");
  await open('stories.html?view=themes&route=messages','.stations');
  await click('.stations a:nth-child(3)');
  await click('.question a.call');
  await wait("location.hash==='#incensetablet'&&!!document.querySelector('.entry-links a[href*=stop]')");
  await click('.entry-links a[href*=stop]');
  await wait("location.search.includes('route=messages')&&location.search.includes('stop=incensetablet')");
  for(const [index,left,right] of [[415,'bee','gates'],[1396,'oarchief','anvil'],[1411,'olivegreen','sheath'],[1315,'palmtower','runicguard'],[1208,'axeholes','bridearrows'],[1250,'daylightwish','stillnoon']]){
    const link=`.entry-links a[href*="comparison=${index}"]`;
    await open('stories.html#'+left,link);
    for(const target of [right,left]){
      await click(link);
      const reading=`#crossDialog[open] [data-reading="${target}"]`;
      await wait(`!!document.querySelector('${reading}')`);
      await click(reading);
      await wait(`location.hash==="#${target}"&&!!document.querySelector('${link}')&&!!document.querySelector(".cast a")`);
    }
  }
  console.log('Guide switches (ms, synchronous handler only)',times.length,Math.round(times.sort((a,b)=>a-b)[12]),Math.round(times.at(-1)));
  assert.deepEqual(pageErrors,[]);
}
function validate(){
  const issues=[],check=(ok,k)=>{if(!ok)issues.push(k);};
  const ids=new Set(STORY_CATALOG.map(s=>s.id));
  check(ids.size===STORY_CATALOG.length&&ids.size===Object.keys(STORY_CHAPTERS).length,'one chapter entry per story');
  check(new Set(itineraries.map(r=>r.key)).size===itineraries.length,'unique itineraries');
  for(const [id,[index,title]] of Object.entries(companionReadings)){
    check(ids.has(id)&&STORY_COMPARISONS[index]?.includes(id)&&title,'reading '+id);
  }
  for(const r of itineraries){
    check(new Set(r.ids).size===r.ids.length,r.key+' duplicates');
    for(const id of r.ids)check(ids.has(id),id);
  }
  check(trails.length>=82&&new Set(trails.map(t=>t[0])).size===trails.length,'theme keys');
  check(variants.length>=104&&new Set(variants.map(v=>v[0])).size===variants.length,'pair keys');
  check(variants.every(([,title,pair,labels,rows,name])=>title&&name&&new Set(pair).size===2&&labels.length===2&&rows.length),'pair labels');
  for(const [k,,,stops] of trails){
    check(stops.length===4&&new Set(stops.map(s=>s[0])).size===4,k+' stations');
    for(const [id,prompt,answer,via] of stops){
      check(ids.has(id)&&prompt&&answer,k+id);
      if(via)check(STORY_COMPARISONS[companionReadings[via]?.[0]]?.includes(id),k+' route comparison '+id);
    }
  }
  for(const [key,count] of [['argovoyage',8],['gest',8],['volsung',31],['returns',12],['foresttale',10],['gylfi',9],['librarygreece',6],['epitome',6],['eddavoices',12],['ancientrivers',8],['ancestralsongs',8],['argopoem',12],['argoreturn',4],['raphaelroad',9],['dawnvoices',4],['openhouse',4],['investiture',8]]){
    check(itineraries.find(r=>r.key===key)?.ids.length===count,key+' count');
  }
  for(const [k,,pair,,rows] of variants)for(const row of rows)pair.forEach((id,i)=>check(STORY_CHAPTERS[id]?.zh[row[i+3]-1],k+id));
  check(itineraries[0].ids.length===80,'west count');
  for(const [key,count,parts,prefix] of [['sea',36,24,'#chap'],['rhine',34,39,'#A']]){
    const route=itineraries.find(r=>r.key===key);
    check(route?.ids.length===count,key+' count');
    const refs=new Set(route?.ids.flatMap(id=>STORY_CHAPTERS[id].sources.map(([,url])=>new URL(url).hash)));
    for(let i=1;i<=parts;i++)check(refs.has(prefix+(key==='sea'?String(i).padStart(2,'0'):i)),key+' section '+i);
  }
  for(const [key,count,parts] of [['troy',46,24],['northland',46,50],['heorot',24,0]]){
    const route=itineraries.find(r=>r.key===key);
    check(route?.ids.length===count,key+' count');
    const urls=route?.ids.flatMap(id=>STORY_CHAPTERS[id].sources.map(([,url])=>url))||[];
    if(key==='heorot'){
      check(urls.length>=33&&urls.every(url=>/\/981\/pg981-images\.html#linkcitation\d+[a-z]$/.test(url)),'Beowulf passages');
      continue;
    }
    const sections=new Set(urls.map(url=>Number(url.match(/(?:#chap|iliad\.)(\d+)/)?.[1])));
    for(let i=1;i<=parts;i++)check(sections.has(i),key+' section '+i);
  }
  check(Object.keys(STORY_COMPARISONS).length>=268,'linked comparisons');
  for(const [index,pair] of Object.entries(STORY_COMPARISONS)){
    check(new Set(pair).size===2&&pair.every(id=>ids.has(id)),'comparison '+index);
  }
  check(Object.keys(pages).every(p=>bookMarks[p]),'missing chapter motif');
  check(new Set(Object.values(bookMarks).map(x=>x[1])).size===Object.keys(pages).length,'motifs');
  check(trails.every(t=>t[3].every(([id,,,via])=>STORY_COMPARISONS[companionReadings[via||id]?.[0]]?.includes(id))),'reading connections');
  return issues;
}
async function importCases(){
  const issues=[];
  async function upload(payload){
    const f=new DataTransfer();
    f.items.add(new File([JSON.stringify(payload)],'test.json'));
    const input=document.getElementById('upload');input.files=f.files;
    await input.onchange({target:input});
  }
  const count=readingRoom.data.items.length;
  await upload({version:1,items:['<script>'],progress:[]});
  if(document.querySelector('#notice button'))issues.push('unsafe');
  await upload({version:1,items:['story:horsedance','story:unknown','story:boneletter'],progress:[]});
  if(readingRoom.data.items.length!==count||!document.querySelector('#notice').innerText.includes('失效 1'))issues.push('preview');
  document.querySelector('#notice button').click();
  if(readingRoom.data.items.length!==count+1)issues.push('merge');
  return issues;
}

// Exercise the public links and the same controls used on a phone.
export async function checkDiscovery({request,evaluate,pageErrors}){
  const base=await evaluate('location.origin');
  for(const [width,height] of [[320,568],[390,844],[667,375],[768,1024],[1280,840]]){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<701});
    await request('Page.navigate',{url:base+'/stories.html?view=sources&case='+width});
    for(let i=0;i<130;i++){
      if(await evaluate("location.search.endsWith('case="+width+"')&&!!document.querySelector('.folioRow')").catch(()=>false))break;
      await new Promise(r=>setTimeout(r,65));
    }
    await testRails({request,evaluate},width);
    await evaluate("document.querySelector('#explore [data-view=sources]').click()");
    // 以獨立頁面分開操作，避免同一份文件短時間改寫過多次歷史紀錄。
    for(const scope of await evaluate(`['timeline','relics','world'].flatMap((v,i)=>
      Array.from({length:Math.ceil([chronicles,treasures,voyages][i].length/(i?16:5))},(_,j)=>v+':'+j)).concat('quiz')`)){
      await request('Page.navigate',{url:base+'/stories.html?view=sources&'+scope+'='+width});
      for(let i=0;i<130;i++){
        if(await evaluate("location.search.endsWith('"+scope+"="+width+"')&&!!document.querySelector('.folioRow')").catch(()=>false))break;
        await new Promise(r=>setTimeout(r,65));
      }
      const result=await evaluate('('+probeDiscovery.toString()+')('+JSON.stringify(scope)+')');
      console.log(width,scope,result);
      assert.deepEqual(result.problems,[]);
    }
    assert.deepEqual(pageErrors,[]);
  }
}
function probeDiscovery(scope){
  const problems=[],check=(ok,label)=>{if(!ok)problems.push(label);};
  const sel=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
  const fits=()=>check(document.documentElement.scrollWidth<=innerWidth,'width '+location.search);
  const tap=s=>{const el=sel(s);if(!el)throw Error(s+' '+location.href);el.click();};
  const tab=v=>tap('#explore [data-view="'+v+'"]');
  const ctx=()=>new URL(location.href).searchParams;
  const back=(view,control='.caption .visit')=>{
    const link=sel(control),id=link.hash;
    link.click();
    check(!!sel('.chapter-menu')&&location.hash===id,'article '+id);
    tap('.entry-links a[href*="view='+view+'"]');
    check(ctx().get('view')===view,'back '+id);fits();
  };
  const valid=(id,n)=>check(!!STORY_CHAPTERS[id]?.zh[n-1],id+' chapter '+n);
  check(chronicles.length>=12&&treasures.length>=13&&voyages.length>=11,'collections');
  check(questions.length>=76&&new Set(questions.map(q=>q[3])).size===questions.length,'distinct questions');
  for(const group of [chronicles,treasures,voyages]){
    check(new Set(group.map(r=>r[0])).size===group.length,'duplicate collection keys');
  }
  for(const [,,editions] of chronicles)for(const [,series] of editions)for(const e of series.split('|').slice(1)){
    const [id,n]=e.split(/[. ]/);valid(id,n);
  }
  for(const row of treasures)for(const [id,n] of row[4])valid(id,n);
  for(const row of voyages)for(const [,,,,id,n,p=1] of row[4]){
    valid(id,n);check(!!STORY_CHAPTERS[id]?.zh[n-1]?.[p],'map excerpt '+id);
  }
  const shelves=discovery.shelves();
  const rows=shelves.flatMap(w=>w.rows);
  for(const [title,id,label] of [['瘋狂奧蘭多','moon','第三十四歌'],['摩訶婆羅多','garuda','第二十三節'],['佛羅倫斯抄本','snakehill','第三葉正面']]){
    const book=shelves.find(w=>w.name===title)?.rows.find(row=>row.book.id===id);
    check(book?.refs.some(([ref])=>ref.startsWith(label)),title+' chapter reference');
  }
  check(new Set(rows.map(r=>r.book.id)).size===STORY_CATALOG.length,'source coverage');
  check(rows.flatMap(r=>r.refs).length===STORY_CATALOG.flatMap(r=>STORY_CHAPTERS[r.id].sources).length,'source count');
  check(all('#spines a').length===shelves.length,'shelves');
  for(const type of ['chapters','refs']){
    const details=sel('.folioRow details[data-defer="'+type+'"]');
    check(!!details&&!details.querySelector('a'),type+' lazy');
    details.querySelector('summary').click();
    const a=details.querySelector('a');
    check(details.open&&!!a&&(type==='refs'?a.target==='_blank':a.hash===sel('.folioRow a').hash),type+' expanded');
  }
  fits();
  tap('.folioPages a');check(ctx().get('part')==='2','page 2');
  const input=sel('#sourceQuery');
  input.value='阿爾戈英雄紀 分開的雙手';input.dispatchEvent(new Event('input'));
  const landing=sel('.folioIndex[open] a.matched');
  check(landing?.hash==='#rockhands'&&new URL(landing.href).searchParams.get('chapter')==='3','chapter search');
  fits();
  input.value='西遊記 孫悟空';input.dispatchEvent(new Event('input'));
  check(!!sel('.folioRow')&&sel('.frontispiece').textContent.includes('西遊記'),'combination');
  back('sources','.folioRow a');
  check(sel('#sourceQuery').value==='西遊記 孫悟空','query');
  let events=0;
  for(const [view,data] of [['timeline',chronicles],['relics',treasures],['world',voyages]]){
    if(view!==scope.split(':')[0])continue;
    tab(view);
    data.forEach(([key],i)=>{
      if(Math.floor(i/(view==='timeline'?5:16))!==Number(scope.split(':')[1]))return;
      tap('.guide-menu summary');
      const search=sel('.guide-search input');
      search.value=data[i][1];
      search.dispatchEvent(new Event('input'));
      all('.guide-menu nav a').find(a=>new URL(a.href).searchParams.get('key')===key).click();fits();
      check(ctx().get('key')===key,'picker '+key);
      if(view==='timeline'){
        const span=sel('.chronRail button').offsetWidth;
        tap('#grow');check(sel('.chronRail button').offsetWidth>span,'zoom');
        const resume=new URLSearchParams(new URL(sel('.timelineStory .visit').href).searchParams.get('desk'));
        check(resume.get('scale')==='2','zoom return '+key);
        tap('#shrink');
      }
      if(key==='firstmorning'){
        const pairs=all('.caption .original').map(a=>new URL(a.href).searchParams.get('pair'));
        check(pairs.includes('stonecompare')&&pairs.includes('gardencall'),'multiple comparisons');
        tap('.moreEditions summary');fits();
      }
      const count=view==='timeline'?data[i][2].length:1;
      for(let j=0;j<count;j++){
        if(j)all('.chronTop a')[j].click();
        const stops=all('.chronRail button,.relicTrail button,.ports button');
        check(stops.length>1,'no steps '+key);
        // 避免單一同步測試超過 Chromium 的歷史紀錄寫入速率限制。
        for(const p of new Set([0,Math.floor(stops.length/2),stops.length-1])){
          stops[p].click();fits();events++;
          const dest=new URL(sel('.caption .visit').href);
          check(!!STORY_CHAPTERS[dest.hash.slice(1)]?.zh[Number(dest.searchParams.get('chapter'))-1],key+' link');
          check(sel('.turn output').value.startsWith(String(p+1).padStart(2,'0')),key+' position');
        }
        check(sel('[data-shift="1"]').disabled,'end');
        tap('[data-shift="-1"]');
        if(view==='world'){tap('.sea button');check(sel('.ports button').getAttribute('aria-current')==='true','map');}
      }
    });
    const index=ctx().get('at');
    back(view);check(ctx().get('at')===index,'restored '+view);
  }
  for(const [,id,n,,options,,pair] of questions){
    check(!!STORY_CHAPTERS[id]?.zh[n-1]&&new Set(options.split('|')).size===4,'quiz '+id);
    if(pair)check(variants.some(v=>v[0]===pair&&v[2].includes(id)),'variant '+id);
  }
  if(scope!=='quiz')return {works:shelves.length,events,problems:problems.slice(0,6)};
  tab('quiz');fits();
  for(let i=0;i<5;i++){
    tap('[data-answer="'+(i===1?1:0)+'"]');fits();
    check(all('.answers button:disabled').length===4,'locked');
    if(i===0)back('quiz','.verdict .visit');
    tap('#nextQuestion');
  }
  check(sel('.dial strong').textContent==='4 / 5'&&all('.review').length===5,'score');
  const missed=all('.review summary')[1].textContent.slice(2).trim();
  tap('#retryMissed');fits();
  const repeated=[];
  for(let i=0;i<5;i++){
    repeated.push(sel('.testFrame h2').textContent);
    tap('[data-answer="0"]');tap('#nextQuestion');
  }
  check(repeated.includes(missed)&&new Set(repeated).size===5&&!sel('#retryMissed'),'repeat wrong answers');
  const previous=all('.review summary').map(el=>el.textContent.slice(2));
  tap('#newRound');check(!!sel('.answers button:enabled')&&!previous.includes(sel('.testFrame h2').textContent),'retry');
  return {works:shelves.length,events,problems:problems.slice(0,6)};
}

// 以實際滑鼠與觸控事件驗證拖曳，不用改寫 scrollLeft 模擬成功。
async function testRails({request,evaluate},width){
  const run=async(fn,...args)=>evaluate('('+fn.toString()+')(...'+JSON.stringify(args)+')');
  const point=async sel=>run(s=>{
    const el=document.querySelector(s);
    el.scrollIntoView({block:'center',behavior:'instant'});
    const {x,y,width,height}=el.getBoundingClientRect();
    return {x:Math.round(x+width*.8),y:Math.round(y+height*.5),width:Math.round(width),max:el.scrollWidth-el.clientWidth};
  },sel);
  const idle=ms=>new Promise(r=>setTimeout(r,ms));
  const mouse=(type,x,y,buttons=1)=>request('Input.dispatchMouseEvent',{type,x,y,button:'left',buttons,clickCount:1});
  const pick=async view=>{await run(v=>document.querySelector('#explore [data-view="'+v+'"]').click(),view);await idle(230);};
  const pos=s=>run(s=>document.querySelector(s).scrollLeft,s);
  for(const [view,sel] of [['sources','#spines'],['timeline','.chronRail'],['relics','.relicTrail'],['world','.ports']]){
    await pick(view);
    const {x,y,width:w,max}=await point(sel);
    if(max<2){assert.ok(width>850||sel!== '#spines',sel);continue;}
    const before=await evaluate('location.href'),left=await pos(sel);
    const dx=left>=max-1?-1:1;
    await mouse('mousePressed',x,y);
    for(let i=1;i<=5;i++)await mouse('mouseMoved',x-dx*Math.round(i*w*.1),y);
    await mouse('mouseReleased',x-dx*Math.round(w*.5),y,0);
    assert.equal(await evaluate('location.href'),before,'drag opened '+sel);
    assert.ok(Math.abs(await pos(sel)-left)>1,'drag '+view+sel+' '+width);
    if(view==='sources'){
      await request('Input.dispatchMouseEvent',{type:'mouseWheel',x,y,deltaX:0,deltaY:255});
      await idle(150);
      assert.ok(await pos(sel)>w*.5+50,'wheel');
      await run(s=>document.querySelector(s).nextElementSibling.click(),sel);
      await idle(450);
      const v=await pos(sel);
      assert.ok(v>w+120,'arrow');
      await request('Emulation.setTouchEmulationEnabled',{enabled:true});
      const touch=(type,x)=>request('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]});
      await touch('touchStart',x);
      for(let i=1;i<=6;i++)await touch('touchMove',x-i*w*.08);
      await touch('touchEnd');
      await idle(260);
      assert.ok(await pos(sel)>v+5,'swipe');
      // 末組書脊在初次繪製時不在視窗內，捲到底之後也必須能閱讀與點選。
      await run(s=>{const rail=document.querySelector(s);rail.scrollLeft=rail.scrollWidth;},sel);
      await idle(240);
      assert.ok(await run(s=>{
        const rail=document.querySelector(s);
        const link=rail.lastElementChild.lastElementChild;
        const r=rail.getBoundingClientRect(),a=link.getBoundingClientRect();
        return link.tagName==='A'&&a.width>0&&a.right<=r.right+1&&a.left>=r.left-1;
      },sel),'last book '+width);
      await request('Emulation.setTouchEmulationEnabled',{enabled:false});
      assert.equal(await evaluate('location.href'),before);
    }
  }
  await pick('timeline');
  await evaluate("document.querySelector('.chronMode a:last-child').click()");
  await idle(320);
  const periodCheck=await run(async()=>{
    const one=s=>document.querySelector(s),open=()=>one('.eraCurrent').click();
    const modal=one('#eraCatalog');
    if(modal.open||one('.periods').clientHeight)throw Error('expanded by default');
    open();
    const nav=one('.periods');
    if(!modal.open||nav.children.length!==eraWindows.length||nav.scrollWidth>nav.clientWidth+1||document.activeElement!==nav.querySelector('[aria-current]'))throw Error('period menu');
    nav.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}));
    if(document.activeElement!==nav.lastElementChild)throw Error('end key');
    one('.eraHead button').click();
    if(modal.open||document.activeElement!==one('.eraCurrent'))throw Error('close');
    open();nav.firstElementChild.click();
    if(!one('.eraPicker button:first-child:disabled')||one('#eraCatalog').open)return false;
    one('.eraPicker a:last-child').click();
    if(one('.eraDial input').value!==String(-eraWindows[1].entry))return false;
    one('.eraPicker a:first-child').click();open();one('.periods a[href*="year=778"]').click();
    return one('.eraDial input').value==='778'&&document.documentElement.scrollWidth<=innerWidth;
  });
  assert.ok(periodCheck,'period steps');
  const check=await run(async()=>{
    await document.fonts.ready;
    const dial=document.querySelector('.eraDial input');
    const at=y=>{dial.value=y;dial.dispatchEvent(new Event('change'));return [...document.querySelectorAll('.age strong')].map(s=>s.textContent)};
    const found=at(778);
    const out=[];
    for(const b of document.querySelectorAll('.eraStops button')){
      b.click();out.push([+dial.value,document.querySelector('.eraStory .visit').hash]);
    }
    const edges=[at(690)[0],at(705)[0],at(751)[1],at(987)[1],at(1185)[2]];
    const fits=document.documentElement.scrollWidth<=innerWidth;
    at(778);
    const font=getComputedStyle(document.querySelector('#guide h1')).fontFamily;
    const loaded=[...document.fonts].some(f=>f.family==='MythWenKai'&&f.status==='loaded');
    document.querySelector('.eraStory .visit').click();
    document.querySelector('.entry-links a[href*="year="]').click();
    return {found,out,edges,fits,font,loaded,back:document.querySelector('.eraDial input').value};
  });
  assert.deepEqual(check.found,['唐朝（復唐）','加洛林王朝','奈良時代','阿拔斯王朝','古典期','未收錄','奇琴伊察早期建築','未收錄','桑奇佛教遺跡','莫高窟石窟藝術','婆羅浮屠營建期',...Array(4).fill('未收錄'),'阿克蘇姆王國',...Array(4).fill('未收錄')]);
  assert.deepEqual(check.edges,['武周','唐朝（復唐）','加洛林王朝','卡佩王朝','鎌倉時代']);
  assert.deepEqual(check.out,[[639,'#melonvow'],[690,'#cornsight'],[712,'#reedmist'],[778,'#horn'],[825,'#craneclaw'],[850,'#freshwell'],[880,'#wingedletter'],[900,'#fielddetour'],[922,'#glassfloor'],[950,'#uprightsigh'],[986,'#valley'],[1021,'#goldensail'],[1050,'#glassfloor'],[1094,'#towersea'],[1100,'#leafborder'],[1120,'#sandflag'],[1150,'#fawnturn'],[1185,'#lettershore'],[1200,'#lastpole']]);
  assert.equal(check.back,'778');
  assert.ok(check.fits&&check.loaded&&check.font.includes('MythWenKai'),JSON.stringify(check));
  const yearProbe=(anchors)=>{
    const one=s=>document.querySelector(s);
    const val=()=>Number(new URLSearchParams(location.search).get('year'));
    const jump=y=>{
      const d=one('.eraDial input');
      d.value=y;d.dispatchEvent(new Event('change'));
      return val();
    };
    one('.eraSign button').click();
    const visits=[];
    if(anchors)for(const epoch of eraWindows.filter(w=>anchors===1?w.first<632:anchors===2?w.first>=632&&w.first<1501:w.first>=1501)){
      if(epoch.first>0&&val()<0)one('.eraSign button:last-child').click();
      jump(Math.abs(epoch.entry));
      for(const [y,,,,,id,n] of epoch.anchors){
        one('.eraStops [data-year="'+y+'"]').click();
        const a=one('.eraStory .visit');
        if(val()!==y||a.hash!=='#'+id||Number(new URL(a.href).searchParams.get('chapter'))!==n)throw Error('chapter '+y);
        if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+y);
        visits.push(y);
      }
    }
    if(anchors)return visits.length;
    const edges=[jump(41000),jump(13001),jump(13000),jump(5001),jump(5000),jump(3001),jump(3000),jump(1001),jump(1000),jump(1),jump(0)];
    for(const sel of ['last','first','last']){
      one('.eraDial button:'+sel+'-child').click();edges.push(val());
    }
    edges.push(jump(631),jump(632),jump(1200),jump(1201),jump(1500),jump(1501),jump(1900),jump(1901),jump(2000),jump(2001),jump(2025));
    const after=y=>{jump(y);return [...document.querySelectorAll('.age strong')].map(e=>e.textContent);};
    const overlap=after(1485),sur=after(1540),restored=after(1555),late=after(1897);
    if(!after(1957).includes('迦納獨立後')||!after(1994).includes('民主選舉後'))throw Error('modern lanes');
    if(!after(2019).includes('令和')||!after(2022).includes('查爾斯三世'))throw Error('contemporary lanes');
    one('.eraSign button').click();
    jump(6500);
    if(one('.eraDial input').maxLength<5)throw Error('five-digit year');
    one('.eraStory .visit').click();
    one('.entry-links a[href*="year=2019"]').click();
    if(val()!==2019||one('.eraStory .visit').hash!=='#manyarts')throw Error('multiple dates per story');
    jump(1859);
    one('.eraStory .visit').click();
    one('.entry-links a[href*="year="]').click();
    const returned=val();
    one('.eraSign button').click();
    jump(701);
    const found=[...document.querySelectorAll('.age strong')].map(e=>e.textContent);
    one('.eraStory .visit').click();
    one('.entry-links a[href*="year="]').click();
    return {edges,found,back:val(),overlap,sur,restored,late,returned};
  };
  // 分開驗證 各年定位及跨時段返回，避免同一文件在數秒內觸發瀏覽器的歷史紀錄寫入上限。
  let visited=0;
  for(const part of [1,2,3]){
    visited+=await run(yearProbe,part);
    const path=await evaluate("location.origin+'/stories.html?view=timeline&year=778&edge='+innerWidth")+'&partTest='+part;
    await request('Page.navigate',{url:path});
    for(let n=0;n<120;n++){
      if(await evaluate('location.href==='+JSON.stringify(path)+'&&!!document.querySelector(".eraDial input")').catch(()=>false))break;
      await idle(70);
    }
  }
  assert.ok(visited>=160);
  const ancient=await run(yearProbe,false);
  assert.ok(['明','馬利帝國','桑海帝國','都鐸王朝','印加帝國擴張'].every(t=>ancient.overlap.includes(t)));
  assert.ok(ancient.sur.includes('蘇爾王朝')&&ancient.restored.includes('蒙兀兒復辟'));
  assert.ok(ancient.late.includes('大韓帝國'));
  assert.equal(ancient.returned,1859);
  assert.equal(ancient.back,-701);
  assert.deepEqual(ancient.edges,[-41000,-13001,-13000,-5001,-5000,-3001,-3000,-1001,-1000,-1,-1,1,-1,1,631,632,1200,1201,1500,1501,1900,1901,2000,2001,2025]);
  assert.ok(['東周・春秋','新亞述帝國','前古典期'].every(t=>ancient.found.includes(t)));
  console.log(width,'rails, yearbook and font passed');
}
