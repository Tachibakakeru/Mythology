// Invoked from the existing isolated browser in entry-performance.mjs --stories.
import assert from 'node:assert/strict';

function checkPanels(limit){
  const missing=[], keys=new Set();
  let relations=0;
  const style=document.createElement('style');
  style.textContent='*,*::before,*::after{animation:none!important;transition:none!important}';
  document.head.append(style);
  for(const story of STORY_CATALOG.slice(-limit)){
    for(const [member] of story.cast){
      ++relations;
      const key=storyKey(story,member),[page,id]=key.split(':');
      if(keys.has(key))continue;
      keys.add(key);
      const y=page==='yokai';
      if(y){
        if(document.getElementById('yokai').style.display!=='block')openYokai();
        openYPanel(id);
      }else{
        if(currentPantheon!==page||document.getElementById('japan').style.display!=='block')openPantheon(page);
        focusNode(id,false);
      }
      const links=[...(y?ypanel:panel).querySelectorAll('.reading-links a')];
      const wanted=STORY_CATALOG.filter(s=>storyHasNode(s,key));
      if((y?currentYokaiId:editingNodeId)!==id||links.length!==wanted.length||
        !wanted.every(s=>links.some(a=>a.hash==='#'+s.id&&new URL(a.href).searchParams.get('from')===key)))missing.push(key);
    }
  }
  return {nodes:keys.size,relations,missing};
}
function checkPicker(){
  const el=id=>document.getElementById(id),dialog=el('systemPicker'),list=el('filters');
  const open=()=>el('toggleFilters').click();
  const type=(id,term)=>{el(id).value=term;el(id).dispatchEvent(new Event('input'));};
  const first=document.querySelector('.book'),top=first.offsetTop;
  open();
  dialog.getAnimations().forEach(a=>a.finish());
  const box=dialog.getBoundingClientRect();
  const fits=dialog.open&&box.left>=0&&box.right<=innerWidth+1&&box.top>=0&&box.bottom<=innerHeight+1&&
    list.clientHeight>=44&&list.scrollHeight>list.clientHeight&&list.scrollWidth<=list.clientWidth+1;
  list.scrollTop=list.scrollHeight;
  const scroll=list.scrollTop>0&&list.lastElementChild.getBoundingClientRect().bottom<=box.bottom+1;
  type('systemQuery','沒有這個體系');
  const empty=!el('noSystems').hidden;
  el('closePicker').click();
  const stable=!dialog.open&&first.isConnected&&top===first.offsetTop;
  type('query','塔');
  open();
  type('systemQuery','中國');
  el('systemQuery').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));
  const match=!dialog.open&&el('query').value==='塔'&&el('toggleFilters').textContent.includes('中國神話')&&
    !!document.querySelector('.book[href$="#pagoda"]');
  el('clearSystem').click();
  const clear=el('query').value==='塔'&&el('clearSystem').hidden;
  type('query','');
  return {fits,scroll,empty,stable,match,clear};
}
async function checkRoutes(){
  const el=id=>document.getElementById(id);
  const first=document.querySelector('.book'),moving=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  const errors=[];
  const check=(ok,label)=>{if(!ok)errors.push(label);};
  const pulse=id=>el(id).getAnimations().some(a=>a.playState==='running');
  const shelf=location.pathname;
  function checkTop(label){
    scrollTo(0,600);
    window.dispatchEvent(new Event('scroll'));
    if(scrollY<=260)return; // 內容短於一個畫面時，不必顯示回頂按鈕
    const up=document.querySelector('body>.top-dock.is-up button');
    check(up?.getAttribute('aria-label')==='回到頂端',label+' top button');
    up?.click();
    if(!moving)check(scrollY===0,label+' reduced motion');
    scrollTo({top:0,behavior:'instant'});
    window.dispatchEvent(new Event('scroll'));
    check(!document.querySelector('body>.top-dock.is-up'),label+' top hidden');
  }
  checkTop('shelf');
  scrollTo(0,367);
  first.click();
  check(!!el('reader').querySelector('article')&&pulse('reader')===moving,'article entry');
  const id=location.hash;
  checkTop('article');
  document.querySelector('.closing a:last-child').click();
  check(location.hash!==id&&el('reader').getAnimations().length<=1,'next');
  el('library').click();
  check(location.pathname===shelf&&!location.hash&&first===document.querySelector('.book')&&Math.abs(scrollY-367)<2,'return to same shelf');
  check(pulse('books')===moving,'shelf entry');
  for(let i=0;i<3;i++){first.click();el('library').click();}
  check(first===document.querySelector('.book')&&!el('shelf').hidden&&el('reader').hidden,'rapid navigation');
  check(document.querySelectorAll('.book img[src],.book img[data-src]').length===2*el('books').childElementCount,'deferred covers');
  scrollTo(0,0);
  return errors;
}

