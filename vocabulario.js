// Vocabulario de francés. Mismo motor y misma hoja que Idiomas: aquí solo hay pantalla.
// La dirección del script y la hoja llegan con el enlace personal (#enlace=script|hoja) y no están en este repositorio, que es público.
const Voc=(()=>{
const $=i=>document.getElementById(i),K='frances-voc',G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),llana=s=>String(s).toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'").trim();
const lee=t=>{const m=String(t).match(/#enlace=(.+)$/);if(!m)return;let a;try{a=decodeURIComponent(m[1].trim()).split('|')}catch{return}if(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(a[0])&&/^[\w-]{30,}$/.test(a[1]||''))return{u:a[0],h:a[1]}};
const n=lee(location.hash);if(n){P(K+'-enlace',n);history.replaceState(null,'',location.pathname+location.search)}
let E=G(K+'-enlace'),L=G(K,[]),cola=G(K+'-cola',[]),orden='n',ver=40,abierta=null,res=null,leido=0,mandando=false;
const enlace=()=>location.origin+location.pathname+'#enlace='+encodeURIComponent(E.u+'|'+E.h),sin=x=>x&&x!=='Sin datos'?x:'';
/** CSV de Google: comillas dobles, saltos de línea dentro de las celdas. */
function csv(t){const f=[];let c='',q=false,l=[];for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){l.push(c);c=''}else if(x==='\n'){l.push(c);f.push(l);l=[];c=''}else if(x!=='\r')c+=x}if(c||l.length){l.push(c);f.push(l)}return f}
const fila=(r,i)=>({w:r[0],cat:r[1],def:r[2],eje:r[3],tra:r[4],ori:r[6],eti:sin(r[7]),ace:sin(r[8]),i});
async function trae(){if(!E)return;const q=new URLSearchParams({tqx:'out:csv',sheet:'Français',headers:'1',tq:'select A,B,C,D,E,F,G,H,I'});const r=await fetch(`https://docs.google.com/spreadsheets/d/${E.h}/gviz/tq?${q}`,{credentials:'omit'});if(!r.ok)throw Error('hoja');const f=csv(await r.text()).slice(1).filter(x=>x[0]).map(fila);
 // Una respuesta vacía o recortada no borra lo guardado en el móvil.
 if(!f.length||f.length<L.length/2)throw Error('corta');L=f;leido=Date.now();P(K,L);cola=cola.filter(w=>!esta(w));P(K+'-cola',cola)}
const esta=w=>L.find(x=>llana(x.w)===llana(w));
const manda=async w=>{const r=await fetch(E.u,{method:'POST',body:JSON.stringify({idioma:'fr',palabra:w})});return r.json()};
async function envia(){if(mandando||!E||!cola.length)return;mandando=true;let algo=false;for(const w of[...cola])try{const r=await manda(w);if(!r.ok&&r.motivo==='tope')break;cola=cola.filter(x=>x!==w);P(K+'-cola',cola);if(r.ok)algo=true;else dice(`«${w}» no se ha guardado: ${r.motivo||'la hoja no la admite'}.`)}catch{break}mandando=false;if(algo)await trae().catch(()=>{});lista()}
const dice=t=>$('vav').textContent=t;
const voz=t=>{const s=new SpeechSynthesisUtterance(t);s.lang='fr-FR';s.rate=.9;const v=speechSynthesis.getVoices().find(v=>/^fr[-_]FR/i.test(v.lang));if(v)s.voice=v;speechSynthesis.cancel();speechSynthesis.speak(s)};
const oir=w=>'speechSynthesis'in window?`<button type="button" class="oir" data-oir="${h(w)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9zM16.5 8a5 5 0 010 8l1.2 1.4a7 7 0 000-10.8z"/></svg>Oír</button>`:'';
const cuerpo=(x,t)=>`${t?`<h2 lang="fr">${h(x.w)}</h2>`:''}${x.cat?`<p class="cat" lang="fr">${h(x.cat)}</p>`:''}${x.tra?`<p class="tra">${h(x.tra)}</p>`:''}${x.def?`<p lang="fr">${h(x.def)}</p>`:''}${x.eje?`<p class="eje" lang="fr">${h(x.eje)}</p>`:''}${x.ace&&x.ace.includes('\n')?`<details><summary>Todos los significados</summary><p class="ace" lang="fr">${h(x.ace)}</p></details>`:''}${x.eti?`<p class="eti" lang="fr">${h(x.eti)}</p>`:''}`;
function lista(){const f=llana($('pal').value),t=[...cola.filter(w=>!esta(w)).map((w,i)=>({w,pend:1,i:1e6+i})),...L].filter(x=>!f||llana(x.w).includes(f)||llana(x.tra||'').includes(f));
 t.sort(orden==='a'?(a,b)=>llana(a.w).localeCompare(llana(b.w)):(a,b)=>b.i-a.i);let l='';
 $('vcn').textContent=!L.length&&!cola.length?(E?'Todavía no hay palabras.':''):f?`${t.length} de ${L.length} coinciden`:`${L.length} palabras, las mismas que en Idiomas`;
 $('pals').innerHTML=t.slice(0,ver).map(x=>{const a=(llana(x.w)[0]||'').toUpperCase(),c=orden==='a'&&!f&&a!==l?`<div class="let">${l=a}</div>`:'',s=abierta===x.w;return`${c}<div class="pal${x.pend?' pend':''}"><button aria-expanded="${s}" data-w="${h(x.w)}"><h3 lang="fr">${h(x.w)}</h3><span>${h(x.tra||'')}</span></button>${s?`<div class="det">${cuerpo(x)||'<p>El diccionario la completará en menos de una hora.</p>'}<div>${oir(x.w)}</div></div>`:''}</div>`}).join('');$('mas').hidden=t.length<=ver}
function pinta(){$('con').hidden=!!E;$('otro').hidden=!E;$('lis').hidden=!E&&!L.length;$('bus').hidden=!E;lista()}
function ficha(){$('res').hidden=!res;if(!res)return;const y=esta(res.w)||cola.some(w=>llana(w)===llana(res.w));$('res').innerHTML=cuerpo(res,1)+`<div class="fil">${y?'<strong>Ya está en su vocabulario</strong>':'<button type="button" id="gua">Guardar</button>'}${oir(res.w)}</div>`}
async function busca(w){w=w.normalize('NFC').replace(/\s+/g,' ').trim();if(!w)return;res=null;ficha();const y=esta(w);if(y){res=y;dice('');ficha();return}
 if(!/^\p{L}[\p{L}\p{M}'’ -]{0,39}$/u.test(w))return dice('Escriba solo la palabra, sin números ni signos.');dice('Buscando en el diccionario…');
 try{const r=await fetch(E.u+'?'+new URLSearchParams({idioma:'fr',palabra:w})).then(r=>r.json());if(llana($('pal').value)!==llana(w))return;if(!r.ok)return dice(`«${w}» no aparece en el diccionario francés. Revise la ortografía y las tildes.`);res={w,cat:r.categoria,def:r.definicion,eje:r.ejemplo,tra:r.traduccion,eti:sin(r.etimologia),ace:sin(r.acepciones)};dice('');ficha()}
 catch{if(!cola.includes(w)){cola.push(w);P(K+'-cola',cola)}dice(`Sin conexión con el diccionario. «${w}» queda apuntada y se enviará sola.`);lista()}}
async function guarda(){const w=res.w,b=$('gua');b.disabled=true;b.textContent='Guardando…';cola.push(w);P(K+'-cola',cola);await envia();if(esta(w))dice('Guardada. Ya está también en Idiomas.');else if(cola.includes(w))dice('Apuntada en este dispositivo. Se enviará cuando haya conexión.');ficha();lista()}
$('bus').onsubmit=e=>{e.preventDefault();$('pal').blur();busca($('pal').value)};$('pal').oninput=()=>{res=null;ficha();dice('');ver=40;lista()};
$('voc').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='gua')guarda();else if(b.dataset.oir)voz(b.dataset.oir);else if('w'in b.dataset){abierta=abierta===b.dataset.w?null:b.dataset.w;lista()}else if(b.closest('#ord')){orden=b.dataset.v;ver=40;for(const x of $('ord').children)x.setAttribute('aria-pressed',x===b);lista()}
 else if(b.id==='mas'){ver+=80;lista()}else if(b.id==='une'){const x=lee($('enl').value);if(!x)return dice('Ese texto no es su enlace personal.');P(K+'-enlace',E=x);dice('');abre()}else if(b.id==='cop')navigator.clipboard.writeText(enlace()).then(()=>b.textContent='Copiado')});
