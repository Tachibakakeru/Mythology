// Require a dedicated painting for each published node. Still diagnose any SVG fallbacks.
export async function checkIllustrations(){
 const bad=[],unique=new Set(),batch=[];
 let vectors=0;
 const decode=async()=>{
   await Promise.all(batch.splice(0).map(async({name,src})=>{
     const im=new Image();
     const blob=new Blob([decodeURIComponent(src.slice(src.indexOf(',')+1))],{type:'image/svg+xml'});
     const url=URL.createObjectURL(blob);
     try{
       im.src=url;
       await im.decode();
       if(im.naturalWidth!==256||im.naturalHeight!==256)bad.push('size '+name);
     }catch{bad.push('decode '+name);}
     finally{im.removeAttribute('src');URL.revokeObjectURL(url);}
   }));
 };
 for(const [p,group] of [...Object.entries(PANTHEONS),['yokai',{defs:YOKAI_DEFS}]]){
   for(const [id] of group.defs){
     const name=p+':'+id;
     const url=portraitForNode({id},p);
     const fingerprint=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(url)))).join('.');
     if(!url||unique.has(fingerprint))bad.push('missing or duplicate '+name);
     unique.add(fingerprint);
     if(NODE_PORTRAITS[name]){
       if(url!==NODE_PORTRAITS[name])bad.push('replaced '+name);
     }else{
       if(!url.startsWith('data:image/svg+xml,')||/NaN|undefined/.test(url)) bad.push('malformed '+name);
       vectors++;
       batch.push({name,src:url});
       if(batch.length===12)await decode();
     }
   }
 }
 await decode();
 if(vectors)bad.push('Nodes without dedicated portraits: '+vectors);
 const samples=['norse:odin','china:jiutian_xuannv','buddhism:avalokiteshvara','demons:bael','egypt:anubis','arthurian:excalibur',
   'ulster:ul_cu','fianna:fn_oisin','celtic:brigid','arthurian:arthur','japan:amaterasu','china:zhinü_star'];
 for(const [page,group] of Object.entries(PANTHEONS)){
   if(!samples.some(k=>k.startsWith(page+':')))samples.push(page+':'+group.defs[0][0]);
 }
 const homeEl=document.getElementById('home');
 homeEl.style.display='none';
 for(const key of samples){
   const [page,id]=key.split(':');
   openPantheon(page);
   const currentCard=()=>stage.querySelector('.node[data-id="'+id+'"]');
   let elem=currentCard();
   if(!elem){bad.push('node '+key);continue;}
   if(innerWidth>700 && stage.classList.contains('overview') && NODE_PORTRAITS[key]){
     const style=getComputedStyle(elem,'::after');
     if(!style.backgroundImage.includes('/overview/'+page+'.webp')||!style.backgroundSize.startsWith('1600%'))bad.push('overview '+key);
   }
   focusNode(id,false);
   const src=portraitForNode({id},page);
   const vector=src.startsWith('data:');
   const img=[...panel.querySelectorAll('figure img')].find(el=>el.getAttribute('src')===src);
   if(!img||!img.alt.includes(nodes[id].name)||vector!==img.closest('figure').hasAttribute('data-vector')||
      (vector&&!img.dataset.cap.includes('非史料'))){bad.push('detail '+key);continue;}
   img.loading='eager';
   if(key==='fianna:fn_oisin')refreshGraphFonts();
   await img.decode();
   if(!img.isConnected){bad.push('detail replaced while decoding '+key);continue;}
   elem=currentCard();
   if(!elem?.classList.contains('highlight')){bad.push('lost focus '+key);continue;}
   for(let i=0;i<25&&!elem.classList.contains('has-portrait');i++)await new Promise(r=>requestAnimationFrame(r));
   if(elem.classList.contains('vector')!==vector||!decodeURI(getComputedStyle(elem,'::after').backgroundImage).includes(
        vector?'data:image/svg+xml':portraitThumb(src)))bad.push('card '+key);
   img.click();
   const lb=document.getElementById('imgLightbox');
   if(!lb.classList.contains('open')||lb.querySelector('img').src!==img.src)bad.push('lightbox '+key);
   lb.click();
 }
 return {bad:bad.slice(0,20),failCount:bad.length,samples:samples.length,total:unique.size,vectors,originals:Object.keys(NODE_PORTRAITS).length};
}
