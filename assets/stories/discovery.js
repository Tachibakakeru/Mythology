'use strict';
// 導覽資料與故事共用穩定的篇名代碼。每個連結都回到原篇，避免複製章節。
const discovery=(()=>{
  const tabs=[
    ['sources','原典圖書館','原典図書館','M2 8 12 2l10 6ZM3 21h18M5 18V11m5 7V11m4 7V11m5 7V11'],
    ['timeline','事件時間軸','年表','M3 12h18M6 9V5m6 14v-4m6-6V5M6 15V9m6 6V9m6 6V9'],
    ['relics','神器流轉','神器の旅','M4 20l6-6m-4-4 8 8M9 12l9-10h4v4l-10 9M3 18l3 3'],
    ['world','神話地圖','神話地図','M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15'],
    ['quiz','知識挑戰','クイズ','M12 2 22 8l-4 12H6L2 8ZM9 9a3 3 0 1 1 4 3l-1 1v1m0 2v.3']
  ];
  const books=new Map(STORY_CATALOG.map(s=>[s.id,s]));
  const getBook=id=>books.get(id);
  const href=(view,args={})=>'stories.html?'+esc(new URLSearchParams({view,...args}));
  const url=(id,chapter,ctx)=>'stories.html?'+esc(new URLSearchParams({chapter,desk:ctx.toString()}))+'#'+id;
  const num=i=>String(i).padStart(2,'0');
  const now=b=>b?' aria-current="true"':'';
  const read=(id,n,ctx,label='閱讀本章')=>`<a class="visit" href="${url(id,n,ctx)}">${label} <span>↗</span></a>`;
  const tabsFor=(view,data,key)=>`<nav class="pickerRail" aria-label="選擇${tabs.find(t=>t[0]===view)[1]}">${data.map(([k,name])=>`<a href="${href(view,{key:k})}" style="--tab-size:${name.length}em"${now(key===k)}>${name}</a>`).join('')}</nav>`;
  const art=(id)=>`<img loading="lazy" alt="" width="56" height="56" src="${portrait(getBook(id),getBook(id).cover)}">`;
  const cite=([label,link])=>`<a class="original" target="_blank" rel="noopener noreferrer" href="${esc(link)}">${esc(label)} ↗</a>`;
  const gateway=(id,n,ctx)=>`<div class="gateway">${art(id)}<div><small>${pages[getBook(id).page]} ・ 第 ${n} 章</small><strong>${esc(STORY_CHAPTERS[id].zh[n-1][0])}</strong></div>${read(id,n,ctx)}</div>`;
  // 僅合併書目名稱。譯本、章節和資料機構一律保留原標題及連結。
  function workName(label,previous=''){
    const found=label.match(/[《『]([^》』]+)[》』]/)?.[1];
    if(found)return found.replace(/^(中部|相應部|長部) [\d.]+$/,'$1').replace(/^楊家府$/,'楊家府世代忠勇通俗演義');
    if(previous&&/^(同書|初篇|森林篇|第[一二三四五六七八九十百零〇\d]+[歌節葉卷章])/.test(label))return previous;
    if(/Lovecraft|洛夫克拉夫特/.test(label))return '洛夫克拉夫特作品';
    if(/Kwaidan|小泉八雲/.test(label))return '怪談';
    if(/Yeshe|霍嶺大戰|降邊嘉措/.test(label))return '格薩爾王傳';
    return label.split(/[・·，]/)[0].trim();
  }
  // 同一篇可能出現在多組異本裡。優先顯示剛讀過的那一章，保留另一側的版本位置。
  function editionsFor(id,chapter){
    return variants.filter(v=>v[2].includes(id)).map(([pair,title,ids,,rows])=>{
      const side=ids.indexOf(id),row=rows.findIndex(r=>r[side+3]===chapter);
      return {pair,title,exact:row>=0,link:href('versions',{pair,side,row:Math.max(0,row)})};
    }).sort((a,b)=>Number(b.exact)-Number(a.exact));
  }
  function parallel(id,chapter){
    const matches=editionsFor(id,chapter);
    if(!matches.length)return '';
    const link=({link,title,exact})=>`<a class="original" href="${link}">${exact?'本章對讀':'同篇對讀'}　${esc(title)} →</a>`;
    return link(matches[0])+(matches.length>1
      ?`<details class="moreEditions"><summary>另有 ${matches.length-1} 組對讀</summary>${matches.slice(1).map(link).join('')}</details>`:'');
  }
  const chapterLinks=(book,ctx,hit=()=>false)=>STORY_CHAPTERS[book.id].zh.map(([title],i)=>
    `<a href="${url(book.id,i+1,ctx)}" class="${hit(title)?'matched':''}"><span>${num(i+1)}</span>${esc(title)}</a>`).join('');
  function contents(book,ctx,terms){
    const chapters=STORY_CHAPTERS[book.id].zh;
    const hit=title=>terms.some(t=>t&&normalize(title).includes(t));
    const matches=terms.length&&chapters.some(([title])=>hit(title));
    if(!matches)return `<details class="folioIndex" data-defer="chapters"><summary>章節索引　${chapters.length}</summary></details>`;
    return `<details class="folioIndex" open><summary>章節索引　${chapters.length}</summary>
      ${chapterLinks(book,ctx,hit)}
    </details>`;
  }
  // 空白搜尋只需書目與排序。真正搜尋時才建立各篇的比對文字。
  function termsFor(r,name){
    return r.terms??=normalize([name,...r.refs.map(x=>x[0]),r.book.title,r.book.lead,pages[r.book.page],r.book.cast.flat(),
      ...STORY_CHAPTERS[r.book.id].zh.map(c=>c[0]),STORY_CHAPTERS[r.book.id].aliases||[]].join(' '));
  }
  let works;
  // 同一份文件內重用書目文字索引。換頁後延續進度，不從第一本重做。
  let group=0,row=0,warming=false;
  function warmLibrary(){
    if(warming||group===works?.length)return;
    const all=shelves();
    warming=true;
    function next(){
      const searching=$('sourceQuery')?.matches(':focus');
      const end=performance.now()+(searching?7:4);
      while(group<all.length&&performance.now()<end){
        const {name,rows}=all[group];
        termsFor(rows[row++],name);
        if(row===rows.length){group++;row=0;}
      }
      if(group<all.length)setTimeout(next,searching?0:10);
      else warming=false;
    }
    next();
  }
  function shelves(){
    if(works)return works;
    const groups=new Map();
    for(const book of books.values()){
      const rows=STORY_CHAPTERS[book.id].sources;
      let previous='';
      for(const entry of rows){
        const title=workName(entry[0],previous);
        previous=title;
        if(!groups.has(title))groups.set(title,new Map());
        const records=groups.get(title);
        if(!records.has(book.id))records.set(book.id,{book,refs:[]});
        records.get(book.id).refs.push(entry);
      }
    }
    works=Array.from(groups,([name,m])=>({name,rows:Array.from(m.values())}));
    return works.sort((a,b)=>b.rows.length-a.rows.length);
  }
  function library(root,q){
    const all=shelves(),pageSize=12;
    root.innerHTML=`<div class="stacks"><div class="archiveHead"><div><b>01　／　THE ARCHIVE</b><h1>原典圖書館</h1>
      <p>${all.length} 種書目與資料來源，收錄 ${books.size} 篇故事</p></div>
      <label>⌕ <input id="sourceQuery" type="search" aria-label="搜尋原典、出處、人物或故事" placeholder="哪本書、哪個人，或哪一章？" value="${esc(q.get('term')||'')}"></label></div>
      <div class="libraryGrid"><nav aria-label="原典和參考資料" id="spines"></nav><div id="openBook"></div></div></div>`;
    const search=$('sourceQuery');
    // 僅展開時才建立非命中章節和引文。鍵盤操作與滑鼠共用原生 details。
    let visibleRows,context;
    const expand=details=>{
      if(!details?.dataset.defer)return;
      const item=visibleRows[Number(details.closest('.folioRow').dataset.row)];
      const links=details.dataset.defer==='refs'?item.refs.map(cite).join(''):
        chapterLinks(item.book,context);
      delete details.dataset.defer;
      details.insertAdjacentHTML('beforeend',links);
    };
    const openBook=$('openBook');
    openBook.addEventListener('click',e=>expand(e.target.closest('summary')?.parentElement));
    openBook.addEventListener('toggle',e=>{if(e.target.open)expand(e.target);},true);
    function filter(typing=false){
      const terms=search.value.trim()?search.value.trim().split(/\s+/).map(normalize):[];
      const results=search.value.trim()?all.map(({name,rows})=>({name,rows:rows.filter(r=>terms.every(t=>termsFor(r,name).includes(t)))})).filter(g=>g.rows.length):all;
      const chosen=results.find(w=>w.name===q.get('work'))||results[0];
      const args=search.value?{term:search.value}:{};
      const strip=$('spines'),body=$('openBook');
      // 每組保留捲動所需的尺寸，瀏覽器可略過遠處書脊的字形與裝飾排版。
      const chunks=[];
      for(let start=0;start<results.length;start+=8){
        const group=results.slice(start,start+8);
        const size=group.map(({name})=>'min(88cqi,'+(94+15*name.length)+'px)').join(' + ');
        const items=group.map(({name,rows},offset)=>{
          const i=start+offset;
          return `<a href="${href('sources',{...args,work:name})}"${now(chosen.name===name)} data-order="${num(i+1)}" data-count="${rows.length}" aria-label="${esc(name)}，${rows.length} 篇" style="--stripe:${i*47%145+152};--spine-width:${94+15*name.length}px">${esc(name)}</a>`;
        }).join('');
        chunks.push(`<div class="spineGroup" style="--block:${group.length*58-6}px;--inline:calc(${size} + ${(group.length-1)*6}px)">${items}</div>`);
      }
      strip.innerHTML=chunks.join('');
      if(!chosen){body.innerHTML='<p role="status">沒有符合的書目，請試試其他書名或人物。</p>';return;}
      const {name,rows}=chosen;
      const total=Math.ceil(rows.length/pageSize);
      const page=typing?1:Math.min(total,Math.max(1,parseInt(q.get('part'),10)||1));
      const pagesTo=i=>href('sources',{...args,work:name,part:i});
      const ctx=new URLSearchParams({view:'sources',...args,work:name,part:page});
      context=ctx;
      visibleRows=rows.slice((page-1)*pageSize,page*pageSize);
      body.innerHTML=`<div class="frontispiece"><small>卷宗　${num(results.indexOf(chosen)+1)}　／　${results.length}</small>
        <h2>${esc(name)}</h2><p role="status">${rows.length} 篇故事　·　${rows.reduce((n,r)=>n+r.refs.length,0)} 筆引文出處</p><em aria-hidden="true">${esc(name[0])}</em></div>
        ${visibleRows.map(({book,refs},i)=>`<div class="folioRow" data-row="${i}">
          <span>${num((page-1)*pageSize+i+1)}</span><div><a href="${url(book.id,1,ctx)}">${esc(book.title)}</a>
          <small>${pages[book.page]}　·　${esc(book.cast.slice(0,3).map(c=>c[1]).join('、'))}</small>
          ${contents(book,ctx,terms)}
          <details data-defer="refs"><summary>核對出處　${refs.length}</summary></details></div></div>`).join('')}
        ${total>1?`<nav class="folioPages">${page>1?'<a href="'+pagesTo(page-1)+'">← 上頁</a>':''} ${page} / ${total} ${page<total?'<a href="'+pagesTo(page+1)+'">下頁 →</a>':''}</nav>`:''}`;
    }
    search.oninput=()=>filter(true);
    filter();
    setTimeout(warmLibrary,40);
  }
  const indexOf=(value,length)=>Math.max(0,Math.min(length-1,parseInt(value,10)||0));
  function focusStep(root,q,count,draw){
    const markers=root.querySelectorAll('[data-stop]');
    const go=(index,move)=>{
      q.set('at',index);
      if(move)updateDiscovery(q);
      markers.forEach(el=>el.setAttribute('aria-current',String(+el.dataset.stop===index)));
      root.querySelectorAll('[data-shift]').forEach(el=>{
        el.disabled=index+(+el.dataset.shift)<0||index+(+el.dataset.shift)>=count;
        el.onclick=()=>go(index+(+el.dataset.shift),true);
      });
      const pager=root.querySelector('.turn output');
      pager.value=num(index+1)+' / '+num(count);
      draw(index);
      // 初次定位由 enableReadingRails 統一處理，避免先量測尚未包裝的版面。
      if(!move)return;
      const list=root.querySelector('.chronRail,.relicTrail,.ports');
      const point=list.querySelector('[aria-current=true]');
      const behavior=move&&!motion.matches?'smooth':'instant';
      if(list.scrollWidth>list.clientWidth)list.scrollTo({left:point.offsetLeft+(point.offsetWidth-list.clientWidth)/2,behavior});
      if(list.scrollHeight>list.clientHeight)list.scrollTo({top:point.offsetTop+(point.offsetHeight-list.clientHeight)/2,behavior});
      if(move)arrive(root.querySelector('.caption'),5);
    };
    markers.forEach(el=>el.onclick=()=>go(+el.dataset.stop,true));
    go(indexOf(q.get('at'),count),false);
  }
  const turn='<div class="turn"><button data-shift="-1" aria-label="上一站">←</button><output></output><button data-shift="1" aria-label="下一站">→</button></div>';
  const led=(k,title,desc)=>`<div class="disHead"><div><b>${k}</b><h1>${title}</h1></div><p>${desc}</p></div>`;
  function modeTabs(q,dates){
    const base=new URLSearchParams(q);
    base.delete('year');
    base.set('view','timeline');
    const years=new URLSearchParams(base);
    years.set('year',q.get('year')||778);
    return `<nav class="chronMode" aria-label="時間軸模式">
      <a href="${href('timeline',Object.fromEntries(base))}"${now(!dates)}>故事順序</a>
      <a href="${href('timeline',Object.fromEntries(years))}"${now(dates)}>同年看世界</a></nav>`;
  }
  const yearText=y=>y<0?'前'+(-y):String(y);
  const datedStories=eraWindows.flatMap(w=>w.anchors);
  function yearbook(root,q){
    const initial=Number(q.get('year'));
    const period=eraWindows.find(w=>Number.isInteger(initial)&&initial>=w.first&&initial<=w.last);
    const {first,last,regions,anchors,refs,note}=period||eraWindows.find(w=>w.first<=778&&w.last>=778);
    let year=period?initial:778;
    const pct=y=>100*(y-first)/(last-first);
    const labels=(start,end)=>yearText(start)+'–'+yearText(end);
    // Slice the period bands to the current window, including uncharted gaps.
    const lanes=regions.map(([place,list])=>{
      const starts=list.filter(([a])=>a>first&&a<=last).map(([a])=>a);
      const edges=[first,...starts,last+1];
      return [place,edges.slice(0,-1).map((a,i)=>[a,list.findLast(([x])=>x<=a)?.[1],edges[i+1]-1])];
    });
    const current=eraWindows.findIndex(w=>w.first===first);
    const periodLink=w=>{
      const params=new URLSearchParams(q);
      params.set('year',w.first===first?year:w.entry);
      return href('timeline',Object.fromEntries(params));
    };
    const stepPeriod=(d,label)=>{
      const target=eraWindows[current+d];
      const icon='<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      return target?`<a href="${periodLink(target)}" aria-label="${label}，${target.name}" title="${target.name}">${icon}</a>`:`<button aria-label="${label}" disabled>${icon}</button>`;
    };
    root.innerHTML=led('02　／　WORLD CHRONOLOGY','神話事件時間軸','選一年，看看同一片月光下，別處的人正在建造、書寫或傳唱什麼。')+modeTabs(q,true)+`
      <nav class="eraPicker" aria-label="切換年代">
        ${stepPeriod(-1,'上一時期')}
        <button class="eraCurrent" aria-haspopup="dialog" aria-controls="eraCatalog" aria-expanded="false">
          <span>${eraWindows[current].name}<small>${labels(first,last)}</small></span>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m5 9 7 7 7-7" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
        ${stepPeriod(1,'下一時期')}
      </nav>
      <dialog id="eraCatalog" aria-labelledby="eraTitle">
        <div class="eraHead"><h2 id="eraTitle">選擇時期</h2><button type="button" aria-label="關閉時期選單">×</button></div>
        <nav class="periods" aria-label="所有時期">${eraWindows.map(w=>
          `<a href="${periodLink(w)}"${now(w.first===first)}><span>${w.name}<small>${labels(w.first,w.last)}</small></span></a>`).join('')}</nav>
      </dialog>
      <nav class="eraStops" aria-label="選擇故事年份">${anchors.map(([y,,s])=>`<button data-year="${y}"><i>${yearText(y)}</i>${s}</button>`).join('')}</nav>
      <div class="almanac">
        <div class="eraSky">
          <svg aria-hidden="true" viewBox="0 0 540 148" preserveAspectRatio="xMaxYMax slice">
            <defs><linearGradient id="mist" x2="0" y2="1"><stop stop-color="#94bfff" stop-opacity=".5"/><stop offset="1" stop-color="#4776c6" stop-opacity=".05"/></linearGradient></defs>
            <circle cx="365" cy="83" r="56" fill="#d2f3ff"/><circle cx="365" cy="83" r="67" fill="none" stroke="#bcecff" opacity=".4"/>
            <path fill="url(#mist)" d="M0 147 71 122 138 101 178 111 229 74 282 92 325 65 346 81 364 76 398 94 452 42 540 80V148Z"/>
            <path fill="#335788" d="M55 148 213 109 261 116 322 94 379 111 412 89 435 90 498 60 540 83V148Z"/>
            <path fill="#192f54" d="M120 148 289 116 337 124 392 111 419 108 431 102 431 76 419 73 438 68 438 60 429 58 442 51 443 46 448 39 453 46 454 51 467 58 458 60 458 68 477 73 465 76 465 103 515 88 540 94V148Z"/>
            <path fill="#152644" d="M0 148 75 130 138 137 212 125 297 141 388 130 459 131 540 102V148Z"/>
            <path d="m303 46q7-2 11 3 0-6 7-7m-51 27q8-2 10 2 2-5 9-6" stroke="#b2ddff" fill="none"/>
          </svg>
          <div><div class="eraSign" role="group" aria-label="紀元"><button aria-pressed="${year<0}">公元前</button><button aria-pressed="${year>0}">公元</button></div><div class="eraDial">
          <button aria-label="前一年">−</button><input type="text" inputmode="numeric" aria-label="輸入年份" maxlength="5" size="5"><button aria-label="後一年">＋</button></div>
          <span>選紀元後輸入年份，或拖曳刻度</span></div>
        </div>
        <div class="eraGrid">
          <div class="eraAxis"><small>年代對照</small><div>
            <input aria-label="選擇年份" type="range" min="${first}" max="${last}" step="1">
            <span>${yearText(first)}</span><span>${yearText(Math.round((first+last)/2))}</span><span>${yearText(last)}</span></div></div>
          ${lanes.map(([place,list],i)=>`<div class="age age${i}">
            <div><small>${place}</small><strong></strong><span class="eraDates"></span></div>
            <div class="eraBand"><i class="yearPin" aria-hidden="true"></i>${list.map(([start,label,end])=>{
              const size=100*(end-start+1)/(last-first+1);
              if(!label)return `<span class="eraGap" style="width:${size}%" aria-hidden="true"></span>`;
              const title=label+' · '+labels(start,end);
              return `<button style="width:${size}%" data-year="${start}" title="${title}" aria-label="${title}">${size>19?label:''}</button>`;
            }).join('')}</div></div>`).join('')}
          <small class="eraNote">點色帶可跳到圖內首年。色帶只顯示這個時段內的年份，斜線處未收錄。古代分期為約數，交替年採新分期。</small>
        </div>
      </div>
      <section class="eraStory" aria-live="polite"></section>
      <details class="eraRefs"><summary>年代怎麼來的？　查看分期出處</summary>
        <p>公元前 ${-eraWindows[0].first} 年至公元 ${eraWindows.at(-1).last} 年，公元前 1 年後直接接公元 1 年。色帶用來並讀各地分期，跨時段的朝代會分段顯示。考古文化與政治王朝的界線未必同樣清楚，這裡只列每地的一條主線。故事標籤分辨傳說紀年、歷史背景、文獻與作者年代，世紀中點僅供定位。</p>
        <p>${note||(first===632?'法蘭克自 843 年起沿西支追蹤，鎌倉時代起點採 1185 年。':'夏按傳世年代列入。兩河流域選取不同時期的代表政權。日本古墳與飛鳥的分界有多種取法，這裡取 552 年。')}</p>
        ${refs.map(cite).join(' ')}</details>`;
    const dial=root.querySelector('.eraDial input'),slider=root.querySelector('.eraAxis input');
    const [prev,next]=root.querySelectorAll('.eraDial button');
    const panel=root.querySelector('.eraStory'),stops=root.querySelector('.eraStops');
    const grid=root.querySelector('.eraGrid'),active=root.querySelector('.periods a[aria-current]');
    const picker=root.querySelector('#eraCatalog'),opener=root.querySelector('.eraCurrent');
    opener.onclick=()=>{
      opener.setAttribute('aria-expanded','true');
      picker.showModal();
      active.focus({preventScroll:true});
      active.scrollIntoView({block:'nearest'});
    };
    picker.onclose=()=>{
      if(!picker.open&&opener.isConnected)opener.setAttribute('aria-expanded','false');
    };
    picker.onclick=e=>{
      if(e.target===picker){
        const r=picker.getBoundingClientRect();
        if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)return;
      }else if(!e.target.closest('a,button'))return;
      picker.close();
      opener.focus({preventScroll:true});
    };
    const moveFocus=e=>{
      if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)
        requestAnimationFrame(()=>root.querySelector('.eraCurrent')?.focus({preventScroll:true}));
    };
    picker.addEventListener('click',moveFocus);
    root.querySelector('.eraPicker').addEventListener('click',moveFocus);
    picker.onkeydown=e=>{
      const keys={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Home:-Infinity,End:Infinity};
      if(!Object.hasOwn(keys,e.key))return;
      e.preventDefault();
      const links=[...picker.querySelectorAll('a')],i=links.indexOf(e.target);
      links[Math.max(0,Math.min(links.length-1,i+keys[e.key]))].focus();
    };
    const rows=Array.from(grid.querySelectorAll('.age'),row=>({
      label:row.querySelector('strong'),dates:row.querySelector('.eraDates'),pin:row.querySelector('.yearPin'),bands:row.querySelectorAll('.eraBand > :not(i)'),index:-1
    }));
    let lastStop;
    function draw(y,save=true,dragging=false){
      const target=Math.max(eraWindows[0].first,Math.min(eraWindows.at(-1).last,y));
      if(target<first||target>last){
        const params=new URLSearchParams(q);
        params.set('year',target);
        const focus=document.activeElement;
        updateDiscovery(params);
        yearbook(root,params);
        enableReadingRails(root);
        if(focus===dial)root.querySelector('.eraDial input').focus({preventScroll:true});
        if(focus===prev||focus===next)root.querySelectorAll('.eraDial button')[+(focus===next)].focus({preventScroll:true});
        return;
      }
      year=target;
      dial.value=Math.abs(year);
      if(!dragging)slider.value=year;
      slider.setAttribute('aria-valuetext',(year<0?'公元前':'公元')+Math.abs(year)+' 年');
      const atStart=year===eraWindows[0].first,atEnd=year===eraWindows.at(-1).last;
      if(prev.disabled!==atStart)prev.disabled=atStart;
      if(next.disabled!==atEnd)next.disabled=atEnd;
      const position='translateX('+pct(year)+'%)';
      rows.forEach((row,i)=>{
        const list=lanes[i][1],index=list.findLastIndex(([a])=>a<=year);
        row.pin.style.transform=position;
        if(index===row.index)return;
        const [a,label,b]=list[index];
        row.label.textContent=label||'未收錄';
        row.dates.textContent=labels(a,b);
        row.bands[row.index]?.removeAttribute('aria-current');
        row.bands[index].setAttribute('aria-current','true');
        row.index=index;
      });
      // 拖曳時即時顯示年份與朝代，放開或鍵盤確認時才切換原典卡片與網址。
      if(dragging)return;
      const ctx=new URLSearchParams(q);
      ctx.set('year',year);
      if(save)active.href='stories.html?'+ctx;
      const el=stops.querySelector('[data-year="'+year+'"]');
      if(lastStop!==el){
        lastStop?.removeAttribute('aria-current');
        el?.setAttribute('aria-current','true');
        lastStop=el;
        // 初次定位交由橫列的 ResizeObserver，避免插入導讀和箭頭前先強制排版。
        if(save&&el&&stops.scrollWidth>stops.clientWidth){
          const item=el.getBoundingClientRect(),rail=stops.getBoundingClientRect();
          if(item.left<rail.left||item.right>rail.right)stops.scrollLeft+=item.left-rail.left+(item.width-rail.width)/2;
        }
      }
      if(save)updateDiscovery(ctx);
      const [date,kind,name,title,summary,id,n,label,link]=anchors.reduce((a,b)=>Math.abs(a[0]-year)<=Math.abs(b[0]-year)?a:b);
      if(panel.dataset.date!==String(date)){
        panel.dataset.date=date;
        panel.innerHTML=`<div><button data-year="${date}"></button><b>${kind} · ${name}</b>
          <h2>${title}</h2><p>${summary}</p>${cite([label,link])}</div>${gateway(id,n,ctx)}`;
      }
      const button=panel.querySelector('button');
      const caption=date===year?yearText(date)+' 年':'本期最近的故事　'+yearText(date)+' 年 ↗';
      if(button.textContent!==caption)button.textContent=caption;
      panel.querySelector('.visit').href='stories.html?'+new URLSearchParams({chapter:n,desk:ctx.toString()})+'#'+id;
    }
    root.querySelector('.almanac').onclick=panel.onclick=stops.onclick=e=>{
      const button=e.target.closest('[data-year]');
      if(button)draw(+button.dataset.year);
    };
    const step=d=>draw(year+d||d);
    prev.onclick=()=>step(-1);next.onclick=()=>step(1);
    root.querySelectorAll('.eraSign button').forEach((el,i)=>{
      el.onclick=()=>draw((i?1:-1)*Math.abs(year));
    });
    slider.oninput=()=>{
      if(root._arrival?.playState==='running')root._arrival.cancel();
      draw(+slider.value,false,true);
    };
    slider.onchange=()=>draw(+slider.value);
    dial.onfocus=()=>dial.select();
    dial.onchange=()=>draw(/^\d{1,5}$/.test(dial.value)&&+dial.value?Math.sign(year)*Number(dial.value):year);
    dial.onkeydown=e=>{
      if(e.key==='Enter')dial.blur();
      if(e.key==='Escape'){dial.value=Math.abs(year);dial.blur();}
      if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();step(e.key==='ArrowUp'?1:-1);}
    };
    draw(year,false);
  }
  function timeline(root,q){
    if(q.has('year'))return yearbook(root,q);
    const [k,name,editions]=chronicles.find(x=>x[0]===q.get('key'))||chronicles[0];
    const edition=indexOf(q.get('edition'),editions.length),[text,series]=editions[edition];
    const [title,...raw]=series.split('|'),events=raw.map(ev=>{
      const [id,n,label]=ev.split(/[. ]/);return [id,+n,label];
    });
    const fit=indexOf(q.get('scale')??1,3);
    const ctx=new URLSearchParams({view:'timeline',key:k,edition,scale:fit});
    root.innerHTML=led('02　／　CHRONOLOGY','神話事件時間軸','順著故事往前走，或挑一年，看看世界另一端。各站按情節排列。')+modeTabs(q,false)+
      tabsFor('timeline',chronicles,k)+`<div class="epochs">
        <div class="chronTop"><h2>${title}</h2><nav>${editions.map(([label],i)=>`<a href="${href('timeline',{key:k,edition:i,scale:fit})}"${now(edition===i)}>${label}</a>`).join('')}</nav></div>
        <div class="chronRail" tabindex="0" aria-label="事件順序"><div>${events.map(([id,n,t],i)=>`<button data-stop="${i}"><i>${num(i+1)}</i><span>${t}</span></button>`).join('')}</div></div>
        <div class="chronControls">${turn}<div><button id="shrink" aria-label="縮小時間軸">−</button><button id="grow" aria-label="放大時間軸">＋</button></div></div></div>
        <div class="caption timelineStory" aria-live="polite"></div>`;
    const scale=level=>{
      ctx.set('scale',level);
      const rail=root.querySelector('.chronRail');
      rail.style.setProperty('--span',[92,148,220][level]+'px');
      $('shrink').disabled=level===0;$('grow').disabled=level===2;
      const zoom=step=>{
        scale(level+step);
        updateDiscovery(ctx);
        // 沒有換站時，「閱讀本章」也要帶回剛調整的比例。
        const visit=root.querySelector('.caption .visit');
        const destination=new URL(visit.href);
        destination.searchParams.set('desk',ctx);
        visit.href=destination.href;
        const mark=rail.querySelector('[aria-current=true]');
        rail.scrollLeft=mark.offsetLeft+(mark.offsetWidth-rail.clientWidth)/2;};
      $('shrink').onclick=()=>zoom(-1);$('grow').onclick=()=>zoom(1);
    };
    scale(fit);ctx.set('at',q.get('at')||0);
    focusStep(root,ctx,events.length,i=>{
      const [id,n,t]=events[i],book=getBook(id);
      root.querySelector('.caption').innerHTML=`<div class="engraving" style="background-image:linear-gradient(0deg,#061121bb,transparent),url('${scene(book)}')">${art(id)}</div>
        <div><b>${name}　·　${text}</b><h2>${t}</h2><p>${esc(STORY_CHAPTERS[id].zh[n-1][1])}</p>
        ${read(id,n,ctx,'第 '+n+' 章　'+esc(STORY_CHAPTERS[id].zh[n-1][0]))}
        ${parallel(id,n)}</div>`;
    });
  }
  function relics(root,q){
    const [k,name,desc,outline,events]=treasures.find(x=>x[0]===q.get('key'))||treasures[0];
    const ctx=new URLSearchParams({view:'relics',key:k,at:q.get('at')||0});
    root.innerHTML=led('03　／　RELIQUARY','神器流轉史','一件寶物換了幾雙手？沿著線索，看它如何失落，又在誰手中重現。')+
      tabsFor('relics',treasures,k)+`<div class="showcase"><div class="vault"><div class="glass">
        <svg viewBox="0 0 220 220" aria-hidden="true" fill="none" stroke="currentColor">
        <circle stroke-dasharray="1 5.35" stroke-width="7" cx="110" cy="110" r="99"/><circle cx="110" cy="110" r="90"/>
        <path stroke-opacity=".45" d="M110 6 214 110 110 214 6 110Z M37 37H183V183H37Z"/>
        <path transform="translate(46 46)" d="${outline}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="#bca2ff47"/></svg></div>
        <h2>${name}</h2><p>${desc}</p></div>
        <div class="custody"><div class="relicTrail">${events.map((s,i)=>`<button data-stop="${i}"><i>${num(i+1)}</i>${s[2]}</button>`).join('')}</div>
        ${turn}<div class="caption" aria-live="polite"></div></div></div>`;
    focusStep(root,ctx,events.length,i=>{
      const [id,n,title,description]=events[i];
      root.querySelector('.caption').innerHTML=`<h2>${title}</h2><p>${description}</p>${gateway(id,n,ctx)}${parallel(id,n)}`;
    });
  }
  function world(root,q){
    const [k,name,subtitle,coast,stops]=voyages.find(x=>x[0]===q.get('key'))||voyages[0];
    const ctx=new URLSearchParams({view:'world',key:k,at:q.get('at')||0});
    const route=stops.map(([x,y])=>x+','+y).join(' ');
    const ridges=['pilgrim','lanka','zhou','troy','medianroad','witnesspath','shangcourt','dawnroads'].includes(k)?'M25 196Q180 110 321 181T595 161M55 80l23-31 18 21 18-16 20 26M281 308l28-40 12 19 12-10 18 31':'M32 243q12-10 24 0t24 0 M340 40q12-10 24 0t24 0M277 337q12-10 24 0t24 0';
    root.innerHTML=led('04　／　CARTOGRAPHY','神話世界地圖','跟著旅人的腳步，一站一站讀下去。地圖依故事安排，位置僅供示意。')+
      tabsFor('world',voyages,k)+`<div class="expedition"><div><div class="sea">
        <svg viewBox="0 0 600 370" aria-hidden="true" fill="none">
          <defs><pattern id="gridSea" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" stroke="#a1dcff" opacity=".15"/></pattern>
          <pattern id="isohypse" width="25" height="16" patternUnits="userSpaceOnUse"><path d="M0 6Q6 0 12 6T25 6" stroke="#43dad6" opacity=".32"/></pattern></defs>
          <path d="${coast}" fill="#206271" stroke="#69daca" stroke-width="3" fill-rule="evenodd"/><path d="${coast}" fill="url(#isohypse)"/>
          <path fill="url(#gridSea)" d="M0 0H600V370H0Z"/><path d="${ridges}" stroke="#89e3de" stroke-width="2" opacity=".5"/>
          <g transform="translate(555 323)" stroke="#afe7ee" fill="#103b57"><circle r="24"/><path d="M0-32 5-5 32 0 5 5 0 32-5 5-32 0-5-5Z"/></g>
          <polyline points="${route}" stroke="#072038" stroke-width="7"/><polyline points="${route}" stroke="#a2dbeb" stroke-dasharray="6 6" stroke-width="2.2"/>
          <polyline id="progressPath" stroke="#8dfff4" stroke-width="4" stroke-linejoin="round"/>
        </svg>
        ${stops.map(([x,y,label],i)=>`<button title="${label}" aria-label="第 ${i+1} 站　${label}" data-stop="${i}" style="left:${x/6}%;top:${y/3.7}%">${i+1}</button>`).join('')}</div>
        <div class="ports">${stops.map((s,i)=>`<button data-stop="${i}">${num(i+1)}　${s[2]}</button>`).join('')}</div></div>
        <div class="voyageNotes"><b>${subtitle}</b>${turn}<div class="caption" aria-live="polite"></div></div></div>`;
    focusStep(root,ctx,stops.length,i=>{
      const [,,label,kind,id,n,paragraph=1]=stops[i];
      $('progressPath').setAttribute('points',stops.slice(0,i+1).map(([x,y])=>x+','+y).join(' '));
      root.querySelector('.caption').innerHTML=`<small>${name}　／　${kind}</small><h2>${label}</h2>
        <p>${esc(STORY_CHAPTERS[id].zh[n-1][paragraph])}</p>${gateway(id,n,ctx)}${parallel(id,n)}`;
    });
  }
  function shuffle(items){
    const result=[...items];
    for(let i=result.length-1;i>0;--i){
      const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  function quiz(root,q){
    const modes=['綜合',...new Set(questions.map(x=>x[0]))];
    const mode=modes.includes(q.get('mode'))?q.get('mode'):modes[0];
    const ctx=new URLSearchParams({view:'quiz',mode});
    const key='questions-v1:'+mode;
    const pool=questions.map((item,i)=>i).filter(i=>mode==='綜合'||mode===questions[i][0]);
    let round;
    try{
      const r=JSON.parse(get(key));
      if(r&&r.list.length===5&&new Set(r.list).size===5&&r.list.every(i=>pool.includes(i))&&
        Number.isInteger(r.current)&&r.current>=0&&r.current<=5&&Array.isArray(r.answers)&&
        [r.current,r.current+1].includes(r.answers.length)&&r.answers.length<=5&&r.answers.every(i=>[0,1,2,3].includes(i))&&
        r.order.length===5&&r.order.every(a=>Array.isArray(a)&&a.length===4&&[...a].sort().join('')==='0123'))round=r;
    }catch{}
    root.innerHTML=led('05　／　QUIZ','神話知識挑戰','讀過的故事，還記得多少？每回五題，翻回原章找線索也能接著答。')+
      `<nav class="pickerRail" aria-label="題型">${modes.map(m=>`<a href="${href('quiz',{mode:m})}"${now(m===mode)}>${m}</a>`).join('')}</nav>
      <div id="trial" aria-live="polite"></div>`;
    const stage=$('trial');
    function start(list){
      round={list:shuffle(list).slice(0,5),current:0,answers:[],order:Array.from({length:5},()=>shuffle([0,1,2,3]))};
      draw();
    }
    function draw(focus=false){
      save(key,JSON.stringify(round));
      const {current:i,list,answers,order}=round;
      const score=answers.filter(v=>v===0).length;
      const gameover=i===list.length;
      const dial=`<div class="dial" style="--fill:${answers.length*20}%"><div><b>${gameover?'答對':'第 '+num(i+1)+' 題'}</b><strong>${gameover?score:answers.length} / 5</strong><small>${gameover?'本回成績':'已作答'}</small></div></div>`;
      const compare=(id,n,pair)=>{
        const target=editionsFor(id,n).find(v=>v.pair===pair);
        return target?`<a href="${target.link}">查看異本 ↗</a>`:'';
      };
      if(gameover){
        stage.innerHTML=dial+`<div class="testFrame"><h2>本回回顧</h2>${list.map((ix,j)=>{
          const [,id,n,title,options,why,pair]=questions[ix];
          return `<details class="review"><summary>${answers[j]?'✕':'✓'}　${title}</summary>
            <p>你的選擇　${options.split('|')[answers[j]]}</p><p>答案　${options.split('|')[0]}。 ${why}</p>${read(id,n,ctx,'重讀原章')} ${pair?compare(id,n,pair):''}</details>`;
        }).join('')}<div class="roundActions">
          <button id="newRound" class="advance">換一組題目 ↻</button>
          ${score<5?`<button id="retryMissed" class="advance">重練錯題（${5-score} 題）${score?'＋ 補足五題':''}</button>`:''}</div></div>`;
        if(score<5)$('retryMissed').onclick=()=>{
          const missed=list.filter((ix,j)=>answers[j]!==0);
          const fresh=shuffle(pool.filter(ix=>!list.includes(ix)));
          const spare=list.filter((ix,j)=>answers[j]===0);
          start([...missed,...fresh,...spare].slice(0,5));
        };
        $('newRound').onclick=()=>{
          const fresh=pool.filter(ix=>!list.includes(ix));
          start([...shuffle(fresh),...shuffle(list)].slice(0,5));
        };
      }else{
        const [group,id,n,title,choices,why,pair]=questions[list[i]],options=choices.split('|'),done=i<answers.length;
        stage.innerHTML=dial+`<div class="testFrame"><b>${group}　·　${score} 題答對</b><h2>${title}</h2>
          <div class="answers">${order[i].map((v,j)=>`<button data-answer="${v}" ${done?'disabled':''} class="${done?(v===0?'right':v===answers[i]?'wrong':''):''}"><i>${'ABCD'[j]}</i>${options[v]}${done?(v===0?' ✓':v===answers[i]?' ✕':''):''}</button>`).join('')}</div>
          ${done?`<div class="verdict"><strong>${answers[i]?'答案是「'+options[0]+'」':'答對了'}</strong><p>${why}</p>
          ${read(id,n,ctx,'看故事出處')} ${pair?compare(id,n,pair):''}
          <button class="advance" id="nextQuestion">${i===4?'看本回成績':'下一題'} →</button></div>`:''}</div>`;
        if(done)$('nextQuestion').onclick=()=>{++round.current;draw(true);};
        else stage.querySelectorAll('[data-answer]').forEach(el=>el.onclick=()=>{
          if(round.answers.length!==i)return;
          answers.push(+el.dataset.answer);draw();$('nextQuestion').focus({preventScroll:true});
        });
      }
      if(focus){stage.querySelector('h2').tabIndex=-1;stage.querySelector('h2').focus({preventScroll:true});}
      arrive(stage.querySelector('.verdict')||stage.querySelector('.testFrame'),6);
    }
    if(round)draw();else start(pool);
  }
  const renderers={sources:library,timeline,relics,world,quiz};
  function related(q,id){
    const links=[],chapter=Number(q.get('chapter'));
    // 保留原工具的回站位置。從別的入口來時，優先對到同篇同章。
    function bestStop(stops,idAt,nAt){
      const exact=stops.findIndex(s=>s[idAt]===id&&s[nAt]===chapter);
      return exact<0?stops.findIndex(s=>s[idAt]===id):exact;
    }
    const back=new URLSearchParams(q.get('desk')||'');
    const from=tabs.find(t=>t[0]===back.get('view'));
    if(from)links.push(`<a href="stories.html?${esc(back)}">↩ ${tr(from[1],from[2])}</a>`);
    if(from?.[0]!=='sources'){
      const title=workName(STORY_CHAPTERS[id].sources[0][0]);
      links.push(`<a href="${href('sources',{work:title,term:getBook(id).title})}">${tr('原典圖書館','原典図書館')} · ${esc(title)}</a>`);
    }
    for(const [view,rows] of [['relics',treasures],['world',voyages]]){
      if(from?.[0]===view)continue;
      for(const row of rows){
        const at=view==='world'?bestStop(row[4],4,5):bestStop(row[4],0,1);
        if(at>=0)links.push(`<a href="${href(view,{key:row[0],at})}">${view==='world'?tr('地圖','地図'):tr('神器','神器')} · ${row[1]}</a>`);
      }
    }
    const previousYear=from?.[0]==='timeline'?Number(back.get('year')):null;
    for(const [year,,,,,book] of datedStories){
      if(book===id&&year!==previousYear)links.push(`<a href="${href('timeline',{year})}">同年看世界 · ${yearText(year)} 年</a>`);
    }
    if(from?.[0]!=='timeline')for(const [key,name,editions] of chronicles){
      let match;
      for(const [edition,[,series]] of editions.entries()){
        if(!series.includes('|'+id+'.'))continue;
        const stops=series.split('|').slice(1).map(e=>{const [book,n]=e.split(/[. ]/);return [book,+n];});
        const at=bestStop(stops,0,1);
        if(at<0)continue;
        const exact=stops[at][1]===chapter;
        if(!match||exact)match={key,edition,at};
        if(exact)break;
      }
      if(match)links.push(`<a href="${href('timeline',match)}">${tr('時間軸','年表')} · ${name}</a>`);
    }
    return links;
  }
  return {tabs,renderers,related,shelves,warmLibrary};
})();
