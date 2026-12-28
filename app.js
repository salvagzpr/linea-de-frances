// Reproductor. Los datos y el audio los sirve datos.js.
{
const $=i=>document.getElementById(i),C=['#0b8a5a','#c2452d','#7a4aa0','#a36a00','#1579a8','#b03070','#4d7a1e'];
const MODES=[['sigue','Seguir','Suena todo seguido, tal como está grabado.'],['hueco','Hueco para repetir','Deja un silencio algo más largo que la frase para que la repita en voz alta y continúa solo.'],['espera','Esperar','Se detiene tras cada frase. Pulse reproducir para oír la siguiente: útil para traducir el ejercicio por escrito.'],['repite','Repetir','Repite la misma frase en bucle hasta que cambie de parada.']];
const SP=[.6,.75,.9,1,1.15];
let D=[],S={n:1,i:0,mode:'sigue',sp:1,chain:false,done:[]},stops=[],dur=1,tok=0,wait=null,ready=false,want=false;
try{Object.assign(S,JSON.parse(localStorage.getItem('frances')||'{}'))}catch{}
const save=()=>{try{localStorage.setItem('frances',JSON.stringify(S))}catch{}};
const au=new Audio();au.preservesPitch=true;const cache=new Map();
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function blob(n){if(!cache.has(n)){const L=D[n-1],p=Datos.audio(n,L[5]).then(u=>u);p.catch(()=>cache.delete(n));cache.set(n,p);
 if(cache.size>4){const k=[...cache.keys()].find(k=>Math.abs(k-S.n)>1&&k!==n);if(k){cache.get(k).then(u=>URL.revokeObjectURL(u),()=>{});cache.delete(k)}}}return cache.get(n)}
function build(L){const o=[];if(L[3])o.push({k:'q',l:'Seguido',x:'Diálogo seguido',a:L[3][0],b:L[3][1]});
 const g=c=>L[4].find(m=>m[0]===c),N=L[4][0],t0=g('S00');o.push({k:'o',l:'Título',x:'Título de la lección',a:N[1],b:t0[2]});
 for(const[c,a,b]of L[4]){const v=+c.slice(1);if(c[0]==='S'&&v)o.push({k:'s',l:v,x:'Diálogo, frase '+v,a,b});if(c==='T00')o.push({k:'o t',l:'Ejerc.',x:'Ejercicio 1: traduzca',a,b});else if(c[0]==='T')o.push({k:'t',l:v,x:'Ejercicio 1, frase '+v,a,b})}
 return o}
function clr(){if(wait){clearTimeout(wait);wait=null}$('gap').getAnimations().forEach(a=>a.cancel())}
function ui(){const p=stops[S.i],on=!au.paused||!!wait;[...$('stops').querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-current',j===S.i));
 $('train').style.transform=`translateX(${S.i*58}px)`;const ln=$('line');ln.scrollTo({left:S.i*58-ln.clientWidth/2+45,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 $('st').textContent=p.x;$('ic').setAttribute('d',on?'M6 4h4v16H6zM14 4h4v16h-4z':'M7 4v16l13-8z');$('play').setAttribute('aria-label',on?'Pausa':'Reproducir');$('pl').classList.toggle('go',on);
 const sec=p.k==='q'?'r':p.k.includes('t')?'t':'s';for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.s===sec)}
function play(){want=true;if(!ready)return;au.playbackRate=S.sp;au.play().catch(()=>{$('st').textContent='Pulse reproducir para empezar';});}
function to(i,go=true){clr();S.i=Math.max(0,Math.min(stops.length-1,i));if(ready)au.currentTime=stops[S.i].a;held=false;save();ui();if(go)play();tick()}
let held=false;
function toggle(){if(wait){clr();au.pause();held=true;want=false;ui();return}
 if(au.paused&&!(want&&!ready)){if(held){held=false;if(S.i<stops.length-1)return to(S.i+1);return to(0)}if(au.ended)return to(0);play()}else{want=false;au.pause();ui()}}
async function load(n,go,i=0){const t=++tok;clr();au.pause();ready=false;held=false;want=go;S.n=n;const L=D[n-1];stops=build(L);S.i=Math.min(i,stops.length-1);dur=L[2];save();
 $('num').textContent='Lección '+n+(n%7?'':' · Repaso');$('tit').textContent=L[1];const s=$('sign');s.classList.remove('in');void s.offsetWidth;s.classList.add('in');
 $('stops').innerHTML='<svg id="train" viewBox="0 0 46 26" aria-hidden="true"><rect x="1" y="2" width="44" height="20" rx="5" fill="var(--blue)"/><path d="M6 6h9v8H6zM18 6h9v8h-9zM30 6h10v8H30z" fill="#fff"/><path d="M1 17h44" stroke="var(--red)" stroke-width="3"/><circle cx="11" cy="23" r="3"/><circle cx="35" cy="23" r="3"/></svg>'+stops.map((p,j)=>`<button class="${p.k}" data-j="${j}" aria-label="${p.x}"><i></i>${p.l}</button>`).join('');
 const T=[['r','Lectura seguida'],['s','Frase a frase'],['t','Ejercicio 1']].filter(([k])=>k==='s'||stops.some(p=>k==='r'?p.k==='q':p.k==='t'));
 $('tabs').innerHTML=T.map(([k,l])=>`<button data-s="${k}">${l}</button>`).join('');
 $('seek').max=dur;$('done').checked=S.done.includes(n);$('line').scrollLeft=0;map();ui();tick();
 if('mediaSession'in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:n+'. '+L[1],artist:'Francés'})}catch{}
 try{const u=await blob(n);if(t!==tok)return;au.src=u;await new Promise((r,j)=>{au.onloadedmetadata=r;au.onerror=j});if(t!==tok)return;ready=true;au.playbackRate=S.sp;au.currentTime=S.i?stops[S.i].a:0;if(want)play();if(n<100)blob(n+1).catch(()=>{})}
 catch{if(t===tok){want=false;$('st').textContent='No se ha podido abrir el audio de esta lección. Vuelva a cargar los archivos al final de la página.'}}}
function fin(){au.pause();if(S.chain&&S.n<100)load(S.n+1,true);else{held=true;want=false;ui();$('st').textContent='Fin de la lección '+S.n}}
function tick(){const t=ready?au.currentTime:stops[S.i]?.a||0;if(document.activeElement!==$('seek')||!drag)$('seek').value=t;$('tm').textContent=fmt(t)+' / '+fmt(dur);
 if(!ready||au.paused||wait)return;const p=stops[S.i];
 if(S.mode==='sigue'){let j=0;stops.forEach((q,k)=>{if(t>=q.a-.05)j=k});if(j!==S.i){S.i=j;save();ui()}return}
 if(t<p.b)return;au.pause();const last=S.i===stops.length-1;
 if(S.mode==='repite'){wait=setTimeout(()=>{wait=null;to(S.i)},700);return}
 if(S.mode==='espera'){if(last)return fin();if(p.k[0]==='o')return to(S.i+1);held=true;want=false;ui();$('st').textContent=p.x+': su turno';return}
 const w=p.k==='s'||p.k==='t'?((p.b-p.a)*1.4/S.sp+.8)*1000:500;wait=setTimeout(()=>{wait=null;last?fin():to(S.i+1)},w);if(w>500){$('st').textContent=p.x+': repita';$('gap').animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],w)}}
