// Checks the server's rules directly: joining, relaying, seats, limits and reconnects.
process.env.PORT=0; const assert=require('assert'), WebSocket=require('ws'), {server,wss,rooms}=require('../server.js');
const key=()=>[...Array(32)].map(()=>'0123456789abcdef'[Math.random()*16|0]).join(''), wait=ms=>new Promise(r=>setTimeout(r,ms));
server.once('listening',async()=>{
  const base='localhost:'+server.address().port;
  const dial=(join,k=key())=>new Promise(r=>{ const w=new WebSocket(`ws://${base}/ws`); w.got=[]; w.on('open',()=>w.send(JSON.stringify({join,key:k}))); w.on('message',m=>{ w.got.push(JSON.parse(m)); r(w); }); w.on('close',c=>{ w.code=c; r(w); }); });
  const k=key(), a=await dial('tc-abcd',k), b=await dial('tc-abcd'), other=await dial('tc-wxyz');
  a.send(JSON.stringify({p:{pts:5}})); await wait(60);
  assert.deepEqual(b.got.at(-1),{peer:a.got[0].you,p:{pts:5}}); assert.equal(other.got.length,1,'rooms are separate');
  const a2=await dial('tc-abcd',k); await wait(60);
  assert.equal(a2.got[0].you,a.got[0].you,'same seat after a reconnect'); assert(!b.got.some(m=>m.bye),'no false goodbye');
  a2.close(); await wait(60); assert.equal(b.got.at(-1).bye,a.got[0].you);
  await dial('tc-abcd'); await dial('tc-abcd'); await dial('tc-abcd'); assert.equal((await dial('tc-abcd')).code,1013,'room limit');
  assert.equal((await dial('nope')).code,1008); 
  const big=await dial('tc-bbbb'); big.send(JSON.stringify({p:{x:'y'.repeat(9000)}})); await wait(60); assert.equal(big.code,1009,'size limit');
  const fast=await dial('tc-cccc'); for(let i=0;i<80;i++) fast.send('{"p":{}}'); await wait(80); assert.equal(fast.code,1008,'rate limit');
  assert.equal((await fetch(`http://${base}/`)).status,200); assert.equal((await fetch(`http://${base}/..%2fserver.js`)).status,404); assert.equal((await fetch(`http://${base}/server.js`)).status,404);
  for(const c of wss.clients) c.terminate(); await wait(60); assert.equal(rooms.size,0,'empty rooms are dropped');
  console.log('All room checks passed'); process.exit();
});
