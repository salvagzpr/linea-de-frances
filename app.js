// Reproductor. Los datos y el audio los sirve datos.js.
{
const $=i=>document.getElementById(i),C=['#0b8a5a','#c2452d','#7a4aa0','#a36a00','#1579a8','#b03070','#4d7a1e'];
const MODES=[['sigue','Seguir','Suena la parte elegida y continúa con las siguientes, tal como está grabado.'],['repite','Repetir','Repite la parte elegida en bucle hasta que toque otra.'],['espera','Pausar','Suena solo la parte elegida. Pulse reproducir para oír la siguiente: útil para traducir el ejercicio por escrito.'],['hueco','Tu turno','Tras cada parte deja un silencio algo más largo que ella, para repetirla en voz alta, y pasa a la siguiente.']];
const SP=[.6,.75,.9,1,1.15];
let D=[],S={n:1,i:0,seg:true,mode:'sigue',sp:1,chain:false,done:[]},stops=[],tok=0,wait=null,ready=false,want=false;
try{Object.assign(S,JSON.parse(localStorage.getItem('frances')||'{}'))}catch{}
const save=()=>{try{localStorage.setItem('frances',JSON.stringify(S))}catch{}};
const au=new Audio();au.preservesPitch=true;const cache=new Map();
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function blob(n){if(!cache.has(n)){const L=D[n-1],p=Datos.audio(n,L[5]).then(u=>u);p.catch(()=>cache.delete(n));cache.set(n,p);
 if(cache.size>4){const k=[...cache.keys()].find(k=>Math.abs(k-S.n)>1&&k!==n);if(k){cache.get(k).then(u=>URL.revokeObjectURL(u),()=>{});cache.delete(k)}}}return cache.get(n)}
// Dos estados: S.seg (lectura seguida del diálogo, por defecto) o una parte elegida en el trayecto (S.i).
function build(L){const o=[],N=L[4][0];
 for(const[c,a,b]of L[4]){const v=+c.slice(1);if(c==='S00')o.push({k:'o',l:'Título',x:'Título de la lección',a:N[1],b});else if(c[0]==='S')o.push({k:'s',l:v,x:'Diálogo, frase '+v,a,b});else if(c==='T00')o.push({k:'o t',l:'Ejerc.',x:'Ejercicio 1: traduzca',a,b});else if(c[0]==='T')o.push({k:'t',l:v,x:'Ejercicio 1, frase '+v,a,b})}
 return o}
// Fin del diálogo: en las lecciones que lo traen leído de corrido, esa lectura; en las demás, la última frase.
const finSeg=L=>L[3]?L[3][1]:Math.max(...L[4].filter(m=>m[0][0]==='S').map(m=>m[2]));
function clr(){if(wait){clearTimeout(wait);wait=null}$('gap').getAnimations().forEach(a=>a.cancel())}
const suave=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
function ui(){const on=!au.paused||!!wait;[...$('stops').querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-current',!S.seg&&j===S.i));
 $('train').classList.toggle('libre',S.seg);
 if(!S.seg){$('train').style.transform=`translateX(${S.i*58}px)`;const ln=$('line');ln.scrollTo({left:S.i*58-ln.clientWidth/2+45,behavior:suave()})}
 $('st').textContent=S.seg?'Lectura seguida':stops[S.i].x;$('seg').setAttribute('aria-pressed',S.seg);
 $('ic').setAttribute('d',on?'M6 4h4v16H6zM14 4h4v16h-4z':'M7 4v16l13-8z');$('play').setAttribute('aria-label',on?'Pausa':'Reproducir');$('pl').classList.toggle('go',on);
 $('pl').classList.toggle('cinco',S.seg);$('pF').setAttribute('aria-label',S.seg?'Retroceder 5 segundos':'Frase anterior o repetir esta');$('nF').setAttribute('aria-label',S.seg?'Avanzar 5 segundos':'Frase siguiente')}
function play(){want=true;if(!ready)return;au.playbackRate=S.sp;au.play().catch(()=>{$('st').textContent='Pulse reproducir para empezar'})}
const rango=()=>S.seg?[0,segFin]:[stops[S.i].a,stops[S.i].b];
function to(i,go=true){clr();S.seg=false;S.i=Math.max(0,Math.min(stops.length-1,i));if(ready)au.currentTime=stops[S.i].a;held=false;save();ui();if(go)play();tick()}
function seguida(go=true){clr();S.seg=true;S.i=0;held=false;if(ready)au.currentTime=0;$('line').scrollTo({left:0,behavior:suave()});save();ui();if(go)play();tick()}
let held=false,segFin=1;
function toggle(){if(wait){clr();au.pause();held=true;want=false;ui();return}
 if(au.paused&&!(want&&!ready)){if(held){held=false;return !S.seg&&S.i<stops.length-1?to(S.i+1):seguida()}play()}else{want=false;au.pause();ui()}}
async function load(n,go){const t=++tok;clr();au.pause();ready=false;held=false;want=go;S.n=n;S.i=0;S.seg=true;const L=D[n-1];stops=build(L);segFin=finSeg(L);save();
 $('num').textContent='Lección '+n+(stops.some(p=>p.k==='t')?'':' · Repaso, sin ejercicio');$('tit').textContent=L[1];const s=$('sign');s.classList.remove('in');void s.offsetWidth;s.classList.add('in');
 $('stops').innerHTML='<svg id="train" viewBox="0 0 46 26" aria-hidden="true"><rect x="1" y="2" width="44" height="20" rx="5" fill="var(--blue)"/><path d="M6 6h9v8H6zM18 6h9v8h-9zM30 6h10v8H30z" fill="#fff"/><path d="M1 17h44" stroke="var(--red)" stroke-width="3"/><circle cx="11" cy="23" r="3"/><circle cx="35" cy="23" r="3"/></svg>'+stops.map((p,j)=>`<button class="${p.k}" data-j="${j}" aria-label="${p.x}"><i></i>${p.l}</button>`).join('');
 $('done').checked=S.done.includes(n);$('line').scrollLeft=0;map();ui();tick();
 if('mediaSession'in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:n+'. '+L[1],artist:'Francés'})}catch{}
 try{const u=await blob(n);if(t!==tok)return;au.src=u;await new Promise((r,j)=>{au.onloadedmetadata=r;au.onerror=j});if(t!==tok)return;ready=true;au.playbackRate=S.sp;au.currentTime=S.seg?0:stops[S.i].a;if(want)play();if(n<D.length)blob(n+1).catch(()=>{})}
 catch{if(t===tok){want=false;$('st').textContent='No se ha podido abrir el audio de esta lección. Vuelva a cargar los archivos al final de la página.'}}}
