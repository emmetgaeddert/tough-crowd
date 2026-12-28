// Tough Crowd: serves the game and relays each versus room. Nothing is stored; a room lives while someone is in it.
const http=require('http'), fs=require('fs'), path=require('path'), crypto=require('crypto');
const { WebSocketServer } = require('ws');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp'};
const MAX_PEERS=4, MAX_ROOMS=2000, MAX_BYTES=5000, MAX_PER_SEC=50;

// every file is read once at start, so a request can only ever reach a file in this list
const files=new Map(), root=path.join(__dirname,'public');
(function walk(dir){ for(const f of fs.readdirSync(dir,{withFileTypes:true})){ const p=path.join(dir,f.name);
  if(f.isDirectory()) walk(p); else { const body=fs.readFileSync(p); files.set('/'+path.relative(root,p).split(path.sep).join('/'),{body,type:TYPES[path.extname(p)]||'application/octet-stream',etag:'"'+crypto.createHash('sha1').update(body).digest('hex')+'"'}); } } })(root);
files.set('/',files.get('/index.html'));

const server=http.createServer((req,res)=>{
  const url=req.url.split('?')[0];
  if(url==='/healthz') return res.end('ok');
  const f=files.get(url);
  if(!f||!['GET','HEAD'].includes(req.method)){ res.writeHead(404,{'content-type':'text/plain'}); return res.end('Not found'); }
  const head={'content-type':f.type,etag:f.etag,'cache-control':'no-cache','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'};
  if(req.headers['if-none-match']===f.etag){ res.writeHead(304,head); return res.end(); }
  res.writeHead(200,{...head,'content-length':f.body.length}); res.end(req.method==='HEAD'?undefined:f.body);
});

const rooms=new Map(); // name -> Map(peer -> {ws, presence})
const wss=new WebSocketServer({server,path:'/ws',maxPayload:MAX_BYTES});
const send=(ws,m)=>{ if(ws.readyState===1) ws.send(JSON.stringify(m)); };
wss.on('connection',ws=>{
  let room=null, name='', peer='', count=0, since=Date.now();
  ws.alive=true; ws.on('pong',()=>{ ws.alive=true; }); ws.on('error',()=>{});
  const others=m=>{ for(const [id,x] of room) if(id!==peer) send(x.ws,m); };
  ws.on('message',raw=>{
    if(Date.now()-since>1000){ since=Date.now(); count=0; }
    if(++count>MAX_PER_SEC) return ws.close(1008,'slow down');
    let m; try{ m=JSON.parse(raw); }catch{ return ws.close(1003,'bad message'); }
    if(!m||typeof m!=='object') return ws.close(1003,'bad message');
    if(!room){
      if(typeof m.join!=='string'||!/^tc-[a-z]{4}$/.test(m.join)||typeof m.key!=='string'||!/^[a-f0-9]{32}$/.test(m.key)) return ws.close(1008,'bad join');
      // the key stays between this player and the server, so nobody else can take their seat on a reconnect
      peer=crypto.createHash('sha256').update(m.key).digest('hex').slice(0,16); name=m.join;
      const r=rooms.get(name)||new Map();
      if((!r.has(peer)&&r.size>=MAX_PEERS)||(!rooms.has(name)&&rooms.size>=MAX_ROOMS)) return ws.close(1013,'full');
      const old=r.get(peer); room=r; rooms.set(name,r); r.set(peer,{ws,presence:old?.presence||{}}); old?.ws.terminate();
      return send(ws,{you:peer,peers:Object.fromEntries([...r].map(([id,x])=>[id,x.presence]))});
    }
    if(m.p&&typeof m.p==='object'&&!Array.isArray(m.p)&&room.get(peer)?.ws===ws){ room.get(peer).presence=m.p; others({peer,p:m.p}); }
  });
  ws.on('close',()=>{ if(room?.get(peer)?.ws!==ws) return; room.delete(peer); others({bye:peer}); if(!room.size) rooms.delete(name); });
  setTimeout(()=>{ if(!room) ws.terminate(); },10000).unref();
});
setInterval(()=>{ for(const ws of wss.clients){ if(!ws.alive){ ws.terminate(); continue; } ws.alive=false; ws.ping(); } },20000).unref();
const port=process.env.PORT||3000;
server.listen(port,()=>console.log('Tough Crowd is on http://localhost:'+port));
module.exports={server,wss,rooms};
