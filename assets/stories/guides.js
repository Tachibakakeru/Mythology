'use strict';
// 導讀只接管 stories.html 的站內路由。系譜索引由需要它的頁面共用。
const guides=(()=>{
  const tabs=[
    ['routes','閱讀路線','読書の道','M5 20C5 10 20 17 20 9S6 7 5 4M2 4a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 20h6'],
    ['versions','異本對讀','異本比較','M12 6Q7 2 2 4v15q6-2 10 1 4-3 10-1V4q-5-2-10 2v14'],
    ['paths','人物關係','人物相関','M5 10a3 3 0 1 0 0-6 3 3 0 1 0 0 6M19 11a3 3 0 1 0 0-6 3 3 0 1 0 0 6M12 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6M6 10l4 6m4 0 4-5M8 7h8'],
    ['themes','主題導讀','テーマ別','M12 2 22 12 12 22 2 12ZM8 16l3-5 5-3-3 5Z'],
    ['study','個人書房','書斎','M3 4h5v16H3zM8 6h5v14H8zM14 5l4-1 4 15-4 1z'],
    ...discovery.tabs
  ];
  const books=new Map(STORY_CATALOG.map(s=>[s.id,s]));
  const by=id=>books.get(id);
  const section=(id,n)=>STORY_CHAPTERS[id]?.zh[n-1];
  const params=()=>new URLSearchParams(location.search);
  const link=(view,vars={},id='')=>{
    const query=new URLSearchParams(view?{view,...vars}:vars).toString();
    return 'stories.html'+(query?'?'+esc(query):'')+(id?'#'+id:'');
  };
  const thumb=(id,lazy=false)=>`<img ${lazy?'loading="lazy" ':''}src="${portrait(by(id),by(id).cover)}" alt="" decoding="async">`;
  const source=id=>STORY_CHAPTERS[id].sources.map(([name,href])=>`<a target="_blank" rel="noopener noreferrer" href="${esc(href)}">${esc(name)} ↗</a>`).join(' ');
  const bookmark=(key,label='')=>`<button data-keep="${esc(key)}" data-ja="${ja}" data-what="${label}"></button>`;
  const routeFor=key=>itineraries.find(r=>r.key===key);
  const tourFor=key=>trails.find(t=>t[0]===key);
  const resume=([route,id,n])=>link('',{...(route?{route}:{}),chapter:n},id);
  const valid=([r,id,n])=>books.has(id)&&(!r||routeFor(r)?.ids.includes(id)||tourFor(r)?.[3].some(s=>s[0]===id))&&section(id,n);
  const saved=r=>readingRoom.data.progress.find(x=>x[0]===r&&valid(x));
  const anchor=(href,text)=>`<a href="${href}">${esc(text)}</a>`;
  const atlas=(index,vars)=>'index.html?'+esc(new URLSearchParams({comparison:index,...vars}));
  let epoch=0,pending,active='',root;
  function network(){
    if(window.readingNetwork)return Promise.resolve(window.readingNetwork);
    return pending||=new Promise((resolve,reject)=>{
      const el=document.createElement('script');
      el.src='assets/stories/network.js?v=130';
      el.onload=()=>resolve(window.readingNetwork);
      el.onerror=()=>{pending=null;el.remove();reject(Error('network'));};
      document.head.append(el);
    });
  }
  function titleBlock(kicker,title,line){
    return `<div class="guide-title"><b>${kicker}</b><h1>${title}</h1><p>${line}</p></div>`;
  }
  function routes(q){
    const r=routeFor(q.get('route'))||itineraries[0],last=saved(r.key);
    const id=r.ids[0];
    let index=0;
    root.innerHTML=`<div class="map-head" style="--scene:url('${new URL(scene(by(id)),document.baseURI).href}')">
      ${titleBlock('閱讀路線　／　'+r.ids.length+' 篇',r.name,r.lead)}
      <a class="call" href="${last?resume(last):link('',{route:r.key},id)}">${last?'續讀第 '+(r.ids.indexOf(last[1])+1)+' 篇 · 第 '+last[2]+' 章':'從第一篇開始'} →</a>
      <svg viewBox="0 0 520 110" aria-hidden="true"><path d="M2 105 Q70 10 175 65T333 74Q411 8 511 26"/><circle cx="511" cy="26" r="5"/></svg></div>
      ${guideMenu('routes',itineraries.map(o=>[o.key,o.name,o.ids]),r.key)}
      <div class="map-body">
      <div class="stops">${r.groups.map(([name,ids])=>`<details ${ids.includes(last?.[1]||id)?'open':''}>
        <summary>${name}<small>${ids.length} 篇</small></summary>
        ${ids.map(x=>`<a href="${link('',{route:r.key},x)}" aria-current="${last?.[1]===x}"><i>${number(++index)}</i><span>${by(x).title}<small>${STORY_CHAPTERS[x].sources.map(s=>s[0]).join('、')}</small></span></a>`).join('')}
      </details>`).join('')}</div></div>`;
  }
  // 選單只在需要時展開，網址保留所選題目，窄螢幕也能直接前後切換。
  let menuData;
  function guideMenu(view,items,selected){
    const [name,unit,field='key']={
      themes:['主題','條','route'],versions:['異本','組','pair'],routes:['路線','條','route'],
      timeline:['故事線','條'],relics:['神器','件'],world:['旅程','條'],quiz:['題型','種','mode']
    }[view];
    const index=items.findIndex(t=>t[0]===selected);
    const href=i=>link(view,{[field]:items[(i+items.length)%items.length][0]});
    const label=item=>view==='versions'?item[5]:item[1];
    function hint([key,,data,,stops]){
      switch(view){
        case 'versions':return [...new Set(data.map(id=>pages[by(id).page]))].join(' × ');
        case 'routes':return data.length+' 篇'+(saved(key)?' · 續讀中':'');
        case 'themes':return '四站選讀';
        case 'timeline':return data.length+' 條敘事線';
        case 'relics':case 'world':return stops.length+' 站';
        default:return '';
      }
    }
    // 只排當頁的選項。第一次輸入關鍵字時才建完整的搜尋資料。
    menuData={index,items,
      option(i){
        const v=items[i];
        return `<a href="${href(i)}" aria-current="${i===index}"><small>${number(i+1)}　${esc(hint(v))}</small>${esc(label(v))}</a>`;
      },
      words(v,i){
        const more=view==='themes'?[v[2],...v[3].map(([id])=>by(id).title)]:
          view==='routes'||view==='versions'?[v[1],...v[2].map(id=>by(id).title)]:
          view==='timeline'?v[2]:view==='world'||view==='relics'?[v[2],v[4].map(t=>t[2])]:[];
        return normalize([number(i+1),label(v),hint(v),...more].join('|'));
      }
    };
    return `<div class="guide-menu">
      <a href="${href(index-1)}" aria-label="上一${unit}${name}">‹</a>
      <details><summary><span>${name}目錄 · ${number(index+1)} / ${items.length}</span> ${esc(label(items[index]))}</summary>
        <div class="guide-search"><input type="search" autocomplete="off" placeholder="搜尋${name}…" aria-label="搜尋${name}"><output></output></div>
        <div class="guide-pages"><button type="button">上一頁</button><span></span><button type="button">下一頁</button></div>
        <nav aria-label="${name}目錄"></nav>
      </details>
      <a href="${href(index+1)}" aria-label="下一${unit}${name}">›</a>
    </div>`;
  }
  function bindMenu(menu){
    const fill=menuData,nav=menu.querySelector('nav'),input=menu.querySelector('input');
    const status=menu.querySelector('output'),summary=menu.querySelector('summary');
    const pager=menu.querySelector('.guide-pages'),[prev,next]=pager.querySelectorAll('button');
    const size=matchMedia('(max-width:560px)').matches?6:12;
    const all=fill.items.map((_,i)=>i);
    let words,results=all,start=Math.floor(fill.index/size)*size;
    function paint(){
      nav.innerHTML=results.slice(start,start+size).map(fill.option).join('');
      nav.scrollTop=0;
      status.textContent=results.length?results.length+' 項':'查無結果';
      pager.hidden=results.length<=size;
      pager.querySelector('span').textContent=(start/size+1)+' / '+Math.ceil(results.length/size);
      prev.disabled=start===0;
      next.disabled=start+size>=results.length;
    }
    prev.onclick=()=>{start-=size;paint();};
    next.onclick=()=>{start+=size;paint();};
    summary.addEventListener('click',paint,{once:true});
    menu.ontoggle=()=>{
      if(!menu.open)return;
      if(!status.textContent)paint();
      const current=nav.querySelector('[aria-current=true]');
      if(current)nav.scrollTop+=current.getBoundingClientRect().top-nav.getBoundingClientRect().top-(nav.clientHeight-current.offsetHeight)/2;
    };
    input.oninput=()=>{
      const query=normalize(input.value);
      if(query)words||=fill.items.map(fill.words);
      results=query?all.filter(i=>words[i].includes(query)):all;
      start=0;
      paint();
    };
    menu.onkeydown=e=>{
      if(e.isComposing||!menu.open)return;
      if(e.key==='Escape'){
        e.preventDefault();
        menu.open=false;
        summary.focus();
      }else if(e.target===input&&e.key==='Enter'){
        e.preventDefault();
        nav.firstElementChild?.click();
      }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();
        const shown=Array.from(nav.children),i=shown.indexOf(e.target);
        (e.key==='ArrowDown'?shown[i+1]:i<0?shown.at(-1):shown[i-1]||input)?.focus();
      }
    };
    nav.onclick=e=>{if(e.target.closest('a'))menu.open=false;};
  }
  // 等外部按鈕收到點擊才收合，避免觸控放開前版面先往上移。
  document.addEventListener('click',e=>{
    const menu=root?.querySelector('.guide-menu details[open]');
    if(menu&&!menu.contains(e.target))menu.open=false;
  });
  function versions(q){
    const [pair,question,ids,labels,rows]=variants.find(v=>v[0]===q.get('pair'))||variants[0];
    const side=Number(q.get('side')==='1'),row=Number(q.get('row')||0);
    const realm=[...new Set(ids.map(id=>pages[by(id).page]))].join(' × ');
    root.innerHTML=`${guideMenu('versions',variants,pair)}<div class="duet" style="--scene:url('${new URL(scene(by(ids[0])),document.baseURI).href}')">
      ${titleBlock('異本對讀　／　'+realm,question,'同一個轉折，兩部書怎麼說？展開段落並排讀，也可以回到各自的章節。')}
      </div>
      <div class="diptych" data-side="${side}"><div class="players">${ids.map((id,i)=>`<button aria-pressed="${side===i}" data-player="${i}">${thumb(id)}${labels[i]}</button>`).join('')}</div>
      ${rows.map(([field,a,b,m,n],j)=>`<details ${j===row?'open':''}><summary>${number(j+1)}　${field}</summary><div>${ids.map((id,i)=>`<div class="take"><b>${labels[i]}</b><p>${[a,b][i]}</p>${anchor(link('',{pair,side:i,row:j,chapter:[m,n][i]},id),'讀第 '+[m,n][i]+' 章 →')}</div>`).join('')}</div></details>`).join('')}
      <div class="sources">${ids.map(id=>`<div>${source(id)}</div>`).join('')}</div></div>`;
    const panel=root.querySelector('.diptych');
    panel.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
      panel.dataset.side=i;
      panel.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
      panel.querySelectorAll('details[open] .take').forEach(t=>arrive(t,4));
    });
  }
  function themes(q){
    const [route,name,prompt,stops]=tourFor(q.get('route'))||trails[0];
    const index=stops.findIndex(x=>x[0]===q.get('stop')),n=index<0?0:index;
    const [id,ask,difference]=stops[n],s=by(id);
    root.innerHTML=`${guideMenu('themes',trails,route)}
      <div class="vista" style="--scene:url('${new URL(scene(s),document.baseURI).href}')">
      <div class="compass" style="--bearing:${45+n*90}deg"><i>${number(n+1)}</i> / ${stops.length}</div>
      <h1>${name}</h1><p>${prompt}</p></div>
      <nav class="stations" aria-label="導讀站點">${stops.map(([x],i)=>`<a href="${link('themes',{route,stop:x})}" aria-current="${id===x}">${thumb(x)}<span>${number(i+1)}　${pages[by(x).page]}</span></a>`).join('')}</nav>
      <div class="question"><h2>${ask}</h2><p>${s.title}</p>
      <a class="call" href="${link('',{route},id)}">讀這一篇 →</a>
      <details><summary>讀後再看 · 這一站有何不同？</summary><p>${difference}</p>${source(id)}</details>
      <div id="related"></div></div>`;
    // 同一篇可在不同路線對照不同伙伴，舊路線保留原來的連結。
    const [i,title]=companionReadings[stops[n][3]||id];
    $('related').innerHTML='<h3>延伸對讀 · 神話交匯</h3>'+anchor(atlas(i,{route,stop:id}),title+' ↗');
  }
  let adjacency,terms;
  // 沿系譜雙向查找，顯示時保留原邊的方向。只回溯最短層，最多三條。
  function shortest(data,a,b){
    if(!adjacency){
      adjacency=data.nodes.map(()=>[]);
      for(const [u,v,label] of data.edges){
        adjacency[u].push([v,label,1]);
        adjacency[v].push([u,label,-1]);
      }
    }
    const dist=new Map([[a,0]]),parents=new Map(),queue=[a],paths=[];
    for(let i=0;i<queue.length;i++){
      const u=queue[i],depth=dist.get(u)+1;
      if(depth>4||depth>dist.get(b))break;
      for(const [v,label,dir] of adjacency[u]){
        if(!dist.has(v)){dist.set(v,depth);queue.push(v);parents.set(v,[]);}
        if(dist.get(v)===depth&&!parents.get(v).some(e=>e[0]===u&&e[1]===label))parents.get(v).push([u,label,dir]);
      }
    }
    function trace(v,tail){
      if(v===a)paths.push(tail);
      else for(const [u,label,dir] of parents.get(v)||[]){
        if(paths.length>=3)break;
        trace(u,[[v,label,dir],...tail]);
      }
    }
    trace(b,[]);
    return paths;
  }
  function paths(q,data){
    const {nodes,echoes}=data;
    const pair=['a','b'].map((k,i)=>nodes.findIndex(x=>x[0]===(q.get(k)||(!q.has('a')?['china:bailongma_xiyou','china:bajie_xiyou'][i]:''))));
    const [a,b]=pair,keys=pair.map(i=>nodes[i]?.[0]||'');
    const vars={a:keys[0],b:keys[1]};
    const go=(a,b)=>link('paths',{a,b});
    const node=i=>anchor('index.html?'+esc(new URLSearchParams({...vars,savedNode:1,node:nodes[i][0]})),nodes[i][1]);
    // 圖像只取用現有故事人物的縮圖。沒有肖像時改用該體系的卷首紋樣。
    const emblem=key=>{
      if(!key)return '<i class="orbit" aria-hidden="true">＋</i>';
      const s=STORY_CATALOG.find(x=>storyHasNode(x,key));
      if(s)return `<img class="orbit" alt="" src="${portrait(s,key)}">`;
      const mark=bookMarks[key.split(':')[0]]?.[1]||'M4 16H44M24 4V28';
      return `<i class="orbit" aria-hidden="true"><svg viewBox="0 0 48 32"><path d="${mark}"/></svg></i>`;
    };
    const search=side=>`<div class="finder">${emblem(keys[side])}<label>${side?'乙方':'甲方'}<input type="search" autocomplete="off" data-side="${side}" placeholder="搜尋名稱、別名" value="${esc(nodes[pair[side]]?.[1]||'')}"></label>
      <div class="hits" hidden></div><span>${pages[keys[side].split(':')[0]]||'選擇一個節點'}</span></div>`;
    root.innerHTML=`<div class="sky">${titleBlock('雙人查詢','人物關係','他們在哪一段故事裡相遇？選兩位人物，也可以試試神獸與器物。')}
      <svg aria-hidden="true" viewBox="0 0 700 100"><path d="M12 78Q350 -48 688 78"/><circle cx="350" cy="15" r="4"/></svg>
      <div class="finders">${search(0)}<a class="swap" aria-label="互換" href="${go(keys[1],keys[0])}">⇄</a>${search(1)}</div></div>
      <div id="relation" aria-live="polite"></div>`;
    for(const input of root.querySelectorAll('input')){
      const list=input.parentNode.nextElementSibling,i=+input.dataset.side;
      const refresh=()=>{
        terms||=nodes.map(([key,name,aliases])=>[normalize(name),normalize(aliases+' '+(pages[key.split(':')[0]]||''))]);
        const word=normalize(input.value),hits=[[],[],[],[]];
        if(word)terms.forEach(([name,aliases],n)=>{
          const j=name===word?0:name.startsWith(word)?1:name.includes(word)?2:aliases.includes(word)?3:-1;
          if(j>=0&&hits[j].length<10)hits[j].push(n);
        });
        list.hidden=!word;
        list.innerHTML=hits.flat().slice(0,10).map(n=>{
          const [key,name]=nodes[n];
          return anchor(i?go(keys[0],key):go(key,keys[1]),name+' · '+(pages[key.split(':')[0]]||key.split(':')[0]));
        }).join('')||'找不到相符的節點';
      };
      input.oninput=refresh;
      input.onfocus=()=>input.select();
      input.closest('.finder').onfocusout=e=>{if(!e.currentTarget.contains(e.relatedTarget))list.hidden=true;};
      input.onkeydown=e=>{
        if(e.isComposing)return;
        if(e.key==='Escape')list.hidden=true;
        if(!list.hidden&&e.key==='Enter')list.firstElementChild?.click();
        if(!list.hidden&&e.key==='ArrowDown'){e.preventDefault();list.firstElementChild?.focus();}
      };
    }
    const result=$('relation');
    if(a<0||b<0||a===b){result.textContent='請選擇兩個不同的節點。';return;}
    const shared=STORY_CATALOG.filter(s=>keys.every(key=>storyHasNode(s,key)));
    const cross=echoes.flatMap(([title,l,r],i)=>l.includes(a)&&r.includes(b)||r.includes(a)&&l.includes(b)?[anchor(atlas(i,vars),title+' ↗')]:[]);
    const chains=shortest(data,a,b);
    result.innerHTML=`<h2>${node(a)}　×　${node(b)}</h2>
      <h3>同篇登場 · ${shared.length}</h3>
      ${shared.length?'<p>同篇收錄不一定有直接互動。</p>'+shared.map(s=>`<div class="joint">${anchor(link('',vars,s.id),s.title)}<div>${source(s.id)}</div></div>`).join(''):'目前沒有共同故事。'}
      <h3>系譜連線 · ${chains.length}</h3>${chains.length?'<p>箭頭依原圖方向，分支也可能代表分類或傳承。最多列出三條最短路徑。</p>':'四步之內查無系譜路徑。'}
      ${chains.map(chain=>`<div class="chain">${node(a)}${chain.map(([v,l,d])=>`<span>${d<0?'← ':''}${esc(l)}${d>0?' →':''}</span>${node(v)}`).join('')}</div>`).join('')}
      <h3>神話交匯 · ${cross.length}</h3>${cross.join('')||'目前沒有直接對讀。'}`;
  }
  function study(q,data){
    const local=readingRoom.data;
    const map=new Map(data.nodes.map(([k,name])=>[k,name]));
    const item=key=>{
      const [type,x,n]=key.split(':'),id=key.slice(5);
      if(type==='node'&&map.has(id))return ['節點',map.get(id),'index.html?savedNode=1&amp;node='+encodeURIComponent(id)];
      if(type==='echo'&&/^\d+$/.test(x)&&data.echoes[x]&&key==='echo:'+x)return ['交匯',data.echoes[x][0],atlas(x,{study:1})];
      if(type==='story'&&by(x)&&key==='story:'+x)return ['故事',by(x).title,link('',{},x)];
      if(type==='chapter'&&by(x)&&/^\d+$/.test(n)&&section(x,n)&&key==='chapter:'+x+':'+n)return ['書籤',by(x).title+' · '+section(x,n)[0],resume(['',x,n])];
    };
    let old=[];
    try{old=Object.entries(JSON.parse(localStorage.yokai_favorites||'{}')).filter(x=>x[1]&&map.has('yokai:'+x[0])).map(x=>'node:yokai:'+x[0]);}catch{}
    const again=()=>{study(q,data);readingRoom.sync();};
    const progress=local.progress.filter(valid);
    const row=(key,legacy=false)=>{
      const info=item(key);
      return `<div class="volume"><b>${info?.[0]||'失效'}</b>${info?anchor(info[2],info[1]):'已移除項目'}${legacy?'':bookmark(key)}</div>`;
    };
    root.innerHTML=`<div class="lamp">${titleBlock('私人書籤','個人書房',readingRoom.writable?'只保存在這個瀏覽器，清除網站資料前請先匯出。':'本機儲存無法使用，目前變更只保留到離開頁面。')}
      <svg class="manuscript" viewBox="0 0 244 132" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
        <path stroke="#729ecc" d="M14 113H233M177 95V40H195V95M180 48H192M196 95L200 26L218 28L214 94M201 38L217 40M198 83L214 85M220 94V51H231V94"/>
        <path d="M117 110Q70 94 26 106L22 62Q68 51 114 73Q142 47 183 48L185 98Q142 94 117 110ZM114 73L117 110M14 69L18 114Q77 104 117 118Q159 103 196 109L192 63M39 74Q76 70 99 82M40 85Q71 82 100 92M131 79Q144 66 170 65M131 89Q144 77 169 76"/>
        <path fill="currentColor" stroke="none" d="M77 95L90 98V126L83 118L76 124Z"/>
        <g class="spark"><path d="M83 9Q84 31 100 32Q83 34 83 51Q80 34 65 32Q81 30 83 9ZM129 16V32M121 24H137M48 37V49M42 43H54"/></g>
      </svg>
      <label><input id="track" type="checkbox" ${local.remember?'checked':''}> 記住閱讀位置</label></div>
      <div class="cabinet"><div><h2>我的收藏　${local.items.length}</h2>
      ${local.items.map(k=>row(k)).join('')||'<p>在故事、章節、系譜節點或交匯旁點 ☆，就能放進這裡。</p>'}
      ${old.length?'<h2>妖怪圖鑑收藏</h2><p>保留原有清單，請在圖鑑管理。</p>'+old.map(k=>row(k,true)).join(''):''}</div>
      <div><h2>上次讀到</h2>${progress.map(p=>`<a class="ribbon" href="${resume(p)}"><b>${routeFor(p[0])?.name||tourFor(p[0])?.[1]||pages[by(p[1]).page]} · 第 ${p[2]} 章</b>${by(p[1]).title}</a>`).join('')||'<p>尚無閱讀進度。</p>'}</div></div>
      <div class="desk"><button id="exportRoom">匯出書房</button><button id="loadRoom">匯入備份</button><input type="file" hidden id="upload" accept=".json,application/json">
      <button id="eraseProgress">清除進度</button><button id="eraseRoom">清空書房</button></div>
      <p>匯出與清除範圍只含本書房的收藏和閱讀位置，保留原有妖怪圖鑑清單。</p><div role="status" id="notice"></div>`;
    $('track').onchange=e=>{local.remember=e.target.checked;readingRoom.update();};
    $('exportRoom').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,items:local.items,progress:local.progress})],{type:'application/json'}));
      a.download='myth-library.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    };
    for(const key of ['eraseProgress','eraseRoom'])$(key).onclick=()=>{
      if(!confirm(key==='eraseRoom'?'清除本機所有書房收藏與閱讀位置？':'清除所有閱讀位置？'))return;
      if(key==='eraseRoom')local.items=[];
      local.progress=[];readingRoom.update();again();
    };
    $('loadRoom').onclick=()=>$('upload').click();
    $('upload').onchange=async e=>{
      const [file]=e.target.files,msg=$('notice');if(!file)return;
      e.target.value='';msg.replaceChildren();
      try{
        if(file.size>2000000)throw Error();
        const {version,items,progress}=JSON.parse(await file.text());
        if(version!==1||!Array.isArray(items)||!Array.isArray(progress)||
          !items.every(k=>typeof k==='string'&&k.length<500&&/^(node|story|chapter|echo):[\w:-]+$/.test(k))||
          !progress.every(p=>Array.isArray(p)&&p.length===3&&p.slice(0,2).every(x=>typeof x==='string'&&x.length<100)&&Number.isInteger(p[2])&&p[2]>0))throw Error();
        const keys=new Set(local.items),savedKeys=new Set(local.progress.map(p=>p[0]||'#'+p[1])),extra=[];
        let invalid=0,repeated=0;
        items.forEach(k=>{if(!item(k))invalid++;else if(keys.has(k))repeated++;else keys.add(k);});
        progress.forEach(p=>{
          const key=p[0]||'#'+p[1];
          if(!valid(p))invalid++;
          else if(savedKeys.has(key))repeated++;
          else{savedKeys.add(key);extra.push(p);}
        });
        const add=extra.slice(0,Math.max(0,100-local.progress.length));
        msg.textContent=`新增 ${keys.size-local.items.length} 筆收藏、${add.length} 筆進度。重複或衝突 ${repeated} 筆沿用本機，失效 ${invalid} 筆略過，超出進度上限 ${extra.length-add.length} 筆。`;
        const apply=document.createElement('button');apply.textContent='確認合併';
        apply.onclick=()=>{local.items=[...keys];local.progress.push(...add);readingRoom.update();again();};
        msg.append(apply);
      }catch{msg.textContent='無法辨識備份，請使用書房匯出的 JSON 檔。';}
    };
  }
  // 行動瀏覽器可能等到放開才套用 :active。取消手勢時立即復原，保留原生捲動。
  const explore=document.getElementById('explore');
  for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture']){
    explore.addEventListener(type,e=>{
      if(e.pointerType==='touch')e.target.closest('a')?.classList.toggle('touching',type==='pointerdown');
    },{passive:true});
  }
  function show(y){
    const q=params(),version=++epoch;
    const restoreScroll=y!==0||window.scrollY!==0;
    root=$('guide');
    active=!story&&tabs.some(t=>t[0]===q.get('view'))?q.get('view'):'';
    const menu=$('explore'),lang=ja?'ja':'zh';
    if(menu.dataset.locale!==lang){
      menu.dataset.locale=lang;
      menu.innerHTML=tabs.map(([key,label,jp,path])=>`<a data-view="${key}" aria-current="${active===key}" href="${link(key)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${tr(label,jp)}</a>`).join('');
    }else{
      for(const a of menu.children){
        const current=String(a.dataset.view===active);
        if(a.getAttribute('aria-current')!==current)a.setAttribute('aria-current',current);
      }
    }
    root.hidden=!active;
    root.replaceChildren();
    const page=active||story?.page||'catalog';
    if(document.body.dataset.page!==page)document.body.dataset.page=page;
    if(!active)return false;
    if(picker.open)picker.close();
    window.onresize=null;
    if(document.documentElement.lang!=='zh-Hant-TW')document.documentElement.lang='zh-Hant-TW';
    document.title=tabs.find(t=>t[0]===active)[1]+'｜神話星圖';
    $('reader').hidden=$('shelf').hidden=$('locale').hidden=true;
    $('reader').replaceChildren();
    $('library').hidden=false;
    $('library').textContent='故事目錄';
    $('home').href='index.html';
    $('home').textContent='← 神話星圖';
    const paint=data=>{
      if(version!==epoch)return;
      if(Object.hasOwn(discovery.renderers,active))discovery.renderers[active](root,q);
      else ({routes,versions,themes,paths,study})[active](q,data);
      const menuDetails=root.querySelector('.guide-menu details');
      if(menuDetails)bindMenu(menuDetails);
      readingRoom.sync();
      enableReadingRails(root);
      if(restoreScroll)scrollTo(0,y);
      arrive(root,7);
    };
    if(['paths','study'].includes(active)){
      root.textContent='正在整理書目與系譜…';
      network().then(paint).catch(err=>{
        if(version===epoch)root.textContent='系譜索引未能讀取，請重新整理頁面。';
        console.error(err);
      });
    }else paint();
    return true;
  }
  function decorate(){
    const q=params(),id=story.id;
    const route=itineraries.find(r=>r.ids.includes(id)),trail=trails.find(t=>t[0]===q.get('route')&&t[3].some(x=>x[0]===id));
    const pairs=variants.filter(x=>x[2].includes(id)),links=[bookmark('story:'+id,tr('故事','物語'))];
    links.push(...discovery.related(q,id));
    const close=reader.querySelector('.closing');
    let ids,key,back;
    if(trail){
      ids=trail[3].map(x=>x[0]);key=trail[0];back=link('themes',{route:key,stop:id});
      links.push(anchor(back,'↩ '+trail[1]+' · '+trail[3].find(x=>x[0]===id)[1]));
    }else if(route){
      const label=route.name+' · '+route.groups.find(g=>g[1].includes(id))[0];
      if(route.key===q.get('route')){
        ids=route.ids;key=route.key;back=link('routes',{route:key});
        links.push(anchor(back,'↩ '+label));
      }else links.push(anchor(link('',{route:route.key,...(from?{from}:{})},id),'依原作續讀 · '+label));
    }
    if(!trail)for(const [route,name,,stops] of trails){
      if(stops.some(([x])=>x===id))links.push(anchor(link('themes',{route,stop:id}),'主題導讀 · '+name));
    }
    for(const pair of pairs){
      const side=pair[2].indexOf(id),chapter=Number(q.get('chapter'));
      const match=pair[4].findIndex(r=>r[side+3]===chapter);
      const row=pair[0]===q.get('pair')?Number(q.get('row'))||0:Math.max(0,match);
      links.push(anchor(link('versions',{pair:pair[0],side,row}),'異本對讀 · '+pair[1]));
    }
    if(q.has('a')&&q.has('b'))links.push(anchor(link('paths',{a:q.get('a'),b:q.get('b')}),'↩ 人物關係'));
    for(const [index,stories] of Object.entries(STORY_COMPARISONS)){
      const side=stories.indexOf(id);
      if(side!==-1)links.push(anchor(atlas(index),'神話交匯 · '+by(stories[1-side]).title+' ↗'));
    }
    if(ids){
      const i=ids.indexOf(id);
      const step=(x,dir)=>anchor(link('',{route:key},x),dir+' '+by(x).title);
      close.innerHTML=(i?step(ids[i-1],'← 上一篇'):'')+anchor(back,(trail?'導讀':'路線')+'目次 · '+(i+1)+' / '+ids.length)+(i<ids.length-1?step(ids[i+1],'下一篇 →'):'');
    }
    if(links.length>5){
      // 從導讀、路線或其他工具進入時，讓返回入口留在收合區外。
      const more=links.splice(1).filter(a=>{
        if(a.includes('>↩ ')){links.push(a);return false;}
        return true;
      });
      if(links.length===1)links.push(more.shift());
      links.push(`<details class="entry-more"><summary>${tr('更多延伸閱讀','関連リンク')} · ${more.length}</summary><div>${more.join('')}</div></details>`);
    }
    reader.querySelector('.hero').insertAdjacentHTML('afterend','<nav class="entry-links">'+links.join('')+'</nav>');
    // 每篇的卷首印記也負責直接選章，正文可隨時用目錄跳讀。
    const [tint,mark]=bookMarks[story.page];
    reader.style.setProperty('--mark',tint);
    reader.querySelector('.hero b').insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" class="seal" viewBox="0 0 48 32"><path d="${mark}"/></svg>`);
    const drawer=document.createElement('details');
    drawer.className='chapter-menu';
    drawer.innerHTML='<summary>'+tr('本篇目次','目次')+'</summary><div></div>';
    const chapters=ja?STORY_CHAPTERS[id].ja:STORY_CHAPTERS[id].zh;
    const sections=reader.querySelectorAll('article section');
    chapters.forEach(([heading],i)=>{
      const btn=document.createElement('button');
      btn.textContent=number(i+1)+'　'+heading;
      btn.onclick=()=>{
        drawer.open=false;
        sections[i].scrollIntoView({behavior:motion.matches?'instant':'smooth'});
      };
      drawer.lastElementChild.append(btn);
    });
    reader.querySelector('.entry-links').prepend(drawer);
    sections.forEach((el,i)=>{
      el.insertAdjacentHTML('beforeend',bookmark('chapter:'+id+':'+(i+1),tr('本章','この章')));
    });
    readingRoom.sync();
    return key||'';
  }
  let progress,review=0;
  function position(y,fresh){
    const key=decorate(),sections=Array.from(reader.querySelectorAll('article section'));
    const target=sections[Number(params().get('chapter'))-1];
    if(target&&fresh)target.scrollIntoView({block:'start'});else scrollTo(0,y);
    progress=()=>{
      if(!story||reader.hidden||!sections.length)return;
      const index=sections.findLastIndex(el=>el.getBoundingClientRect().top<innerHeight*.34);
      readingRoom.advance(key,story.id,Math.max(0,index)+1);
    };
    progress();
  }
  window.addEventListener('scroll',()=>{
    if(story&&!review)review=requestAnimationFrame(()=>{review=0;progress?.();});
  },{passive:true});
  document.addEventListener('librarychange',()=>{
    if(active==='study'){study(params(),window.readingNetwork);readingRoom.sync();}
  });
  return {show,position,shortest,guideMenu};
})();