function fin(){au.pause();if(S.chain&&S.n<D.length)load(S.n+1,true);else{held=true;want=false;ui();$('st').textContent=S.seg?'Fin del diálogo':'Fin de la lección '+S.n}}
function tick(){const t=ready?au.currentTime:S.seg?0:stops[S.i].a,[a,b]=rango();if(!drag){$('seek').max=b-a;$('seek').value=t-a}$('tm').textContent=fmt(Math.min(Math.max(0,t-a),b-a))+' / '+fmt(b-a);
 // En la lectura seguida el tren avanza en proporción al tiempo: es orientativo, no marca la frase exacta.
 if(S.seg){const ult=stops.filter(p=>p.k==='s').length,x=Math.min(1,t/b)*ult*58,ln=$('line');$('train').style.transform=`translateX(${x}px)`;if(ready&&!au.paused&&x>ln.scrollLeft+ln.clientWidth-90&&x<ln.scrollLeft+ln.clientWidth+30)ln.scrollTo({left:x-30,behavior:suave()})}
 if(!ready||au.paused||wait||held)return;
 if(S.seg){if(t>=b)fin();return}
 const p=stops[S.i],last=S.i===stops.length-1;
 if(S.mode==='sigue'){let j=S.i;stops.forEach((q,k)=>{if(t>=q.a-.05)j=k});if(j!==S.i){S.i=j;save();ui()}else if(last&&t>=b)fin();return}
 if(t<b)return;au.pause();
 if(p.k==='o t')return to(S.i+1);
 if(S.mode==='repite'){wait=setTimeout(()=>{wait=null;to(S.i)},700);return}
 if(S.mode==='espera'){if(last)return fin();held=true;want=false;ui();return}
 const w=((b-a)*1.4/S.sp+.8)*1000;wait=setTimeout(()=>{wait=null;last?fin():to(S.i+1)},w);$('st').textContent=p.x+': su turno';$('gap').animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],w)}
