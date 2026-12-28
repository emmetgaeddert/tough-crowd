{
const $ = id => document.getElementById(id);
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').replace(/\+/g,'p').replace(/#/g,'sharp').replace(/^(the|a|an) (?=.)/,'').replace(/[^a-z0-9]/g,'').replace(/(.{3,})s$/,'$1');
const cap = s => s.split('/')[0];

/* ---------- prompts ---------- */
const C = COUNTRIES.split('\n').map(l => { const [n,c,k] = l.split('|'); return {n,c,k}; });
const names = f => C.filter(f).map(x => x.n);
const land = LANDLOCKED.split(',');
const el = ELEMENTS.split(','), st = STATES.split(';').map(s => s.split('|'));
const GEO = [
  ['A country in Europe', names(x=>x.c.includes('E'))],
  ['A country in Africa', names(x=>x.c.includes('F'))],
  ['A country in Asia', names(x=>x.c.includes('A'))],
  ['A country in North or Central America or the Caribbean', names(x=>x.c.includes('N'))],
  ['A country with no coastline on any ocean', names(x=>land.includes(cap(x.n)))],
  ...[...'ABCGMSTNPL'].map(l => ['A country that starts with '+l, names(x=>cap(x.n)[0]===l)]),
  ['A country with five letters or fewer', names(x=>cap(x.n).length<6)],
  ['A country that ends in A', names(x=>/a$/.test(cap(x.n)))],
  ['Any country in the world', names(()=>1)],
  ['A capital city in Europe', C.filter(x=>x.c.includes('E')).map(x=>x.k)],
  ['A capital city in Africa', C.filter(x=>x.c.includes('F')).map(x=>x.k)],
  ['A capital city in Asia', C.filter(x=>x.c.includes('A')).map(x=>x.k)],
  ['A capital city in the Americas or the Caribbean', C.filter(x=>/[NS]/.test(x.c)).map(x=>x.k)],
  ['A US state', st.map(x=>x[0])],
  ['A US state that starts with M or N', st.map(x=>x[0]).filter(s=>/^[MN]/.test(s))],
  ['The capital of a US state', st.map(x=>x[1])]
];
const GEN = [
  ['A chemical element', el],
  ['A chemical element that does not end in “ium”', el.filter(e=>!/ium$/.test(cap(e)))],
  ...Object.entries(LISTS).map(([p,l]) => [p, l.split(',')])
];
const build = ([p,l]) => ({p, a:l.map((s,i) => ({n:cap(s), k:s.split('/').map(norm), v:Math.min(100, 10+Math.round(90*i/(l.length-1)/.9))}))});
const Q = Object.fromEntries([...GEO,...GEN].map(q => [q[0], build(q)]));

/* ---------- picking five ---------- */
const rng = s => () => { s = s+0x6D2B79F5|0; let t = Math.imul(s^s>>>15,1|s); t = t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
const shuf = (a,r) => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];} return a; };
const today = () => { const d=new Date(); return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)-20814; };
const slice = (list,n,d) => { const per=Math.floor(list.length/n), b=Math.floor(d/per); return shuf(list,rng(b*7919+n)).slice((d-b*per)*n,(d-b*per)*n+n); };
const five = d => shuf([...slice(GEN,4,d),...slice(GEO,1,d)].map(q=>q[0]), rng(d*31+7));
const randomFive = (r=Math.random) => shuf([...shuf(GEN,r).slice(0,4),...shuf(GEO,r).slice(0,1)].map(q=>q[0]),r);

/* ---------- matching ---------- */
const dist = (a,b) => { let p=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c;} return p[b.length]; };
const find = (q,text) => {
  const t = norm(text); if(!t) return null;
  const hit = q.a.find(x=>x.k.includes(t)); if(hit) return hit;
  if(t.length<5) return null;
  let best=null, bd=t.length>8?3:2;
  for(const x of q.a) for(const k of x.k){ if(k.length<5) continue; const d=dist(t,k); if(d<bd){bd=d;best=x;} }
  return best;
};

/* ---------- the five levels, worst to best ---------- */
const TIERS = [
  {min:0,n:'Farts',m:'💨'},
  {min:28,n:'Lame pop',m:'🎤'},
  {min:50,n:'Banjo solo',m:'🪕'},
  {min:72,n:'Guitar solo',m:'🎸'},
  {min:93,n:'Rock legend',m:'🏆'}
];
const tier = v => TIERS.findLast(t => v>=t.min);
const lv = v => TIERS.indexOf(tier(v));
const icon = (t,size=52) => `<img class="ico" src="art/t${TIERS.indexOf(t)}.webp" width="${size}" height="${size}" alt="">`;

