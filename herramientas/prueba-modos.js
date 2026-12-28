const {chromium}=require('playwright');(async()=>{const b=await chromium.launchPersistentContext('/tmp/pg'+Date.now(),{viewport:{width:390,height:844},args:['--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('CON',m.text()));
await p.addInitScript(()=>{if(!localStorage.frances)localStorage.frances=JSON.stringify({n:8,i:4,mode:'hueco',sp:1,chain:false,done:[1,2]})});
await p.goto('http://127.0.0.1:8124/');await p.setInputFiles('#fs',['privado/indice-lecciones.json','privado/curso.mp3']);await p.waitForSelector('#wk button',{timeout:60000});await p.waitForTimeout(1500);
const T=()=>p.evaluate(()=>[num.textContent,st.textContent,tm.textContent,document.getElementById('seg').ariaPressed,document.querySelector('#stops [aria-current=true]')?.ariaLabel,document.getElementById('play').ariaLabel,document.getElementById('cnt').textContent].join(' | '));
const go=async n=>{await p.click(`#wk [data-n="${n}"]`);await p.waitForTimeout(1800)},sk=v=>p.evaluate(v=>{const s=document.getElementById('seek');s.value=s.max-v;s.dispatchEvent(new Event('input'))},v),W=t=>p.waitForTimeout(t),M=m=>p.click(`#mode [data-v=${m}]`),J=j=>p.click(`#stops [data-j="${j}"]`);
console.log('antiguo',await T());
for(const n of[8,7,14,50,100]){await go(n);console.log(await T(),await p.evaluate(()=>[...document.querySelectorAll('#stops button')].map(b=>b.textContent).join(',')))}
await go(8);await p.screenshot({path:'privado/v2.png'});await p.click('#nF');await W(300);console.log('+5',await T());await sk(1);await W(2000);console.log('fin seg',await T());await p.click('#play');await W(700);console.log('otra vez',await T());
await M('espera');await J(2);await W(3700);console.log('pausar',await T());await p.click('#play');await W(500);console.log('sig',await T());
await J(11);await W(4800);console.log('ejerc->1',await T());
await M('repite');await J(6);await W(4500);console.log('repite',await T());
await M('hueco');await J(6);await W(2000);console.log('turno',await T());await W(3300);console.log('tras',await T());
await M('sigue');await J(1);await W(9500);console.log('sigue',await T());await J(16);await W(4500);console.log('fin',await T());
await p.click('#seg');await W(500);console.log('seg',await T());
await p.click('#chain');await sk(.5);await W(3000);console.log('encadena',await T(),'ancho',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.setViewportSize({width:360,height:740});await J(3);await W(600);await p.emulateMedia({colorScheme:'dark'});await p.screenshot({path:'privado/v2d.png'});await b.setOffline(true);await p.reload();await W(1500);console.log('offline',await T());await b.close()})()
