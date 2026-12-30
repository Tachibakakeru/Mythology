// Invoked from the existing isolated browser in entry-performance.mjs --stories.
import assert from 'node:assert/strict';

function checkPanels(){
  const missing=[], keys=new Set();
  let relations=0;
  const style=document.createElement('style');
  style.textContent='*,*::before,*::after{animation:none!important;transition:none!important}';
  document.head.append(style);
  for(const story of STORY_CATALOG){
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
function checkArticle(){
  const errors=[];
  const links=[...document.querySelectorAll('.cast a')];
  const check=(ok,message)=>{if(!ok)errors.push(story.id+' '+message);};
  const body=STORY_CHAPTERS[story.id];
  check(body.zh.length>=3&&body.zh.every(c=>c.length>1),'empty chapter');
  check(body.sources.length&&body.sources.every(([label,url])=>label&&/^https:\/\/\S+$/.test(url)),'source');
  check(document.documentElement.scrollWidth<=innerWidth,'overflow');
  check([...document.images].every(i=>i.naturalWidth>0),'images');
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
  assert.ok(catalog.length>=76);
  assert.ok(new Set(catalog.map(s=>s.page)).size>=36);
  assert.equal(new Set(catalog.map(s=>s.id)).size,catalog.length);
  const panels=await run(checkPanels);
  console.log(panels);
  assert.deepEqual(panels.missing,[]);
  for(const [width,height] of [[390,844],[1280,840]]){
    await request('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
    await navigate('stories.html?width='+width);
    assert.equal(await evaluate("document.querySelectorAll('.book').length"),catalog.length);
    const titles=await evaluate(`(()=>{
      const q=document.getElementById('query');
      q.value='天照大神';q.dispatchEvent(new Event('input'));
      const titles=[...document.querySelectorAll('.book h2')].map(h=>h.textContent);
      q.value='';q.dispatchEvent(new Event('input'));
      return titles;
    })()`);
    assert.ok(titles.includes('天岩戶')&&titles.includes('八岐大蛇與草薙劍'));
    const checks=await run(()=>{
      const shared=['angels','demons',''].every(key=>{
        document.querySelector('#filters button[value="'+key+'"]').click();
        return ['traveler','dragon'].every(id=>document.querySelector('.book[href$="#'+id+'"]'));
      });
      const q=document.getElementById('query');
      const alias=['阿斯托福','理智瓶','Astolpho',''].every(term=>{
        q.value=term;q.dispatchEvent(new Event('input'));
        return document.querySelector('.book[href$="#moon"]');
      });
      return {shared,alias};
    });
    assert.deepEqual(checks,{shared:true,alias:true});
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