/* ---------- saved things (this browser only) ---------- */
let save = {best:0,streak:0,last:-1,daily:null,mute:false};
try { save = {...save, ...JSON.parse(localStorage.getItem('magpie-v1')||'{}')}; } catch {}
const keep = () => { try { localStorage.setItem('magpie-v1',JSON.stringify(save)); } catch {} };

/* ---------- sound ---------- */
let ac;
const beep = (notes,type='triangle',len=.13) => { if(save.mute) return; try {
  ac ??= new AudioContext(); ac.resume();
  notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.075;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len);});
} catch {} };
/* crowd noise is made on the fly: filtered noise for the roar, detuned voices for woos and boos */
let hush, out;
const ready = () => { ac ??= new AudioContext(); ac.resume(); if(!hush){ hush=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate); const d=hush.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; out=ac.createDynamicsCompressor(); out.connect(ac.destination); } return ac.currentTime; };
const env = (peak,t,up,len) => { const g=ac.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(peak,t+up); g.gain.exponentialRampToValueAtTime(.0001,t+len); g.connect(out); return g; };
const band = (type,f,q,to) => { const b=ac.createBiquadFilter(); b.type=type; b.frequency.value=f; b.Q.value=q; b.connect(to); return b; };
const voice = (type,f0,f1,t,len,to) => { const o=ac.createOscillator(); o.type=type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+len); o.connect(to); o.start(t); o.stop(t+len); };
const noise = (t,len,to) => { const s=ac.createBufferSource(); s.buffer=hush; s.connect(to); s.start(t,Math.random()*.2,len); };
const sound = f => { if(save.mute) return; try { f(ready()); } catch {} };
const cheer = l => sound(t => {
  const len=.7+.5*l;
  noise(t,len,band('bandpass',1300,.5,env(.05+.13*l,t,.12,len)));
  for(let i=0;i<l*4;i++){ const f=260+Math.random()*260, s=t+Math.random()*.3; voice('sawtooth',f,f*1.5,s,.6,band('bandpass',950,2,env(.035+.012*l,s,.08,.6))); }
  for(let i=0;i<l-1;i++){ const s=t+.15+i*.22; voice('sine',1500,2700,s,.35,env(.05,s,.05,.35)); }
});
const boo = () => sound(t => { const g=band('lowpass',430,1.5,env(.5,t,.18,1.5)); for(let i=0;i<12;i++){ const f=95+Math.random()*95; voice('sawtooth',f*1.06,f*.86,t+Math.random()*.1,1.4,band('peaking',330,1,g)); } noise(t,1.2,band('bandpass',300,1,env(.12,t,.2,1.2))); });
const fart = () => sound(t => { const g=env(.5,t,.02,.6), w=ac.createGain(), o=ac.createOscillator(), d=ac.createGain(); w.gain.value=.55; d.gain.value=.45; o.type='square'; o.frequency.setValueAtTime(34,t); o.frequency.linearRampToValueAtTime(17,t+.6); o.connect(d).connect(w.gain); o.start(t); o.stop(t+.6); w.connect(g); voice('sawtooth',125,62,t,.6,band('lowpass',620,2,w)); });

/* ---------- backstage pass ---------- */
// Paste the checkout link here to switch the pass on. While it is empty, every show is free.
const PAY_LINK = '';
const PASS_HASH = '7f4a6820b42ee821f7f1dd97775d85f1dbf624a717859c4cf1b4240ed5ea2b52';
const FREE_SHOWS = 1; // free-play shows a day without the pass, on top of today's show
const selling = () => PAY_LINK.startsWith('https://') && !save.pass;
const freeLeft = () => FREE_SHOWS-(save.free?.day===today()?save.free.n:0);
const offer = () => { $('pay').href=PAY_LINK; $('passmsg').textContent=''; $('pass').showModal(); };
const redeem = async text => {
  const raw=new TextEncoder().encode(text.toUpperCase().replace(/[^A-Z0-9]/g,''));
  const hex=[...new Uint8Array(await crypto.subtle.digest('SHA-256',raw))].map(b=>b.toString(16).padStart(2,'0')).join('');
  if(hex!==PASS_HASH) return $('passmsg').textContent='That code isn’t right. Check it and try again.';
  save.pass=true; keep(); $('pass').close(); cheer(4); crowd('cheer',4,4000); if(S.view!=='play') draw();
};

