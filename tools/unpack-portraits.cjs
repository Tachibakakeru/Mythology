// npm exec --yes --package=sharp@0.34.5 -- node tools/unpack-portraits.cjs <sheet.png> <keys.json>
// keys.json is an array of 25 page:id strings in reading order. Null skips an unused cell.
// Only unpacks approved generation sheets. It never redraws illustration content.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(require.resolve('sharp', { paths: [process.cwd(), ...process.env.PATH.split(path.delimiter)] }));
const root = path.resolve(__dirname,'..','assets','portraits');

// Transparent valleys between disks are a better guide than exact fifths on padded sheets.
function edges(hist){
  const n=hist.length, step=n/5, cuts=[];
  for(let i=1;i<5;i++){
    const lo=Math.round((i-.16)*step), hi=Math.round((i+.16)*step);
    const best=Math.min(...hist.slice(lo,hi));
    const gap=[];
    for(let k=lo;k<hi;k++) if(hist[k]<=best+3) gap.push(k);
    if(best>n*.46) throw Error('Inspect grid at '+i+' before splitting');
    cuts.push((gap[0]+gap.at(-1))/2);
  }
  cuts.unshift(Math.max(0,2*cuts[0]-cuts[1]));
  cuts.push(Math.min(n,2*cuts[4]-cuts[3]));
  return cuts.map(Math.round);
}
async function unpack(source,keys){
  if(keys.length!==25) throw Error('Expected 25 cells');
  const tasks=keys.map(key=>{
    if(!key)return null;
    if(!/^[a-z0-9_]+:[\p{L}\d_-]+$/u.test(key))throw Error('Bad key '+key);
    const [page,id]=key.split(':');
    const full=path.join(root,page,id+'.png'),thumb=path.join(root,'thumbs',page,id+'.webp');
    if(fs.existsSync(full)||fs.existsSync(thumb))throw Error('Already exists '+key);
    return {full,thumb};
  });
  const src=sharp(source);
  const {data,info:{width,height}}=await src.clone().ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const cols=new Array(width).fill(0),rows=new Array(height).fill(0);
  let transparent=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const alpha=data[4*(y*width+x)+3];
    if(alpha>140){cols[x]++;rows[y]++;}
    if(alpha<=18)transparent++;
  }
  if(transparent<width*height*.17)throw Error('Inspect sheet background: insufficient clear space between circles');
  const xs=edges(cols),ys=edges(rows);
  for(const [i,task] of tasks.entries()){
    if(!task) continue;
    const col=i%5,row=Math.floor(i/5);
    const left=xs[col],top=ys[row];
    const rgba=await src.clone().extract({left,top,width:xs[col+1]-left,height:ys[row+1]-top})
      .resize(248,248,{fit:'fill'}).ensureAlpha().raw().toBuffer();
    // Trim possible fragments of neighbouring medallions and leave four clear edge pixels.
    for(let y=0;y<248;y++)for(let x=0;x<248;x++){
      const pos=4*(y*248+x)+3;
      const cover=Math.max(0,Math.min(1,124.5-Math.hypot(x-123.5,y-123.5)));
      // Some generated sheets quantize fully opaque pixels one step below 255.
      rgba[pos]=Math.round((rgba[pos]>=254?255:rgba[pos])*cover);
    }
    for(const file of Object.values(task))fs.mkdirSync(path.dirname(file),{recursive:true});
    await sharp(rgba,{raw:{width:248,height:248,channels:4}})
      .extend({top:4,right:4,bottom:4,left:4,background:'#00000000'}).png().toFile(task.full);
    const small=await sharp(task.full).resize(128,128).webp({quality:82}).toBuffer();
    if(small.length>=20000) throw Error('Large thumb '+keys[i]);
    fs.writeFileSync(task.thumb,small);
  }
  console.log('Unpacked',tasks.filter(Boolean).length,'medallions',xs,ys);
}
module.exports=unpack;
if(require.main===module)unpack(process.argv[2],JSON.parse(fs.readFileSync(process.argv[3],'utf8')));