let drag=false;
function map(){$('cnt').textContent=S.done.length?`Terminadas: ${S.done.length} de 100`:'Toque una parada para abrir la lección';for(const b of $('wk').querySelectorAll('button')){const n=+b.dataset.n;b.classList.toggle('d',S.done.includes(n));b.setAttribute('aria-current',n===S.n)}}
function seg(){$('mode').innerHTML=MODES.map(m=>`<button data-v="${m[0]}" aria-pressed="${m[0]===S.mode}">${m[1]}</button>`).join('');$('hint').textContent=MODES.find(m=>m[0]===S.mode)[2];$('speed').innerHTML=SP.map(v=>`<button data-v="${v}" aria-pressed="${v===S.sp}">${String(v).replace('.',',')}×</button>`).join('')}
const on=(id,e,f)=>$(id).addEventListener(e,f),bt=(id,f)=>on(id,'click',e=>{const b=e.target.closest('button');if(b)f(b)});
bt('mode',b=>{const w=!!wait;clr();S.mode=b.dataset.v;held=false;save();seg();if(w)play();ui()});bt('speed',b=>{S.sp=+b.dataset.v;au.playbackRate=S.sp;save();seg()});
bt('stops',b=>to(+b.dataset.j));on('seg','click',()=>seguida());on('play','click',toggle);
const salto=d=>{if(!ready)return;held=false;au.currentTime=Math.max(0,Math.min(segFin-.1,au.currentTime+d));ui();tick()};
const next=()=>S.seg?salto(5):S.i<stops.length-1?to(S.i+1):S.n<D.length&&load(S.n+1,true);
const back=()=>S.seg?salto(-5):to(!held&&au.currentTime>stops[S.i].a+1.2||held?S.i:S.i-1);on('nF','click',next);on('pF','click',back);
on('pL','click',()=>S.n>1&&load(S.n-1,!au.paused||!!wait));on('nL','click',()=>S.n<100&&load(S.n+1,!au.paused||!!wait));
on('seek','pointerdown',()=>drag=true);on('seek','change',()=>drag=false);on('seek','input',()=>{if(!ready)return;clr();held=false;au.currentTime=rango()[0]+ +$('seek').value;ui();tick()});
on('done','change',e=>{S.done=S.done.filter(x=>x!==S.n);if(e.target.checked)S.done.push(S.n);save();map()});on('chain','change',e=>{S.chain=e.target.checked;save()});
const open=n=>{load(n,true);scrollTo({top:0,behavior:'smooth'})};bt('wk',b=>open(+b.dataset.n));
on('go','change',()=>{const v=$('go').value.trim().toLowerCase();if(!v)return;const n=parseInt(v),L=n>=1&&n<=100?D[n-1]:D.find(l=>l[1].toLowerCase().includes(v));if(L){$('go').value='';$('go').blur();open(L[0])}else $('cnt').textContent='Ninguna lección coincide con «'+v+'»'});
addEventListener('keydown',e=>{if(e.target.closest('input:not([type=checkbox])')||e.ctrlKey||e.metaKey||!stops.length)return;if(e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='ArrowLeft'){e.preventDefault();back()}else if(e.key===' '&&!e.target.closest('button,input')){e.preventDefault();toggle()}});
au.addEventListener('ended',()=>{if(!held)fin()});au.addEventListener('play',ui);au.addEventListener('pause',()=>{if(!wait&&!held)ui()});
if('mediaSession'in navigator)for(const[a,f]of[['play',toggle],['pause',toggle],['previoustrack',back],['nexttrack',next]])try{navigator.mediaSession.setActionHandler(a,f)}catch{}
setInterval(()=>{if(stops.length)tick()},40);$('chain').checked=S.chain;seg();
function plano(){let h='';for(let w=0;w<15;w++){h+=`<div class="r" style="--c:${C[w%7]}">`;for(let n=w*7+1;n<=Math.min(100,w*7+7);n++)h+=`<button data-n="${n}" class="${n%7?'':'v'}"><b>${n}</b></button>`;h+='</div>'}$('wk').innerHTML=h;
 const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');D.forEach(l=>{const b=$('wk').querySelector(`[data-n="${l[0]}"]`);b.title=l[1];b.setAttribute('aria-label',`Lección ${l[0]}: ${l[1]}`)});$('dl').innerHTML=D.map(l=>`<option value="${l[0]}. ${esc(l[1])}">`).join('');load(S.n,false)}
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