/* ---------- game ---------- */
// The crowd's patience runs out in FULL seconds. A better guess wins some back, a worse one costs some,
// and every guess makes them a little harder to please.
const FULL = 24, WIN = 7, LOSE = 6, ROUNDS = 5;
let S = {view:'home',mode:'',day:0,ids:[],i:0,left:FULL,grabs:[],res:[]};
let last = 0, tick = 0, draft = '', calm = 0;
const q = () => Q[S.ids[S.i]];
const good = l => l.filter(x=>!x.boo);
const sum = l => good(l).reduce((a,x)=>a+x.v,0);
const total = () => S.res.reduce((a,r)=>a+r.v,0);
const vs = () => S.mode==='vs';
const best = l => good(l).reduce((a,x)=>!a||x.v>a.v?x:a,null);
const esc = s => s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// mood: idle, cheer (with a level 0-4) or boo
function crowd(mood,level=0,hold=2200){
  const b=document.body.dataset; b.mood='idle'; void $('singer').getBoundingClientRect();
  b.mood=mood; b.level=level;
  clearTimeout(calm); if(mood!=='idle') calm=setTimeout(()=>{ b.mood='idle'; },hold);
  if(mood==='cheer'&&level>1) $('confetti').innerHTML=Array.from({length:level*14},(_,i)=>`<rect x="${380+Math.random()*440}" y="${-30-Math.random()*160}" width="9" height="15" fill="${['#ffd447','#35d6e8','#ff7a2e','#fff4e2'][i%4]}" style="--x:${(Math.random()*120-60).toFixed()}px;--r:${(Math.random()*900).toFixed()}deg;animation-delay:${(Math.random()*.5).toFixed(2)}s"/>`).join('');
}

function start(mode){
  if(mode==='free'&&selling()){ if(freeLeft()<1) return offer(); save.free={day:today(),n:FREE_SHOWS-freeLeft()+1}; keep(); }
  S = {view:'play',mode,day:today(),ids:mode==='daily'?five(today()):randomFive(),i:0,left:FULL,grabs:[],res:[]};
  draft=''; crowd('idle'); draw();
}
function submit(text){
  if(S.view!=='play'||!text.trim()) return;
  const say = m => { $('say').textContent=m; $('guess').classList.remove('no'); void $('guess').offsetWidth; $('guess').classList.add('no'); $('answer').select(); beep([170],'square',.09); };
  const a = find(q(),text), prev = S.grabs.at(-1);
  if(!a) return say('Not on the list. Try another.');
  if(S.grabs.some(x=>x.n===a.n)) return say(`You already said ${a.n}.`);
  const bad = !!prev && a.v<prev.v;
  S.grabs.push({n:a.n,v:a.v,boo:bad});
  S.left = bad ? S.left-LOSE : Math.min(FULL,S.left+WIN); tick=Math.ceil(S.left);
  if(bad){ boo(); crowd('boo'); }
  else { const l=lv(a.v); cheer(l); if(!l) fart(); crowd('cheer',l,1500+l*500); }
  if(vs()) Versus.guessed(sum(S.grabs),a.v);
  if(S.left<=0) return finish(true);
  draft=''; $('answer').value=''; $('answer').focus({preventScroll:true}); live(); paint();
}
// updates in place, so a phone's keyboard stays open between guesses
function live(){
  const x=S.grabs.at(-1);
  $('trail').innerHTML = S.grabs.length?S.grabs.map(x=>`<li class="${x.boo?'bad':''}">${x.boo?'<img class="ico" src="art/tomato.webp" width="28" height="28" alt="Booed:">':icon(tier(x.v),28)}<b>${esc(x.n)}</b> ${x.boo?'boo':x.v}</li>`).join(''):'<li class="none">Open with something easy, then keep getting better.</li>';
  $('trail').scrollLeft=1e5;
  const s=sum(S.grabs);
  $('b-bank').disabled=!s; $('b-bank').textContent=s?`Drop the mic with ${s}`:'Drop the mic';
  $('answer').placeholder=x?`Beat ${x.v}…`:'Type an answer…';
  if(x) $('say').innerHTML = x.boo?`<b>Boo!</b> ${esc(x.n)} is only ${x.v}. No points. Win them back.`:`<b>${esc(tier(x.v).n)} level.</b> ${['A few polite claps.','Some cheers.','They’re singing along!','The place is jumping!','The crowd goes wild!'][lv(x.v)]}`;
}
function finish(caught){
  const s=sum(S.grabs);
  S.res.push({v:caught?Math.floor(s/2):s,grabs:S.grabs,caught:!!caught});
  if(caught){ boo(); crowd('boo',0,3500); } else { const l=lv(best(S.grabs).v); cheer(Math.max(2,l)); crowd('cheer',Math.max(2,l),3500); }
  S.view='reveal'; if(vs()) Versus.finished(); draw();
}
function next(short){
  if(vs()&&(short===true||S.i===ROUNDS-1)){ Versus.short(short===true); S.view='end'; if(Versus.won()){ cheer(4); crowd('cheer',4,5000); } else { boo(); crowd('boo',0,3500); } return draw(); }
  if(++S.i<ROUNDS){ Object.assign(S,{view:'play',left:FULL,grabs:[]}); draft=''; crowd('idle'); if(vs()) Versus.nextSong(); return draw(); }
  S.i=ROUNDS-1; S.view='end';
  const t=total(); save.best=Math.max(save.best,t);
  if(S.mode==='daily'){ save.streak=save.last===S.day-1?save.streak+1:1; save.last=S.day; save.daily={day:S.day,ids:S.ids,res:S.res}; }
  keep(); cheer(4); crowd('cheer',4,5000); draw();
}
const rank = t => t>=1400?'Sold-out stadium':t>=950?'Headliner':t>=600?'Crowd pleaser':t>=300?'Opening act':t>=100?'Open mic night':'Booed off stage';

