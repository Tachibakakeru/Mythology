'use strict';
const $=id=>document.getElementById(id);
const pages={"japan":"日本神話","yokai":"妖怪圖鑑","greek":"希臘神話","mesopotamia":"美索不達米亞","china":"中國神話","norse":"北歐神話","egypt":"埃及神話","arthurian":"亞瑟王傳說","beowulf":"貝奧武夫","roland":"羅蘭之歌","robinhood":"羅賓漢","rostam":"列王紀","tell":"威廉・泰爾","nibelungen":"尼伯龍根之歌","india":"印度神話"};
let story=STORY_CATALOG.find(s=>s.id===location.hash.slice(1));
const from=new URLSearchParams(location.search).get('from');
const esc=s=>String(s).replace(/[&<>"']/g,t=>'&#'+t.charCodeAt(0)+';');
const number=n=>String(n).padStart(2,'0');
const portrait=(s,id)=>'assets/portraits/thumbs/'+s.page+'/'+(id==='hades'?'hades-v2':id)+'.webp';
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

function renderBooks(){
  const words=normalize(query.value);
  const books=STORY_CATALOG.filter(s=>{
    if(filter&&filter!==s.page)return false;
    if(!words)return true;
    if(!searchText.has(s.id)){
      const entry=STORY_CHAPTERS[s.id];
      searchText.set(s.id,normalize([s.title,s.ja,s.lead,s.leadJa,pages[s.page],
        ...s.cast.flat(),...(entry.aliases||[]),...entry.zh.flat(),...(entry.ja||[]).flat()].join('|')));
    }
    return searchText.get(s.id).includes(words);
  });
  $('filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.value===filter));
  $('empty').hidden=!!books.length;
  $('count').textContent=books.length+' 篇故事';
  $('toggleFilters').textContent=(pages[filter]||'全部體系')+(filtersOpen?'　▴':'　▾');
  $('books').innerHTML=books.map(s=>`<a class="book" href="${bookUrl(s)}">
    <div class="scenery"><img class="scene" alt="" src="${scene(s)}">
      <img alt="" class="coin" src="${portrait(s,s.cover)}">
      <span>${pages[s.page]}</span></div>
    <div class="intro"><h2>${s.title}</h2><p>${s.lead}</p>
      <small>${STORY_CHAPTERS[s.id].zh.length} 章${s.ja?'　繁中 / 日本語':''}<span>閱讀　→</span></small>
    </div></a>`).join('');
  save('filter',filter);
  save('query',query.value);
}
let filtersOpen=false;
function setFilters(open){
  filtersOpen=open;
  $('toggleFilters').setAttribute('aria-expanded',open);
  $('filters').classList.toggle('expanded',open);
  renderBooks();
}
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
  $('toggleFilters').onclick=()=>setFilters(!filtersOpen);
  const filters=$('filters');
  filters.innerHTML=Object.entries({'':'全部',...pages}).map(([key,name])=>
    `<button type="button" value="${key}">${name}</button>`).join('');
  filters.onclick=e=>{
    if(e.target.tagName!=='BUTTON')return;
    filter=e.target.value;
    setFilters(false);
  };
  query.value=get('query');
  query.oninput=renderBooks;
  renderBooks();
}
function nodeUrl(id,back=true){
  const url=new URL('index.html',location.href);
  url.searchParams.set('story',story.id);
  if(!back)url.searchParams.set('return','1');
  url.searchParams.set('node',story.page+':'+id);
  if(back&&storyHasNode(story,from))url.searchParams.set('from',from);
  return url.href;
}
// 每章僅為角色第一次完整出現的名字加連結，避免短字誤連及通篇底線。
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
  const names=story.cast.map(t=>[t[0],t[ja?2:1]]).filter(([,n])=>n.length>=2);
  const remaining=new Map(names);
  const paragraphs=body.map(p=>'<p>'+formatParagraph(p,remaining)+'</p>').join('');
  return '<section><h2><i>'+number(i+1)+'</i>'+esc(heading)+'</h2>'+paragraphs+'</section>';
}
function showStory(){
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
  const origin=cast.find(([key])=>page+':'+key===from);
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
    <img class="medal" alt="" src="assets/portraits/${page}/${story.cover}.png">
  </div>
  <div class="spread"><aside>
    <h2>${tr('登場人物與關聯','登場人物と関連項目')} <small>${cast.length}</small>
      <button type="button" id="allCast" aria-controls="cast" aria-expanded="false" hidden></button></h2>
    <p>${tr('點選名稱，前往系譜或圖鑑','名前を選ぶと系譜や図鑑へ移動します')}</p>
    <nav class="cast" id="cast">${cast.map(([key,zh,jp])=>`<a href="${esc(nodeUrl(key))}"><img src="${portrait(story,key)}" alt="">${tr(zh,jp)} <span>↗</span></a>`).join('')}</nav>
  </aside><article>
    ${chapters.map(chapterHTML).join('')}
    <footer><h2>${tr('改寫依據','参考資料')}</h2>
      ${edition.sources.map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}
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
  toggle.onclick=()=>{list.classList.toggle('expanded');sync();};
  window.onresize=sync;
  sync();
}
function render(){
  try{ja=!!story?.ja&&localStorage.japanLocale==='ja';}catch{ja=false;}
  if(story)showStory();else showShelf();
  const y=Number(get(story?.id||'shelf'));
  // 圖像高寬已預留，不必等圖片解碼或延後一幀再捲動。
  scrollTo(0,y);
}
$('locale').onclick=()=>{
  ja=!ja;
  try{localStorage.japanLocale=ja?'ja':'zh-TW';}catch{}
  showStory();
};
function remember(){save(story?.id||'shelf',scrollY);}
document.addEventListener('click',e=>{if(e.target.closest('a'))remember();},true);
window.addEventListener('pagehide',remember);
window.addEventListener('hashchange',()=>{
  story=STORY_CATALOG.find(s=>s.id===location.hash.slice(1));
  render();
});
render();
