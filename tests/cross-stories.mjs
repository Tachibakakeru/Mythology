// This function runs inside the isolated test page, using the same controls as a reader.
export async function checkCrossStories(latestOnly=false){
  // appReady 標記圖譜資料已就緒，回頂按鈕則由 defer 腳本綁定捲動事件。
  if(document.readyState!=='complete')await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
  const failures=[];
  const check=(value,msg)=>{if(!value) failures.push(msg);};
  const one=(root,sel)=>root.querySelector(sel);
  const at=key=>key.startsWith('yokai:')?ypanel:panel;
  const keyNow=()=>document.getElementById('yokai').style.display==='block'?'yokai:'+currentYokaiId:currentPantheon+':'+editingNodeId;
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const rect=el=>el.getBoundingClientRect();
  const mobile=innerWidth<=700;
  const endpoints=new Set(),types=new Set();
  const open=async key=>{
    const [page,id]=key.split(':');
    if(page==='yokai'){
      openYokai();yClearSearch();openYPanel(id);yFocusEl(one(ycontent,`[data-id="${id}"]`),false);
    }else{
      openPantheon(page);focusNode(id,false);
    }
    const entry=one(at(key),'.cross-entry');
    if(!entry.open) entry.open=true;
    for(let i=0;i<20&&!one(entry,'article');i++) await sleep(10);
    return entry;
  };
  const checkTarget=async key=>{
    const sheet=at(key),isY=sheet===ypanel;
    const target=()=>one(isY?ycontent:stage,(isY?'.ycard':'.node')+'.highlight[data-id="'+key.split(':')[1]+'"]');
    let card=target();
    check(card && keyNow()===key && sheet.classList.contains('open') && !crossDialog.open,'focus '+key);
    if(!card)return;
    await Promise.all([sheet,card].flatMap(el=>el.getAnimations().map(a=>a.finished.catch(()=>{}))));
    // document.fonts.ready may have replaced the card during its entrance animation.
    if(!card.isConnected){
      card=target();
      check(card&&keyNow()===key&&sheet.classList.contains('open'),'focus after redraw '+key);
      if(!card)return;
    }
    const b=rect(isY?ycanvasWrap:wrap),n=rect(card),p=rect(sheet);
    check(n.width>0&&n.left>=b.left-2&&n.top>=b.top-2&&n.bottom<=(mobile?p.top:b.bottom)+2&&n.right<=(mobile?b.right:p.left)+2,
      'visibility '+key+' '+[n.left,n.top,n.right,n.bottom,b.top,p.left,p.top].map(Math.round).join('/'));
    if(isY&&mobile){
      const row=rect(card.parentElement);
      check(n.top>=row.top&&n.left>=row.left&&n.bottom<=row.bottom&&n.right<=row.right,'row clipping '+key);
    }
    check(sheet.scrollWidth<=sheet.clientWidth+1,'panel width '+key);
  };
  // 從首頁開目錄，測試別名、關係和頁面交集、多重交匯、雙向定位與返回。
  const input=(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));};
  const fits=()=>[atlas,atlasBody,...atlasBody.querySelectorAll('button,article')].every(e=>e.scrollWidth<=e.clientWidth+1);
  const home=document.getElementById('home');
  home.style.display='flex';
  const shortcut=()=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'/',bubbles:true,cancelable:true}));
  shortcut();
  check(document.activeElement===homeSearchInput,'home shortcut');
  const title=one(home,'h1');
  check(title.textContent.replace(/\s/g,'')==='神話星圖'&&title.getAttribute('aria-label')==='神話星圖','wordmark');
  check([...home.querySelectorAll('.myth-icon.front')].length===1&&one(home,'.front').tabIndex===0,'current cover');
  if(innerWidth===1280){
    const pages=[...Object.keys(PANTHEONS),'yokai'];
    // Decode one page at a time so the local preview can still serve the reader.
    check(Object.keys(REALMS).length===pages.length,'scene coverage');
    for(const page of pages){
      const image=new Image();
      image.src='assets/atlas/'+page+'.webp';
      await image.decode().catch(()=>failures.push('cover '+page));
      check(image.naturalWidth>=300&&image.naturalHeight>=400,'cover dimensions '+page);
      const ids=REALMS[page][4].split(' ');
      check(new Set(ids).size===3&&ids.every(id=>page==='yokai'?yokais[id]:PANTHEONS[page].defs.some(d=>d[0]===id)),'shortcuts '+page);
      const scene=new Image();
      scene.src='assets/scenes/'+page+'.webp';
      await scene.decode().catch(()=>failures.push('scene '+page));
      check(scene.naturalWidth>=1000&&scene.naturalHeight>=125,'scene dimensions '+page);
    }
  }
  for(const sel of ['.home-search-bar','#regionFilterBtn','#searchInput','#ysearchInput','#pe-desc','#ye-name']){
    check(parseFloat(getComputedStyle(document.querySelector(sel)).borderTopLeftRadius)>=16,'rounded field '+sel);
  }
  atlasOpen.click();
  // 首屏使用真實清單，手動觸發後續批次，確認沒有漏列或重複且排序相同。
  const loadAll=()=>{
    let remaining=CROSS_STORIES.length;
    while(one(atlasBody,'.atlas-next')&&remaining-->0)one(atlasBody,'.atlas-next').click();
  };
  check(atlasBody.querySelectorAll('article').length===atlasBatch&&one(atlasBody,'.atlas-next'),'bounded first render');
  const first=one(atlasBody,'article');
  const scroller=[atlasBody,atlas].find(area=>area.scrollHeight-area.clientHeight>260&&/auto|scroll/.test(getComputedStyle(area).overflowY));
  check(scroller,'atlas scroll container');
  if(scroller){
    scroller.scrollTop=400;
    scroller.dispatchEvent(new Event('scroll'));
    const up=one(atlas,'.top-dock.is-up button');
    check(up?.getAttribute('aria-label')==='回到頂端','atlas top button');
    up?.click();
    scroller.scrollTo({top:0,behavior:'instant'});
    scroller.dispatchEvent(new Event('scroll'));
    check(!one(atlas,'.top-dock.is-up'),'hide at top');
  }
  loadAll();
  check(one(atlasBody,'article')===first&&[...atlasBody.querySelectorAll('[data-story]')].every((b,i)=>Number(b.dataset.story)===i),'stable append order');
  check(atlas.open&&atlasPage.length===Object.keys(PANTHEONS).length+2&&atlasBody.querySelectorAll('article').length===CROSS_STORIES.length&&fits(),'atlas list');
  check(new Set([...atlasBody.querySelectorAll('[data-to]')].map(b=>b.dataset.to)).size===crossIndex.size,'directory endpoints');
  const press=(el,key)=>el.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
  shortcut();
  check(document.activeElement===atlasQuery,'atlas shortcut');
  const latest=one(atlas,'#atlasRecent');
  latest.click();
  loadAll();
  const ids=[...atlasBody.querySelectorAll('[data-story]')].map(b=>Number(b.dataset.story));
  check(latest.getAttribute('aria-pressed')==='true'&&ids.length===CROSS_STORIES.length-atlasRecentStart&&
    ids.every((v,i)=>v===atlasRecentStart+i)&&fits(),'latest stories');
  input(atlasPage,'greek');
  input(atlasKind,'echo');
  input(atlasQuery,'涅墨亞獅 迦爾納');
  for(let i=0;atlasQuery.hasAttribute('aria-busy')&&i<1000;i++)await new Promise(r=>setTimeout(r,10));
  check(one(atlasBody,'[data-to="greek:nemean_lion"]')&&one(atlasBody,'[data-to="india:karna"]'),'latest combined filters');
  one(atlas,'[data-mode=map]').click();
  check(one(atlasBody,'.atlas-branch')&&latest.getAttribute('aria-pressed')==='true','latest map');
  one(atlas,'[data-mode=list]').click();
  one(atlas,'#atlasReset').click();
  loadAll();
  check(latest.getAttribute('aria-pressed')==='false'&&atlasBody.querySelectorAll('.atlas-item').length===CROSS_STORIES.length,'reset recent');
  const picker=select=>{
    const trigger=one(atlas,'#'+select.id+'Choice');
    trigger.click();
    const list=one(atlas,'#atlasOptions'),bounds=rect(list);
    check([atlasQuery,trigger,list,list.firstElementChild,one(atlas,'nav')].every(el=>
      el&&parseFloat(getComputedStyle(el).borderTopLeftRadius)>=16),'rounded controls '+select.id);
    check(select.hidden&&!list.hidden&&list.children.length===select.length&&
      getComputedStyle(list).scrollbarWidth==='none'&&bounds.right<=innerWidth&&bounds.left>=0&&
      bounds.top>=0&&bounds.bottom<=innerHeight&&bounds.height>30,'choice '+select.id);
    press(trigger,'End');
    check(list.lastElementChild.classList.contains('active')&&
      rect(list.lastElementChild).bottom<=rect(list).bottom+1,'scroll '+select.id);
    press(trigger,'Escape');
    check(list.hidden&&atlas.open&&trigger.getAttribute('aria-expanded')==='false','dismiss '+select.id);
    return trigger;
  };
  const pageChoice=picker(atlasPage),kindChoice=picker(atlasKind);
  pageChoice.click();press(pageChoice,'Home');press(pageChoice,'ArrowDown');press(pageChoice,'Enter');
  check(atlasPage.selectedIndex===1&&pageChoice.textContent===atlasPage.options[1].text,'keyboard page');
  kindChoice.click();one(atlas,'#atlasOpt1').click();
  check(atlasKind.selectedIndex===1&&one(atlas,'#atlasOptions').hidden,'click kind');
  one(atlas,'#atlasReset').click();
  check(pageChoice.textContent==='全部體系'&&kindChoice.textContent==='全部關係','reset choices');
  one(atlas,'[data-mode="map"]').click();
  picker(one(atlas,'#atlasCenter'));
  one(atlas,'[data-mode="list"]').click();
  input(atlasQuery,'馬邦 鮭魚');
  check(one(atlasBody,'[data-to="mabinogion:mb_mabon"]')&&one(atlasBody,'[data-to="arthurian:bedivere"]'),'Mabon rescue');
  input(atlasQuery,'鐵砧');
  check(one(atlasBody,'[data-to="arthurian:sword_stone"]')&&one(atlasBody,'[data-to="norse:gram"]'),'swords on anvil');
  // A query may draw one term from each side. Both destinations must be on the same card.
  for(const [query,left,right] of [
    ['流沙河 死亡之水','china:wujing_xiyou','mesopotamia:urshanabi'],
    ['清水寺 大埃阿斯','yoshitsune:ys_benkei','greek:aias'],
    ['新手漁夫 塞壬','robinhood:rh_robin','greek:odysseus'],
    ['去鏃 羅摩','dede:dk_seljan','india:rama'],
    ['金鷹 獵鷹','egypt:khonsu','nibelungen:nb_kriemhild'],
    ['太陽船 黑曜石鷹','egypt:solar_barque','aztec:az_movement_sun'],
    ['二十一天 闍多尤','angels:michael','india:jatayu'],
    ['狗行者 狼皮','buddhism:karma','norse:sigmund'],
    ['琴聲 塔拉','japan:susanoo','fianna:fn_fionn'],
    ['河上的嬰兒','kalevala:kv_kullervo','india:karna'],
    ['墓園 厄科','cthulhu:randolph_carter','greek:echo'],
    ['雙劍 索赫拉布','arthurian:dolorous_stroke','rostam:rs_sohrab'],
    ['石槽 婚床','fianna:fn_oisin','greek:penelope'],
    ['舉杖 十字','yoshitsune:ys_beating','nibelungen:nb_cross'],
    ['木閣寨 五條橋','yang:yj_guiying','yoshitsune:ys_benkei'],
    ['戒指 堅果','gesar:gs_fox','norse:idunn'],
    ['還劍 鎧甲','arthurian:bedivere','rostam:rs_token'],
    ['月球 角杯','roland:rl_astolfo','norse:utgard_loki'],
    ['因幡 兔影','japan:inaba_usagi','aztec:az_moon_rabbit'],
    ['獅子 坐騎','cid:cd_lion','rostam:rs_rakhsh'],
    ['船上的帆 號角','greek:theseus','roland:rl_olifant'],
    ['斯穆卡內 紅蟻','maya:my_xmucane_grinding','aztec:az_red_ant'],
    ['托特 赫耳墨斯','egypt:thoth','greek:hermes'],
    ['第五號角 亞巴頓','angels:trumpet_5','demons:abaddon'],
    ['阿斯托爾福 哈耳庇厄','roland:rl_magic_horn','greek:harpyiai_note'],
    ['鍾馗 克蘇魯','china:wudaozi_zhongkui','cthulhu:call_of_cthulhu_note'],
    ['白水素女 金螺','china:whitewater_maiden','panji:pj_snail_form'],
    ['六甲 宗保','china:jiutian_xuannv','yang:yj_zongbao'],
    ['雅克普 珀耳修斯','manas:mn_jakyp','greek:perseus'],
    ['玉藻前 妲己','yokai:tamamonomae','china:daji_fengshen'],
    ['天照 洛希','japan:amaterasu','kalevala:kv_louhi'],
    ['者行孫 沒有人','china:purple_gourd_xiyou','greek:odysseus'],
    ['刑天 葫蘆樹','china:xingtian','maya:my_calabash_head'],
    ['磨石 庫勒沃','maya:my_wood_revolt','kalevala:kv_kullervo'],
    ['折弓 亞瑟','india:rama','arthurian:arthur'],
    ['紫微大帝 諸天','china:ziwei_dadi','buddhism:deva_ziwei'],
    ['黑門山 舍米哈札','angels:shemihazah','demons:shemihazah'],
    ['驢耳 尾巴','greek:midas','maya:my_monkey_change'],
    ['琴 龜殼','greek:hermes','kalevala:kv_kantele'],
    ['椋鳥 織物','mabinogion:mb_branwen','greek:philomela'],
    ['紅狐狸 戒指','gesar:gs_fox','rostam:rs_bijan'],
    ['科普茲琴 信物','dede:dk_kopuz','rostam:rs_token'],
    ['安雲車 議婚','yang:yj_taihang','manas:mn_adult'],
    ['港務官 守衛','hangtuah:ht_syahbandar','beowulf:bw_arrival'],
    ['王印 勸進帳','robinhood:rh_edward','yoshitsune:ys_scroll'],
    ['魚神 達甘','mesopotamia:dagan','cthulhu:dagon_ct'],
    ['網紋 馬爾杜克','norse:kvasir','mesopotamia:marduk_net'],
    ['聖甲蟲 哈根','egypt:book_dead','nibelungen:nb_hagen'],
    ['塔赫米娜 塔赫米內','persia:tahmineh','rostam:rs_tahmineh'],
    ['白髮 贖禮','rostam:rs_sam','greek:priamos'],
    ['烏鴉 珠牡','panji:pj_witch','gesar:gs_blackcrow'],
    ['大國主 髑髏杯','japan:okuninushi','buddhism:guardian_mahakala'],
    ['海幸 金箍','japan:hoderi','china:ruyi_staff'],
    ['玉兔 兔影','china:jade_rabbit','aztec:az_moon_rabbit'],
    ['楊四郎 希芙','yang:yj_hair','norse:sif'],
    ['熙德 理查','cid:cd_chests','robinhood:rh_richard_lea']
  ]){
    input(atlasQuery,query);
    // 同一節點可能出現在多個搜尋結果中，要核對的是同一則比較內的兩個端點。
    const items=[...atlasBody.querySelectorAll('[data-to="'+left+'"]')].map(btn=>btn.closest('.atlas-item'));
    check(items.some(item=>item&&one(item,'[data-to="'+right+'"]')),'cross-page query '+query);
  }
  one(atlas,'#atlasReset').click();
  const titles=new Set(),pairs=new Set();
  for(const [index,story] of CROSS_STORIES.entries()){
    const title=crossText(story.title,false);
    const keys=story.sides.flatMap(s=>s.keys);
    check(!titles.has(title)&&story.kind in CROSS_KINDS,'title or kind '+title);
    titles.add(title);
    if(STORY_COMPARISONS[index]){
      const readings=STORY_COMPARISONS[index];
      check(readings?.length===2&&story.sides.every((side,i)=>{
        const s=STORY_CATALOG.find(item=>item.id===readings[i]);
        return s&&side.keys.some(key=>storyHasNode(s,key));
      }),'story nodes '+title);
    }
    // Check both directions, including every member of a multi-node comparison.
    for(const left of story.sides[0].keys)for(const right of story.sides[1].keys){
      const pair=[left,right].sort().join('|');
      if(index>=atlasRecentStart&&story.kind==='echo')check(!pairs.has(pair),'repeated pair '+pair);
      pairs.add(pair);
    }
    check(story.sides.length===2&&new Set(keys).size===keys.length&&
      new Set(keys.map(k=>k.split(':')[0])).size===2,'ends '+title);
    const bilingual=keys.some(k=>/^(japan|yokai):/.test(k));
    for(const side of story.sides){
      check(side.keys.length&&side.keys.every(k=>k.split(':')[0]===side.keys[0].split(':')[0]&&crossName(k,false)),'page '+title);
      if(bilingual){
        check([story.title,story.common,story.difference,side.version,side.text,side.source[0]]
          .every(v=>Array.isArray(v)&&v.length===2&&v.every(Boolean)),'translation '+title);
        check(side.keys.every(k=>crossPage(k,true)&&crossName(k,true)),'Japanese link '+title);
      }
    }
  }
  input(atlasQuery,'奧伊辛 歐辛');
  check(one(atlasBody,'[data-to="celtic:oisin"]')&&one(atlasBody,'[data-to="fianna:fn_oisin"]'),'Irish names');
  input(atlasQuery,'因陀羅');
  input(atlasKind,'variant');
  check(one(atlasBody,'[data-to="persia:indra_daeva"]')&&!one(atlasBody,'[data-to="buddhism:sakka"]'),'Iranian variant');
  input(atlasKind,'adoption');
  check(one(atlasBody,'[data-to="buddhism:sakka"]')&&!one(atlasBody,'[data-to="persia:indra_daeva"]'),'Buddhist adoption');
  one(atlas,'#atlasReset').click();
  input(atlasQuery,'Siegfried');
  check(one(atlasBody,'[data-to="nibelungen:nb_siegfried"]'),'alias');
  input(atlasPage,'egypt');
  check(one(atlasBody,'.atlas-empty'),'no matches');
  one(atlas,'#atlasReset').click();
  input(atlasQuery,'加百列');
  one(atlas,'[data-mode="map"]').click();
  input(one(atlas,'#atlasCenter'),'angels:gabriel');
  const gabrielBranches=CROSS_STORIES.filter(s=>s.sides.some(side=>side.keys.includes('angels:gabriel')));
  check(atlasBody.querySelectorAll('.atlas-branch').length===gabrielBranches.length&&fits()&&
    ['cid:cd_gabriel','roland:rl_gabriel','manas:mn_manas'].every(key=>one(atlasBody,'[data-root="'+key+'"]')),'map');
  one(atlasBody,'[data-root="roland:rl_gabriel"]').click();
  check(atlasFocus==='roland:rl_gabriel','recenter');
  one(atlasBody,'[data-story]').click();
  check(crossDialog.open&&crossDialog.querySelectorAll('[data-to]').length>=2,'compare from home');
  one(crossDialog,'[data-to="roland:rl_gabriel"]').click();
  await checkTarget('roland:rl_gabriel');
  check(!atlas.open&&one(stage,'.has-cross[data-id="rl_gabriel"]'),'graph badge');
  one(panel,'.cross-return').click();
  check(atlas.open&&atlasFocus==='roland:rl_gabriel'&&atlasQuery.value==='加百列'&&home.style.display!=='none','restore map');
  one(atlas,'[data-mode="list"]').click();one(atlas,'#atlasReset').click();
  input(atlasKind,'same');input(atlasPage,'yokai');
  const sameYokai=CROSS_STORIES.filter(s=>s.kind==='same'&&s.sides.some(side=>side.keys.some(k=>k.startsWith('yokai:'))));
  loadAll();
  check(atlasBody.querySelectorAll('article').length===sameYokai.length&&
    one(atlasBody,'[data-to="yokai:sugawara_michizane_y"]'),'filters');
  one(atlasBody,'[data-to="yokai:yamatanoorochi_y"]').click();
  await checkTarget('yokai:yamatanoorochi_y');
  check(one(ycontent,'.ycard.has-cross[data-id="yamatanoorochi_y"]'),'yokai badge');
  document.getElementById('yBackBtn').click();
  check(atlas.open&&atlasKind.value==='same'&&atlasPage.value==='yokai','restore list');
  one(atlas,'#atlasReset').click();
  one(atlas,'.atlas-x').click();
  home.style.display='none';
  await document.fonts.ready;
  for(const [index,story] of CROSS_STORIES.entries()){
    types.add(story.kind);
    for(const side of story.sides){
      check(side.source[1].startsWith('https://'),'source '+side.keys[0]);
      for(const key of side.keys){
        endpoints.add(key);
        check(crossIndex.get(key).filter(s=>s===story).length===1,'index '+key);
        if(latestOnly&&index<atlasRecentStart)continue;
        const entry=await open(key),sheet=at(key);
        check(entry.open && !entry.hidden && entry.querySelectorAll('a').length>=2,'links '+key);
        const other=story.sides.find(s=>s!==side);
        for(const target of other.keys){
          const input=sheet===panel?searchInput:ysearchInput;
          input.value=crossName(key,false);
          input.dispatchEvent(new Event('input',{bubbles:true}));
          (sheet===panel?searchResults:yresults).style.display='none';
          const before=[scale,tx,ty],query=input.value;
          sheet.scrollTop=38;
          const scroll=sheet.scrollTop;
          one(entry,'[data-compare="'+crossIndex.get(key).indexOf(story)+'"]').click();
          const columns=crossDialog.querySelectorAll('section');
          check(crossDialog.open && columns.length===2 && crossDialog.scrollWidth<=crossDialog.clientWidth+1,'dialog '+key);
          check(mobile?rect(columns[0]).bottom<=rect(columns[1]).top:rect(columns[0]).top===rect(columns[1]).top,'layout '+key);
          check(one(crossDialog,'[data-to="'+target+'"]'),'destination '+target);
          const readings=STORY_COMPARISONS[CROSS_STORIES.indexOf(story)];
          if(readings)check(readings.every((id,i)=>one(columns[i],'a[data-reading="'+id+'"]')?.hash==='#'+id),'reading order '+key);
          for(const im of crossDialog.querySelectorAll('img')){
            await im.decode().catch(()=>failures.push('image '+key+' → '+target+' '+(im.currentSrc||im.src)));
          }
          one(crossDialog,'[data-to="'+target+'"]').click();
          await checkTarget(target);
          const back=one(at(target),'.cross-return');
          check(!back.hidden,'return '+target);
          back.click();
          check(keyNow()===key && entry.open && input.value===query && Math.abs(sheet.scrollTop-scroll)<2 && !crossTrail.length,'restore '+key);
          if(sheet===panel)check(before.every((v,i)=>Math.abs(v-[scale,tx,ty][i])<.1),'camera '+key);
        }
      }
    }
  }
  check(types.size===5&&titles.size>=1436&&endpoints.size>=1429&&endpoints.size===crossIndex.size,'story coverage');
  // India’s blind king and Buddhism’s guardian share a local ID. Only the king has this comparison.
  for(const page of ['india','buddhism']){
    openPantheon(page);openPanel(nodes.dhritarashtra);
    check(one(panel,'.cross-entry').hidden===(page==='buddhism'),'dhritarashtra scope '+page);
  }
  openPantheon('angels');openPanel(nodes.azazel);
  check(!one(panel,'#p-counterpart').style.display&&one(panel,'.cross-entry').hidden,'existing counterpart');
  const yomi=await open('japan:izanami');
  toggleJapanLocale();
  check(yomi.textContent.includes('ペルセポネ')&&!yomi.textContent.includes('珀耳塞福涅'),'Japanese underworld');
  const fire=await open('japan:konohanasakuyahime');
  check(fire.textContent.includes('シーター')&&fire.textContent.includes('インド神話')&&!fire.textContent.includes('悉多'),'Japanese fire comparison');
  const sea=await open('japan:hoori');
  check(sea.textContent.includes('孫悟空')&&sea.textContent.includes('中国神話'),'Japanese sea comparison');
  toggleJapanLocale();
  const fox=await open('yokai:tamamonomae');
  toggleJapanLocale();
  check(fox.textContent.includes('ディアドラ')&&fox.textContent.includes('ゲサル王')&&!fox.textContent.includes('珠牡'),'Japanese fox comparisons');
  toggleJapanLocale();
  const src=await open('japan:izanagi');
  toggleJapanLocale();
  check(src.textContent.includes('神話の交差点')&&src.textContent.includes('オルフェウス')&&!src.textContent.includes('俄耳甫斯'),'Japanese');
  toggleNodeEdit();
  const field=one(panel,'#pe-desc');
  field.value='unsaved';field.dispatchEvent(new Event('input',{bubbles:true}));
  const gi=GROUPS.findIndex(g=>g[1].includes('izanagi'));
  highlightGroup(gi);
  const before=[scale,tx,ty];
  one(src,'[data-to]').click();
  check(one(panel,'.cross-return').textContent.includes('返回對照'),'Greek UI');
  one(panel,'.cross-return').click();
  check(selectedGroupIdx===gi&&before.every((v,i)=>Math.abs(v-[scale,tx,ty][i])<.1)&&japanLocale==='ja','group and locale');
  check(editOwner.p==='japan:izanagi'&&field.value==='unsaved','draft');
  cancelNodeEdit();toggleJapanLocale();
  const snake=await open('japan:yamatanoorochi');
  toggleFavFilter();
  one(snake,'[data-to]').click();
  check(!SHOW_FAV_ONLY && keyNow()==='yokai:yamatanoorochi_y','favorite exception');
  toggleJapanLocale();
  const otherEntry=one(ypanel,'.cross-entry');
  if(!otherEntry.open)one(otherEntry,'summary').click();
  await sleep(40);
  check(otherEntry.textContent.includes('神話の交差点'),'Japanese yokai');
  one(otherEntry,'[data-to]').click();
  check(japanLocale==='zh-TW'&&SHOW_FAV_ONLY&&!crossTrail.length&&keyNow()==='japan:yamatanoorochi','reverse favorite and locale');
  toggleFavFilter();
  const warrior=await open('yoshitsune:ys_yoshitsune');
  one(warrior,'[data-to]').click();
  toggleJapanLocale();
  check(one(ypanel,'.cross-return').textContent.includes('源義経'),'return name in Japanese');
  one(ypanel,'.cross-return').click();
  check(keyNow()==='yoshitsune:ys_yoshitsune' && one(document,'#backBtn').textContent===JP_UI['zh-TW'].back,'restore Chinese toolbar');
  toggleJapanLocale();
  return {endpoints:endpoints.size,types:types.size,failures};
}
