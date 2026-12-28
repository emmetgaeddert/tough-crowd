// Connects versus.js to this site's own server. It offers the same small room interface the game already used:
// join(name) -> { presence(patch), peers(), onPeers(fn), leave() }. Reconnects by itself if the line drops.
{
const key=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
const join = name => new Promise((ok,fail)=>{
  let ws, me='', mine={}, others=new Map(), fn=()=>{}, onEnd=()=>{}, open=false, over=false, tries=0, queued=0;
  const peer=(id,presence)=>({peer:id,sameTab:id===me,isMe:id===me,kind:'viewer',presence:presence&&typeof presence==='object'?presence:{}});
  const flush=()=>{ queued=0; if(ws.readyState===1) ws.send(JSON.stringify({p:mine})); };
  const end=()=>{ if(over) return; over=true; open?onEnd({code:'upstream_error'}):fail(new Error('no connection')); };
  const room={name,peers:()=>[peer(me,mine),...[...others].map(([id,p])=>peer(id,p))],
    async presence(patch){ if(over) throw new Error('left'); mine={...mine,...patch}; for(const k in mine) if(mine[k]===null) delete mine[k]; queued||=setTimeout(flush,40); setTimeout(()=>over||fn()); },
    onPeers(f,e){ fn=f; if(e) onEnd=e; setTimeout(()=>over||fn()); return ()=>{ fn=()=>{}; }; },
    async leave(){ over=true; ws.close(); }};
  const dial=()=>{
    ws=new WebSocket(location.origin.replace(/^http/,'ws')+'/ws');
    ws.onopen=()=>ws.send(JSON.stringify({join:name,key}));
    ws.onmessage=e=>{ const m=JSON.parse(e.data);
      if(m.you){ me=m.you; delete m.peers[me]; others=new Map(Object.entries(m.peers)); tries=0; if(open) flush(); else { open=true; ok(room); } }
      else if(m.bye) others.delete(m.bye); else if(m.peer) others.set(m.peer,m.p);
      if(!over) fn(); };
    ws.onclose=e=>{ if(over) return; if(!open||e.code===1013||e.code===1008||++tries>6) return end(); setTimeout(()=>over||dial(),Math.min(4000,300*2**tries)); };
  };
  dial();
});
window.claude={use:async n=>n==='room'?{join}:null};
}
