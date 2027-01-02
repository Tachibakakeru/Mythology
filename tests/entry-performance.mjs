// Optional local diagnostic: node tests/entry-performance.mjs
// Exercise all illustrated headers and their node shortcuts with --realms.
// Full SVG decode uses a separate run: node tests/entry-performance.mjs --vectors
import { spawn } from 'node:child_process';
import { checkCrossStories } from './cross-stories.mjs';
import { checkIllustrations } from './vector-portraits.mjs';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename, resolve } from 'node:path';

const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile = mkdtempSync(join(tmpdir(), 'mythology-entry-'));
const port = process.argv.includes('--stories') ? 19340 : 19339;
const child = spawn(chrome, ['--headless=new', '--no-first-run', '--disable-background-networking', '--disable-component-update', '--disable-sync', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'http://127.0.0.1:7788/'], { stdio: 'ignore' });
let socket;
diagnostic: try {
  let target;
  for (let i = 0; i < 80; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page' && t.url.startsWith('http://127.0.0.1:7788/')); if (target) break; } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  if (!target) throw new Error('Chrome remote debugging did not start');
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  let nextId = 0;
  const pending = new Map();
  const pageErrors = [];
  socket.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.method === 'Runtime.exceptionThrown') pageErrors.push(msg.params.exceptionDetails.exception?.description||msg.params.exceptionDetails.text);
    if (!msg.id || !pending.has(msg.id)) return;
    const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  });
  const request = async (method, params = {}) => {
    const id = ++nextId;
    const reply = new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
    socket.send(JSON.stringify({ id, method, params }));
    return reply;
  };
  const evaluate = async expression => {
    const result = await request('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  await request('Runtime.enable');
  // 網頁分成多段 script 執行，函式或元素存在不代表已全部跑完，一律看 appReady
  const appReady = 'typeof appReady!=="undefined"&&appReady';
  for (let i = 0; i < 100 && !await evaluate(appReady); i++) await new Promise(resolve => setTimeout(resolve, 100));
  if (!await evaluate(appReady)) throw new Error('Mythology page did not initialize');
  if(pageErrors.length)throw new Error(pageErrors.join('\n'));
  if(process.argv.includes('--home-speed')){
    const {homeSpeed}=await import('./home-speed.mjs');
    await homeSpeed({request,evaluate,pageErrors});
    break diagnostic;
  }
  if(process.argv.includes('--reading-speed')){
    const {readingSpeed}=await import('./reading-speed.mjs');
    await readingSpeed({request,evaluate,pageErrors});
    break diagnostic;
  }
  if(process.argv.includes('--reading-index')){
    const {buildReadingIndex}=await import('../tools/reading-index.mjs');
    await buildReadingIndex(evaluate);
    break diagnostic;
  }
  if(process.argv.includes('--discovery')){
    const {checkDiscovery}=await import('./guides.mjs');
    await checkDiscovery({request,evaluate,pageErrors});
    break diagnostic;
  }
  if(process.argv.includes('--guides')){
    const {checkGuides}=await import('./guides.mjs');
    await checkGuides({request,evaluate,pageErrors});
    break diagnostic;
  }
  if(process.argv.includes('--stories')){
    const {checkStories}=await import('./stories.mjs');
    await checkStories({request,evaluate,appReady,pageErrors});
    break diagnostic;
  }
  if(process.argv.includes('--realms')){
    for(const [width,height] of [[320,692],[667,375],[390,844],[1280,840]]){
      await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=700});
      const info=await evaluate(`(async()=>{
        const bad=[],check=(t,d)=>{if(!t)bad.push(d);};
        const seals=new Set();
        for(const key of [...Object.keys(PANTHEONS),'yokai']){
          const y=key==='yokai';if(y)openYokai();else openPantheon(key);
          const host=y?document.querySelector('#yokai'):japanEl;
          const rect=el=>el.getBoundingClientRect(), view=rect(y?ycanvasWrap:wrap);
          const bar=host.querySelector('#topbar,#ytopbar'),nav=bar.querySelector('.realm-jumps');
          const fold=bar.querySelector('.realm-fold'),links=[...nav.querySelectorAll('button')];
          check(links.length===3&&host.style.getPropertyValue('--scene').includes(key+'.webp'),key+' art');
          const seal=host.style.getPropertyValue('--sign');
          check(seal&&!seals.has(seal)&&host.style.getPropertyValue('--mount')&&host.style.getPropertyValue('--folio').includes(key+'.webp'),key+' heraldry');
          seals.add(seal);
          if(y){
            const compactGallery=matchMedia('(max-width:700px) and (max-height:490px)').matches;
            const portrait=ycontent.querySelector('.ycard-portrait');
            check(portrait?.offsetWidth>=(compactGallery?44:70)&&portrait.offsetHeight===portrait.offsetWidth,key+' gallery');
          }else{
            const cards=Object.values(nodes).sort((a,b)=>a.py-b.py);
            for(let i=0;i<cards.length;i++){
              const a=cards[i];
              for(let j=i+1;j<cards.length&&cards[j].py<a.py+a.h;j++){
                check(Math.abs(cards[j].px-a.px)>=NODE_W-.01,key+' collision '+a.id+' / '+cards[j].id);
              }
            }
            if(scale<.41&&view.height>200){
              placePins();
              const pins=[...signposts.children];
              check(!signposts.hidden&&pins.length>0,key+' landmarks');
              for(const [i,p] of pins.entries()){
                const a=rect(p);
                check(a.width&&nodes[p.dataset.node]&&a.left>=view.left&&a.right<=view.right&&a.top>=view.top&&a.bottom<=view.bottom,key+' landmark bounds '+p.dataset.node);
                for(const b of pins.slice(i+1).map(rect))check(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top,key+' landmark overlap');
              }
              if(key==='japan'&&pins.length){
                pinToggle.click();check(signposts.hidden,key+' hide landmarks');
                pinToggle.click();placePins();
                const pin=signposts.firstChild;
                pin.click();
                check(editingNodeId===pin.dataset.node&&panel.classList.contains('open')&&signposts.hidden,key+' jump');
                resetView();
              }
            }
          }
          if(!y)check(scale*totalH<=view.height+2&&scale*totalW<=view.width+2,key+' overview');
          const controls=[...bar.querySelectorAll(':scope > button,:scope > h2,.realm-jumps button,.groupPickerBtn,input')].filter(el=>el.offsetWidth);
          for(const [i,b] of controls.entries()){
            const r=rect(b);check(r.right<=innerWidth+1&&r.left>=0&&r.bottom<=view.top+1,key+' bounds '+(b.id||b.className));
            check(!controls.slice(i+1).some(el=>{const c=rect(el);return Math.min(r.bottom,c.bottom)-Math.max(r.top,c.top)>2&&Math.min(r.right,c.right)-Math.max(r.left,c.left)>2}),key+' overlap '+(b.id||b.className));
          }
          if(innerHeight>620){
            fold.click();check(rect(y?ycanvasWrap:wrap).top<view.top&&nav.offsetWidth===0,key+' compact');
            fold.click();
            if(innerWidth===390||innerWidth===1280)for(const btn of links){
              btn.click();
              const sheet=y?ypanel:panel;
              check((y?currentYokaiId:editingNodeId)===btn.dataset.id&&sheet.classList.contains('open')&&
                btn.getAttribute('aria-current')==='true',key+' '+btn.dataset.id);
              if(!y){
                const target=stage.querySelector('.node[data-id="'+btn.dataset.id+'"]');
                const style=getComputedStyle(target),portrait=getComputedStyle(target,'::after');
                const vertical=target.classList.contains('icon-panel');
                check(target.offsetWidth===NODE_W&&Math.abs(target.offsetHeight-nodes[btn.dataset.id].h)<1,key+' measured size '+btn.dataset.id);
                check(style.borderImageSource.includes('svg')&&parseFloat(portrait.width)>=(vertical?54:40),key+' closeup '+btn.dataset.id);
              }
              if(btn===links[0]){
                fold.click();
                check(sheet.classList.contains('open'),key+' panel closed while folding');
                fold.click();
              }
            }
          }
          if(y)closeYPanel();else closePanel();
        }
        return bad;
      })()`);
      console.log(JSON.stringify({width,height,realmFailures:info}));
      if(info.length)process.exitCode=1;
    }
    // Exercise the actual live preview, including its initial font/layout timing and iframe controls.
    for(const [width,height] of [[759,853],[320,692]]){
      await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=700});
      await request('Page.navigate',{url:'http://127.0.0.1:7788/tools/preview.html?page=japan&detail=1'});
      for(let i=0;i<160;i++){
        if(await evaluate("!!document.querySelector('#preview')?.contentDocument?.querySelector('.node.highlight[data-id=tsukuyomi]')").catch(()=>false))break;
        await new Promise(r=>setTimeout(r,80));
      }
      const previewFailures=await evaluate(`(async()=>{
        const bad=[],doc=document.querySelector('#preview').contentDocument;
        const press=id=>document.getElementById(id).click();
        const shown=(id,expectHighlight=true)=>{
          const el=doc.querySelector('.node[data-id="'+id+'"]'),r=el?.getBoundingClientRect();
          const wrap=doc.getElementById('canvasWrap').getBoundingClientRect();
          if(!r||r.width<=0||r.left<wrap.left-1||r.right>wrap.right+1||r.top<wrap.top-1||r.bottom>wrap.bottom+1||
            (expectHighlight&&!el.classList.contains('highlight'))||doc.querySelector('#panel.open'))bad.push('near '+id);
        };
        if(document.documentElement.scrollWidth>innerWidth)bad.push('toolbar');
        shown('tsukuyomi');
        if(innerWidth>=750){shown('amaterasu',false);shown('susanoo',false);}
        press('near');shown('amaterasu');
        press('wide');
        if(doc.querySelector('.node.highlight'))bad.push('wide');
        press('compare');
        if(!doc.querySelector('#atlas[open]'))bad.push('atlas');
        press('compare');
        if(doc.querySelector('#atlas[open]'))bad.push('close');
        return bad;
      })()`);
      console.log(JSON.stringify({width,height,previewFailures}));
      if(previewFailures.length)process.exitCode=1;
    }
    if(pageErrors.length)throw new Error(pageErrors.join('\n'));
    break diagnostic;
  }
  // Keep the large image decode run out of viewport emulation. Resizing after decoding
  // thousands of SVGs in the same renderer can stall even before the first mobile test.
  if(process.argv.includes('--vectors')){
    const coverage=await evaluate('('+checkIllustrations.toString()+')()');
    console.log(JSON.stringify({coverage,pageErrors}));
    if(coverage.failCount||coverage.vectors+coverage.originals!==coverage.total||pageErrors.length)process.exitCode=1;
    break diagnostic;
  }
  const latestOnly=process.argv.includes('--cross-latest');
  if(latestOnly)await request('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  for(const [width,height] of latestOnly?[[1280,840],[320,568]]:[[1280,840],[768,1024],[320,568],[390,844],[667,375]]){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=700});
    await request('Page.navigate',{url:'http://127.0.0.1:7788/?cross'+width});
    for(let i=0;i<120;i++){
      if(await evaluate(`location.search==='?cross${width}'&&${appReady}`).catch(()=>false))break;
      await new Promise(r=>setTimeout(r,50));
    }
    if(!await evaluate(appReady))throw new Error('Cross-story test page did not initialize');
    const crossStories=await evaluate('('+checkCrossStories.toString()+')('+latestOnly+')');
    console.log(JSON.stringify({width,crossStories}));
    if(crossStories.failures.length||pageErrors.length)process.exitCode=1;
  }
  if(latestOnly)break diagnostic;
  await request('Emulation.clearDeviceMetricsOverride');
  if(pageErrors.length)throw new Error(pageErrors.join('\n'));
  {
    // 圖譜資料還在下載時首頁就要能轉動，先點的卡片在資料到齊後自己打開；妖怪頁在日本神話靜止時先準備好。
    const when=async expression=>{
      for(let i=0;i<400;i++){
        if(await evaluate(`(()=>{try{return !!(${expression})}catch{return false}})()`))return;
        await new Promise(resolve=>setTimeout(resolve,25));
      }
      throw new Error('Timed out waiting for: '+expression);
    };
    const network=(latency,rate)=>request('Network.emulateNetworkConditions',{offline:false,latency,downloadThroughput:rate,uploadThroughput:rate});
    await request('Network.enable');
    await request('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await network(20,1e6);
    await request('Page.navigate',{url:'http://127.0.0.1:7788/?early'});
    await when(`location.search==='?early'&&wheelEl.style.transform`);
    const earlyHome=await evaluate(`(()=>{wheelStep(1);const card=document.querySelector('.myth-icon.front');card.click();return {beforeData:!appReady,waiting:card.dataset.pantheon==='china'&&card.classList.contains('loading')}})()`);
    await when('appReady');await network(0,-1);
    Object.assign(earlyHome,await evaluate(`({opened:currentPantheon==='china'&&japanEl.style.display==='block',settled:!document.querySelector('.myth-icon.loading,.myth-icon:empty'),allCards:allWheelCards.length===document.querySelectorAll('#wheel .myth-icon').length&&allWheelCards.every(c=>c.children.length===3)})`));
    await evaluate("openPantheon('japan')");await when("warmedPages.has('yokai')");earlyHome.yokaiPrepared=true;
    console.log(JSON.stringify({earlyHome}));if(Object.values(earlyHome).some(v=>!v))process.exitCode=1;
    // 手機橫放：首頁不必捲動就看得到整張卡片，開站時卡片不可從鏡頭前飛過，地區清單不可蓋到搜尋框或超出畫面
    await request('Page.addScriptToEvaluateOnNewDocument',{source:`addEventListener('transitionrun',e=>{if(e.target.id==='wheel')window.wheelFlew=true},true)`});
    for(const [width,height] of [[568,270],[844,390]]){
      await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});
      await request('Page.navigate',{url:'http://127.0.0.1:7788/?sideways'+width});
      await when(`location.search==='?sideways${width}'&&appReady&&!document.querySelector('.myth-icon.later')&&!wheelEl.getAnimations().length`);
      const sideways=await evaluate(`(()=>{
        const box=el=>el.getBoundingClientRect(),card=box(document.querySelector('.myth-icon.front'));
        toggleRegionFilter();const list=box(regionFilterList);closeRegionFilter();
        return {cardVisible:card.top>=0&&card.bottom<=innerHeight,noScroll:document.documentElement.scrollHeight<=innerHeight,
          textInside:wheelCards.every(c=>c.scrollHeight<=c.clientHeight&&c.scrollWidth<=c.clientWidth),steady:!window.wheelFlew,
          listUsable:list.top>=box(homeSearchInput).bottom&&list.bottom<=innerHeight&&list.right<=innerWidth};
      })()`);
      console.log(JSON.stringify({width,height,sideways}));if(Object.values(sideways).some(v=>!v))process.exitCode=1;
    }
    // 開站與勾選地區時，轉輪和卡片的遠近要同時換，正面卡片不可瞬間放大或縮小
    await request('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
    await request('Page.navigate',{url:'http://127.0.0.1:7788/?steady'});
    await when(`location.search==='?steady'&&appReady`);
    const cardSteady=await evaluate(`(()=>{
      const normal=()=>Math.round(document.querySelector('.myth-icon.front').getBoundingClientRect().height)===wheelEl.offsetHeight;
      const show=hidden=>{hiddenRegions=new Set(hidden);applyRegionFilter();return normal()};
      return {opening:!window.wheelFlew&&normal(),fewer:show(['other']),pair:show(presentRegions.slice(1)),all:show([])};
    })()`);
    console.log(JSON.stringify({cardSteady}));if(Object.values(cardSteady).some(v=>!v))process.exitCode=1;
    // 轉動還沒完成便反向拖曳。停在動畫中段檢查接續角度，避免靠固定延遲猜測畫格。
    const carousel=await evaluate(`(()=>{
      const angle=()=>{
        const m=new DOMMatrixReadOnly(getComputedStyle(wheelEl).transform);
        return -Math.atan2(m.m31,m.m11)*180/Math.PI/WHEEL_STEP;
      };
      const start=wheelIndex;
      wheelStep(1);
      const anim=wheelEl.getAnimations().find(a=>a.transitionProperty==='transform');
      if(!anim)return {transition:false};
      anim.pause();anim.currentTime=100;
      const before=angle();
      wheelDragStart(100);wheelDragMove(112);
      const continuous=Math.abs(angle()-(before-.1))<.002;
      wheelStage.dispatchEvent(new Event('touchcancel'));
      const cancelled=!wheelDrag&&!wheelEl.classList.contains('dragging')&&Number.isInteger(wheelIndex);
      hiddenRegions=new Set(presentRegions);applyRegionFilter();
      const empty=!WHEEL_N&&!emptySky.hidden;
      hiddenRegions.clear();applyRegionFilter();
      return {continuous,cancelled,empty,restored:WHEEL_N>1&&emptySky.hidden&&wheelIndex===start};
    })()`);
    await request('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    carousel.reduced=await evaluate(`(()=>{
      document.getElementById('wheelNext').click();
      return reducedMotion.matches&&!wheelEl.getAnimations().length&&wheelCards[1].classList.contains('front')
        &&wheelCards[1].tabIndex===0&&wheelCards[0].tabIndex===-1;
    })()`);
    await request('Emulation.setEmulatedMedia',{features:[]});
    console.log(JSON.stringify({carousel}));if(Object.values(carousel).some(v=>!v))process.exitCode=1;
  }
  for(const width of [320,390]){
    await request('Emulation.setDeviceMetricsOverride',{width,height:700,deviceScaleFactor:1,mobile:true});
    await request('Page.navigate',{url:'http://127.0.0.1:7788/'});
    for(let i=0;i<100;i++){
      if(await evaluate(appReady+'&&innerWidth==='+width))break;
      await new Promise(resolve=>setTimeout(resolve,100));
    }
    const mobileSearch=await evaluate(`(()=>{
      const accessible=el=>{
        const r=el.getBoundingClientRect();
        return r.width>0 && r.left>=0 && r.right<=innerWidth+1 &&
          el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
      };
      const enter=(q,page)=>{
        homeSearchInput.value=q;homeSearchInput.dispatchEvent(new Event('input',{bubbles:true}));
        homeSearchResults.children[homeSearchMatches.findIndex(p=>p.key===page)].click();
      };
      const home=accessible(homeSearchInput),lazyYokai=!ycontent.children.length;
      enter('天照大神','japan');
      const graph=accessible(searchInput)&&panel.classList.contains('open')&&editingNodeId==='amaterasu'&&!!stage.querySelector('.node.highlight[data-id="amaterasu"]');
      searchInput.value='天照大神';searchInput.dispatchEvent(new Event('input',{bubbles:true}));
      const graphResults=accessible(searchResults.querySelector('[data-id="amaterasu"]'));
      closeJapan();enter('玉藻前','yokai');
      const yokai=accessible(ysearchInput)&&ypanel.classList.contains('open')&&currentYokaiId==='tamamonomae';
      ysearchInput.value='玉藻前';ysearchInput.dispatchEvent(new Event('input',{bubbles:true}));
      const yokaiResults=accessible(yresults.querySelector('[data-id="tamamonomae"]'));
      closeYokai();enter('俄賽里斯','egypt');
      const egyptHome=currentPantheon==='egypt'&&editingNodeId==='osiris'&&panel.classList.contains('open');
      const egyptVariants=[
        ['奥西里斯','osiris'],['奧塞里斯','osiris'],['安努比斯','anubis'],['芭絲特','bastet'],
        ['塞赫邁特','sekhmet'],['Sakhmet','sekhmet'],['透特','thoth'],['亞圖姆','atum'],
        ['老荷魯斯','horus_elder'],['霍鲁斯','horus'],['Hehet','hauhet']
      ].every(([query,id])=>matchNodes(query)[0]?.id===id);
      // 在神話頁裡轉動手機或叫出鍵盤，首頁卡片的間距不可跑掉
      const ring=WHEEL_R;dispatchEvent(new Event('resize'));const wheelKept=document.getElementById('home').style.display==='none'&&WHEEL_R===ring;
      return {home,lazyYokai,graph,graphResults,yokai,yokaiResults,egyptHome,egyptVariants,wheelKept};
    })()`);
    console.log(JSON.stringify({width,mobileSearch}));
    if(Object.values(mobileSearch).some(v=>!v))process.exitCode=1;
    if(width===390){
      await request('Emulation.setTouchEmulationEnabled',{enabled:true});
      const sheetState=selector=>evaluate(`(()=>{
        const sheet=document.querySelector('${selector}'), grip=sheet.firstElementChild;
        const r=grip.getBoundingClientRect();
        return {x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2),visible:Math.round(innerHeight-sheet.getBoundingClientRect().top),
          expanded:grip.getAttribute('aria-expanded')==='true',open:sheet.classList.contains('open'),scroll:sheet.scrollTop,
          graph:[tx,ty,scale],id:sheet===panel?editingNodeId:currentYokaiId};
      })()`);
      const waitSheet=async selector=>{
        for(let i=0;i<80;i++){
          const ready=await evaluate(`(()=>{const s=document.querySelector('${selector}'); return s.classList.contains('open') && !s.getAnimations().length;})()`);
          if(ready)return sheetState(selector);
          await new Promise(resolve=>setTimeout(resolve,25));
        }
        throw new Error('Mobile detail sheet did not settle');
      };
      const swipe=async ({x,y},dy)=>{
        for(const [type,touchPoints] of [['touchStart',[{x,y}]],['touchMove',[{x,y:y+dy/2}]],['touchMove',[{x,y:y+dy}]],['touchEnd',[]]]){
          await request('Input.dispatchTouchEvent',{type,touchPoints});
        }
      };
      await waitSheet('#panel');
      await evaluate('panel.scrollTop=50');
      const start=await sheetState('#panel');
      await swipe(start,110);
      const collapsed=await waitSheet('#panel');
      const usable=await evaluate('wrap.clientHeight-usableGraphSize(wrap.getBoundingClientRect()).height');
      await evaluate('wrap.click()');
      const afterCanvas=await sheetState('#panel');
      await swipe(afterCanvas,-110);
      const restored=await waitSheet('#panel');
      await evaluate("panel.firstElementChild.click(); focusNode('set',false)");
      const newNode=await waitSheet('#panel');
      if(process.env.MOBILE_SHEET_SCREENSHOT){
        await evaluate('panel.firstElementChild.click()');
        await waitSheet('#panel');
        const shot=await request('Page.captureScreenshot',{format:'jpeg',captureBeyondViewport:false});
        writeFileSync(process.env.MOBILE_SHEET_SCREENSHOT,Buffer.from(shot.data,'base64'));
      }
      await evaluate("closeJapan();openYokai();openYPanel('tamamonomae')");
      const yokaiStart=await waitSheet('#ypanel');
      await swipe(yokaiStart,110);
      const yokaiCollapsed=await waitSheet('#ypanel');
      await evaluate("document.getElementById('ycanvasWrap').click(); ypanel.firstElementChild.click()");
      const yokaiRestored=await waitSheet('#ypanel');
      const sheetChecks={
        collapsed:!collapsed.expanded && collapsed.open && collapsed.visible===44 && usable===44,
        retained:afterCanvas.open && afterCanvas.id==='osiris' && String(start.graph)===String(afterCanvas.graph),
        restored:restored.expanded && restored.id==='osiris' && restored.visible===start.visible && start.scroll>0 && restored.scroll===start.scroll,
        newNode:newNode.expanded && newNode.id==='set',
        yokai:!yokaiCollapsed.expanded && yokaiCollapsed.visible===44 && yokaiRestored.expanded && yokaiRestored.id==='tamamonomae'
      };
      console.log(JSON.stringify({width,sheetChecks}));
      if(Object.values(sheetChecks).some(v=>!v))process.exitCode=1;
      await request('Emulation.setTouchEmulationEnabled',{enabled:false});
    }
  }
  const toolbarFailures=[];
  const toolbarWidths=[320,390,560,561,700,701,768,1024,1200,1201,1280,1581,1920];
  for(const [key,query] of [['home','阿蘇神社'],['japan','阿蘇神社'],['yokai','玉藻前'],['angels','米迦勒'],['egypt','賽特'],['nibelungen','齊格飛']]){
    await request('Emulation.clearDeviceMetricsOverride');
    await evaluate(`(async()=>{
      if('${key}'==='home'){closeYokai();closeJapan();await new Promise(resolve=>setTimeout(resolve,300));}
      else if('${key}'==='yokai'){openYokai();openYPanel('tamamonomae');}else openPantheon('${key}');
      while(document.body.classList.contains('view-changing'))await new Promise(resolve=>setTimeout(resolve,50));   // 換頁淡入時依設計不接受點擊
    })()`);
    for(const width of toolbarWidths){
      await request('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<=1024});
      const checks=await evaluate(`(async()=>{
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const home='${key}'==='home',yokaiPage='${key}'==='yokai';
        const input=home?homeSearchInput:yokaiPage?ysearchInput:searchInput;
        const list=home?homeSearchResults:yokaiPage?yresults:searchResults;
        input.value='${query}';input.dispatchEvent(new Event('input',{bubbles:true}));
        const hit=el=>{const b=el.getBoundingClientRect();return b.width>0&&b.height>0&&b.left>=0&&b.right<=innerWidth+1&&el.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2));};
        const rect=input.getBoundingClientRect();
        const inputFits=hit(input)&&rect.width>=(home?200:220);
        const resultFits=!!list.firstElementChild&&hit(list.firstElementChild);
        if(home)return {inputFits,resultFits};
        const bar=input.closest('#topbar,#ytopbar').getBoundingClientRect();
        const graph=(yokaiPage?ycanvasWrap:wrap).getBoundingClientRect();
        const controls=[...input.closest('#topbar,#ytopbar').querySelectorAll(':scope > button')].filter(el=>el.offsetWidth);
        const controlsFit=controls.every(el=>{
          const b=el.getBoundingClientRect();return b.right<=bar.right+1&&b.bottom<=bar.bottom+1&&b.top>=bar.top;
        });
        const canvasAligned=Math.abs(bar.bottom-graph.top)<=1;
        return {inputFits,resultFits,controlsFit,canvasAligned};
      })()`);
      if(Object.values(checks).some(v=>!v))toolbarFailures.push({key,width,checks});
    }
  }
  console.log(JSON.stringify({toolbarWidths,toolbarFailures}));
  if(toolbarFailures.length)process.exitCode=1;
  await request('Emulation.clearDeviceMetricsOverride');
  await request('Page.navigate',{url:'http://127.0.0.1:7788/'});
  for(let i=0;i<100;i++){
    if(await evaluate(appReady+'&&!matchMedia("(max-width:700px)").matches'))break;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  const aliasSearch=await evaluate(`(()=>{
    homeSearchPages=buildHomeSearchPages();
    const failures=[];let identities=0,aliases=0,targets=0;
    for(const page of homeSearchPages){
      const defs=page.key==='yokai'?YOKAI_DEFS:PANTHEONS[page.key].defs;
      const objects=Object.fromEntries(defs.map(d=>[d[0],{id:d[0]}]));
      for(const record of page.records.filter(r=>!r.related)){
        for(const name of new Set(record.identities.filter(Boolean))){
          identities++;
          if(!searchPageNodes(page.key,objects,name).some(h=>h.node.id===record.nodeIds[0]&&h.kind==='direct'))failures.push([page.key,record.nodeIds[0],name]);
        }
      }
      for(const [id,list] of Object.entries({...SEARCH_ALIAS_ADDITIONS[page.key],...LEGEND_PERSON_VARIANTS[page.key]})){
        targets++;aliases+=list.length;
        if(!list.every(a=>PANTHEONS[page.key].names[id].aliases.includes(a)))failures.push([page.key,id,'aliases missing']);
      }
      for(const r of page.records.filter(r=>r.related))if(r.identities.some(Boolean)&&!searchPageNodes(page.key,objects,r.identities.find(Boolean)).length)failures.push([page.key,r.label,'no related target']);
    }
    const bw=Object.fromEntries(PANTHEONS.beowulf.defs.map(d=>[d[0],{id:d[0]}]));
    const hit=q=>searchPageNodes('beowulf',bw,q).find(h=>h.node.id==='bw_sigemund');
    const distinction=hit('齊格飛')?.kind==='mention'&&hit('齊格蒙德')?.kind==='direct'&&!PANTHEONS.beowulf.names.bw_sigemund.aliases.includes('齊格飛');
    const spelling=[['Sigurðr','Sigurdr'],['Æschere','Aeschere'],['Ongenþēow','Ongentheow'],['Hızır','Hizir'],['Mīkāʾēl','Mikael']].every(([a,b])=>normalizePageSearch(a)===normalizePageSearch(b));
    const correctCupid=!GR_NODE_NAMES.zeus.aliases.includes('丘比特')&&GR_NODE_NAMES.eros.aliases.includes('邱比特');
    return {pages:homeSearchPages.length,identities,targets,aliases,failures,distinction,spelling,correctCupid};
  })()`);
  console.log(JSON.stringify({aliasSearch},null,2));
  if(aliasSearch.failures.length||!aliasSearch.distinction||!aliasSearch.spelling||!aliasSearch.correctCupid)process.exitCode=1;
  if(process.env.AUDIT_ALIASES==='1')for(const row of await evaluate(`Object.entries(PANTHEONS).map(([k,p])=>({key:k,nodes:p.defs.length,withAliases:p.defs.filter(d=>p.names[d[0]]?.aliases?.length).length,missing:p.defs.filter(d=>!d[7]&&!p.names[d[0]]?.aliases?.length).slice(0,12).map(d=>[d[0],d[1],d[2]])}))`))console.log('ALIAS_AUDIT '+JSON.stringify(row));
  const uniqueLogos=await evaluate(`(()=>{
    const normalize=s=>s.trim().replaceAll(String.fromCharCode(0xfe0f),'');
    const cards=[...document.querySelectorAll('#wheel .myth-icon')].map(c=>({page:c.querySelector('.label').textContent,logo:normalize(c.querySelector('.glyph').textContent)||c.querySelector('.glyph svg')?.outerHTML||''}));
    const headers=Object.entries(PANTHEONS).map(([page,p])=>({page,logo:normalize(p.title.split(' ')[0])}));
    headers.push({page:'yokai',logo:normalize(JP_UI['zh-TW'].yokaiTitle.split(' ')[0])});
    const duplicates=items=>items.filter((a,i)=>!a.logo||items.some((b,j)=>j<i&&a.logo===b.logo)).map(a=>a.page);
    const changed=['nibelungen','beowulf','cid'].every(k=>cards.some(c=>c.page===LEGENDS[k].title.slice(LEGENDS[k].title.indexOf(' ')+1)&&c.logo===normalize(PANTHEONS[k].title.split(' ')[0])));
    return {cards:cards.length,headers:headers.length,duplicateCards:duplicates(cards),duplicateHeaders:duplicates(headers),changed};
  })()`);
  console.log(JSON.stringify({uniqueLogos},null,2));
  if(uniqueLogos.duplicateCards.length||uniqueLogos.duplicateHeaders.length||!uniqueLogos.changed)process.exitCode=1;
  const homeSearch=await evaluate(`(async()=>{
    const keys=['kalevala','ulster','fianna','mabinogion','manas','dede','mwindo','panji','hangtuah'];
    const input=q=>{homeSearchInput.value=q;homeSearchInput.dispatchEvent(new Event('input',{bubbles:true}))};
    const key=k=>homeSearchInput.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
    const back=async()=>{closeJapan();await new Promise(r=>setTimeout(r,330))};
    const registered=keys.every(k=>LEGENDS[k]&&PANTHEONS[k]&&allWheelCards.some(c=>c.dataset.legend===k));
    input('日本');const existing=homeSearchMatches.some(p=>p.key==='japan')&&homeSearchMatches.some(p=>p.key==='yokai');
    input('Cú Chulainn');const accents=homeSearchMatches.some(p=>p.key==='ulster');
    const pagesFor=q=>{input(q);return homeSearchMatches.map(p=>p.key)};
    const allPages=homeSearchPages.length===Object.keys(PANTHEONS).length+1&&new Set(homeSearchPages.map(p=>p.key)).size===homeSearchPages.length;
    const everyPageContent=Object.entries(PANTHEONS).every(([k,p])=>pagesFor(p.defs.find(d=>!d[7])?.[1]||p.defs[0][1]).includes(k));
    const people=pagesFor('天照大神').includes('japan')&&homeSearchResults.textContent.includes('符合：天照大御神')&&pagesFor('Amaterasu').includes('japan');
    const events=pagesFor('那伽蛇祭').includes('india');
    const objects=pagesFor('八咫鏡').includes('japan');
    const places=pagesFor('宮地嶽神社').includes('japan');
    const descriptions=pagesFor('禊洗左眼時誕生').includes('japan')&&homeSearchResults.textContent.includes('內容提及：');
    const crossPages=pagesFor('庫丘林');const multiple=crossPages.includes('celtic')&&crossPages.includes('ulster')&&new Set(crossPages).size===crossPages.length;
    const fallen=pagesFor('路西法');const subpages=fallen.includes('angels')&&fallen.includes('demons')&&pagesFor('河童').includes('yokai');
    const indexedWithoutRendering=Object.keys(nodes).length===0&&document.querySelectorAll('#stage .node').length===0;
    const warmIndex=homeSearchPages;const t=performance.now();pagesFor('天照大神');const cached=homeSearchPages===warmIndex;const warmMs=Math.round(performance.now()-t);
    const oldEdit=LIVE_EDITS.japan.amaterasu;
    let edits=false;
    try{LIVE_EDITS.japan.amaterasu={...oldEdit,name:'首頁測試天照名',aliases:['首頁測試天照別稱']};homeSearchInput.dispatchEvent(new Event('focus'));edits=pagesFor('首頁測試天照別稱').includes('japan')&&homeSearchResults.textContent.includes('首頁測試天照名')}
    finally{if(oldEdit)LIVE_EDITS.japan.amaterasu=oldEdit;else delete LIVE_EDITS.japan.amaterasu;homeSearchPages=null;}
    input('神話');const count=homeSearchMatches.length,index=wheelIndex;
    key('ArrowUp');const up=homeSearchIndex===count-1;key('ArrowDown');const down=homeSearchIndex===0;
    const keyboard=up&&down&&wheelIndex===index&&homeSearchInput.getAttribute('aria-activedescendant')===homeSearchResults.firstElementChild.id;
    const selection=homeSearchIndex;homeSearchInput.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',isComposing:true,bubbles:true}));
    const ime=homeSearchIndex===selection&&document.getElementById('home').style.display!=='none';
    key('Escape');const escape=homeSearchResults.hidden&&homeSearchInput.getAttribute('aria-expanded')==='false';
    input('不存在的頁面xyz');const noResult=homeSearchMatches.length===0&&!!homeSearchResults.querySelector('.home-search-empty');
    input('<img src=x onerror=alert(1)>');const safe=!homeSearchResults.querySelector('img,script');
    homeSearchClear.click();const clear=homeSearchInput.value===''&&homeSearchResults.hidden&&homeSearchClear.hidden;
    input('神話');document.querySelector('#home h1').click();const outside=homeSearchResults.hidden;
    const opened=[];
    for(const k of keys){
      input(k);const i=homeSearchMatches.findIndex(p=>p.key===k);
      if(i<0){opened.push(false);continue}homeSearchResults.children[i].click();
      await new Promise(r=>setTimeout(r,330));opened.push(currentPantheon===k&&document.getElementById('home').style.display==='none');await back();
    }
    input('河童');homeSearchResults.children[homeSearchMatches.findIndex(p=>p.key==='yokai')].click();
    const yokaiOpened=document.getElementById('yokai').style.display==='block'&&document.getElementById('home').style.display==='none';
    closeYokai();await new Promise(r=>setTimeout(r,330));
    input('路西法');homeSearchResults.children[homeSearchMatches.findIndex(p=>p.key==='demons')].click();
    const demonOpened=currentPantheon==='demons';await back();
    const saved=[...hiddenRegions],storage=localStorage.getItem(REGION_FILTER_KEY);
    let hiddenRegion=false;
    try{
      hiddenRegions=new Set(presentRegions);applyRegionFilter();input('漢都亞');const before=localStorage.getItem(REGION_FILTER_KEY);
      key('Enter');await new Promise(r=>setTimeout(r,330));
      hiddenRegion=currentPantheon==='hangtuah'&&WHEEL_N===0&&localStorage.getItem(REGION_FILTER_KEY)===before;await back();
    }finally{hiddenRegions=new Set(saved);applyRegionFilter();if(storage===null)localStorage.removeItem(REGION_FILTER_KEY);else localStorage.setItem(REGION_FILTER_KEY,storage)}
    homeSearchClear.click();
    return {registered,existing,accents,allPages,everyPageContent,people,events,objects,places,descriptions,multiple,subpages,indexedWithoutRendering,cached,warmMs,edits,keyboard,ime,escape,noResult,safe,clear,outside,allNineOpened:opened.every(Boolean),yokaiOpened,demonOpened,hiddenRegion};
  })()`);
  console.log(JSON.stringify({homeSearch},null,2));if(Object.entries(homeSearch).some(([k,v])=>k!=='warmMs'&&!v))process.exitCode=1;
  const aliasUI=await evaluate(`(async()=>{
    homeSearchInput.value='齊格';renderHomeSearch();
    const homepage=homeSearchMatches.some(p=>p.key==='beowulf');
    openHomeSearchResult(homeSearchMatches.findIndex(p=>p.key==='beowulf'));
    searchInput.value='齊格飛';showSearchResults();
    const row=searchResults.querySelector('[data-id="bw_sigemund"]');
    const mention=!!row&&row.textContent.includes('非此人物的別名');
    row?.click();
    const panel=document.getElementById('panel').textContent.includes('齊格蒙德');
    const source=!!document.querySelector('#p-sources a[href*="editions.mml.ox.ac.uk"]');
    searchInput.value='Sigmund';showSearchResults();
    const direct=!!searchResults.querySelector('[data-id="bw_sigemund"]')&&!searchResults.querySelector('[data-id="bw_sigemund"]').textContent.includes('非此人物');
    closeJapan();await new Promise(r=>setTimeout(r,330));
    homeSearchClear.click();
    return {homepage,mention,panel,source,direct};
  })()`);
  console.log(JSON.stringify({aliasUI},null,2));if(Object.values(aliasUI).some(v=>!v))process.exitCode=1;
  if (process.env.WAIT_IDLE_FONT === '1') await evaluate('document.fonts.ready');
  if (process.env.PROFILE === '1') { await request('Profiler.enable'); await request('Profiler.start'); }
  const result = await evaluate(`(async () => {
    const segments = {};
    for (const name of ['layoutNodes', 'renderGraph', 'fitInitial']) {
      const original = window[name];
      window[name] = function(...args) { const start = performance.now(); try { return original.apply(this, args); } finally { segments[name] = { count: (segments[name]?.count || 0) + 1, totalMs: (segments[name]?.totalMs || 0) + Math.round(performance.now() - start) }; } };
    }
    const start = performance.now();
    openChina();
    const sync = performance.now() - start;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await new Promise(resolve => setTimeout(resolve, 300));
    return { syncMs: Math.round(sync), twoFrameMs: Math.round(performance.now() - start - 300), segments, nodes: Object.keys(nodes).length, groups: GROUPS.length, relations: UNIONS.length };
  })()`);
  console.log(JSON.stringify(result, null, 2));
  const integrity = await evaluate(`(() => {
    const ids=CN_NODE_DEFS.map(n=>n[0]), known=new Set(ids), seen=new Set();
    const duplicates=ids.filter(id=>seen.has(id)||!(seen.add(id)));
    const missingGroups=CN_GROUPS.flatMap(([name,members])=>members.filter(id=>!known.has(id)).map(id=>name+':'+id));
    const missingRelations=CN_UNIONS.flatMap(u=>[u.parent,...(u.spouses||[]),...(u.children||[])].filter(id=>id&&!known.has(id)));
    const added=[...CN_REDBOY_IDS,...CN_CHECHI_IDS,...CN_BIGAN_IDS,...CN_BAOLIAN_IDS,...CN_XIAOQIAN_IDS,...CN_PAINTED_SKIN_IDS];
    const missingSources=added.filter(id=>!CN_NODE_SOURCES[id]?.length||CN_NODE_SOURCES[id].some(key=>!CN_SOURCE_LIBRARY[key]));
    const missingRendered=added.filter(id=>!stage.querySelector('.node[data-id="'+id+'"]'));
    const overlap=added.flatMap(id=>{
      const a=nodes[id]; return Object.values(nodes).filter(b=>b.id!==id&&a.px<b.px+NODE_W-2&&a.px+NODE_W>b.px+2&&a.py<b.py+b.h-2&&a.py+a.h>b.py+2).map(b=>id+':'+b.id);
    });
    const groupBoxes=CN_GROUPS.slice(-6).map(([name])=>({name,boxed:!![...stage.querySelectorAll('.groupbox')].find(el=>el.textContent.includes(name))}));
    return {duplicates,missingGroups,missingRelations,missingSources,missingRendered,overlap,groupBoxes};
  })()`);
  integrity.pageErrors = pageErrors;
  console.log(JSON.stringify(integrity, null, 2));
  if (Object.values(integrity).some(value=>Array.isArray(value)&&value.length&&typeof value[0]==='string')) process.exitCode=1;
  const sharedRender = await evaluate(`(() => { const out={}; for(const key of ['buddhism','japan']) { openPantheon(key); out[key]={data:Object.keys(nodes).length,rendered:stage.querySelectorAll('.node').length}; } return out; })()`);
  console.log(JSON.stringify({sharedRender,pageErrors}, null, 2));
  if (Object.values(sharedRender).some(v=>!v.data||v.data!==v.rendered)||pageErrors.length) process.exitCode=1;
  const portraits=await evaluate(`(async()=>{
    const entries=Object.entries(NODE_PORTRAITS).filter(([key])=>key.startsWith('japan:'));
    const loaded=await Promise.all(entries.flatMap(([,src])=>[[src,256],[portraitThumb(src),128]]).map(([src,size])=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(im.naturalWidth===size&&im.naturalHeight===size);im.onerror=()=>resolve(false);im.src=src})));
    const failures=[];
    for(const [key,src] of entries){
      const id=key.slice(6),card=stage.querySelector('.node[data-id="'+id+'"]');
      if(!nodes[id]||!card?.classList.contains('has-portrait')||!card.style.getPropertyValue('--node-portrait').includes(portraitThumb(src))){failures.push(id);continue}
      openPanel(nodes[id]);
      const figures=document.querySelector('#panel .p-figs');
      if(!figures?.textContent.includes('原創節點插畫・非史料形象')||![...figures.querySelectorAll('img')].some(im=>im.getAttribute('src')===src&&im.dataset.cap.includes('非古代圖像史料')))failures.push(id+':panel');
    }
    const im=document.querySelector('#panel .p-figs img');im?.click();
    const lightbox=!!im&&document.getElementById('imgLightbox').classList.contains('open')&&document.querySelector('#imgLightbox div').textContent.includes('非古代圖像史料');
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    const closed=!document.getElementById('imgLightbox').classList.contains('open');closePanel();
    return {count:entries.length,loaded:loaded.every(Boolean),failures,lightbox,closed};
  })()`);
  console.log(JSON.stringify({portraits},null,2));
  console.log('PORTRAIT_FAILURES '+JSON.stringify(portraits.failures));
  if(!portraits.loaded||portraits.failures.length||!portraits.lightbox||!portraits.closed)process.exitCode=1;
  const portraitLocale=await evaluate(`(()=>{
    if(japanLocale!=='zh-TW')toggleJapanLocale();
    const id='senka';
    const inspect=()=>{const f=document.querySelector('#p-figs figure'),im=f?.querySelector('img');return {caption:f?.querySelector('figcaption')?.textContent,alt:im?.alt,detail:im?.dataset.cap};};
    openPanel(nodes[id]);
    const initial=inspect(),zh=initial.caption==='原創節點插畫・非史料形象'&&initial.alt.endsWith('原創節點插畫')&&initial.detail.includes('非古代圖像史料');
    toggleJapanLocale();
    const japanese=inspect(),ja=japanese.caption==='オリジナルノードイラスト・史料図像ではありません'&&japanese.alt.endsWith('のオリジナルノードイラスト')&&japanese.detail.includes('古代の史料図像ではありません');
    const originalName=nodes[id].name,quotedName='引用名" data-portrait-break="1"><b>標記</b>&';
    let escaped=false;
    try{
      nodes[id].name=quotedName;openPanel(nodes[id]);
      const f=document.querySelector('#p-figs figure'),im=f.querySelector('img');
      escaped=im.alt===quotedName+'のオリジナルノードイラスト'&&im.dataset.cap===quotedName+JP_UI.ja.portraitDetail&&!im.hasAttribute('data-portrait-break')&&!f.querySelector('b');
    }finally{nodes[id].name=originalName;openPanel(nodes[id]);}
    document.querySelector('#p-figs figure img').click();
    const jaLightbox=document.getElementById('imgLightbox').classList.contains('open')&&document.querySelector('#imgLightbox div').textContent.includes('古代の史料図像ではありません');
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    const otherKey=Object.keys(NODE_PORTRAITS).find(key=>!key.startsWith('japan:')&&!key.startsWith('yokai:')),parts=otherKey.split(':');
    openPantheon(parts[0]);openPanel(nodes[parts[1]]);
    const other=inspect(),otherPantheon=japanLocale==='ja'&&other.caption==='原創節點插畫・非史料形象'&&other.detail.includes('非古代圖像史料');
    openPantheon('japan');toggleJapanLocale();openPanel(nodes[id]);
    const restored=inspect(),zhRestored=japanLocale==='zh-TW'&&restored.caption===initial.caption&&restored.alt===initial.alt&&restored.detail===initial.detail;
    closePanel();
    return {zh,ja,escaped,jaLightbox,otherPantheon,zhRestored};
  })()`);
  console.log(JSON.stringify({portraitLocale},null,2));
  if(Object.values(portraitLocale).some(v=>v!==true))process.exitCode=1;
  const greekPortraits=await evaluate(`(async()=>{
    openPantheon('greek');
    const entries=Object.entries(NODE_PORTRAITS).filter(([key])=>key.startsWith('greek:'));
    const loaded=await Promise.all(entries.flatMap(([,src])=>[[src,256],[portraitThumb(src),128]]).map(([src,size])=>new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth===size&&im.naturalHeight===size);im.onerror=()=>r(false);im.src=src})));
    const failures=[];
    for(const [key,src] of entries){
      const id=key.slice(6),card=stage.querySelector('.node[data-id="'+id+'"]');
      if(!nodes[id]||!card?.classList.contains('has-portrait')||!card.style.getPropertyValue('--node-portrait').includes(portraitThumb(src))){failures.push(id);continue;}
      openPanel(nodes[id]);const figures=document.querySelector('#p-figs');
      if(!figures?.textContent.includes('原創節點插畫・非史料形象')||![...figures.querySelectorAll('img')].some(im=>im.getAttribute('src')===src&&im.dataset.cap.includes('非古代圖像史料')))failures.push(id+':panel');
    }
    const im=document.querySelector('#p-figs img');im?.click();const lightbox=!!im&&document.getElementById('imgLightbox').classList.contains('open');
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));const closed=!document.getElementById('imgLightbox').classList.contains('open');closePanel();
    openPantheon('japan');return {count:entries.length,loaded:loaded.every(Boolean),failures,lightbox,closed};
  })()`);
  console.log(JSON.stringify({greekPortraits},null,2));
  if(!greekPortraits.loaded||greekPortraits.failures.length||!greekPortraits.lightbox||!greekPortraits.closed)process.exitCode=1;
  const mesopotamiaPortraits=await evaluate(`(async()=>{
    const entries=Object.entries(NODE_PORTRAITS).filter(([key])=>key.startsWith('mesopotamia:'));
    if(!entries.length)return {count:0,pending:true};
    openPantheon('mesopotamia');
    const failures=[];
    for(const [key,src] of entries){
      const id=key.slice(12);
      for(const [file,size] of [[src,256],[portraitThumb(src),128]]){const im=new Image();im.src=file;
        try{await im.decode();if(im.naturalWidth!==size||im.naturalHeight!==size)failures.push(id+':size');}catch{failures.push(id+':load');}}
      openPanel(nodes[id]);const panelImage=document.querySelector('#p-figs img');
      if(panelImage?.getAttribute('src')!==src||!panelImage.dataset.cap.includes('非古代圖像史料'))failures.push(id+':panel');
      if(!document.querySelector('.node.has-portrait[data-id="'+id+'"]')?.style.getPropertyValue('--node-portrait').includes(portraitThumb(src)))failures.push(id+':node');
    }
    document.querySelector('#p-figs img')?.click();
    const lightbox=document.getElementById('imgLightbox').classList.contains('open');
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    const closed=!document.getElementById('imgLightbox').classList.contains('open');
    closePanel();return {count:entries.length,failures,lightbox,closed};
  })()`);
  console.log(JSON.stringify({mesopotamiaPortraits},null,2));
  if(mesopotamiaPortraits.failures?.length||mesopotamiaPortraits.count&&(!mesopotamiaPortraits.lightbox||!mesopotamiaPortraits.closed))process.exitCode=1;
  const yokaiPortraits=await evaluate(`(async()=>{
    const entries=Object.entries(NODE_PORTRAITS).filter(([key])=>key.startsWith('yokai:'));
    if(!entries.length)return {count:0,pending:true};
    openYokai();if(japanLocale!=='zh-TW')toggleJapanLocale();
    const loaded=await Promise.all(entries.flatMap(([,src])=>[[src,256],[portraitThumb(src),128]]).map(([src,size])=>new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth===size&&im.naturalHeight===size);im.onerror=()=>r(false);im.src=src})));
    const failures=[];
    for(const [key,src] of entries){
      const id=key.slice(6),cards=[...ycontent.querySelectorAll('.ycard[data-id="'+id+'"]')];
      if(!yokais[id]||!cards.length||cards.some(c=>!c.classList.contains('has-portrait')||c.querySelector('.ycard-portrait')?.getAttribute('src')!==portraitThumb(src)))failures.push(id+':card');
      openYPanel(id);
      const im=document.querySelector('#yp-figs figure img');
      if(im?.getAttribute('src')!==src||!im.dataset.cap.includes('非古代圖像史料'))failures.push(id+':panel');
    }
    const id=entries[0][0].slice(6),oldRec=YOKAI_EDITS_LIVE[id],oldFav=JSON.stringify(YOKAI_FAVORITES),oldLS=localStorage.getItem('yokai_favorites');
    let preserved=false,ja=false,lightbox=false,closed=false,favorite=false,search=false,escaped=false;
    try{
      YOKAI_EDITS_LIVE[id]={...oldRec,images:[...(oldRec?.images||[]),{src:entries[0][1],caption:'既有史料測試圖',source:'https://example.com/historical-source'}]};
      openYPanel(id);const figs=document.getElementById('yp-figs');
      preserved=figs.querySelectorAll('figure:not([data-fgo])').length===(oldRec?.images?.length||0)+2&&!!figs.querySelector('a[href="https://example.com/historical-source"]')&&!!document.querySelector('#yp-sources a');
      toggleJapanLocale();ja=figs.querySelector('figcaption').textContent==='オリジナルノードイラスト・史料図像ではありません';
      const name=yokais[id].name;try{yokais[id].name='引用名" data-break="1"><b>文字</b>&';openYPanel(id);const im=figs.querySelector('img');escaped=im.alt===yokais[id].name+JP_UI.ja.portraitAlt&&!im.hasAttribute('data-break')&&!figs.querySelector('b');}finally{yokais[id].name=name;openYPanel(id)}
      figs.querySelector('img').click();lightbox=document.getElementById('imgLightbox').classList.contains('open')&&document.querySelector('#imgLightbox div').textContent.includes('古代の史料図像ではありません');
      document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));closed=!document.getElementById('imgLightbox').classList.contains('open');
      toggleJapanLocale();closeYPanel();const before=!!YOKAI_FAVORITES[id];ycontent.querySelector('.ycard[data-id="'+id+'"] .yfav').click();
      favorite=!!YOKAI_FAVORITES[id]!==before&&!ypanel.classList.contains('open')&&[...ycontent.querySelectorAll('.ycard[data-id="'+id+'"]')].every(c=>c.classList.contains('favorited')===!before&&!!c.querySelector('.ycard-portrait'));
      ysearchInput.value=yokais[id].name;ysearchInput.dispatchEvent(new Event('input',{bubbles:true}));const row=yresults.querySelector('[data-id="'+id+'"]');row?.click();search=!!row&&currentYokaiId===id&&ypanel.classList.contains('open')&&!!document.querySelector('#yp-figs img');
    }finally{
      if(oldRec===undefined)delete YOKAI_EDITS_LIVE[id];else YOKAI_EDITS_LIVE[id]=oldRec;
      YOKAI_FAVORITES=JSON.parse(oldFav);if(oldLS===null)localStorage.removeItem('yokai_favorites');else localStorage.setItem('yokai_favorites',oldLS);
      ysearchInput.value='';showYResults();closeYPanel();renderYokai();backToMyth();
    }
    return {count:entries.length,loaded:loaded.every(Boolean),failures,preserved,ja,escaped,lightbox,closed,favorite,search};
  })()`);
  console.log(JSON.stringify({yokaiPortraits},null,2));
  if(yokaiPortraits.count&&(yokaiPortraits.failures.length||['loaded','preserved','ja','escaped','lightbox','closed','favorite','search'].some(k=>!yokaiPortraits[k])))process.exitCode=1;
  const legends = await evaluate(`(()=>{
    const out=[];
    for(const key of Object.keys(LEGENDS)){
      openPantheon(key);const ids=NODE_DEFS.map(d=>d[0]),known=new Set(ids);
      const refs=UNIONS.flatMap(u=>[u.parent,...(u.spouses||[]),...(u.children||[])].filter(Boolean));
      const overlap=Object.values(nodes).flatMap(a=>Object.values(nodes).filter(b=>b.id>a.id&&a.px<b.px+NODE_W-2&&a.px+NODE_W>b.px+2&&a.py<b.py+b.h-2&&a.py+a.h>b.py+2).map(b=>a.id+':'+b.id));
      const missingSources=ids.filter(id=>{openPanel(nodes[id]);return !document.querySelector('#p-sources a')});
      closePanel();fitInitial();const r=wrap.getBoundingClientRect();
      const allVisible=[...stage.querySelectorAll('.node')].every(el=>{const a=el.getBoundingClientRect();return a.left>=r.left-2&&a.right<=r.right+2&&a.top>=r.top-2&&a.bottom<=r.bottom+2});
      const intrusions=[...svg.querySelectorAll('.edge')].flatMap(path=>{const hits=new Set(),len=path.getTotalLength();for(let s=0;s<=len;s+=8){const p=path.getPointAtLength(s);for(const n of Object.values(nodes))if(p.x>n.px+3&&p.x<n.px+NODE_W-3&&p.y>n.py+3&&p.y<n.py+n.h-3)hits.add(path.dataset.uid+':'+n.id);}return [...hits]});
      const groupSelection=GROUPS.every((g,i)=>{highlightGroup(i);return stage.querySelectorAll('.node:not(.dim)').length===g[1].length});clearHighlight();
      const aliasSearch=ids.every(id=>(PANTHEONS[key].names[id]?.aliases||[]).every(q=>matchNodes(q).some(n=>n.id===id)));
      const missingSourceKeys=LEGENDS[key].sections.flatMap(([,records])=>records.flatMap(r=>(Array.isArray(r[5])?r[5]:[r[5]]).filter(s=>!LEGENDS[key].sources[s]).map(s=>r[0]+':'+s)));
      const narrativePaths=[...svg.querySelectorAll('.edge')].filter(p=>UNIONS[Number(p.dataset.uid)]?.narrative);
      const narrativeStyle=narrativePaths.length>0&&narrativePaths.every(p=>p.classList.contains('narrative')&&getComputedStyle(p).strokeDasharray!=='none')&&document.getElementById('narrativeLegend').style.display!=='none';
      out.push({key,count:ids.length,groups:GROUPS.length,relations:UNIONS.length,duplicates:ids.length-known.size,missingRefs:refs.filter(id=>!known.has(id)),isolated:ids.filter(id=>!refs.includes(id)),overlap,missingSources,missingSourceKeys,allVisible,intrusions,groupSelection,aliasSearch,narrativeStyle,boxes:stage.querySelectorAll('.groupbox:not(.marker-only)').length,searchable:ids.every(id=>matchNodes(nodes[id].name).some(n=>n.id===id))});
    }return out;
  })()`);
  console.log(JSON.stringify({legends},null,2));
  const charlemagne=await evaluate(`(()=>{
    openPantheon('roland');
    const peers=GROUPS.find(g=>g[0]==='十二同儕（牛津本：恰十二名）');
    const astolfo=matchNodes('阿斯托爾福').some(n=>n.id==='rl_astolfo');
    const variants=['Astolfo','Astolpho','阿斯托福','阿斯托爾佛'].every(q=>matchNodes(q).some(n=>n.id==='rl_astolfo'));
    openPanel(nodes.rl_astolfo);const sources=[...document.querySelectorAll('#p-sources a')].map(a=>a.href);closePanel();
    const father=UNIONS.find(u=>u.parent==='rl_aymon');
    return {count:NODE_DEFS.length,groups:GROUPS.length,relations:UNIONS.length,oxfordTwelve:peers?.[1].length===12&&!peers[1].includes('rl_astolfo'),astolfo,variants,source:sources.some(s=>s.includes('Canto_34')),fourSons:father?.children.length===4&&father.children.includes('rl_rinaldo'),newBoxes:GROUPS.slice(6,11).every(g=>[...stage.querySelectorAll('.groupbox:not(.marker-only)')].some(e=>e.textContent.includes(g[0])))};
  })()`);
  console.log(JSON.stringify({charlemagne},null,2));
  if(charlemagne.count!==111||charlemagne.groups!==12||charlemagne.relations!==57||!charlemagne.oxfordTwelve||!charlemagne.astolfo||!charlemagne.variants||!charlemagne.source||!charlemagne.fourSons||!charlemagne.newBoxes)process.exitCode=1;
  if(legends.some(v=>v.duplicates||v.missingRefs.length||v.isolated.length||v.overlap.length||v.missingSources.length||v.missingSourceKeys.length||v.intrusions.length||!v.allVisible||!v.groupSelection||!v.searchable||!v.aliasSearch||!v.narrativeStyle||v.boxes!==v.groups))process.exitCode=1;
  if(process.env.CHECK_LEGEND_SOURCES==='1'){
    const urls=await evaluate(`Object.values(LEGENDS).flatMap(b=>Object.values(b.sources).flatMap(s=>[s.url,s.alternate].filter(Boolean)))`);
    const queue=[...new Set(urls)],results=[];
    await Promise.all(Array.from({length:4},async()=>{
      while(queue.length){const url=queue.shift();try{const res=await fetch(url,{signal:AbortSignal.timeout(12000)});results.push({url,status:res.status,ok:res.ok});await res.body?.cancel();}catch(e){results.push({url,ok:false,error:e.message});}}
    }));
    console.log(JSON.stringify({legendSources:results},null,2));
    // External servers can block automated clients; report separately from local regressions.
  }
  // 每一頁的編輯都要進匯出檔。blob 網址載不到 assets，等同單獨打開匯出檔：編輯要在、詳情要打得開；讀不到原始檔時改給的文字檔也不能漏
  // 在匯出檔按重置，當下與重新整理後都要和網站原本一樣；四頁分別代表：有雙語、有內建圖片、共用同一個常數、另一套程式
  const exportEdits=await evaluate(`(async()=>{
    const create=URL.createObjectURL,click=HTMLAnchorElement.prototype.click,load=window.fetch,say=window.alert,store={...localStorage};
    const live={...LIVE_EDITS,yokai:YOKAI_EDITS_LIVE},keys=Object.keys(live),first=k=>({japan:'hiruko',angels:'seraphim'})[k]||(k==='yokai'?YOKAI_DEFS:PANTHEONS[k].defs)[0][0],name=k=>'匯出 $& </script> }; '+k;
    const before=keys.map(k=>live[k][first(k)]),saved=[];
    try{
      keys.forEach(k=>live[k][first(k)]={name:name(k)});
      URL.createObjectURL=blob=>{saved.push(blob);return 'blob:export-test'};HTMLAnchorElement.prototype.click=window.alert=()=>{};
      await exportHTML();window.fetch=()=>Promise.reject();await exportHTML();
    }finally{
      URL.createObjectURL=create;HTMLAnchorElement.prototype.click=click;window.fetch=load;window.alert=say;
      keys.forEach((k,i)=>{if(before[i])live[k][first(k)]=before[i];else delete live[k][first(k)]});
    }
    let frame;
    const inside=code=>{try{return frame.contentWindow.eval(code)}catch{return null}};
    const open=async url=>{
      frame?.remove();frame=document.body.appendChild(document.createElement('iframe'));frame.src=url;
      for(let i=0;i<100&&!inside('appReady');i++)await new Promise(r=>setTimeout(r,100));
    };
    const file=create(saved[0]);await open(file);
    const shown=inside('({...LIVE_EDITS,yokai:YOKAI_EDITS_LIVE})'),missing=keys.filter(k=>shown?.[k][first(k)]?.name!==name(k));
    const panels=inside("(openPantheon('japan'),openPanel(Object.values(nodes)[0]),panel.classList.contains('open'))&&(openYokai(),openYPanel(YOKAI_DEFS[0][0]),ypanel.classList.contains('open'))");
    const four=['japan','angels','nibelungen','yokai'],details=reset=>four.map(k=>{
      const y=k==='yokai',id=first(k);
      inside(y?"openYokai();openYPanel('"+id+"')":"openPantheon('"+k+"');openPanel(nodes['"+id+"'])");
      if(reset)inside(y?'resetYokaiEdit()':'resetNodeEdit()');
      return ['name','names','role','desc',...(k==='angels'?['figs']:[])].map(x=>frame.contentDocument.getElementById((y?'yp-':'p-')+x).textContent).join('|');
    });
    const atOnce=details(true);await open(file);const reloaded=details();
    localStorage.clear();Object.assign(localStorage,store);
    await open(location.href);const site=details();frame.remove();
    const notReset=four.filter((k,i)=>atOnce[i]!==site[i]||reloaded[i]!==site[i]);
    return {pages:keys.length,missing,panels,notReset,backup:(await saved[1]?.text()||'').split('匯出 $&').length-1};
  })()`);
  console.log(JSON.stringify({exportEdits}));if(exportEdits.missing.length||!exportEdits.panels||exportEdits.notReset.length||exportEdits.backup!==exportEdits.pages)process.exitCode=1;
  const legendCards=await evaluate(`(()=>{
    const keys=Object.keys(LEGENDS),saved=[...hiddenRegions],storage=localStorage.getItem(REGION_FILTER_KEY);
    try{
      hiddenRegions=new Set(presentRegions.filter(r=>r!=='other'));applyRegionFilter();
      const correct=keys.every(k=>allWheelCards.some(c=>c.dataset.legend===k&&c.dataset.region==='other'&&wheelCards.includes(c)));
      const count=wheelCards.filter(c=>c.dataset.legend).length;
      hiddenRegions=new Set(presentRegions);applyRegionFilter();const none=WHEEL_N===0;
      hiddenRegions.clear();applyRegionFilter();const all=keys.every(k=>wheelCards.some(c=>c.dataset.legend===k));
      return {correct,count,none,all};
    }finally{hiddenRegions=new Set(saved);applyRegionFilter();if(storage===null)localStorage.removeItem(REGION_FILTER_KEY);else localStorage.setItem(REGION_FILTER_KEY,storage)}
  })()`);
  console.log(JSON.stringify({legendCards},null,2));if(!legendCards.correct||!legendCards.none||!legendCards.all||legendCards.count!==legends.length)process.exitCode=1;
  await request('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  const homeSearchMobile=await evaluate(`(async()=>{
    closeJapan();await new Promise(r=>setTimeout(r,350));
    homeSearchInput.value='神話';homeSearchInput.dispatchEvent(new Event('input',{bubbles:true}));
    const r=document.getElementById('homeSearchWrap').getBoundingClientRect(),list=homeSearchResults.getBoundingClientRect();
    const fits=innerWidth===390&&document.documentElement.scrollWidth<=390&&r.left>=0&&r.right<=innerWidth&&list.left>=0&&list.right<=innerWidth&&list.bottom<=innerHeight;
    const hiddenScrollbar=getComputedStyle(homeSearchResults).scrollbarWidth==='none'&&getComputedStyle(homeSearchResults).overflowY==='auto';
    homeSearchResults.scrollTop=homeSearchResults.scrollHeight;const scrollable=homeSearchResults.scrollTop>0;
    const theme=document.documentElement.dataset.theme;document.documentElement.dataset.theme='light';
    const light=getComputedStyle(homeSearchInput).color===getComputedStyle(document.body).color;
    if(theme)document.documentElement.dataset.theme=theme;else delete document.documentElement.dataset.theme;
    homeSearchClear.click();return {fits,hiddenScrollbar,scrollable,light};
  })()`);
  console.log(JSON.stringify({homeSearchMobile},null,2));if(Object.values(homeSearchMobile).some(v=>!v))process.exitCode=1;
  const legendMobile=await evaluate(`(async()=>{
    const out=[];
    for(const key of Object.keys(LEGENDS)){
      openPantheon(key);closePanel();fitInitial();const b=wrap.getBoundingClientRect();
      const allVisible=[...stage.querySelectorAll('.node')].every(el=>{const r=el.getBoundingClientRect();return r.left>=b.left-2&&r.right<=b.right+2&&r.top>=b.top-2&&r.bottom<=b.bottom+2});
      const id=NODE_DEFS[NODE_DEFS.length-1][0];
      searchInput.value=nodes[id].name;searchInput.dispatchEvent(new Event('input',{bubbles:true}));
      const result=searchResults.querySelector('[data-id="'+id+'"]');if(!result)throw new Error(key+' search row missing');result.click();
      await new Promise(r=>setTimeout(r,800));
      const p=panel.getBoundingClientRect(),n=stage.querySelector('.node[data-id="'+id+'"]').getBoundingClientRect();
      out.push({key,allVisible,panelVisible:p.top<844&&p.bottom<=845,nodeVisible:n.top>=b.top-2&&n.bottom<=p.top+2&&n.left>=b.left-2&&n.right<=b.right+2,sourceLinks:document.querySelectorAll('#p-sources a').length,rects:{node:{left:n.left,right:n.right,top:n.top,bottom:n.bottom},wrap:{left:b.left,right:b.right,top:b.top,bottom:b.bottom},panelTop:p.top}});
      closePanel();
    }return out;
  })()`);
  console.log(JSON.stringify({legendMobile},null,2));if(legendMobile.some(v=>!v.allVisible||!v.panelVisible||!v.nodeVisible||!v.sourceLinks))process.exitCode=1;
  await request('Emulation.clearDeviceMetricsOverride');
  const miyajidake = await evaluate(`(()=>{
    const out=[];
    for(const lang of ['zh-TW','ja']){
      openPantheon('japan');if(japanLocale!==lang)toggleJapanLocale();
      const ids=['jingu','katsumura','katsuyori'];
      const overlap=ids.flatMap(id=>{const a=nodes[id];return Object.values(nodes).filter(b=>b.id!==id&&a.px<b.px+NODE_W-2&&a.px+NODE_W>b.px+2&&a.py<b.py+b.h-2&&a.py+a.h>b.py+2).map(b=>id+':'+b.id);});
      const boxed=[...stage.querySelectorAll('.groupbox')].some(el=>el.textContent.includes('宮地嶽三柱大神'));
      const searchable=['勝村大神','勝頼大神','勝賴大神','Katsuyori'].every(q=>matchNodes(q).some(n=>ids.includes(n.id)));
      const source=ids.every(id=>JP_NODE_SOURCES[id].includes('miyajidake')&&JP_NODE_NAMES[id].shrine.includes('宮地嶽神社')&&nodes[id].desc.includes('宮地嶽'));
      const relations=JP_UNIONS.filter(u=>u.label==='宮地嶽神社で共に祀る');
      const ritual=relations.length===2&&relations.every(u=>u.marriage==='partner'&&!u.children&&!u.parent);
      const edgeIntrusions=[...svg.querySelectorAll('.edge')].flatMap(path=>{const hits=new Set(),len=path.getTotalLength(),related=Number(path.dataset.uid)<2;for(let s=0;s<=len;s+=8){const p=path.getPointAtLength(s);for(const n of Object.values(nodes))if((related||['katsumura','katsuyori'].includes(n.id))&&p.x>n.px+3&&p.x<n.px+NODE_W-3&&p.y>n.py+3&&p.y<n.py+n.h-3)hits.add(path.dataset.uid+':'+n.id);}return [...hits];});
      highlightGroup(0);const lit=stage.querySelectorAll('.node:not(.dim)').length;
      out.push({lang,overlap,edgeIntrusions,boxed,searchable,source,ritual,lit,name:nodes.katsuyori.name,groups:JP_GROUPS.length,relations:JP_UNIONS.length});
    }
    if(japanLocale!=='zh-TW')toggleJapanLocale();return out;
  })()`);
  console.log(JSON.stringify({miyajidake},null,2));
  if(miyajidake.some(v=>v.overlap.length||v.edgeIntrusions.length||v.lit!==3||!v.boxed||!v.searchable||!v.source||!v.ritual||v.name!==(v.lang==='ja'?'勝頼大神':'勝賴大神')))process.exitCode=1;
  const aso=await evaluate(`(()=>{
    const pairs=[['阿蘇神社','aso_shrine'],['阿蘇大明神','aso_takeiwatatsu'],['阿蘇都媛命','aso_hime'],['草部吉見神','aso_kunitatsu']];
    const ids=pairs.map(([,id])=>id), group=JP_GROUPS.findIndex(g=>g[1].includes('aso_shrine'));
    const failures=[];
    for(const lang of ['zh-TW','ja']){
      if(japanLocale!==lang)toggleJapanLocale();
      for(const [q,id] of pairs){
        if(matchNodes(q)[0]?.id!==id)failures.push(lang+':search:'+q);
        const a=nodes[id];
        if(Object.values(nodes).some(b=>b.id!==id&&a.px<b.px+NODE_W-2&&a.px+NODE_W>b.px+2&&a.py<b.py+b.h-2&&a.py+a.h>b.py+2))failures.push(lang+':overlap:'+id);
        openPanel(a);
        if(!document.querySelector('#p-sources a[href*="nabunken.go.jp"]'))failures.push(lang+':source:'+id);
      }
      for(const path of svg.querySelectorAll('.edge')){
        const union=JP_UNIONS[Number(path.dataset.uid)];
        const related=[union?.parent,...(union?.spouses||[]),...(union?.children||[])].some(id=>ids.includes(id));
        const candidates=related?Object.values(nodes):ids.map(id=>nodes[id]);
        const length=path.getTotalLength();
        for(let step=0;step<=length;step+=8){
          const p=path.getPointAtLength(step);
          const hit=candidates.find(n=>p.x>n.px+3&&p.x<n.px+NODE_W-3&&p.y>n.py+3&&p.y<n.py+n.h-3);
          if(hit){failures.push(lang+':edge:'+path.dataset.uid+':'+hit.id);break;}
        }
      }
      if(![...stage.querySelectorAll('.groupbox')].some(el=>el.textContent.includes(localGroupLabel(JP_GROUPS[group][0]))))failures.push(lang+':box');
      highlightGroup(group);
      if(stage.querySelectorAll('.node:not(.dim)').length!==ids.length)failures.push(lang+':group');
    }
    if(japanLocale!=='zh-TW')toggleJapanLocale();
    return failures;
  })()`);
  console.log(JSON.stringify({aso}));if(aso.length)process.exitCode=1;
  // 只改名字就保存：職稱與說明在兩種語言都要照舊，同一個節點的每張卡片都要換成新名字
  // 以前保存時日文職稱會一起寫入，那些節點在中文介面也要顯示中文
  const savedLanguage=await evaluate(`(()=>{
    const store={...localStorage},wrong=[],name='只改名字';
    for(const [key,id] of [['yokai','shutendoji'],['japan','takemikazuchi']]){
      const y=key==='yokai',at=x=>document.getElementById((y?'yp-':'p-')+x);
      const see=lang=>{
        if(japanLocale!==lang)toggleJapanLocale();
        y?openYPanel(id):openPanel(nodes[id]);
        const cards=[...document.querySelectorAll((y?'.ycard':'#stage .node')+'[data-id="'+id+'"]')];
        if(!y)cards[0].innerHTML||=cardText(nodes[id]).html;
        const all=(p,c)=>[at(p),...cards.map(e=>e.querySelector(c))].map(e=>e.textContent);
        return {names:all('name',y?'.yname':'.name'),rest:[...all('role',y?'.ycat':'.role'),at('desc').textContent].join('|')};
      };
      y?openYokai():openPantheon('japan');
      const ja=see('ja'),zh=see('zh-TW');
      y?toggleYokaiEdit():toggleNodeEdit();
      document.getElementById(y?'ye-name':'pe-name').value=name;
      y?saveYokaiEdit():saveNodeEdit();
      const saved=see('zh-TW'),other=see('ja');
      if([...saved.names,...other.names].some(n=>n!==name))wrong.push(key+':name');
      if(saved.rest!==zh.rest)wrong.push(key+':zh');
      if(other.rest!==ja.rest)wrong.push(key+':ja');
      if(!y){LIVE_EDITS.japan[id]={name,role:JP_NODE_DEFS.find(d=>d[0]===id)[3]};if(see('zh-TW').rest!==zh.rest)wrong.push(key+':old');}
      see('zh-TW');y?resetYokaiEdit():resetNodeEdit();
    }
    closePanel();localStorage.clear();Object.assign(localStorage,store);
    return wrong;
  })()`);
  console.log(JSON.stringify({savedLanguage}));if(savedLanguage.length)process.exitCode=1;
  // 打了還沒保存的內容屬於那個節點：關閉詳情、看別的節點、編輯別的節點、切換語言後都還在，只寫進自己；按取消才放棄
  const formOwner=await evaluate(`(()=>{
    const store={...localStorage},wrong=[],type=(el,text)=>{el.value=text;el.dispatchEvent(new Event('input',{bubbles:true}));};
    for(const [key,a,b] of [['yokai','kappa','shutendoji'],['japan','hiruko','awashima']]){
      const y=key==='yokai',live=y?YOKAI_EDITS_LIVE:LIVE_EDITS.japan,sheet=y?ypanel:panel,show=id=>y?openYPanel(id):openPanel(nodes[id]);
      const [edit,save,cancel,reset,close]=y?[toggleYokaiEdit,saveYokaiEdit,cancelYokaiEdit,resetYokaiEdit,closeYPanel]:[toggleNodeEdit,saveNodeEdit,cancelNodeEdit,resetNodeEdit,closePanel];
      const form=document.getElementById(y?'yp-edit-form':'p-edit-form'),name=form.querySelector('input'),desc=form.querySelector('textarea');
      const open=()=>form.style.display!=='none',draft=text=>open()&&name.value===text,check=(what,ok)=>{if(!ok)wrong.push(key+':'+what);};
      y?openYokai():openPantheon('japan');
      const kept=JSON.stringify(live[b]={custom:[{label:'筆記',value:'原本的'}]});
      show(a);edit();close();check('untouched',!open());
      show(a);edit();type(name,'改到一半');const before=desc.value;
      close();check('place',open());show(a);check('closed',draft('改到一半'));
      toggleJapanLocale();close();show(a);check('language',draft('改到一半')&&desc.value!==before);toggleJapanLocale();
      show(b);if(open())save();check('other',JSON.stringify(live[b])===kept);
      edit();type(name,'另一份');form.querySelector('.pe-row .pe-x').click();check('deleteRow',sheet.classList.contains('open')&&draft('另一份'));
      show(a);check('visited',draft('改到一半'));
      save();check('saved',live[a]?.name==='改到一半'&&JSON.stringify(live[b])===kept&&!open());
      show(b);check('second',draft('另一份')&&!form.querySelector('.pe-row'));
      cancel();show(a);show(b);check('cancelled',!open());
      for(const id of [a,b]){show(id);reset();}
    }
    // 天使與惡魔頁有相同的節點 id，草稿不可帶到另一頁
    const name=document.getElementById('pe-name'),shown=()=>document.getElementById('p-edit-form').style.display!=='none'&&name.value;
    openPantheon('angels');openPanel(nodes.lucifer);toggleNodeEdit();type(name,'天使頁');
    openPantheon('demons');openPanel(nodes.lucifer);if(shown())wrong.push('demons:leak');
    openPantheon('angels');openPanel(nodes.lucifer);if(shown()!=='天使頁')wrong.push('angels:lost');
    cancelNodeEdit();closePanel();closeYPanel();localStorage.clear();Object.assign(localStorage,store);
    return wrong;
  })()`);
  console.log(JSON.stringify({formOwner}));if(formOwner.length)process.exitCode=1;
  // 點卡片：滑鼠按下時先在關著的詳情裡排好字，放開後詳情先出現、圖譜下一格才移動；手指按下可能是要縮放，不可先排
  const cardClick=await evaluate(`(async()=>{
    const wrong=[],check=(what,ok)=>{if(!ok)wrong.push(what);},store={...localStorage},name=document.getElementById('pe-name');
    const card=id=>stage.querySelector('.node[data-id="'+id+'"]'),title=()=>document.getElementById('p-name').textContent,isOpen=()=>panel.classList.contains('open');
    const press=(id,pointerType)=>card(id).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,isPrimary:true,pointerType}));
    const later=async()=>{for(let i=0;i<4;i++)await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));};
    openPantheon('greek');await later();openPanel(nodes.gaia);toggleNodeEdit();name.value='改到一半';name.dispatchEvent(new Event('input',{bubbles:true}));closePanel();
    const far=stage.style.transform;
    press('hermione','touch');check('touch',title()===nodes.gaia.name);
    press('hermione','mouse');check('prepared',title()===nodes.hermione.name&&!isOpen()&&editingNodeId==='gaia'&&name.value==='改到一半');
    card('hermione').click();check('details',isOpen()&&editingNodeId==='hermione'&&stage.style.transform===far);
    await later();const near=stage.style.transform;check('moved',near!==far&&card('hermione').classList.contains('highlight'));
    closePanel();fitInitial();focusNode('hermione');check('place',stage.style.transform===near);
    closePanel();clearHighlight();fitInitial();card('hermione').click();closePanel();await later();check('closed',!isOpen()&&stage.style.transform===far);
    openPanel(nodes.gaia);check('draft',name.value==='改到一半');
    cancelNodeEdit();closePanel();localStorage.clear();Object.assign(localStorage,store);
    return wrong;
  })()`);
  console.log(JSON.stringify({cardClick}));if(cardClick.length)process.exitCode=1;
  const maya = await evaluate(`(() => {
    openMaya();
    const initialScale=scale, rootRect=stage.querySelector('.node[data-id="maya_note"]').getBoundingClientRect(), wrapRect=wrap.getBoundingClientRect();
    const initialRootVisible=rootRect.left>=wrapRect.left&&rootRect.right<=wrapRect.right&&rootRect.top>=wrapRect.top&&rootRect.bottom<=wrapRect.bottom;
    const initialAllVisible=[...stage.querySelectorAll('.node')].every(el=>{ const a=el.getBoundingClientRect(); return a.left>=wrapRect.left-2&&a.right<=wrapRect.right+2&&a.top>=wrapRect.top-2&&a.bottom<=wrapRect.bottom+2; });
    const creatorSearch=['古庫馬茲','Gukumatz','Gucumatz','Qucumatz','羽蛇神','人類的創造者之一'].every(q=>matchNodes(q).some(n=>n.id==='my_plumed_serpent'));
    const ids=MY_NODE_DEFS.map(n=>n[0]), known=new Set(ids), seen=new Set();
    const duplicates=ids.filter(id=>seen.has(id)||!(seen.add(id)));
    const missingGroups=MY_GROUPS.flatMap(([name,members])=>members.filter(id=>!known.has(id)).map(id=>name+':'+id));
    const missingRelations=MY_UNIONS.flatMap(u=>[u.parent,...(u.spouses||[]),...(u.children||[])].filter(id=>id&&!known.has(id)));
    const missingSources=ids.filter(id=>!MY_NODE_SOURCES[id]?.length||MY_NODE_SOURCES[id].some(key=>!MY_SOURCE_LIBRARY[key]));
    const overlap=Object.values(nodes).flatMap(a=>Object.values(nodes).filter(b=>b.id>a.id&&a.px<b.px+NODE_W-2&&a.px+NODE_W>b.px+2&&a.py<b.py+b.h-2&&a.py+a.h>b.py+2).map(b=>a.id+':'+b.id));
    const boxes=[...stage.querySelectorAll('.groupbox')];
    const unboxed=boxes.filter(el=>el.classList.contains('marker-only')).map(el=>MY_GROUPS[Number(el.dataset.gi)]?.[0]);
    const rendered=stage.querySelectorAll('.node').length;
    focusNode('my_hunahpu');
    const sourceLinks=document.querySelectorAll('#p-sources a').length;
    const farIdx=MY_GROUPS.findIndex(([name])=>name==='跨世代：基采至卡維克');
    highlightGroup(farIdx);
    const lit=stage.querySelectorAll('.node:not(.dim)').length;
    const dim=stage.querySelectorAll('.node.dim').length;
    return {nodes:ids.length,rendered,groups:MY_GROUPS.length,relations:MY_UNIONS.length,initialScale,initialRootVisible,initialAllVisible,creatorSearch,duplicates,missingGroups,missingRelations,missingSources,overlap,boxed:boxes.length-unboxed.length,unboxed,lit,dim,expectedLit:MY_GROUPS[farIdx][1].length,sourceLinks,region:document.querySelector('.myth-icon[onclick="openMaya()"]').dataset.region};
  })()`);
  console.log(JSON.stringify({maya,pageErrors}, null, 2));
  if (maya.nodes!==maya.rendered||maya.sourceLinks<1||maya.region!=='americas'||!maya.initialRootVisible||!maya.initialAllVisible||!maya.creatorSearch||maya.boxed!==maya.groups-5||maya.lit!==maya.expectedLit||maya.dim!==maya.nodes-maya.expectedLit||['duplicates','missingGroups','missingRelations','missingSources','overlap'].some(k=>maya[k].length)||pageErrors.length) process.exitCode=1;
  await request('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const mayaMobile=await evaluate(`(() => { fitInitial(); const b=wrap.getBoundingClientRect(); return {scale,allVisible:[...stage.querySelectorAll('.node')].every(el=>{const a=el.getBoundingClientRect();return a.left>=b.left-2&&a.right<=b.right+2&&a.top>=b.top-2&&a.bottom<=b.bottom+2;})}; })()`);
  console.log(JSON.stringify({mayaMobile}, null, 2));
  if(!mayaMobile.allVisible) process.exitCode=1;
  await request('Emulation.clearDeviceMetricsOverride');
  const aztec = await evaluate(`(() => {
    openAztec();
    const ids=AZ_NODE_DEFS.map(n=>n[0]), known=new Set(ids), seen=new Set(), bounds=wrap.getBoundingClientRect();
    const duplicates=ids.filter(id=>seen.has(id)||!seen.add(id));
    const malformed=AZ_NODE_DEFS.filter(d=>d.length<7||typeof d[3]!=='string'||!Number.isFinite(d[4])||!Number.isFinite(d[5])||!d[6]).map(d=>d[0]);
    const badStyles=AZ_UNIONS.filter(u=>u.spouses&&!['primary','secondary','partner'].includes(u.marriage)).map(u=>u.label);
    const missingGroups=AZ_GROUPS.flatMap(([name,members])=>members.filter(id=>!known.has(id)).map(id=>name+':'+id));
    const missingRelations=AZ_UNIONS.flatMap(u=>[u.parent,...(u.spouses||[]),...(u.children||[])].filter(id=>id&&!known.has(id)));
    const linked=new Set(AZ_UNIONS.flatMap(u=>[u.parent,...(u.spouses||[]),...(u.children||[])].filter(Boolean)));
    const orphans=ids.filter(id=>!linked.has(id));
    const missingSources=ids.filter(id=>!AZ_NODE_SOURCES[id]?.length||AZ_NODE_SOURCES[id].some(k=>!AZ_SOURCE_LIBRARY[k]));
    const missingPanels=ids.filter(id=>{openPanel(nodes[id]); return !document.querySelector('#p-sources a');});
    const edgeIntrusions=[...svg.querySelectorAll('.edge')].flatMap(path=>{const hits=new Set(),len=path.getTotalLength();for(let s=0;s<=len;s+=8){const p=path.getPointAtLength(s);for(const n of Object.values(nodes))if(p.x>n.px+3&&p.x<n.px+NODE_W-3&&p.y>n.py+3&&p.y<n.py+n.h-3)hits.add(path.dataset.uid+':'+n.id);}return [...hits];});
    closePanel();
    const overlap=Object.values(nodes).flatMap(a=>Object.values(nodes).filter(b=>b.id>a.id&&a.px<b.px+NODE_W-2&&a.px+NODE_W>b.px+2&&a.py<b.py+b.h-2&&a.py+a.h>b.py+2).map(b=>a.id+':'+b.id));
    const boxes=[...stage.querySelectorAll('.groupbox')], markerNames=boxes.filter(el=>el.classList.contains('marker-only')).map(el=>AZ_GROUPS[+el.dataset.gi][0]);
    fitInitial();
    const allVisible=[...stage.querySelectorAll('.node')].every(el=>{const a=el.getBoundingClientRect();return a.left>=bounds.left-2&&a.right<=bounds.right+2&&a.top>=bounds.top-2&&a.bottom<=bounds.bottom+2;});
    const search=[['羽蛇神','az_quetzalcoatl'],['Quetzalcoatl','az_quetzalcoatl'],['惠齊洛波契特利','az_huitzilopochtli'],['五個太陽','az_suns'],['太陽傳說','az_leyenda'],['托皮爾津','az_topiltzin'],['黑曜石蝴蝶','az_itzpapalotl'],['新火典禮','az_new_fire'],['阿茲特蘭','az_aztlan'],['鹽女神','az_huixtocihuatl'],['Huehueteotl','az_xiuhtecuhtli'],['淨化女神','az_tlazolteotl'],['花王','az_xochipilli'],['Centeotl','az_cinteotl'],['二十日名','az_day_signs'],['Tóxcatl','az_toxcatl'],['我們的祖母','az_toci']].every(([q,id])=>matchNodes(q).some(n=>n.id===id));
    const cross=AZ_GROUPS.findIndex(([name])=>name==='跨故事的主要神祇'); highlightGroup(cross);
    const lit=stage.querySelectorAll('.node:not(.dim)').length, expectedLit=AZ_GROUPS[cross][1].length;
    highlightGroup(AZ_GROUPS.findIndex(g=>g[0]==='九位夜主（跨故事神格）'));
    const nightLit=stage.querySelectorAll('.node:not(.dim)').length;
    const newSearch=[['九夜主','az_night_lords'],['山之心','az_tepeyollotl'],['灶火女神','az_chantico'],['寶玉火雞神','az_chalchiuhtotolin'],['墨西哥人圖畫史','az_paintings']].every(([q,id])=>matchNodes(q).some(n=>n.id===id));
    return {nodes:ids.length,rendered:stage.querySelectorAll('.node').length,groups:AZ_GROUPS.length,relations:AZ_UNIONS.length,duplicates,malformed,badStyles,missingGroups,missingRelations,orphans,missingSources,missingPanels,overlap,edgeIntrusions,boxed:boxes.length-markerNames.length,markerNames,allVisible,search,lit,expectedLit,nightLit,newSearch,region:document.querySelector('.myth-icon[onclick="openAztec()"]').dataset.region};
  })()`);
  console.log(JSON.stringify({aztec,pageErrors},null,2));
  if(aztec.nightLit!==9||!aztec.newSearch)process.exitCode=1;
  if(aztec.nodes!==aztec.rendered||aztec.boxed!==aztec.groups-3||aztec.markerNames.length!==3||!aztec.allVisible||!aztec.search||aztec.lit!==aztec.expectedLit||aztec.region!=='americas'||['duplicates','malformed','badStyles','missingGroups','missingRelations','orphans','missingSources','missingPanels','overlap','edgeIntrusions'].some(k=>aztec[k].length)||pageErrors.length) process.exitCode=1;
  await request('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  // CDP尺寸回覆不代表響應式樣式已提交；先等實際畫格，再模擬使用者點節點。
  await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
  // 等面板與畫布實際過渡完成，不以固定1秒假設在大量圖片下已提交；逾時仍保留原幾何斷言。
  const aztecMobile=await evaluate(`(async()=>{clearHighlight();closePanel();fitInitial();const b=wrap.getBoundingClientRect();const allVisible=[...stage.querySelectorAll('.node')].every(el=>{const a=el.getBoundingClientRect();return a.left>=b.left-2&&a.right<=b.right+2&&a.top>=b.top-2&&a.bottom<=b.bottom+2;});focusNode('az_quetzalcoatl');const settleStart=performance.now(),panelEl=document.getElementById('panel');let settled=false;while(performance.now()-settleStart<6000){await new Promise(r=>setTimeout(r,100));settled=new DOMMatrix(getComputedStyle(panelEl).transform).isIdentity&&![...panelEl.getAnimations(),...stage.getAnimations()].some(a=>a.playState==='running');if(settled)break;}const n=stage.querySelector('.node[data-id="az_quetzalcoatl"]').getBoundingClientRect(),p=document.getElementById('panel').getBoundingClientRect();return {settled,settleMs:Math.round(performance.now()-settleStart),allVisible,panelVisible:p.width>0&&p.left>=-2&&p.right<=392,nodeVisible:n.left>=b.left-2&&n.right<=b.right+2&&n.bottom<=p.top+2,sourceLinks:document.querySelectorAll('#p-sources a').length,rects:{panel:{left:p.left,right:p.right,width:p.width,top:p.top},viewport:innerWidth,document:document.documentElement.clientWidth,transform:getComputedStyle(panelEl).transform}};})()`);
  console.log(JSON.stringify({aztecMobile},null,2));
  if(!aztecMobile.settled||!aztecMobile.allVisible||!aztecMobile.panelVisible||!aztecMobile.nodeVisible||!aztecMobile.sourceLinks) process.exitCode=1;
  if(process.env.AZTEC_MOBILE_SCREENSHOT){const shot=await request('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(process.env.AZTEC_MOBILE_SCREENSHOT,Buffer.from(shot.data,'base64'));}
  const mobileFocus={};
  for(const key of ['japan','buddhism','china','maya']){
    await evaluate(`openPantheon('${key}')`);
    await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
    await evaluate('focusNode(NODE_DEFS[0][0])');
    // 大型長圖在 headless Chromium 中可能晚一畫格才提交動畫；等實際矩陣到目標，不猜固定延遲。
    for(let i=0;i<60;i++){
      if(await evaluate('Math.abs(new DOMMatrix(getComputedStyle(stage).transform).a-scale)<0.001'))break;
      await new Promise(resolve=>setTimeout(resolve,100));
    }
    await new Promise(resolve=>setTimeout(resolve,300));
    mobileFocus[key]=await evaluate(`(()=>{const a=stage.querySelector('.node[data-id="'+NODE_DEFS[0][0]+'"]').getBoundingClientRect(),b=wrap.getBoundingClientRect(),p=panel.getBoundingClientRect();return {visible:a.left>=b.left-2&&a.right<=b.right+2&&a.top>=b.top-2&&a.bottom<=p.top+2,left:a.left,right:a.right,top:a.top,bottom:a.bottom,panelTop:p.top};})()`);
  }
  console.log(JSON.stringify({mobileFocus},null,2));if(Object.values(mobileFocus).some(v=>!v.visible))process.exitCode=1;
  const portraitMobile=await evaluate(`(async()=>{
    openPantheon('japan');await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const id=Object.keys(NODE_PORTRAITS).filter(k=>k.startsWith('japan:')).at(-1).slice(6);focusNode(id);
    for(let i=0;i<60;i++){if(Math.abs(new DOMMatrix(getComputedStyle(stage).transform).a-scale)<0.001)break;await new Promise(r=>setTimeout(r,100))}
    await new Promise(r=>setTimeout(r,300));
    const n=stage.querySelector('.node[data-id="'+id+'"]').getBoundingClientRect(),p=panel.getBoundingClientRect(),b=wrap.getBoundingClientRect();
    const im=document.querySelector('#panel .p-figs img'),a=im?.getBoundingClientRect();
    await im?.decode();im?.click();const enlarged=document.querySelector('#imgLightbox img').getBoundingClientRect();
    const lightboxFits=document.getElementById('imgLightbox').classList.contains('open')&&enlarged.width>0&&enlarged.left>=0&&enlarged.right<=innerWidth;
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    // 卡片平常只用小圖，放得很大、停下來才把畫面內的換成原圖；詳情的原圖到了就拿掉底下的小圖
    const layers=async s=>{setSmooth(false);scale=s;tx=60-nodes[id].px*s;ty=60-nodes[id].py*s;applyTransform();await new Promise(r=>setTimeout(r,400));return getComputedStyle(stage.querySelector('.node[data-id="'+id+'"]'),'::after').backgroundImage.split('url(').length-1};
    const cardPicture=await layers(1.3)===1&&await layers(5.1/devicePixelRatio)===2&&stage.querySelectorAll('.node.sharp').length<40;
    const underlayGone=!!im&&im.style.aspectRatio!==''&&!im.style.background;
    return {id,cardPicture,underlayGone,viewport:innerWidth,nodeVisible:n.left>=b.left-2&&n.right<=b.right+2&&n.top>=b.top-2&&n.bottom<=p.top+2,imageFits:!!a&&a.width>0&&a.left>=p.left&&a.right<=p.right,caption:document.querySelector('#panel .p-figs').textContent.includes('原創節點插畫・非史料形象'),lightboxFits,closed:!document.getElementById('imgLightbox').classList.contains('open')};
  })()`);
  console.log(JSON.stringify({portraitMobile},null,2));
  if(['cardPicture','underlayGone','nodeVisible','imageFits','caption','lightboxFits','closed'].some(k=>!portraitMobile[k]))process.exitCode=1;
  const greekPortraitMobile=await evaluate(`(async()=>{
    openPantheon('greek');const id='gaia';focusNode(id);const pEl=document.getElementById('panel');
    for(let i=0;i<60;i++){if(new DOMMatrix(getComputedStyle(pEl).transform).isIdentity&&![...pEl.getAnimations(),...stage.getAnimations()].some(a=>a.playState==='running'))break;await new Promise(r=>setTimeout(r,100));}
    const im=document.querySelector('#p-figs img');await im.decode();const p=pEl.getBoundingClientRect(),r=im.getBoundingClientRect(),n=stage.querySelector('.node[data-id="'+id+'"]').getBoundingClientRect(),b=wrap.getBoundingClientRect();
    await im.decode();im.click();const enlarged=document.querySelector('#imgLightbox img').getBoundingClientRect();
    const out={id,viewport:innerWidth,nodeVisible:n.left>=b.left-2&&n.right<=b.right+2&&n.top>=b.top-2&&n.bottom<=p.top+2,imageFits:r.width>0&&r.left>=p.left&&r.right<=p.right,caption:document.querySelector('#p-figs').textContent.includes('原創節點插畫・非史料形象'),lightboxFits:document.getElementById('imgLightbox').classList.contains('open')&&enlarged.width>0&&enlarged.left>=0&&enlarged.right<=innerWidth};
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));out.closed=!document.getElementById('imgLightbox').classList.contains('open');closePanel();return out;
  })()`);
  console.log(JSON.stringify({greekPortraitMobile},null,2));
  if(['nodeVisible','imageFits','caption','lightboxFits','closed'].some(k=>!greekPortraitMobile[k]))process.exitCode=1;
  const mesopotamiaPortraitMobile=await evaluate(`(async()=>{
    openPantheon('mesopotamia');const id=Object.keys(NODE_PORTRAITS).filter(k=>k.startsWith('mesopotamia:')).at(-1).slice(12);focusNode(id);const pEl=document.getElementById('panel');
    for(let i=0;i<60;i++){if(new DOMMatrix(getComputedStyle(pEl).transform).isIdentity&&![...pEl.getAnimations(),...stage.getAnimations()].some(a=>a.playState==='running'))break;await new Promise(r=>setTimeout(r,100));}
    const im=document.querySelector('#p-figs img');await im.decode();const p=pEl.getBoundingClientRect(),r=im.getBoundingClientRect(),n=stage.querySelector('.node[data-id="'+id+'"]').getBoundingClientRect(),b=wrap.getBoundingClientRect();
    await im.decode();im.click();const enlarged=document.querySelector('#imgLightbox img').getBoundingClientRect();
    const out={id,viewport:innerWidth,nodeVisible:n.left>=b.left-2&&n.right<=b.right+2&&n.top>=b.top-2&&n.bottom<=p.top+2,imageFits:r.width>0&&r.left>=p.left&&r.right<=p.right,caption:document.querySelector('#p-figs').textContent.includes('原創節點插畫・非史料形象'),lightboxFits:document.getElementById('imgLightbox').classList.contains('open')&&enlarged.width>0&&enlarged.left>=0&&enlarged.right<=innerWidth};
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));out.closed=!document.getElementById('imgLightbox').classList.contains('open');closePanel();return out;
  })()`);
  console.log(JSON.stringify({mesopotamiaPortraitMobile},null,2));
  if(['nodeVisible','imageFits','caption','lightboxFits','closed'].some(k=>!mesopotamiaPortraitMobile[k]))process.exitCode=1;
  const yokaiPortraitMobile=await evaluate(`(async()=>{
    const key=Object.keys(NODE_PORTRAITS).filter(k=>k.startsWith('yokai:')).at(-1);
    if(!key)return {pending:true};
    openYokai();const id=key.slice(6),card=ycontent.querySelector('.ycard[data-id="'+id+'"]');card.click();
    for(let i=0;i<60;i++){const p=ypanel.getBoundingClientRect();if(p.width>0&&p.left>=-1&&p.right<=innerWidth+1&&new DOMMatrix(getComputedStyle(ypanel).transform).isIdentity)break;await new Promise(r=>setTimeout(r,100))}
    const c=card.getBoundingClientRect(),a=card.querySelector('.ycard-portrait').getBoundingClientRect(),f=card.querySelector('.yfav').getBoundingClientRect();
    const text=[...card.querySelectorAll('.yname,.ykana,.ycat')].map(el=>el.getBoundingClientRect());
    const im=document.querySelector('#yp-figs img'),p=ypanel.getBoundingClientRect(),r=im.getBoundingClientRect();await im.decode();im.click();const enlarged=document.querySelector('#imgLightbox img').getBoundingClientRect();
    const cardFailures=[...ycontent.querySelectorAll('.ycard.has-portrait')].flatMap(el=>{const c=el.getBoundingClientRect(),a=el.querySelector('.ycard-portrait').getBoundingClientRect(),f=el.querySelector('.yfav').getBoundingClientRect();return a.width>0&&a.left>=c.left&&a.right<=c.right&&a.top>=c.top&&a.bottom<=c.bottom&&f.bottom<=a.top&&[...el.querySelectorAll('.yname,.ykana,.ycat')].every(t=>t.getBoundingClientRect().right<=a.left+1)?[]:[el.dataset.id]});
    const out={id,viewport:innerWidth,cardFailures,allCardsFit:!cardFailures.length,avatarFits:a.width>0&&a.left>=c.left&&a.right<=c.right&&a.top>=c.top&&a.bottom<=c.bottom,textClear:text.every(t=>t.right<=a.left+1),favoriteClear:f.bottom<=a.top,imageFits:r.width>0&&r.left>=p.left&&r.right<=p.right,lightboxFits:document.getElementById('imgLightbox').classList.contains('open')&&enlarged.width>0&&enlarged.left>=0&&enlarged.right<=innerWidth};
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));out.closed=!document.getElementById('imgLightbox').classList.contains('open');closeYPanel();backToMyth();return out;
  })()`);
  console.log(JSON.stringify({yokaiPortraitMobile},null,2));
  if(!yokaiPortraitMobile.pending&&['allCardsFit','avatarFits','textClear','favoriteClear','imageFits','lightboxFits','closed'].some(k=>!yokaiPortraitMobile[k]))process.exitCode=1;
  await request('Emulation.clearDeviceMetricsOverride');
  if(process.env.YOKAI_SCREENSHOT){
    await request('Emulation.setDeviceMetricsOverride',{width:1600,height:900,deviceScaleFactor:1,mobile:false});
    await evaluate(`(async()=>{openYokai();if(japanLocale!=='zh-TW')toggleJapanLocale();const id='yamatanoorochi_y',card=ycontent.querySelector('.ycard[data-id="'+id+'"]');card.click();await document.querySelector('#yp-figs img').decode();await new Promise(r=>setTimeout(r,600));})()`);
    const shot=await request('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(process.env.YOKAI_SCREENSHOT,Buffer.from(shot.data,'base64'));
    await evaluate('closeYPanel();backToMyth()');
    await request('Emulation.clearDeviceMetricsOverride');
  }
  if(process.env.GREEK_SCREENSHOT){
    await request('Emulation.setDeviceMetricsOverride',{width:1600,height:900,deviceScaleFactor:1,mobile:false});
    await evaluate(`(async()=>{openPantheon('greek');focusNode('gaia');await document.querySelector('#p-figs img').decode();const p=document.getElementById('panel');for(let i=0;i<60;i++){if(new DOMMatrix(getComputedStyle(p).transform).isIdentity&&![...p.getAnimations(),...stage.getAnimations()].some(a=>a.playState==='running'))break;await new Promise(r=>setTimeout(r,100));}})()`);
    const shot=await request('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(process.env.GREEK_SCREENSHOT,Buffer.from(shot.data,'base64'));
    await request('Emulation.clearDeviceMetricsOverride');
  }
  if(process.env.MESO_SCREENSHOT){
    await request('Emulation.setDeviceMetricsOverride',{width:1600,height:900,deviceScaleFactor:1,mobile:false});
    await evaluate(`(async()=>{openPantheon('mesopotamia');focusNode('gilgamesh');await document.querySelector('#p-figs img').decode();const p=document.getElementById('panel');for(let i=0;i<60;i++){if(new DOMMatrix(getComputedStyle(p).transform).isIdentity&&![...p.getAnimations(),...stage.getAnimations()].some(a=>a.playState==='running'))break;await new Promise(r=>setTimeout(r,100));}})()`);
    const shot=await request('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(process.env.MESO_SCREENSHOT,Buffer.from(shot.data,'base64'));
    if(process.env.FGO_SCREENSHOT){
      await evaluate("(async()=>{const im=document.querySelector('#p-figs [data-fgo] img');await im.decode();im.scrollIntoView({block:'center'});})()");
      const comparison=await request('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(process.env.FGO_SCREENSHOT,Buffer.from(comparison.data,'base64'));
    }
    await request('Emulation.clearDeviceMetricsOverride');
  }
  if(process.env.AZTEC_SCREENSHOT){
    await request('Emulation.setDeviceMetricsOverride',{width:1600,height:900,deviceScaleFactor:1,mobile:false});
    await evaluate('openAztec();closePanel();highlightGroup(AZ_GROUPS.findIndex(g=>g[0]==="昌蒂科：家火與化犬異文"))');await new Promise(r=>setTimeout(r,1400));
    const shot=await request('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(process.env.AZTEC_SCREENSHOT,Buffer.from(shot.data,'base64'));
  }
  await evaluate('openMaya()');
  if (process.env.MAYA_INITIAL_SCREENSHOT) {
    await request('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
    await evaluate('clearHighlight(); closePanel(); fitInitial()');
    await new Promise(resolve => setTimeout(resolve, 250));
    const shot=await request('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(process.env.MAYA_INITIAL_SCREENSHOT, Buffer.from(shot.data,'base64'));
  }
  if (process.env.MAYA_SCREENSHOT) {
    await request('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
    await new Promise(resolve => setTimeout(resolve, 200));
    await evaluate('highlightGroup(0)');
    await new Promise(resolve => setTimeout(resolve, 1400));
    const shot=await request('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(process.env.MAYA_SCREENSHOT, Buffer.from(shot.data,'base64'));
  }
  if (process.env.MAYA_MOBILE_SCREENSHOT) {
    await request('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await new Promise(resolve => setTimeout(resolve, 200));
    await evaluate("focusNode('my_hunahpu')");
    await new Promise(resolve => setTimeout(resolve, 1400));
    const shot=await request('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(process.env.MAYA_MOBILE_SCREENSHOT, Buffer.from(shot.data,'base64'));
  }
  // 自有 headless 預覽驗證：模擬已保存檔案的 revision 差異，不改專案檔或使用者偏好。
  await request('Page.navigate',{url:'http://127.0.0.1:7788/tools/preview.html'});
  for(let i=0;i<60;i++){
    if(await evaluate("(()=>{const d=document.getElementById('preview')?.contentDocument,v=d?.getElementById('japan');return !!d?.querySelector('#stage .node')&&v?.dataset.pantheon==='aztec'&&v.style.display==='block'&&v.style.opacity!=='0';})()"))break;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  const previewInitialFresh=await evaluate("frame.contentWindow.location.search.startsWith('?preview=')");
  console.log(JSON.stringify({previewInitialFresh}));if(!previewInitialFresh)process.exitCode=1;
  const preview=await evaluate(`(async()=>{
    const before=frame.contentDocument.querySelectorAll('#stage .node').length;
    const previousUrl=frame.contentWindow.location.href;
    revision='test-previous-revision';await check();
    const targetUrl=new URL(frame.getAttribute('src'),location.href).href;
    const reloaded=targetUrl!==previousUrl;
    return {before,reloaded,targetUrl,expected:${aztec.nodes}};
  })()`);
  for(let i=0;i<60;i++){
    if(await evaluate(`document.getElementById("preview")?.contentWindow?.location.href===${JSON.stringify(preview.targetUrl)} && document.getElementById("preview")?.contentDocument?.querySelectorAll("#stage .node").length===${aztec.nodes}`))break;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  preview.after=await evaluate('frame.contentDocument.querySelectorAll("#stage .node").length');
  preview.status=await evaluate('document.getElementById("status").textContent');
  preview.page=await evaluate('frame.contentDocument.getElementById("japan")?.dataset.pantheon');
  console.log(JSON.stringify({preview},null,2));
  if(preview.before!==preview.expected||preview.after!==preview.expected||!preview.reloaded)process.exitCode=1;
  await request('Page.navigate',{url:'http://127.0.0.1:7788/tools/preview.html?page=home'});
  for(let i=0;i<60;i++){
    if(await evaluate(`document.getElementById('preview')?.contentDocument?.querySelectorAll('[data-legend]').length===${legends.length}`))break;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  await evaluate("revision='test-home-revision';check()");
  let previewHome=false;
  for(let i=0;i<60;i++){
    previewHome=await evaluate(`(()=>{const f=document.getElementById('preview');return !!f?.contentWindow?.location.search.startsWith('?preview=')&&f.contentDocument.querySelectorAll('[data-legend]').length===${legends.length}&&f.contentDocument.getElementById('home').style.display!=='none'&&f.contentDocument.querySelectorAll('#stage .node').length===0})()`);
    if(previewHome)break;await new Promise(resolve=>setTimeout(resolve,100));
  }
  console.log(JSON.stringify({previewHome},null,2));if(!previewHome)process.exitCode=1;
  await request('Page.navigate',{url:'http://127.0.0.1:7788/tools/preview.html?page=yokai'});
  for(let i=0;i<60;i++){
    if(await evaluate("document.getElementById('preview')?.contentDocument?.querySelectorAll('#yokai .ycard').length>0"))break;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  await evaluate("revision='test-yokai-revision';check()");
  let previewYokai=false;
  for(let i=0;i<60;i++){
    previewYokai=await evaluate("(()=>{const f=document.getElementById('preview');return !!f?.contentWindow?.location.search.startsWith('?preview=')&&f.contentDocument.getElementById('yokai')?.style.display==='block'&&f.contentDocument.querySelectorAll('#yokai .ycard').length>0})()");
    if(previewYokai)break;await new Promise(resolve=>setTimeout(resolve,100));
  }
  console.log(JSON.stringify({previewYokai},null,2));if(!previewYokai)process.exitCode=1;
  {
    // 等待真正的新文件，避免把重載前的妖怪卡片誤認為重載完成。
    for(let i=0;i<60;i++){
      if(await evaluate("frame.contentWindow.location.href===new URL(frame.getAttribute('src'),location.href).href&&typeof frame.contentWindow.appendFgoFigures==='function'&&frame.contentDocument.querySelectorAll('#yokai .ycard').length>0"))break;
      await new Promise(resolve=>setTimeout(resolve,100));
    }
    const localFgo=await evaluate(`(async()=>{
      const w=frame.contentWindow,d=frame.contentDocument,manifest={entries:w.eval('FGO_IMAGES')},failures=[];
      for(const im of manifest.entries){
        const [ns,id]=im.key.split(':');
        if(ns==='yokai'){w.openYokai();w.openYPanel(id);}else{w.openPantheon(ns);w.focusNode(id);}
        const root=d.getElementById(ns==='yokai'?'yp-figs':'p-figs');
        w.appendFgoFigures(im.key,root); // 第二次呼叫仍須維持相同張數。
        const image=root.querySelector('[data-fgo="comparison"] img[src="'+im.src+'"]'),fig=image?.closest('figure');
        try{await image.decode();if(!image.naturalWidth)failures.push(im.key+':size');}catch{failures.push(im.key+':image');}
        const count=manifest.entries.filter(e=>e.key===im.key).length,needsOriginal=['japan','yokai','greek','mesopotamia'].includes(ns);
        if(needsOriginal&&!root.querySelector('figure:not([data-fgo]) img'))failures.push(im.key+':original');
        if(root.querySelectorAll('[data-fgo]').length!==count||!fig?.textContent.includes(im.rights||'©TYPE-MOON / FGO PROJECT')||fig?.querySelector('a')?.getAttribute('href')!==im.source)failures.push(im.key+':caption');
        image?.click();if(!d.getElementById('imgLightbox').classList.contains('open'))failures.push(im.key+':lightbox');
        d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        if(ns==='japan'||ns==='yokai'){
          w.toggleJapanLocale();
          if(!root.querySelector('[data-fgo]')?.textContent.includes('ゲームの設定'))failures.push(im.key+':ja');
          if(/轉載|遊戲截圖|官方角色介紹/.test(root.querySelector('[data-fgo] a')?.textContent||''))failures.push(im.key+':jaSource');
          w.toggleJapanLocale();
        }else if(!fig?.textContent.includes(im.note))failures.push(im.key+':zh');
        if(/僅本機參考|本機参照のみ/.test(fig?.textContent||''))failures.push(im.key+':localOnlyLabel');
      }
      const exportedSource=await fetch('../index.html').then(r=>r.text());
      let saved,exportedHtml='';const create=w.URL.createObjectURL,click=w.HTMLAnchorElement.prototype.click;
      try{w.URL.createObjectURL=blob=>{saved=blob;return 'blob:fgo-isolation-test'};w.HTMLAnchorElement.prototype.click=()=>{};await w.exportHTML();exportedHtml=await saved.text();}
      finally{w.URL.createObjectURL=create;w.HTMLAnchorElement.prototype.click=click;}
      const publishableExport=[exportedSource,exportedHtml].every(html=>html.includes('assets/fgo/catalog.js')&&!html.includes('private-media/fgo/'));
      return {count:manifest.entries.length,failures,publishableExport};
    })()`);
    console.log(JSON.stringify({localFgo},null,2));if(localFgo.count!==114||localFgo.failures.length||!localFgo.publishableExport)process.exitCode=1;
    await request('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    const localFgoMobile=await evaluate(`(async()=>{
      const w=frame.contentWindow,d=frame.contentDocument;w.openPantheon('mesopotamia');w.focusNode('gilgamesh');
      let ready=false;
      for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,100));const n=d.querySelector('.node[data-id="gilgamesh"]').getBoundingClientRect(),p=d.getElementById('panel').getBoundingClientRect();if(n.bottom<=p.top+2&&n.left>=-2&&n.right<=w.innerWidth+2){ready=true;break;}}
      const im=d.querySelector('#p-figs [data-fgo] img');await im.decode();im.scrollIntoView({block:'center'});
      const r=im.getBoundingClientRect(),p=d.getElementById('panel').getBoundingClientRect();
      const imageFits=r.left>=p.left&&r.right<=p.right&&r.width>0&&im.naturalWidth>0;
      const rights=d.querySelector('#p-figs [data-fgo]').textContent.includes('©TYPE-MOON / FGO PROJECT');
      im.click();const lightbox=d.getElementById('imgLightbox').classList.contains('open');d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
      return {ready,imageFits,rights,lightbox,noHorizontalOverflow:d.documentElement.scrollWidth<=w.innerWidth};
    })()`);
    console.log(JSON.stringify({localFgoMobile},null,2));if(Object.values(localFgoMobile).some(v=>!v))process.exitCode=1;
    await request('Emulation.clearDeviceMetricsOverride');
  }
  if (process.env.PROFILE === '1') {
    const { profile } = await request('Profiler.stop');
    const counts = new Map();
    for (const id of profile.samples || []) counts.set(id, (counts.get(id) || 0) + 1);
    const hot = profile.nodes.map(n => ({ name: n.callFrame.functionName || '(anonymous)', line: n.callFrame.lineNumber + 1, samples: counts.get(n.id) || 0 }))
      .sort((a, b) => b.samples - a.samples).slice(0, 12);
    console.log(JSON.stringify(hot, null, 2));
  }
} finally {
  // Only ask the isolated headless browser launched above to release its profile.
  const exited=new Promise(done=>{
    if(child.exitCode!==null||child.signalCode!==null)done();
    else child.once('exit',done);
  });
  if(socket?.readyState===WebSocket.OPEN){
    socket.send(JSON.stringify({id:0,method:'Browser.close'}));
    const fallback=setTimeout(()=>child.kill(),3000);
    await exited;
    clearTimeout(fallback);
  }else if(child.exitCode===null&&child.signalCode===null){
    child.kill();
  }
  socket?.close();
  if (dirname(resolve(profile)) === resolve(tmpdir()) && basename(profile).startsWith('mythology-entry-')) {
    await exited;
    // Windows may release child-process profile handles just after the browser exits.
    try{
      rmSync(profile, { recursive: true, force: true, maxRetries: 12, retryDelay: 250 });
    }catch(error){
      // Windows 可能仍鎖定隔離的測試快取，清理警告不可蓋過真正的驗證錯誤。
      if(process.platform!=='win32'||!['EPERM','EBUSY'].includes(error.code))throw error;
      console.warn('Temporary Chrome profile still locked:',profile,error.code);
    }
  }
}