$('otro').addEventListener('toggle',async()=>{if(!$('otro').open||$('qr').firstChild)return;if(!window.qrcode)await new Promise(r=>{const s=document.createElement('script');s.src='qrcode.min.js';s.onload=s.onerror=r;document.head.append(s)});const q=qrcode(0,'M');q.addData(enlace());q.make();$('qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})});
async function abre(){pinta();if(!E)return;if(Date.now()-leido>60000)await trae().then(()=>{dice('');lista()},()=>{if(L.length)dice('Sin conexión con la hoja. Se muestran las últimas palabras leídas.');else dice('No se ha podido leer la hoja.')});envia()}
// Los dos apartados son independientes: el audio sigue sonando al pasar a Vocabulario.
function ir(v,foco){const s=v==='voc';$('libro').hidden=s;$('voc').hidden=!s;for(const b of document.querySelectorAll('[data-ir]'))b.dataset.ir===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(s){abre();if(foco&&E)$('pal').focus()}scrollTo(0,0)}
document.querySelector('nav').onclick=e=>{const b=e.target.closest('[data-ir]');if(b)ir(b.dataset.ir)};$('apunta').onclick=()=>ir('voc',true);
addEventListener('online',envia);addEventListener('hashchange',()=>{if(location.hash.startsWith('#enlace='))location.reload()});addEventListener('storage',e=>{if(e.key===K+'-enlace'&&!e.oldValue&&e.newValue)location.reload()});
if(n||new URLSearchParams(location.search).get('v')==='voc')ir('voc',!n);else envia();
return{csv,lee,ir}})();
