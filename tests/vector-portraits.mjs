// Invoked in an isolated test page. Decode all vector sources, then exercise card → detail → lightbox.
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
 const samples=['norse:odin','china:jiutian_xuannv','buddhism:avalokiteshvara','demons:bael','egypt:anubis','arthurian:excalibur'];
 const homeEl=document.getElementById('home');
 homeEl.style.display='none';
 for(const key of samples){
   const [page,id]=key.split(':');
   openPantheon(page);
   focusNode(id,false);
   const src=portraitForNode({id},page);
   const elem=stage.querySelector('.node[data-id="'+id+'"]');
   const img=panel.querySelector('figure[data-vector] img');
   if(!img||img.src!==src||!img.alt.includes(nodes[id].name)||!img.dataset.cap.includes('非史料')){bad.push('detail '+key);continue;}
   await img.decode();
   for(let i=0;i<25&&!elem.classList.contains('vector');i++)await new Promise(r=>requestAnimationFrame(r));
   if(!elem.classList.contains('vector')||!getComputedStyle(elem,'::after').backgroundImage.includes('data:image/svg+xml'))bad.push('card '+key);
   img.click();
   const lb=document.getElementById('imgLightbox');
   if(!lb.classList.contains('open')||lb.querySelector('img').src!==src)bad.push('lightbox '+key);
   lb.click();
 }
 return {bad:bad.slice(0,20),failCount:bad.length,total:unique.size,vectors,originals:Object.keys(NODE_PORTRAITS).length};
}