let drag=false;
function map(){$('cnt').textContent=S.done.length?`Terminadas: ${S.done.length} de 100`:'Toque una parada para abrir la lección';for(const b of $('wk').querySelectorAll('button')){const n=+b.dataset.n;b.classList.toggle('d',S.done.includes(n));b.setAttribute('aria-current',n===S.n)}}
function seg(){$('mode').innerHTML=MODES.map(m=>`<button data-v="${m[0]}" aria-pressed="${m[0]===S.mode}">${m[1]}</button>`).join('');$('hint').textContent=MODES.find(m=>m[0]===S.mode)[2];$('speed').innerHTML=SP.map(v=>`<button data-v="${v}" aria-pressed="${v===S.sp}">${String(v).replace('.',',')}×</button>`).join('')}
const on=(id,e,f)=>$(id).addEventListener(e,f),bt=(id,f)=>on(id,'click',e=>{const b=e.target.closest('button');if(b)f(b)});
bt('mode',b=>{const w=!!wait;clr();S.mode=b.dataset.v;held=false;save();seg();if(w)play();ui()});bt('speed',b=>{S.sp=+b.dataset.v;au.playbackRate=S.sp;save();seg()});
bt('stops',b=>to(+b.dataset.j));bt('tabs',b=>to(stops.findIndex(p=>b.dataset.s==='r'?p.k==='q':b.dataset.s==='t'?p.k.includes('t'):p.k!=='q')));
on('play','click',toggle);on('nF','click',()=>S.i<stops.length-1?to(S.i+1):S.n<100&&load(S.n+1,true));
const back=()=>to(!held&&au.currentTime>stops[S.i].a+1.2?S.i:held?S.i:S.i-1);on('pF','click',back);
on('pL','click',()=>S.n>1&&load(S.n-1,!au.paused||!!wait));on('nL','click',()=>S.n<100&&load(S.n+1,!au.paused||!!wait));
on('seek','pointerdown',()=>drag=true);on('seek','change',()=>drag=false);on('seek','input',()=>{if(!ready)return;clr();held=false;const t=+$('seek').value;au.currentTime=t;let j=0;stops.forEach((q,k)=>{if(t>=q.a-.05)j=k});S.i=j;save();ui();tick()});
on('done','change',e=>{S.done=S.done.filter(x=>x!==S.n);if(e.target.checked)S.done.push(S.n);save();map()});on('chain','change',e=>{S.chain=e.target.checked;save()});
const open=n=>{load(n,true);scrollTo({top:0,behavior:'smooth'})};bt('wk',b=>open(+b.dataset.n));
on('go','change',()=>{const v=$('go').value.trim().toLowerCase();if(!v)return;const n=parseInt(v),L=n>=1&&n<=100?D[n-1]:D.find(l=>l[1].toLowerCase().includes(v));if(L){$('go').value='';$('go').blur();open(L[0])}else $('cnt').textContent='Ninguna lección coincide con «'+v+'»'});
addEventListener('keydown',e=>{if(e.target.closest('input:not([type=checkbox])')||e.ctrlKey||e.metaKey||!stops.length)return;if(e.key==='ArrowRight'){e.preventDefault();$('nF').click()}else if(e.key==='ArrowLeft'){e.preventDefault();back()}else if(e.key===' '&&!e.target.closest('button,input')){e.preventDefault();toggle()}});
au.addEventListener('ended',()=>{if(S.mode==='sigue')fin()});au.addEventListener('play',ui);au.addEventListener('pause',()=>{if(!wait&&!held)ui()});
if('mediaSession'in navigator)for(const[a,f]of[['play',toggle],['pause',toggle],['previoustrack',back],['nexttrack',()=>$('nF').click()]])try{navigator.mediaSession.setActionHandler(a,f)}catch{}
setInterval(()=>{if(stops.length)tick()},40);$('chain').checked=S.chain;seg();
function plano(){let h='';for(let w=0;w<15;w++){h+=`<div class="r" style="--c:${C[w%7]}">`;for(let n=w*7+1;n<=Math.min(100,w*7+7);n++)h+=`<button data-n="${n}" class="${n%7?'':'v'}"><b>${n}</b></button>`;h+='</div>'}$('wk').innerHTML=h;
 const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');D.forEach(l=>{const b=$('wk').querySelector(`[data-n="${l[0]}"]`);b.title=l[1];b.setAttribute('aria-label',`Lección ${l[0]}: ${l[1]}`)});$('dl').innerHTML=D.map(l=>`<option value="${l[0]}. ${esc(l[1])}">`).join('');load(S.n,false,S.i)}
async function entrar(){D=(await Datos.indice()).lecciones;$('taq').hidden=true;$('pl').hidden=$('map').hidden=false;S.n=Math.min(Math.max(1,S.n),D.length);plano()}
async function taquilla(){const e=await Datos.estado();$('b1').classList.toggle('ok',e.indice);$('b2').classList.toggle('ok',e.audio);return e}
function abrirTaquilla(){au.pause();clr();$('pl').hidden=$('map').hidden=true;$('taq').hidden=false;scrollTo(0,0)}
on('otra','click',async()=>{await Datos.borrar();location.reload()});
on('fs','change',async e=>{const fs=[...e.target.files];if(!fs.length)return;const inp=e.target;inp.disabled=true;$('bar').hidden=false;$('av').textContent='Leyendo los archivos. No cierre la aplicación…';
 try{await Datos.cargar(fs,(k,t)=>{$('bar').firstElementChild.style.width=100*k/t+'%';$('av').textContent=`Guardando la lección ${k} de ${t}…`});const s=await taquilla();
  if(s.indice&&s.audio){$('av').textContent='Listo.';await entrar()}else $('av').textContent=s.indice?'Índice guardado. Falta elegir el MP3.':'Falta elegir el índice y, después, el MP3.'}
 catch(x){await taquilla();$('av').textContent=x.message||'No se han podido leer los archivos. Inténtelo de nuevo.'}
 $('bar').hidden=true;inp.disabled=false;inp.value=''});
taquilla().then(s=>s.indice&&s.audio?entrar():abrirTaquilla()).catch(()=>{abrirTaquilla();$('av').textContent='Este navegador no permite guardar los audios. Ábralo en Chrome, fuera del modo incógnito.'});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
}