const steps = () => `<div class="steps" role="img" aria-label="Song ${S.i+1} of ${ROUNDS}">${S.ids.map((_,i)=>`<i class="${i<S.res.length?'done':i===S.i?'now':''}"></i>`).join('')}</div>`;
const VIEWS = {
  home(){
    const d = save.daily?.day===today();
    return `<div class="home"><h1>Tough Crowd</h1><p class="lead">Every guess has to beat your last one. Get better and they cheer louder. Get worse and they boo.</p>
    <div class="row"><button class="big" id="b-daily">${d?'See today’s show':'Play today’s show'}</button><button class="ghost" id="b-free">Free play</button><button class="ghost" id="b-vs">Versus</button>${selling()?'<button class="ghost" id="b-pass">Backstage Pass, $5</button>':''}</div>
    <ol class="levels" aria-label="Levels, worst to best">${TIERS.map(t=>`<li>${icon(t,46)}<span>${esc(t.n)}</span></li>`).join('')}</ol>
    ${save.pass?'<p class="stats">Backstage Pass: unlimited shows</p>':''}${save.best?`<p class="stats">Best show ${save.best}${save.last>=today()-1&&save.streak?` · ${save.streak}-day streak`:''}</p>`:''}</div>`;
  },
  play(){
    return `<div class="card">${steps()}<h2>${esc(q().p)}</h2>
    <div class="meter" id="meter" role="img" aria-label="How much the crowd likes you"><i></i><img id="boos" src="art/tomato.webp" alt=""><img id="face" src="art/face.webp" alt=""></div>
    ${vs()?Versus.playLine():''}<form id="guess"><input id="answer" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="60"><button class="big">Sing it</button></form>
    <p class="hint" id="say" role="status">Rarer answers are better. Don’t let the crowd get bored.</p>
    <ul class="trail" id="trail"></ul>
    <button class="risk" id="b-bank"></button></div>`;
  },
  reveal(){
    const r=S.res[S.i], got=r.grabs.map(x=>x.n), more=shuf(q().a.filter(x=>x.v>=25&&x.v<=60&&!got.includes(x.n)),rng(S.i*97+S.day)).slice(0,5), top=best(r.grabs);
    const head=`<div class="card">${steps()}<div class="found">${r.caught?'<img class="ico" src="art/tomato.webp" width="72" height="72" alt="">':icon(tier(top.v),72)}<div><b>${r.caught?'Booed off stage':'Mic drop!'}</b><span>${top?`${r.caught?'You keep half. ':''}Best was ${esc(top.n)}, ${esc(tier(top.v).n)} level`:'You never got a cheer.'}</span></div><strong>+${r.v}</strong></div>`;
    if(vs()) return Versus.VIEWS.reveal(head);
    return `${head}
    <p class="rare"><span>You could also have said</span>${more.map(x=>`<em>${esc(x.n)}</em>`).join('')}</p>
    <div class="row"><button class="big" id="b-next">${S.i<ROUNDS-1?'Next song':'See your show'}</button><span class="sum">${total()} so far</span></div></div>`;
  },
  vs:()=>Versus.VIEWS.vs(), count:()=>Versus.VIEWS.count(),
  end(){
    if(vs()) return Versus.VIEWS.end();
    const t=total();
    return `<div class="card"><div class="tot"><strong>${t}</strong><div><b>${rank(t)}</b><span>${S.mode==='daily'?`Today’s show${save.streak>1?` · ${save.streak}-day streak`:''}`:'Free play'} · best ${save.best}</span></div></div>
    <ol class="log">${S.res.map((r,i)=>`<li><span><b>${esc(S.ids[i])}</b><small class="loots">${good(r.grabs).map(x=>icon(tier(x.v),24)).join('')||'No cheers'}${r.caught?' booed off':''}</small></span><strong>${r.v}</strong></li>`).join('')}</ol>
    <div class="row"><button class="big" id="b-again">Play again</button><button class="ghost" id="b-copy">Copy result</button><button class="ghost" id="b-home">Home</button></div>
    <p class="hint" id="copied" role="status">${S.mode==='daily'?selling()?'A new show tomorrow.':'A new show tomorrow. Free play is always open.':''}</p></div>`;
  }
};
const on = (id,f) => $(id)?.addEventListener('click',f);
function draw(){
  $('app').innerHTML = VIEWS[S.view]();
  on('b-daily',()=>{ if(save.daily?.day===today()){ S={...S,...save.daily,view:'end',mode:'daily',i:ROUNDS-1}; draw(); } else start('daily'); });
  on('b-free',()=>start('free')); on('b-pass',offer); on('b-vs',()=>Versus.open()); Versus.bind(); on('b-again',()=>start('free')); on('b-next',next); on('b-bank',()=>finish());
  on('b-home',()=>{S.view='home';draw();});
  on('b-copy',async()=>{
    const text=`Tough Crowd${S.mode==='daily'?' show '+(S.day+1):''}: ${total()} points\n${S.res.map(r=>(good(r.grabs).map(x=>tier(x.v).m).join('')||'–')+(r.caught?' 🍅':'')).join('\n')}\n${rank(total())}`;
    try{ await navigator.clipboard.writeText(text); $('copied').textContent='Copied. Paste it to a friend.'; }catch{ $('copied').textContent=text; }
  });
  if(S.view==='play'){ const a=$('answer'); live(); a.value=draft; a.oninput=()=>draft=a.value; $('guess').onsubmit=e=>{e.preventDefault();submit(a.value);}; a.focus({preventScroll:true}); last=performance.now(); tick=Math.ceil(S.left); paint(); }
  else { const b=$('app').querySelector('.big'); if(b&&!b.disabled&&!['home','vs'].includes(S.view)){ b.disabled=true; setTimeout(()=>{ b.disabled=false; b.isConnected&&b.focus({preventScroll:true}); },350); } }
}
function paint(){ $('meter').style.setProperty('--p',Math.max(0,S.left/FULL)); $('meter').classList.toggle('near',S.left<7); }
function loop(){
  if(S.view!=='play') return;
  const n=performance.now(); S.left-=(n-last)/1000*(1+.07*S.grabs.length); last=n;
  if(S.left<=0) return finish(true);
  paint(); const c=Math.ceil(S.left); if(c<tick){ tick=c; if(c<=5) beep([700],'sine',.05); }
}
const mute=$('mute'), showMute=()=>{mute.textContent=save.mute?'Sound off':'Sound on';mute.setAttribute('aria-pressed',!save.mute);};
mute.onclick=()=>{save.mute=!save.mute;keep();showMute();beep([660]);}; showMute();
$('logo').onclick=()=>{ if(Versus.live()||(S.mode==='daily'&&['play','reveal'].includes(S.view))){ $('leavemsg').textContent=Versus.live()?'Leave the versus room?':'Leave this round? Today’s show will start over.'; return $('leave').showModal(); } S.view='home'; draw(); };
$('quit').onclick=()=>{ Versus.leave(); S.mode=''; $('leave').close(); S.view='home'; draw(); };
$('passform').onsubmit=e=>{ e.preventDefault(); redeem($('passcode').value).catch(()=>{ $('passmsg').textContent='Couldn’t check the code in this browser.'; }); };
$('later').onclick=()=>$('pass').close();
$('stay').onclick=()=>$('leave').close();
const boot = d => { if(d?.S?.view&&d.S.mode!=='vs'&&!['vs','count'].includes(d.S.view)&&d.S.ids.every(i=>Q[i])){ S=d.S; draft=d.draft||''; } draw(); setInterval(loop,60);
  Versus.init({ get S(){ return S; }, save, keep, draw, esc, total, next, beep,
    begin(seed){ S={view:'count',mode:'vs',day:today(),ids:randomFive(rng(seed)),i:0,left:FULL,grabs:[],res:[]}; draft=''; crowd('idle'); draw(); },
    go(){ S.view='play'; S.left=FULL; draw(); }, tomato(){ boo(); crowd('boo'); paint(); } }); };
const hot = window.claude?.hot;
hot?.snapshot(()=>({S,draft}));
hot?.ready?hot.ready(boot):boot(hot?.data);
}