function checkArticle(){
  const errors=[];
  const links=[...document.querySelectorAll('.cast a')];
  const check=(ok,message)=>{if(!ok)errors.push(story.id+' '+message);};
  const body=STORY_CHAPTERS[story.id];
  const refs=document.querySelectorAll('article footer a');
  check(refs.length===body.sources.length&&body.sources.every(([,url],i)=>
    refs[i].getAttribute('href')===url),'rendered sources');
  check(body.zh.length>=3&&body.zh.every(c=>c.length>1),'empty chapter');
  check(body.sources.length&&body.sources.every(([label,url])=>label&&/^https:\/\/\S+$/.test(url)),'source');
  check(document.documentElement.scrollWidth<=innerWidth,'overflow');
  for(const img of document.images)check(img.naturalWidth>0,'image '+(img.currentSrc||img.src));
  check(links.length===story.cast.length&&story.cast.every(([id],i)=>{
    const p=new URL(links[i].href).searchParams;
    return p.get('node')===storyKey(story,id)&&p.get('story')===story.id;
  }),'cast');
  check([...document.querySelectorAll('.mention')].every(a=>links.some(l=>l.href===a.href)),'inline link');
  for(const [id,term] of Object.entries(body.mentions||{})){
    check([...document.querySelectorAll('.mention')].some(a=>a.textContent===term&&
      new URL(a.href).searchParams.get('node')===storyKey(story,id)),'missing mention '+term);
  }
  if(story.ja){
    document.getElementById('locale').click();
    check(body.ja.length===body.zh.length&&document.documentElement.lang==='ja'&&
      document.querySelector('.hero h1').textContent===story.ja,'Japanese');
    check(story.cast.every(([,zh,ja])=>ja),'Japanese cast names');
    if(body.ja){
      const jpLinks=[...document.querySelectorAll('.cast a')];
      check(story.cast.every(([id,,name],i)=>jpLinks[i]?.textContent.includes(name)&&
        new URL(jpLinks[i].href).searchParams.get('node')===storyKey(story,id)),'Japanese cast');
    }
    document.getElementById('locale').click();
  }
  return errors;
}

