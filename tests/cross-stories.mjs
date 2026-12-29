// This function runs inside the isolated test page, using the same controls as a reader.
export async function checkCrossStories(){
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
    const card=one(isY?ycontent:stage,(isY?'.ycard':'.node')+'.highlight[data-id="'+key.split(':')[1]+'"]');
    check(card && keyNow()===key && sheet.classList.contains('open') && !crossDialog.open,'focus '+key);
    if(!card)return;
    await Promise.all([sheet,card].flatMap(el=>el.getAnimations().map(a=>a.finished.catch(()=>{}))));
    const b=rect(isY?ycanvasWrap:wrap),n=rect(card),p=rect(sheet);
    check(n.width>0&&n.left>=b.left-2&&n.top>=b.top-2&&n.bottom<=(mobile?p.top:b.bottom)+2&&n.right<=(mobile?b.right:p.left)+2,
      'visibility '+key+' '+[n.left,n.top,n.right,n.bottom,b.top,p.left,p.top].map(Math.round).join('/'));
    if(isY&&mobile){
      const row=rect(card.parentElement);
      check(n.top>=row.top&&n.left>=row.left&&n.bottom<=row.bottom&&n.right<=row.right,'row clipping '+key);
    }
    check(sheet.scrollWidth<=sheet.clientWidth+1,'panel width '+key);
  };
  document.getElementById('home').style.display='none';
  await document.fonts.ready;
  for(const story of CROSS_STORIES){
    types.add(story.kind);
    for(const side of story.sides){
      check(side.source[1].startsWith('https://'),'source '+side.keys[0]);
      for(const key of side.keys){
        endpoints.add(key);
        check(crossIndex.get(key).filter(s=>s===story).length===1,'index '+key);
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
          one(entry,'[data-compare]').click();
          const columns=crossDialog.querySelectorAll('section');
          check(crossDialog.open && columns.length===2 && crossDialog.scrollWidth<=crossDialog.clientWidth+1,'dialog '+key);
          check(mobile?rect(columns[0]).bottom<=rect(columns[1]).top:rect(columns[0]).top===rect(columns[1]).top,'layout '+key);
          check(one(crossDialog,'[data-to="'+target+'"]'),'destination '+target);
          for(const im of crossDialog.querySelectorAll('img')) await im.decode().catch(()=>failures.push('image '+key));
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
  check(types.size>=5&&endpoints.size>=11,'story coverage');
  // Non-matches, including identical IDs belonging to different people.
  for(const page of ['india','buddhism']){
    openPantheon(page);openPanel(nodes.dhritarashtra);
    check(one(panel,'.cross-entry').hidden,'false match '+page);
  }
  openPantheon('angels');openPanel(nodes.azazel);
  check(!one(panel,'#p-counterpart').style.display&&one(panel,'.cross-entry').hidden,'existing counterpart');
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
