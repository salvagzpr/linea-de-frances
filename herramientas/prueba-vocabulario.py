"""Recorre la aplicación con hoja y diccionario simulados. Uso: python3 herramientas/prueba-vocabulario.py carpeta_con_audio carpeta_capturas"""
import sys,json,threading,http.server,functools,pathlib,urllib.parse as U
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent;A=pathlib.Path(sys.argv[1]);O=pathlib.Path(sys.argv[2]);O.mkdir(parents=True,exist_ok=True);err=[]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(R)));threading.Thread(target=s.serve_forever,daemon=True).start();B=f'http://127.0.0.1:{s.server_port}/'
F=[['Dépaysement','nom masculin','Changement agréable d’habitudes.','Il cherche le "dépaysement", loin.','cambio de aires','','x','De dépayser.','1. (nom) Changement.\n2. (nom) Malaise, trouble.'],['Flâner','verbe','Se promener sans but.','','pasear sin rumbo','','x','Sin datos','Sin datos'],['Œuvre','nom féminin','Travail.','','obra','','x','','']];cae=[False];post=[]
q=lambda x:'"'+x.replace('"','""')+'"'
SCR='https://script.google.com/macros/s/'+'P'*40+'/exec';EN='#enlace='+U.quote(SCR+'|'+'H'*44,safe='')
def hoja(r):
    if cae[0]:return r.abort()
    r.fulfill(body='\n'.join([','.join(map(q,'ABCDEFGHI'))]+[','.join(map(q,f)) for f in F]),content_type='text/csv',headers={'access-control-allow-origin':'*'})
def script(r):
    if cae[0]:return r.abort()
    if r.request.method=='POST':
        d=json.loads(r.request.post_data);post.append(d);F.append([d['palabra'],'nom','Définition.','','prueba','','Widget','','']);x={'ok':True}
    else:
        w=U.parse_qs(U.urlparse(r.request.url).query)['palabra'][0];x={'ok':False} if w=='zzzz' else {'ok':True,'categoria':'nom masculin','definicion':'Couvre-chef <b>rond</b>.','ejemplo':'','traduccion':'boina','etimologia':'','acepciones':''}
    r.fulfill(body=json.dumps(x),content_type='application/json',headers={'access-control-allow-origin':'*'})
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1.5,has_touch=True,service_workers='block');c.route('https://docs.google.com/**',hoja);c.route('https://script.google.com/**',script)
    g=c.new_page();g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text) if m.type=='error' and 'ERR_FAILED' not in m.text else None);ev=g.evaluate
    def foto(n,t=True):
        if ev('document.documentElement.scrollWidth>innerWidth'):err.append('desborda '+n)
        g.screenshot(path=str(O/(n+'.png')),full_page=t)
    g.goto(B);g.wait_for_timeout(600);foto('carga');g.set_input_files('#fs',[str(A/'indice-lecciones.json'),str(A/'curso.mp3')]);g.wait_for_selector('#wk button',timeout=60000);g.wait_for_timeout(1200)
    # El reproductor de siempre: lectura seguida, parte elegida, modos y lección terminada.
    g.click('#play');g.wait_for_timeout(1500);assert g.inner_text('#st')=='Lectura seguida' and g.get_attribute('#play','aria-label')=='Pausa';g.check('#done');g.click('#mode [data-v=espera]');g.click('#stops [data-j="2"]');g.wait_for_timeout(700);assert 'frase 2' in g.inner_text('#st');foto('libro')
    g.click('#apunta');assert g.is_visible('#con') and not g.is_visible('#bus');foto('sin-conectar');g.fill('#enl','hola');g.click('#une');assert 'no es su enlace' in g.inner_text('#vav');g.fill('#enl',B+EN);g.click('#une');g.wait_for_timeout(700);assert g.locator('.pal').count()==3 and 'Œuvre' in g.inner_text('.pal >> nth=0'),g.inner_text('#pals')
    g.click('.pal >> nth=2 >> button');assert '"dépaysement", loin' in g.inner_text('.det') and 'Todos los significados' in g.inner_text('.det');foto('vocabulario');g.click('#ord [data-v=a]');assert g.inner_text('.let >> nth=0')=='D'
    g.fill('#pal','oeuv');assert g.locator('.pal').count()==1;g.fill('#pal','Béret');g.press('#pal','Enter');g.wait_for_selector('#gua');assert '<b>' in g.inner_text('#res');foto('ficha');g.click('#gua');g.wait_for_timeout(700);assert post==[{'idioma':'fr','palabra':'Béret'}] and 'también en Idiomas' in g.inner_text('#vav'),[post,g.inner_text('#vav')];assert 'Ya está' in g.inner_text('#res')
    g.fill('#pal','zzzz');g.press('#pal','Enter');g.wait_for_timeout(300);assert 'no aparece' in g.inner_text('#vav')
    # Sin conexión: se apunta y se envía sola al volver.
    cae[0]=True;g.fill('#pal','croûton');g.press('#pal','Enter');g.wait_for_timeout(300);assert 'queda apuntada' in g.inner_text('#vav');g.fill('#pal','');assert 'por enviar' in ev("getComputedStyle(document.querySelector('.pend h3'),'::after').content");cae[0]=False;ev("dispatchEvent(new Event('online'))");g.wait_for_timeout(700);assert post[-1]['palabra']=='croûton' and g.locator('.pend').count()==0
    g.click('#otro summary');g.wait_for_timeout(400);assert g.locator('#qr svg').count()==1;foto('otro');g.click('nav [data-ir=libro]');assert g.is_visible('#play')
    # Enlace con la página ya abierta, y otra ventana.
    c2=b.new_context(viewport={'width':1200,'height':800},color_scheme='dark',service_workers='block');c2.route('https://docs.google.com/**',hoja);k=c2.new_page();k.goto(B);k.goto(B+EN);k.wait_for_timeout(900);assert k.locator('.pal').count()==5 and 'enlace' not in k.url;k.screenshot(path=str(O/'noche.png'))
    k.set_input_files('#fs',[str(A/'indice-lecciones.json'),str(A/'curso.mp3')]);k.click('nav [data-ir=libro]');k.wait_for_selector('#wk button',timeout=60000);k.wait_for_timeout(900);k.screenshot(path=str(O/'noche-libro.png'),full_page=True)
    # Logo por pasos: cada confirmación lleva al siguiente; sin confirmación, se prueban todos.
    c3=b.new_context(service_workers='block');c3.add_init_script("const mm=window.matchMedia;window.matchMedia=q=>q.includes('standalone')?{matches:true}:mm(q);navigator.getInstalledRelatedApps=async()=>localStorage.t?[{url:document.querySelector('link[rel=manifest]').href}]:[]");x=c3.new_page();vis=[]
    for i in range(8):
        if i==4:x.evaluate("localStorage.t=1")
        x.goto(B);x.wait_for_timeout(250);vis.append(x.evaluate("document.querySelector('link[rel=manifest]').getAttribute('href')"))
    print(vis,x.evaluate("localStorage['frances-logo']"));assert vis[:4]==['logo-a1.webmanifest','logo-a2.webmanifest','manifest-3.webmanifest','logo-a1.webmanifest'] and x.evaluate("localStorage['frances-logo']")=='{"fin":1}'
    b.close()
print('errores:',err);sys.exit(1 if err else 0)
