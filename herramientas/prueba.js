const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launchPersistentContext('/tmp/pf'+Date.now(),{viewport:{width:390,height:844},args:['--autoplay-policy=no-user-gesture-required']});
let p=await b.newPage();const svg=fs.readFileSync('icono.svg','utf8');for(const s of[192,512]){await p.setViewportSize({width:s,height:s});await p.setContent('<style>body{margin:0}svg{display:block}</style>'+svg);await p.screenshot({path:`icono-${s}.png`})}
await p.setViewportSize({width:390,height:844});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('CON',m.text()));await p.goto('http://127.0.0.1:8124/');await p.waitForTimeout(800);await p.screenshot({path:'privado/taq.png'});
const T=()=>p.evaluate(()=>['st','tm','tit','av'].map(i=>document.getElementById(i).textContent).join('|'));
await p.setInputFiles('#fs','sw.js');await p.waitForTimeout(400);console.log('malo',await T());
await p.setInputFiles('#fs','privado/indice-lecciones.json');await p.waitForTimeout(400);console.log('ind',await T());
await p.setInputFiles('#fs',['privado/curso.mp3']);await p.waitForSelector('#wk button',{timeout:60000});await p.waitForTimeout(2500);console.log(await T());
await p.click('#mode [data-v=espera]');
for(const [n,j] of [[8,4],[50,6],[91,5],[100,3]]){await p.click(`#wk [data-n="${n}"]`);await p.waitForTimeout(1800);await p.click(`#stops [data-j="${j}"]`);await p.waitForTimeout(500);console.log(n,await T())}
// alineación: energía del WAV en marcas de todas las lecciones muestra
console.log('alin',await p.evaluate(async()=>{const D=(await Datos.indice()).lecciones;let bad=[],n=0;for(const l of D){const u=await Datos.audio(l[0]);const b=await(await fetch(u)).arrayBuffer();URL.revokeObjectURL(u);const x=new Int16Array(b,44),H=32000;if(Math.abs(x.length/H-l[2])>.1)bad.push(['dur',l[0]]);const f=(a,c)=>{let s=0,i=a*H|0,e=c*H|0;for(let k=i;k<e;k++)s+=(x[k]||0)**2;return Math.sqrt(s/(e-i))};for(const[c,a,e]of l[4]){n++;const s=f(a,e);if(s<150||f(a,a+.06)>.35*s||f(e-.06,e)>.35*s)bad.push([l[0],c])}}return n+' '+JSON.stringify(bad)}));
await b.setOffline(true);await p.reload();await p.waitForTimeout(2500);await p.click('#play');await p.waitForTimeout(900);console.log('offline',await T());await p.screenshot({path:'privado/app.png'});await b.close()})()
