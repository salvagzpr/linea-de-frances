// Índice y audio guardados en el dispositivo (IndexedDB). Nada sale de él.
const Datos=(()=>{
let db;
const abrir=()=>db||(db=new Promise((r,j)=>{const q=indexedDB.open('linea-de-frances',1);q.onupgradeneeded=()=>{q.result.createObjectStore('meta');q.result.createObjectStore('audio')};q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)}));
const op=async(s,m,f)=>{const d=await abrir();return new Promise((r,j)=>{const t=d.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>r(q.result);t.onerror=t.onabort=()=>j(t.error)})};
const lee=(s,k)=>op(s,'readonly',o=>o.get(k)),pon=(s,k,v)=>op(s,'readwrite',o=>o.put(v,k));
const indice=()=>lee('meta','indice');
async function estado(){return{indice:!!await indice(),audio:!!await lee('meta','completo')}}
async function borrar(){await op('audio','readwrite',o=>o.clear());await op('meta','readwrite',o=>o.clear())}
async function cargar(files,avance){
 const js=files.find(f=>/json/i.test(f.type)||/\.json$/i.test(f.name)),mp=files.find(f=>f!==js);
 if(js){let i;try{i=JSON.parse(await js.text())}catch{}if(!i||i.formato!=='linea-de-frances'||!Array.isArray(i.lecciones))throw Error('Ese .json no es el índice de lecciones.');await pon('meta','indice',i)}
 if(!mp)return;const i=await indice();if(!i)throw Error('Elija también el índice de lecciones: sin él no se puede recortar el audio.');
 // Las posiciones del índice son bytes exactos: solo valen para ese mismo archivo.
 if(mp.size!==i.audio.bytes)throw Error(`Ese audio no es el del índice: mide ${mp.size} bytes y debería medir ${i.audio.bytes}.`);
 if(navigator.storage?.persist)await navigator.storage.persist().catch(()=>{});
 const t=i.lecciones.length;let k=0;
 for(const l of i.lecciones){await pon('audio',l[0],await mp.slice(l[5][0],l[5][1]).arrayBuffer());avance(++k,t)}
 await pon('meta','completo',true)}
// El MP3 es de caudal variable y saltar dentro de él no es exacto: se pasa a WAV al abrir la lección.
async function audio(n){const b=await lee('audio',n);if(!b)throw Error('sin audio');const hz=32000,a=await new OfflineAudioContext(1,1,hz).decodeAudioData(b.slice(0));
 const N=a.length,c=[];for(let i=0;i<a.numberOfChannels;i++)c.push(a.getChannelData(i));
 const v=new DataView(new ArrayBuffer(44+N*2)),s=(p,x)=>[...x].forEach((q,i)=>v.setUint8(p+i,q.charCodeAt()));
 s(0,'RIFF');v.setUint32(4,36+N*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,hz,true);v.setUint32(28,hz*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,N*2,true);
 const o=new Int16Array(v.buffer,44);for(let i=0;i<N;i++){let x=0;for(const q of c)x+=q[i];x/=c.length;o[i]=Math.max(-1,Math.min(1,x))*32767}
 return URL.createObjectURL(new Blob([v],{type:'audio/wav'}))}
return{indice,estado,borrar,cargar,audio}})();
