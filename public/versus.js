// Versus: two people in one named room. Each page only ever publishes its own state (presence);
// everything the other player does is read from theirs, so a dropped message can't break a match.
{
const $ = id => document.getElementById(id);
const LETTERS='BCDFGHJKLMNPQRSTVWXZ', GONE=6000, PAUSE=7000, HIT=3;
const num = (x,max=1e5) => Number.isFinite(x)?Math.max(0,Math.min(max,x)):0;
// an invite link looks like /?room=GMHZ
let invite=(new URLSearchParams(location.search).get('room')||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
let G, room=null, state='wait', V=null, err='', lastSec='';

const net = () => state==='ok';
const pub = p => V?.room.presence(p).catch(()=>{});
const opp = () => { const o=V?.opp; return o&&o.match===V.match?{i:num(o.i,9),pts:num(o.pts),left:num(o.left,1),res:Array.isArray(o.res)?o.res.slice(0,5).map(x=>num(x)):[],boo:!!o.boo}:{i:0,pts:0,left:1,res:[],boo:false}; };
const name = () => G.esc(String(V?.opp?.nick||'').replace(/[\p{C}]/gu,'').trim().slice(0,14)||'Your rival');
const tot = r => r.reduce((a,b)=>a+b,0);

async function connect(){
  try { room = await window.claude?.use?.('room') ?? null; state=room?'ok':'none'; } catch { state='none'; }
  if(G.S.view==='vs'&&!V) G.draw();
}
async function enter(code,host){
  const nick=($('vs-nick')?.value||'').trim().slice(0,14); G.save.nick=nick; G.keep(); err='';
  if(invite){ invite=''; history.replaceState(null,'',location.pathname); }
  code=code.toUpperCase().replace(/[^A-Z]/g,'');
  if(code.length!==4){ err='Room codes are 4 letters.'; return G.draw(); }
  $('app').querySelectorAll('button').forEach(b=>b.disabled=true);
  try {
    const r=await room.join('tc-'+code.toLowerCase());
    V={room:r,code,host,match:0,opp:null,oppId:null,seen:0,at:performance.now(),hits:0,want:0,done:0};
    await r.presence({g:'tc1',host,nick,t:Date.now(),match:0,want:0});
    r.onPeers(sync,()=>{ leave(); err='The connection dropped. Try making a new room.'; G.S.view='vs'; G.draw(); });
  } catch { V=null; err='Couldn’t open that room. Check your internet and try again.'; }
  G.S.view='vs'; G.draw();
}
function leave(){ const v=V; V=null; v?.room.leave().catch(()=>{}); }
const resting = () => ['vs','end'].includes(G.S.view);

function sync(){
  if(!V) return;
  const now=performance.now(), ps=V.room.peers().filter(p=>p.kind==='viewer'&&p.presence?.g==='tc1'), me=ps.find(p=>p.sameTab);
  let o=ps.find(p=>p.peer===V.oppId);
  if(!o&&resting()&&(!V.oppId||now-V.seen>GONE)){
    o=ps.filter(p=>!p.sameTab&&!!p.presence.host!==V.host).sort((a,b)=>num(a.presence.t,1e15)-num(b.presence.t,1e15))[0];
    if(o){ V.oppId=o.peer; if(V.host) pub({opp:o.peer}); else V.match=num(o.presence.match); }
    else if(V.oppId&&G.S.view==='vs'){ V.oppId=null; V.opp=null; if(V.host) pub({opp:null}); }
  }
  if(o){ V.opp=o.presence; V.seen=now; }
  V.gone=!!V.oppId&&!o&&now-V.seen>GONE;
  V.full=!V.host&&!!V.opp?.opp&&!!me&&V.opp.opp!==me.peer;
  if(o&&!V.full){
    if(V.host&&resting()&&V.want===V.match+1&&o.presence.want===V.want){ const seed=Math.random()*2**31|0; begin(V.match+1,seed); }
    else if(!V.host&&me&&o.presence.opp===me.peer&&num(o.presence.match)>V.match) begin(num(o.presence.match),num(o.presence.seed,2**31));
    const h=num(o.presence.hits,999);
    if(o.presence.match===V.match&&h>V.hits){ V.hits=h; if(G.S.view==='play'&&opp().i===G.S.i) hit(); }
  }
  refresh();
}
function begin(match,seed){
  Object.assign(V,{match,want:0,hits:0,done:0,mine:0,go:performance.now()+3400}); lastSec='';
  pub({match,seed,want:0,hits:0,i:0,pts:0,left:1,res:[],boo:false});
  G.begin(seed);
}
function hit(){ G.S.left-=HIT; G.tomato(); $('say').textContent=`${String(V.opp.nick||'Your rival').slice(0,14)} hit Rock legend and threw a tomato at you!`; }
const ready = () => { V.want=V.match+1; pub({want:V.want}); sync(); if(V&&resting()) G.draw(); };

// called by the game
function guessed(good,v){ pub({pts:good,left:G.S.left/24,boo:!!G.S.grabs.at(-1)?.boo,...(v>=93&&!G.S.grabs.at(-1)?.boo?{hits:++V.mine}:{})}); }
function finished(){ pub({pts:G.S.res.at(-1).v,left:0,res:G.S.res.map(r=>r.v)}); V.done=0; }
function nextSong(){ pub({i:G.S.i,pts:0,left:1,boo:false}); }

const line = () => { const o=opp(), out=o.res.length>G.S.i; return `<b>${name()}</b><span class="vbar"><i style="width:${out?0:Math.round(o.left*100)}%"></i></span><strong>${V.gone?'left':out?`${o.res[G.S.i]} final`:o.pts}</strong>`; };
const box = () => {
  const o=opp(), out=o.res.length>G.S.i;
  if(V.gone) return `<p class="vsnote"><b>${name()} left the room.</b></p>`;
  if(!out) return `<div class="vsline">${line()}</div><p class="vsnote">${name()} is still on stage…</p>`;
  const a=G.S.res[G.S.i].v,b=o.res[G.S.i], last=G.S.i===4;
  return `<p class="vsnote"><b>${a>b?'You won this song!':a<b?`${name()} won this song.`:'Dead heat!'}</b> You ${a}, ${name()} ${b}.</p><p class="vsnote">Overall: you ${tot(G.S.res.map(r=>r.v))}, ${name()} ${tot(o.res)}. ${last?'Final result':'Next song'} in <span id="vs-sec">${Math.ceil(PAUSE/1000)}</span></p>`;
};
let shown='';
function refresh(force){
  if(!V) return; const v=G.S.view;
  if(v==='play'&&$('vsline')) $('vsline').innerHTML=line();
  if(v==='reveal'&&$('vsbox')){ const h=box(); if(force||h!==shown){ shown=h; $('vsbox').innerHTML=h; } }
  if(v==='vs'||v==='end'){ const h=[!!V.opp,V.gone,V.full,V.opp?.want,V.opp?.nick,opp().res.length].join(); if(h!==V.key){ V.key=h; G.draw(); } }
}
let beat=0;
function loop(){
  if(!V) return; const now=performance.now();
  if(now-beat>500){ beat=now; if(G.S.view==='play') pub({left:Math.round(G.S.left/24*100)/100}); sync(); if(!V) return; }
  if(G.S.view==='count'){ const s=Math.ceil((V.go-now-400)/1000); if(now>=V.go) G.go(); else if(s!==lastSec){ lastSec=s; $('vs-count').textContent=s>0?s:'Go!'; G.beep([s>0?520:780]); } }
  if(G.S.view==='reveal'){
    const out=opp().res.length>G.S.i;
    if(out||V.gone){ V.done||=now; const s=Math.ceil((PAUSE-(now-V.done))/1000); if($('vs-sec')) $('vs-sec').textContent=Math.max(1,s); if(s<=0){ V.done=0; G.next(V.gone&&!out); } }
  }
}

const readyBtn = t => V.want?`<button class="big" disabled>Waiting for ${name()}…</button>`:`<button class="big" id="vs-ready">${t}</button>`;
const VIEWS = {
  vs(){
    const wrap = s => `<div class="card vs"><h2>Versus</h2>${s}</div>`, back='<button class="ghost" id="vs-back">Back</button>';
    if(!V){
      if(state==='wait') return wrap(`<p>Connecting…</p>${back}`);
      if(state==='none') return wrap(`<p>Versus can’t connect right now. Check your internet and reload the page.</p>${back}`);
      return wrap(`<p>Same five prompts, same time. Highest total wins, and every Rock legend guess throws a tomato at your rival.</p>
        <label for="vs-nick">Your stage name</label><input id="vs-nick" maxlength="14" autocomplete="off" placeholder="Optional" value="${G.esc(G.save.nick||'')}">
        <button class="big wide" id="vs-make">Make a room</button>
        <form id="vs-join"><input id="vs-code" aria-label="Room code" placeholder="Room code" value="${invite}" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="risk">Join</button></form>
        <p class="hint" role="alert">${err}</p>${back}`);
    }
    const quit='<button class="ghost" id="vs-leave">Leave room</button>';
    if(V.full) return wrap(`<p>Room ${V.code} already has two players.</p>${quit}`);
    const code=`<p class="code" aria-label="Room code ${[...V.code].join(' ')}">${V.code}</p>`;
    if(!V.opp||V.gone) return wrap(`${code}<p>${V.host?'Give your rival this code. They tap Versus and type it in, or just open your invite link.':performance.now()-V.at>8000?'Nobody has opened this room. Check the code with your friend.':'Looking for the other player…'}</p><div class="row">${V.host?'<button class="big" id="vs-copy">Copy invite link</button>':''}${quit}</div>`);
    return wrap(`${code}<p><b>${name()}</b> is here${V.opp.want===V.match+1?' and ready':''}.</p><div class="row">${readyBtn('I’m ready')}${quit}</div>`);
  },
  count(){ return `<div class="card vs"><h2>You vs ${name()}</h2><p class="code" id="vs-count" role="status">3</p></div>`; },
  reveal(top){ shown=box(); return `${top}<div id="vsbox" role="status">${shown}</div></div>`; },
  end(){
    const o=opp(), a=G.total(), b=tot(o.res), win=V.short||a>b;
    return `<div class="card"><div class="tot"><strong>${a}</strong><div><b>${V.short?'You win!':a===b?'It’s a tie!':win?'You win!':`${name()} wins`}</b><span>${V.short?`${name()} left the room`:`${name()} scored ${b}`}</span></div></div>
    <ol class="log duel"><li><span></span><b>You</b><b>${name()}</b></li>${G.S.res.map((r,i)=>`<li><span>${G.esc(G.S.ids[i])}</span><strong class="${r.v>=(o.res[i]||0)?'up':''}">${r.v}</strong><strong class="${(o.res[i]||0)>=r.v?'up':''}">${o.res[i]??'–'}</strong></li>`).join('')}</ol>
    <div class="row">${V.gone?'':readyBtn('Rematch')}<button class="ghost" id="vs-leave">Leave room</button></div>${!V.want&&V.opp?.want===V.match+1?`<p class="hint">${name()} wants a rematch!</p>`:''}</div>`;
  }
};
function bind(){
  const on=(id,f)=>$(id)?.addEventListener('click',f);
  on('vs-back',()=>{ G.S.view='home'; G.draw(); });
  on('vs-make',()=>enter(Array.from({length:4},()=>LETTERS[Math.random()*LETTERS.length|0]).join(''),true));
  $('vs-join')?.addEventListener('submit',e=>{ e.preventDefault(); enter($('vs-code').value,false); });
  on('vs-leave',()=>{ leave(); G.S.mode=''; G.S.view='home'; G.draw(); });
  on('vs-ready',ready);
  on('vs-copy',async()=>{ const link=`${location.origin}/?room=${V.code}`; try{ await navigator.clipboard.writeText(link); $('vs-copy').textContent='Link copied'; }catch{ $('vs-copy').textContent=link; } });
}
window.Versus = {
  init(game){ G=game; if(invite){ G.S.view='vs'; G.draw(); } connect(); setInterval(loop,100); },
  open(){ err=''; G.S.view='vs'; G.draw(); }, live:()=>!!V, VIEWS, bind, guessed, finished, nextSong, leave, refresh,
  playLine:()=>`<div class="vsline" id="vsline">${line()}</div>`, short(x){ V.short=x; }, won:()=>V.short||G.total()>=tot(opp().res)
};
}
