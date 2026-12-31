// 兩個入口共用相同的本機書房。只保存識別碼，匯入檔不提供網址、HTML 或執行內容。
const readingRoom=(()=>{
  const storage='myth:study:1';
  const empty=()=>({items:[],progress:[],remember:true});
  let data=empty(),writable=true;
  function valid(x){
    return x&&typeof x==='object'&&Array.isArray(x.items)&&Array.isArray(x.progress)&&
      x.items.every(k=>typeof k==='string'&&k.length<500)&&
      x.progress.every(p=>Array.isArray(p)&&p.length===3&&p.slice(0,2).every(k=>typeof k==='string'&&k.length<100)&&Number.isInteger(p[2])&&p[2]>0);
  }
  function refresh(){
    try{
      const x=JSON.parse(localStorage.getItem(storage));
      if(x===null)data=empty();
      else if(valid(x))data={items:[...new Set(x.items)],progress:x.progress,remember:x.remember!==false};
      else writable=false;
    }catch{writable=false;}
  }
  function update(){
    if(writable)try{localStorage.setItem(storage,JSON.stringify(data));}catch{writable=false;}
    sync();
  }
  function sync(){
    for(const el of document.querySelectorAll('[data-keep]')){
      const kept=data.items.includes(el.dataset.keep);
      el.setAttribute('aria-pressed',kept);
      el.textContent=(kept?'★ ':'☆ ')+(el.dataset.ja==='true'?(kept?'保存済み':'保存'):(kept?'已收藏':'收藏'))+(el.dataset.what||'');
      if(!writable)el.textContent+=el.dataset.ja==='true'?'（一時）':'（暫存）';
    }
  }
  refresh();
  window.addEventListener('storage',e=>{if(e.key===storage||!e.key){refresh();sync();}});
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-keep]');
    if(!button)return;
    const key=button.dataset.keep;
    const i=data.items.indexOf(key);
    if(i<0)data.items.unshift(key);else data.items.splice(i,1);
    update();
    document.dispatchEvent(new Event('librarychange'));
  },true);
  function advance(route,id,chapter){
    if(!data.remember)return;
    const current=data.progress[0];
    if(current&&current[0]===route&&current[1]===id&&current[2]===chapter)return;
    data.progress=[[route,id,chapter],...data.progress.filter(([r,s])=>route?r!==route:r||s!==id)].slice(0,100);
    update();
  }
  return {get data(){return data},get writable(){return writable},advance,sync,update};
})();
