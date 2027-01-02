'use strict';
const $=id=>document.getElementById(id);
const pages={"japan":"日本神話","yokai":"妖怪圖鑑","greek":"希臘神話","mesopotamia":"美索不達米亞","china":"中國神話","norse":"北歐神話","egypt":"埃及神話","arthurian":"亞瑟王傳說","beowulf":"貝奧武夫","roland":"羅蘭之歌","robinhood":"羅賓漢","rostam":"列王紀","tell":"威廉・泰爾","nibelungen":"尼伯龍根之歌","india":"印度神話","demons":"惡魔圖鑑","angels":"天使系譜","buddhism":"佛教世界","persia":"波斯神話","maya":"瑪雅／基切神話","aztec":"阿茲特克神話","celtic":"凱爾特神話","cthulhu":"克蘇魯神話","yoshitsune":"源義經與弁慶","yang":"楊家將演義","gesar":"格薩爾王傳","hangtuah":"漢都亞傳","panji":"潘吉傳奇","manas":"瑪納斯","mwindo":"姆溫多史詩","dede":"科爾庫特之書","ulster":"阿爾斯特傳奇","fianna":"芬恩傳奇","mabinogion":"馬比諾吉昂","cid":"熙德之歌","kalevala":"卡勒瓦拉"};
let story=STORY_CATALOG.find(s=>s.id===location.hash.slice(1));
let from=new URLSearchParams(location.search).get('from');
const esc=s=>String(s).replace(/[&<>"']/g,t=>'&#'+t.charCodeAt(0)+';');
const number=n=>String(n).padStart(2,'0');
// 系譜中有另存新版的原畫，目錄、正文與人物列共用同一份檔名對照。
const portraitVersions={
  'greek:hades':2,'greek:thanatos':2,'greek:talos':2,'greek:io':2,'greek:erichthonios':3,
  'mesopotamia:lamassu':2,'mesopotamia:kusarikku':2,'japan:kanayamahiko':2,'japan:yosotahohime':2
};
function portrait(s,id,full=false){
  const key=storyKey(s,id),version=portraitVersions[key];
  const path=key.replace(':','/')+(version?'-v'+version:'');
  return 'assets/portraits/'+(full?path+'.png':'thumbs/'+path+'.webp');
}
const scene=s=>'assets/scenes/'+s.page+'.webp';
const bookUrl=s=>'stories.html#'+s.id;
const normalize=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\s・·《》／/\-’']/g,'');
const searchText=new Map();
const get=(key,fallback='')=>{try{return sessionStorage.getItem('reader:'+key)??fallback;}catch{return fallback;}};
const save=(key,value)=>{try{sessionStorage.setItem('reader:'+key,value);}catch{}};
let ja=false;
try{
  if(localStorage.mythTheme==='light') document.documentElement.dataset.theme='light';
}catch{}
if('scrollRestoration' in history)history.scrollRestoration='manual';
const tr=(zh,jp)=>ja?jp:zh;
const shelf=$('shelf'),reader=$('reader'),query=$('query');
let filter=get('filter');
if(!Object.hasOwn(pages,filter))filter='';

const bookCards=new Map();
let shownBooks=[];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function arrive(el,distance=10){
  el._arrival?.cancel();
  if(motion.matches||!el.animate)return;
  el._arrival=el.animate([{opacity:.52,translate:'0 '+distance+'px'},{opacity:1,translate:'0 0'}],
    {duration:230,easing:'cubic-bezier(.2,.75,.25,1)'});
}
motion.addEventListener('change',()=>{
  if(motion.matches)for(const el of [reader,$('books'),document.querySelector('.mast'),$('cast')])el?._arrival?.cancel();
});
// 搜尋使用完整資料，畫面僅在接近書架底部時加入下一批封面。
const batchSize=12,moreBooks=$('moreBooks');
// 只在靠近可視範圍時啟用封面圖，避免每次搜尋都把整批場景交給解碼器。
const coverQueue='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting||!target.isConnected)continue;
    for(const image of target.querySelectorAll('img[data-src]')){
      image.src=image.dataset.src;
      delete image.dataset.src;
    }
    coverQueue.unobserve(target);
  }
},{rootMargin:'240px 0px'}):null;
function watchCover(card){
  if(card.querySelector('img[data-src]'))coverQueue?.observe(card);
}
function makeCard(s){
  if(!bookCards.has(s.id)){
    const card=document.createElement('a');
    card.className='book';
    card.href=bookUrl(s);
    const attr=coverQueue?'data-src':'src';
    card.innerHTML=`<div class="scenery"><img decoding="async" class="scene" alt="" ${attr}="${scene(s)}">
    <img decoding="async" alt="" class="coin" ${attr}="${portrait(s,s.cover)}">
    <span>${pages[s.page]}</span></div>
  <div class="intro"><h2>${s.title}</h2><p>${s.lead}</p>
    <small>${STORY_CHAPTERS[s.id].zh.length} 章${s.ja?'　繁中 / 日本語':''}<span>閱讀　→</span></small>
  </div>`;
    bookCards.set(s.id,card);
  }
  return bookCards.get(s.id);
}
function appendBooks(size=batchSize){
  const el=$('books'),n=el.childElementCount;
  const batch=shownBooks.slice(n,n+size).map(makeCard);
  el.append(...batch);
  batch.forEach(watchCover);
  updateBookCount(el);
}
function updateBookCount(el){
  const left=shownBooks.length-el.childElementCount;
  moreBooks.hidden=left<=0;
  moreBooks.textContent='再顯示 '+Math.min(batchSize,left)+' 篇　／　還有 '+left+' 篇';
}
moreBooks.onclick=()=>{
  const n=$('books').childElementCount;
  appendBooks();
  $('books').children[n]?.focus({preventScroll:true});
};
if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
    if(!shelf.hidden&&!moreBooks.hidden&&entries.some(e=>e.isIntersecting))appendBooks();
  },{rootMargin:'440px 0px'}).observe(moreBooks);
}
function displayBooks(books){
  if(shownBooks.length===books.length&&books.every((s,i)=>shownBooks[i]===s))return;
  const restoring=!shownBooks.length&&Number(get('shelf'))>0;
  shownBooks=books;
  const el=$('books'),size=restoring?Math.max(batchSize,Number(get('visible'))||0):batchSize;
  // 搜尋不改變書目順序。保留交集中的卡片，避免輸入時反覆拆裝相同封面。
  const next=books.slice(0,size).map(makeCard),keep=new Set(next);
  for(const card of [...el.children])if(!keep.has(card)){coverQueue?.unobserve(card);card.remove();}
  let cursor=el.firstElementChild;
  for(const card of next){
    if(card===cursor)cursor=cursor.nextElementSibling;
    else {el.insertBefore(card,cursor);watchCover(card);}
  }
  updateBookCount(el);
}
function indexBook(s){
    if(!searchText.has(s.id)){
      const entry=STORY_CHAPTERS[s.id];
      searchText.set(s.id,normalize([s.title,s.ja,s.lead,s.leadJa,pages[s.page],
        ...s.cast.flat(),...s.cast.map(([id])=>pages[storyKey(s,id).split(':')[0]]),...(entry.aliases||[]),...entry.zh.flat(),...(entry.ja||[]).flat()].join('|')));
    }
}
// 首次開啟即輸入也要讓鍵盤及捲動先得到回應。只對最後一次輸入更新整份結果。
let indexed=0,indexTimer;
function warmCatalog(){
  clearTimeout(indexTimer);
  if(shelf.hidden)return;
  const urgent=query.getAttribute('aria-busy')==='true';
  const until=performance.now()+(urgent?8:4);
  while(indexed<STORY_CATALOG.length&&performance.now()<until)indexBook(STORY_CATALOG[indexed++]);
  if(indexed<STORY_CATALOG.length)indexTimer=setTimeout(warmCatalog,urgent?0:8);
  else{
    if(urgent)renderBooks();
    if(window.requestIdleCallback)requestIdleCallback(discovery.warmLibrary);
  }
}
function searchBooks(){
  if(query.value.trim()&&!filter&&indexed<STORY_CATALOG.length){
    save('query',query.value);
    query.setAttribute('aria-busy','true');
    $('count').textContent='搜尋全部故事中…';
    warmCatalog();
  }else renderBooks();
}
function renderBooks(){
  query.removeAttribute('aria-busy');
  const words=normalize(query.value);
  const books=STORY_CATALOG.filter(s=>{
    if(filter&&filter!==s.page&&!s.cast.some(([id])=>id.startsWith(filter+':')))return false;
    if(!words)return true;
    indexBook(s);
    return searchText.get(s.id).includes(words);
  });
  if(filters.dataset.selected!==filter){
    filters.dataset.selected=filter;
    filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.value===filter));
  }
  $('empty').hidden=!!books.length;
  $('count').textContent=books.length+' 篇故事';
  $('toggleFilters').querySelector('span').textContent=pages[filter]||'全部體系';
  $('clearSystem').hidden=!filter;
  displayBooks(books);
  save('filter',filter);
  save('query',query.value);
}
const picker=$('systemPicker'),filters=$('filters'),systemQuery=$('systemQuery');
function narrowSystems(){
  const term=normalize(systemQuery.value);
  let matches=0;
  for(const button of filters.children){
    button.hidden=!normalize(button.textContent).includes(term)&&!button.value.includes(term);
    if(!button.hidden)matches++;
  }
  $('noSystems').hidden=matches>0;
  filters.scrollTop=0;
}
function selectSystem(value){
  filter=value;
  picker.close();
  renderBooks();
  arrive($('books'),7);
  $('toggleFilters').focus({preventScroll:true});
}
// 部分行動瀏覽器的鍵盤只縮小 visualViewport，底部面板須跟著可見範圍移動。
function fitPicker(){
  const view=window.visualViewport;
  const reduced=view&&view.scale===1&&view.height<innerHeight-80;
  picker.classList.toggle('typing',!!reduced);
  if(reduced){
    picker.style.setProperty('--view-top',view.offsetTop+'px');
    picker.style.setProperty('--view-height',view.height+'px');
  }
}
$('toggleFilters').onclick=()=>{
  systemQuery.value='';
  narrowSystems();
  picker.showModal();
  fitPicker();
  window.visualViewport?.addEventListener('resize',fitPicker);
  window.visualViewport?.addEventListener('scroll',fitPicker);
  $('toggleFilters').setAttribute('aria-expanded',true);
  const active=filters.querySelector('[aria-pressed=true]');
  active.scrollIntoView({block:'nearest'});
  // 觸控裝置點搜尋框才叫出鍵盤，避免一開啟就遮住選項。
  if(matchMedia('(pointer:fine)').matches)systemQuery.focus({preventScroll:true});
};
$('closePicker').onclick=()=>picker.close();
picker.onclick=e=>{if(e.target===picker)picker.close();};
picker.onclose=()=>{
  if(picker.open)return;
  window.visualViewport?.removeEventListener('resize',fitPicker);
  window.visualViewport?.removeEventListener('scroll',fitPicker);
  $('toggleFilters').setAttribute('aria-expanded',false);
};
$('clearSystem').onclick=()=>selectSystem('');
systemQuery.oninput=narrowSystems;
systemQuery.onkeydown=e=>{
  if(e.isComposing||!['Enter','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  const options=filters.querySelectorAll('button:not([hidden])');
  if(e.key==='Enter'&&options.length===1)options[0].click();
  else options[0]?.focus();
};
filters.onclick=e=>{
  const choice=e.target.closest('button');
  if(choice)selectSystem(choice.value);
};
function showShelf(){
  window.onresize=null;
  shelf.hidden=false;
  reader.hidden=true;
  reader.replaceChildren();
  document.documentElement.lang='zh-Hant-TW';
  document.title='神話故事｜神話星圖';
  $('locale').hidden=$('library').hidden=true;
  $('home').href='index.html';
  $('home').textContent='← 神話星圖';
  if(!filters.childElementCount)filters.innerHTML=Object.entries({'':'全部體系',...pages}).map(([key,name])=>
    `<button type="button" value="${key}">${name}</button>`).join('');
  query.value=get('query');
  query.oninput=searchBooks;
  clearTimeout(indexTimer);
  if(indexed<STORY_CATALOG.length)indexTimer=setTimeout(warmCatalog,16);
  renderBooks();
}
function nodeUrl(id,back=true){
  const url=new URL('index.html',location.href);
  url.searchParams.set('story',story.id);
  if(!back)url.searchParams.set('return','1');
  url.searchParams.set('node',storyKey(story,id));
  const q=new URLSearchParams(location.search);
  for(const k of ['route','pair','side','row','chapter','a','b'])if(back&&q.has(k))url.searchParams.set(k,q.get(k));
  if(back&&storyHasNode(story,from))url.searchParams.set('from',from);
  return url.href;
}
// 只採用這篇故事列出的稱呼。每章同一角色連結一次，不自動拆出同名或過短的片段。
function formatParagraph(text,remaining){
  let html='';
  while(text){
    let at=text.length,person;
    for(const [key,name] of remaining){
      const pos=text.indexOf(name);
      if(pos>=0&&(pos<at||(pos===at&&name.length>person.name.length))){
        at=pos;
        person={key,name};
      }
    }
    if(!person)return html+esc(text);
    const {key,name}=person;
    html+=esc(text.slice(0,at))+'<a class="mention" href="'+esc(nodeUrl(key))+'">'+esc(name)+'</a>';
    remaining.delete(key);
    text=text.slice(at+name.length);
  }
  return html;
}
function chapterHTML([heading,...body],i){
  const mentions=STORY_CHAPTERS[story.id].mentions;
  const names=story.cast.map(([id,zh,jp])=>[id,ja?jp:(mentions?.[id]||zh)]).filter(([,n])=>n.length>=2);
  const remaining=new Map(names);
  const paragraphs=body.map(p=>'<p>'+formatParagraph(p,remaining)+'</p>').join('');
  return '<section><h2><i>'+number(i+1)+'</i>'+esc(heading)+'</h2>'+paragraphs+'</section>';
}
function showStory(){
  if(picker.open)picker.close();
  const {id,page,cast,title}=story, edition=STORY_CHAPTERS[id], chapters=ja?edition.ja:edition.zh;
  const name=tr(title,story.ja);
  const place=tr(pages[page],page==='yokai'?'妖怪図鑑':'日本神話');
  document.documentElement.lang=tr('zh-Hant-TW','ja');
  document.title=name+'｜'+tr('神話故事','神話の物語');
  shelf.hidden=true;
  reader.hidden=false;
  $('library').hidden=false;
  $('library').textContent=tr('故事目錄','物語一覧');
  $('locale').hidden=!story.ja;
  $('locale').textContent=tr('日本語','繁體中文');
  const origin=cast.find(([key])=>storyKey(story,key)===from);
  if(origin){
    $('home').textContent='← '+origin[ja?2:1];
    $('home').href=nodeUrl(origin[0],false);
  }else{
    $('home').href='index.html';
    $('home').textContent=tr('← 神話星圖','← 神話星図');
  }
  const next=STORY_CATALOG[(STORY_CATALOG.indexOf(story)+1)%STORY_CATALOG.length];
  reader.innerHTML=`<div class="hero">
    <img class="scene" src="${scene(story)}" alt="">
    <div><b>${place}　 /　${number(STORY_CATALOG.indexOf(story)+1)}</b>
    <h1>${name}</h1><p>${tr(story.lead,story.leadJa)}</p></div>
    <img class="medal" alt="" src="${portrait(story,story.cover,true)}">
  </div>
  <div class="spread"><aside>
    <h2>${tr('登場人物與關聯','登場人物と関連項目')} <small>${cast.length}</small>
      <button type="button" id="allCast" aria-controls="cast" aria-expanded="false" hidden></button></h2>
    <p>${tr('點選名稱，前往系譜或圖鑑','名前を選ぶと系譜や図鑑へ移動します')}</p>
    <nav class="cast" id="cast">${cast.map(([key,zh,jp])=>`<a href="${esc(nodeUrl(key))}"><img src="${portrait(story,key)}" alt="">${tr(zh,jp)} <span>↗</span></a>`).join('')}</nav>
  </aside><article>
    ${chapters.map(chapterHTML).join('')}
    <footer><h2>${tr('改寫依據','参考資料')}</h2>
      ${edition.sources.map(([label,url,labelJa])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(ja&&labelJa||label)} ↗</a>`).join('')}
    </footer>
    <nav class="closing"><a href="stories.html">${tr('故事目錄','物語一覧')}</a>
    <a href="${bookUrl(next)}">${tr('下一篇','次の物語')}　${tr(next.title,next.ja||next.title)} →</a></nav>
  </article></div>`;
  const list=$('cast'),toggle=$('allCast');
  const sync=()=>{
    const open=list.classList.contains('expanded');
    toggle.hidden=!open&&list.scrollWidth<=list.clientWidth+1;
    toggle.textContent=open?tr('收合','閉じる'):tr('展開全部','すべて表示');
    toggle.setAttribute('aria-expanded',open);
  };
  toggle.onclick=()=>{list.classList.toggle('expanded');sync();arrive(list,5);};
  window.onresize=sync;
  sync();
}
function render(){
  try{ja=!!story?.ja&&localStorage.japanLocale==='ja';}catch{ja=false;}
  const saved=get(scrollKey());
  const y=Number(saved);
  if(guides.show(y))return;
  if(story)showStory();else showShelf();
  // 圖像高寬已預留，不必等圖片解碼或延後一幀再捲動。
  if(story){
    guides.position(y,saved==='');
    // 已定位的段落只淡入，避免瀏覽器在進場位移時跟著微調閱讀位置。
    arrive(reader,scrollY>0?0:10);
  }
  else{
    scrollTo(0,y);
    arrive(document.querySelector('.mast'),-7);
    arrive($('books'),8);
  }
}
$('locale').onclick=()=>{
  ja=!ja;
  try{localStorage.japanLocale=ja?'ja':'zh-TW';}catch{}
  const pos=scrollY;
  guides.show(pos);
  showStory();
  guides.position(pos,false);
  arrive(reader,6);
};
function scrollKey(){
  const url=new URL(currentURL);
  url.searchParams.delete('preview');
  return url.searchParams.has('view')||url.searchParams.has('route')||url.searchParams.has('chapter')||url.searchParams.has('pair')||url.searchParams.has('a')?url.search+url.hash:story?.id||'shelf';
}
function remember(){
  if(!shelf.hidden)save('visible',$('books').childElementCount);
  save(scrollKey(),scrollY);
}
// 目錄、內文、下一篇共用同一份資料。保留新分頁、外部連結與瀏覽器上一頁行為。
let currentURL=location.href;
// 原地移動地圖或時間軸，不為每個刻度累積一筆上一頁紀錄。
function updateDiscovery(params){
  history.replaceState(null,'','stories.html?'+params);
  currentURL=location.href;
}
function followLocation(){
  if(currentURL===location.href)return;
  currentURL=location.href;
  from=new URLSearchParams(location.search).get('from');
  story=STORY_CATALOG.find(s=>s.id===location.hash.slice(1));
  render();
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||link.target)return;
  remember();
  if(link.origin!==location.origin||link.pathname!==location.pathname)return;
  e.preventDefault();
  if(link.href===location.href)return;
  if(new URL(link.href).searchParams.has('chapter')){
    const dest=new URL(link.href);save(dest.search+dest.hash,'');
  }
  history.pushState(null,'',link.href);
  followLocation();
});
window.addEventListener('pagehide',remember);
window.addEventListener('popstate',()=>{remember();followLocation();});
window.addEventListener('hashchange',followLocation);
render();
