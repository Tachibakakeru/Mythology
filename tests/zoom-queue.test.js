const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
for (const [name, applied] of [['queueTransform', 'applyTransform'], ['yQueueTransform', 'yApplyTransform']]) {
  const flag = name === 'queueTransform' ? 'transformQueued' : 'yTransformQueued';
  const source = html.match(new RegExp(`let ${flag}=false;\\s*function ${name}\\(\\)\\{[\\s\\S]*?\\n\\}`))?.[0];
  assert.ok(source, `${name} exists`);
  const frames = [];
  let writes = 0;
  const context = {requestAnimationFrame: callback => frames.push(callback), [applied]: () => writes++};
  vm.runInNewContext(source, context);
  context[name]();
  context[name]();
  assert.equal(frames.length, 1, `${name} coalesces events`);
  frames.shift()();
  assert.equal(writes, 1);
  context[name]();
  assert.equal(frames.length, 1, `${name} accepts next frame`);
}
console.log('zoom queues OK');

const near = {style:{display:''}}, far = {style:{display:''}};
const cull = {
  graphPaintItems:[[near,0,0,10,10],[far,500,0,510,10]],
  graphView:undefined, wrap:{clientWidth:100,clientHeight:100}, scale:1, tx:0, ty:0,
  devicePixelRatio:3, sharpTimer:0, later:null, clearTimeout(){ cull.later=null; }, setTimeout(run){ cull.later=run; }
};
vm.runInNewContext(html.slice(html.indexOf('function cullGraph('),html.indexOf('function applyTransform(){')),cull);
cull.cullGraph();
assert.equal(far.style.display,'none');
cull.tx=-500;
cull.cullGraph(true);
assert.equal(near.style.display,''); // 平滑轉場途中的舊視角仍可見
cull.cullGraph();
assert.equal(near.style.display,'none');
assert.equal(far.style.display,'');
const gone = {style:{display:''}};
cull.graphPaintItems.push([gone,900,0,910,10]);
cull.tx=0;
cull.graphView={x1:-5000,y1:-5000,x2:5000,y2:5000};
cull.cullGraph(true);
assert.equal(far.style.display,'');      // 從遠景放大時，周圍一個螢幕內的卡片仍可見
assert.equal(gone.style.display,'none'); // 更遠的立刻收起，不必用放大後的解析度重畫整張圖
console.log('graph culling OK');

const card = names => ({style:{display:''},classList:{contains:n=>names.has(n),add:n=>names.add(n)}});
const seen = new Set(['has-portrait']), hidden = new Set(['has-portrait']), plain = new Set();
cull.graphPaintItems = [[card(seen),0,0,10,10],[card(plain),0,0,10,10],[card(hidden),500,0,510,10]];
cull.graphView = undefined;
cull.cullGraph();
assert.equal(cull.later,null);           // 一般大小只用小圖
cull.scale = 3;
cull.cullGraph(true);
assert.equal(cull.later,null);           // 平滑轉場途中不換
cull.cullGraph();
assert.ok(!seen.has('sharp'));           // 還在移動也不換，停下來才換
cull.later();
assert.deepEqual([seen,plain,hidden].map(s=>s.has('sharp')),[true,false,false]);
console.log('sharp portraits OK');