// 不干擾原生觸控捲動。滑鼠移動超過門檻後才捕捉，短按仍能開連結。
function enableReadingRails(root){
  for(const rail of root.querySelectorAll('#spines,.chronRail,.relicTrail,.ports,.eraStops')){
    const frame=document.createElement('div');
    // 長清單在窄螢幕先預留箭頭，避免首次繪製前把整列排版兩次。resize 仍按實際寬度校正。
    const longRow=rail.id==='spines'&&rail.childElementCount>1&&matchMedia('(max-width:850px)').matches;
    frame.className=longRow?'railFrame wide':'railFrame';
    rail.before(frame);
    const arrows=[-1,1].map(dir=>{
      const b=document.createElement('button');
      b.type='button';b.className='railArrow';
      b.setAttribute('aria-label',dir<0?'向左捲動':'向右捲動');
      b.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>';
      b.onclick=()=>rail.scrollBy({left:dir*rail.clientWidth*.8,behavior:motion.matches?'instant':'smooth'});
      return b;
    });
    frame.append(arrows[0],rail,arrows[1]);
    const limit=()=>rail.scrollWidth-rail.clientWidth;
    const update=()=>{
      arrows[0].disabled=rail.scrollLeft<1;
      arrows[1].disabled=rail.scrollLeft>=limit()-1;
    };
    function reveal(){
      const mark=rail.querySelector('[aria-current=true]');
      if(mark){
        const r=rail.getBoundingClientRect(),p=mark.getBoundingClientRect();
        if(limit()>1)rail.scrollLeft+=p.left-r.left+(p.width-r.width)/2;
        else if(rail.scrollHeight>rail.clientHeight+1)rail.scrollTop+=p.top-r.top-6;
      }
      update();
    }
    let lastWidth=-1,lastSelection;
    function resize(){
      if(!rail.isConnected){observer.disconnect();return;}
      // 無按鈕時若放得下，直接顯示整排。保留桌面直式書架的 sticky 位置。
      const available=frame.clientWidth||rail.clientWidth;
      const side=frame.classList.contains('wide');
      const need=side ? rail.scrollWidth>available+1 : limit()>1;
      frame.classList.toggle('wide',need);
      // 項目高度可能在字型或非可視書目載入後變動，不要把手勢捲動拉回選取項。
      const selected=rail.querySelector('[aria-current=true]');
      if(lastWidth!==available||lastSelection!==selected){
        lastWidth=available;
        lastSelection=selected;
        reveal();
      }else update();
    }
    rail.addEventListener('scroll',update,{passive:true});
    rail.addEventListener('wheel',e=>{
      if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||limit()<2)return;
      const dx=e.deltaY*(e.deltaMode===1?22:e.deltaMode===2?rail.clientWidth:1);
      if(dx>0?rail.scrollLeft>=limit()-1:rail.scrollLeft<=0)return;
      e.preventDefault();rail.scrollLeft+=dx;
    },{passive:false});
    let grab=null,dragged=false;
    rail.addEventListener('dragstart',e=>e.preventDefault());
    rail.addEventListener('pointerdown',e=>{
      dragged=false;
      if(e.pointerType==='mouse'&&e.button===0&&limit()>1)grab={id:e.pointerId,x:e.clientX,left:rail.scrollLeft};
    });
    rail.addEventListener('pointermove',e=>{
      if(!grab||e.pointerId!==grab.id||!(e.buttons&1))return;
      const dx=grab.x-e.clientX;
      if(!dragged&&Math.abs(dx)<5)return;
      if(!dragged){
        rail.setPointerCapture(e.pointerId);dragged=true;rail.classList.add('grabbing');
      }
      rail.scrollLeft=grab.left+dx;
    });
    const end=()=>{grab=null;rail.classList.remove('grabbing');};
    for(const type of ['pointerup','lostpointercapture','pointercancel'])rail.addEventListener(type,end);
    rail.addEventListener('click',e=>{
      if(dragged&&e.detail){e.preventDefault();e.stopImmediatePropagation();}
      dragged=false;
    },true);
    rail.addEventListener('keydown',e=>{
      if(e.altKey||e.metaKey||e.ctrlKey||limit()<2)return;
      const items=[...rail.querySelectorAll('a,button')],i=items.indexOf(e.target.closest('a,button'));
      const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:items.length-1}[e.key];
      if(next===undefined)return;
      e.preventDefault();items[Math.max(0,Math.min(next,items.length-1))]?.focus();
    });
    const observer=new ResizeObserver(resize);
    observer.observe(rail);
    if(rail.id==='spines')new MutationObserver(()=>{if(rail.isConnected)requestAnimationFrame(()=>{if(rail.isConnected)resize();});}).observe(rail,{childList:true});
    if(rail.matches('.chronRail'))observer.observe(rail.firstElementChild);
    // ResizeObserver 會在首次繪製前取得尺寸，免在各列插入時強迫整頁重新排版。
  }
}