export async function checkStories({request,evaluate,appReady,pageErrors}){
  const wait=async expression=>{
    for(let n=0;n<140;n++){
      if(await evaluate(expression).catch(()=>false))return;
      await new Promise(resolve=>setTimeout(resolve,65));
    }
    throw Error(expression+' '+await evaluate('location.href')+' '+pageErrors.join('\n'));
  };
  const navigate=async path=>{
    await request('Page.navigate',{url:'http://127.0.0.1:7788/'+path});
    await wait('location.href.endsWith('+JSON.stringify(path)+')&&document.readyState==="complete"');
  };
  const run=f=>evaluate('('+f.toString()+')()');
  const catalog=await evaluate('STORY_CATALOG');
  assert.ok(catalog.length>=991);
  assert.ok(new Set(catalog.map(s=>s.page)).size>=36);
  assert.equal(new Set(catalog.map(s=>s.id)).size,catalog.length);
  assert.equal(new Set(catalog.map(s=>s.title)).size,catalog.length);
  // --stories --latest=25 isolates the current batch without reloading the whole graph per chapter.
  const latest=process.argv.find(a=>a.startsWith('--latest='));
  const limit=latest?Number(latest.split('=')[1]):catalog.length;
  assert.ok(Number.isInteger(limit)&&limit>0&&limit<=catalog.length);
  const panels=await evaluate('('+checkPanels.toString()+')('+limit+')');
  console.log(panels);
  assert.deepEqual(panels.missing,[]);
  if(latest){
    for(const [width,height] of [[320,568],[1280,840]]){
      await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
      const cross=await evaluate(`(()=>{
        const recent=new Set(STORY_CATALOG.slice(-${limit}).map(b=>b.id));
        let pairs=0;
        const missing=[];
        CROSS_STORIES.forEach((entry,index)=>{
          for(const side of entry.sides)for(const key of side.keys){
            if(!crossName(key,false)||!crossIndex.get(key)?.includes(entry))missing.push([index,key]);
          }
          const ids=STORY_COMPARISONS[index];
          if(!ids?.some(id=>recent.has(id)))return;
          pairs++;
          compareCross(entry.sides[0].keys[0],entry);
          const links=[...crossDialog.querySelectorAll('.cross-columns a[data-reading]')];
          if(links.length!==2||links.some((a,i)=>a.hash!=='#'+ids[i])||
            crossDialog.scrollWidth>crossDialog.clientWidth+1)missing.push([index,ids]);
          crossDialog.close();
        });
        return {total:CROSS_STORIES.length,pairs,missing};
      })()`);
      console.log({width,cross});
      assert.deepEqual(cross.missing,[]);
    }
    for(const [width,height] of [[320,568],[1280,840]]){
      await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
      await navigate('stories.html#'+catalog.at(-limit).id);
      const errors=await evaluate(`(async()=>{
        const errors=[];
        for(const book of STORY_CATALOG.slice(-${limit})){
          history.replaceState(null,'','stories.html#'+book.id);
          followLocation();
          await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));
          if(story?.id!==book.id)errors.push(book.id+' navigation');
          errors.push(...(${checkArticle.toString()})());
        }
        return errors;
      })()`);
      assert.deepEqual(errors,[]);
      console.log({width,articles:limit});
    }
    assert.deepEqual(pageErrors,[]);
    return;
  }
  for(const [width,height] of [[320,568],[320,280],[667,375],[768,1024],[390,844],[1280,840]]){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
    await navigate('stories.html?picker='+width+'x'+height);
    assert.deepEqual(await run(checkPicker),{fits:true,scroll:true,empty:true,stable:true,match:true,clear:true},'picker '+width+'x'+height);
  }
  for(const [width,height] of [[390,844],[1280,840]]){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
    await navigate('stories.html?width='+width);
    // 首次輸入在背景建立索引，取消後只可保留最後一次查詢的結果。
    await evaluate(`for(const value of ['魯特','阿丹','創世記']){query.value=value;query.dispatchEvent(new Event('input'))}`);
    await wait('!query.hasAttribute("aria-busy")');
    assert.ok(await evaluate("shownBooks.some(s=>s.id==='eastgate')&&query.value==='創世記'"));
    await evaluate("query.value='';query.dispatchEvent(new Event('input'))");
    assert.equal(await evaluate("shownBooks.length"),catalog.length);
    assert.equal(await evaluate("document.querySelectorAll('.book').length"),12);
    assert.ok(await run(()=>{
      const el=document.getElementById('books'),more=document.getElementById('moreBooks');
      for(let i=0;!more.hidden&&i<Math.ceil(STORY_CATALOG.length/batchSize);i++)more.click();
      return more.hidden&&el.childElementCount===STORY_CATALOG.length&&
        [...el.children].every((a,i)=>a.hash==='#'+STORY_CATALOG[i].id);
    }),'all catalog cards in order');
    const titles=await evaluate(`(()=>{
      const q=document.getElementById('query');
      q.value='天照大神';q.dispatchEvent(new Event('input'));
      const titles=[...document.querySelectorAll('.book h2')].map(h=>h.textContent);
      q.value='';q.dispatchEvent(new Event('input'));
      return titles;
    })()`);
    assert.ok(titles.includes('天岩戶')&&titles.includes('八岐大蛇與草薙劍'));
    const checks=await run(()=>{
      const visible=id=>{
        const find=()=>document.querySelector('.book[href$="#'+id+'"]');
        const more=document.getElementById('moreBooks');
        for(let i=0;!find()&&!more.hidden&&i<Math.ceil(STORY_CATALOG.length/batchSize);i++)more.click();
        return !!find();
      };
      const shared=['angels','demons',''].every(key=>{
        document.getElementById('toggleFilters').click();
        document.querySelector('#filters button[value="'+key+'"]').click();
        return ['traveler','dragon'].every(visible);
      });
      const q=document.getElementById('query');
      const alias=['阿斯托福','理智瓶','Astolpho',''].every(term=>{
        q.value=term;q.dispatchEvent(new Event('input'));
        return visible('moon');
      });
      const additions=[['armour','黃金甲'],['foal','馬背石'],['pearl','獻珠'],['seat','危險席'],
        ['cornsight','玉米造人'],['handwater','芬恩的手'],['pitmeal','比讓'],['twoapes','真假美猴王'],
        ['laurel','達芙妮'],['hoofletters','伊歐'],['olivebed','橄欖樹床'],['shortshaft','辛德里'],['thirdbird','烏鴉'],
        ['footwear','鞋履代政'],['herbpeak','生還草'],['adderpeace','蝰蛇'],['redpatch','獨眼弓手'],
        ['kinspear','治療之井'],['doctornews','良醫喻'],
        ['falcondream','鷹夢'],['badgerbag','布袋'],['goldferry','金戒指'],['eightaches','肋骨'],
        ['newday','Nowruz'],['horseprice','Rakhsh'],['lastsnow','暴雪'],
        ['goldensail','船葬'],['onehair','頭髮'],['lonetent','佯退'],['firepledge','攻堡'],
        ['firtrap','神磨'],['eatenbook','七雷'],['seventhvoice','兩位見證人'],
        ['skyash','女媧補天'],['fourblades','陷仙劍'],['ironcabinet','錦香亭'],['dippermirror','教誡羅睺羅經'],
        ['milkblessings','摩莉甘'],['conchholes','鵪鶉'],['twinstalks','美西螈'],
        ['quarrel','阿基里斯之怒'],['hydrafire','九頭蛇'],['wolftenth','狼皮'],['toeharp','萊茵河寶藏'],
        ['deevletters','書寫'],['clayarcher','Ekalavya'],['treebundles','毗羅吒'],['dogatgate','隨行之犬'],
        ['splitfamilyname','木易'],['peachmanual','紅壘山'],['redlamps','通明殿救援'],
        ['ironpromise','胡蜂'],['metalvolume','金屬書匣'],['gugstairs','The Dream-Quest of Unknown Kadath'],
        ['wrongshield','巴蘭'],['stonetrough','石槽'],
        ['sealedbirth','火中誕生'],['mousearrow','鳴り鏑'],['silentcucumber','海鼠'],
        ['donkeywall','巴蘭'],['wheelrim','輪中套輪'],['knockagain','羅大'],
        ['cartparts','五蘊'],['oxdog','犬行'],['sevenhood','Mucalinda'],
        ['firsttears','Khepera'],['goldenhawk','公主石碑'],['sparedays','歲外五日'],['houndschild','棄嬰'],
        ['rootcook','投石索'],['sleepingstrings','兄弟相認'],['ninthname','熱田'],['shorefan','如意渡'],
        ['horsecoat','馬皮'],['marianvoice','瑪莉安'],['skullferry','流沙河'],
        ['driftplank','江流僧'],['oldrobe','金毛犼'],['rainlock','鳳仙郡'],['soulwrit','寇洪還魂'],
        ['horsedance','白龍馬舞劍'],['blankbundle','無字真經'],['turtlepromise','曬經石'],
        ['axeholes','十二斧'],['secondcharge','伊林克'],['ninesparrows','九隻麻雀'],
        ['sisteratshore','安妮琪'],['runicguard','盧恩符文'],
        ['onegrain','石榴籽'],['ladysurety','聖母保人'],['goldenhart','金鹿'],['incensetablet','金鼻白毛老鼠精'],
        ['stingray','魟魚刺'],['crowcredential','烏鴉'],['thumbroom','巨人手套'],['riverinvite','摩昂太子']].every(([id,term])=>{
        q.value=term;q.dispatchEvent(new Event('input'));
        return visible(id);
      });
      q.value='';q.dispatchEvent(new Event('input'));
      return {shared,alias,additions};
    });
    assert.deepEqual(checks,{shared:true,alias:true,additions:true});
    for(const value of ['reduce','no-preference']){
      await request('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value}]});
      assert.deepEqual(await run(checkRoutes),[],'story motion '+width+' '+value);
    }
    await request('Emulation.setEmulatedMedia',{features:[]});
    const visits=catalog.flatMap(s=>s.cast.map(([id],i)=>({s,id,i})).filter(({id,i})=>!i||id.includes(':')));
    for(const {s,id,i} of visits){
      await navigate('stories.html?width='+width+'&check='+s.id+'#'+s.id);
      await wait('document.querySelector(".cast a")');
      assert.deepEqual(await run(checkArticle),[]);
      await evaluate('scrollTo(0,253)');
      await wait('scrollY===253');
      await evaluate('document.querySelectorAll(".cast a")['+i+'].click()');
      await wait('location.search.includes("node=")&&'+appReady);
      const [page,node]=id.includes(':')?id.split(':'):[s.page,id];
      const y=page==='yokai',sheet=y?'ypanel':'panel';
      await wait((y?'currentYokaiId':'editingNodeId')+'==='+JSON.stringify(node)+
        '&&'+sheet+'.classList.contains("open")&&document.querySelector("'+(y?'.ycard':'.node')+'.highlight")');
      await evaluate(sheet+'.querySelector(".cross-return").click()');
      await wait('location.pathname.endsWith("stories.html")&&location.hash==="#'+s.id+'"&&document.querySelector("article")&&Math.abs(scrollY-253)<2');
      const restored=await evaluate('Promise.all(document.getElementById("reader").getAnimations().map(a=>a.finished)).then(()=>scrollY)');
      assert.ok(Math.abs(restored-253)<2,'reading position after arrival '+s.id+' '+restored);
    }
    console.log({width,roundTrips:visits.length});
  }
  // 模擬目錄請求失敗。首頁、系譜與既有的交匯入口仍應可用。
  await request('Network.enable');
  await request('Network.setBlockedURLs',{urls:['*/assets/stories/catalog.js*']});
  try{
    await navigate('index.html?story=traveler&node=angels%3Araphael');
    await wait(appReady);
    assert.equal(await evaluate("typeof STORY_CATALOG"),"undefined");
    assert.ok(await evaluate(`(()=>{
      openPantheon('angels');
      focusNode('raphael',false);
      return editingNodeId==='raphael'&&panel.classList.contains('open')&&!panel.querySelector('.cross-entry').hidden;
    })()`));
  }finally{
    await request('Network.setBlockedURLs',{urls:[]});
  }
  assert.deepEqual(pageErrors,[]);
}
