# Обложка 1280x720 для длинной серии: python3 engine/cover.py films/film02.json -> videos/film02-cover.jpg
# В файле фильма поле "cover": {"scene":"livday","sx":150,"text":["ДЕД ПОДАРИЛ","КОТА ТЁЩЕ!"],"who":[{"k":"B","x":420,"y":1120,"s":1.6,"emo":"shock","look":0.7,"la":0.7,"ra":0.9}, ...]}
# Кликбейт (просьба Дениса 26.12.2026): "bg":["#цвет","#цвет"] яркие лучи, "circle":[x,y,rx,ry] красный круг на улике, "arrow":[x1,y1,x2,y2] стрелка, "badge":{"text":["5 КГ"],"x":..,"y":..} наклейка. Холст 1920x1080.
# Кто в списке раньше, тот дальше от зрителя. Человек: y около 440-480, s 1.15-1.35 (точка шеи); кот: y около 1120, s 1.6 (точка пола).
import sys,os,json,base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=json.load(open(sys.argv[1]))['cover'];o=f"{R}/videos/{os.path.basename(sys.argv[1])[:-5]}-cover.jpg"
ch=[q for q in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(q)]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'],**({'executable_path':ch[0]} if ch else {}));pg=b.new_page();pg.goto(f'file://{R}/engine/page.html#wide');pg.evaluate('ready.then(()=>1)')
    d=pg.evaluate("""C=>{const T=0.9;g.setTransform(1,0,0,1,0,0);g.drawImage(loc(C.scene),C.sx||0,560,1500,844,0,0,1920,1080);g.fillStyle='rgba(60,20,70,.35)';g.fillRect(0,0,1920,1080);
      const v=g.createRadialGradient(760,520,200,760,520,1100);v.addColorStop(0,'rgba(255,214,120,.55)');v.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=v;g.fillRect(0,0,1920,1080);
      if(C.bg){const [bx,by]=C.sun||[960,520];g.globalAlpha=.86;g.fillStyle=grad(0,0,1920,1080,[[0,C.bg[0]],[1,C.bg[1]]]);g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.save();g.translate(bx,by);for(let i=0;i<16;i++){g.rotate(TAU/16);g.fillStyle='rgba(255,255,255,.17)';g.fill(P('M0 0L-150 -1700L150 -1700Z'))}g.restore()}
      const glow=(w,f)=>{g.save();g.shadowColor='#FFFFFF';g.shadowBlur=46;f();g.restore()};
      C.who.forEach(w=>at(w.x,w.y,w.s,w.r||0,()=>{const q={T,emo:w.emo||'shock',mouth:w.mouth??.85,look:w.look??0,la:w.la??.6,ra:w.ra??.6,pop:9};CATS[w.k]?cat({...q,...CATS[w.k]}):man({...q,...LOOK[w.k],...WEAR[w.wear]})}));
      if(C.circle){const [x,y,a1,b1]=C.circle;S(EL(x,y,a1,b1),null,38,'#FFFFFF');S(EL(x,y,a1,b1),null,24,'#FF2A2A')}
      if(C.arrow){const [x1,y1,x2,y2]=C.arrow,r=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);at(x1,y1,1,r,()=>{const q=P(`M0 -30Q${l*.45} -70 ${l-100} -34L${l-112} -92L${l} 0L${l-112} 92L${l-100} 34Q${l*.45} 0 0 30Z`);S(q,null,40,'#FFFFFF');S(q,'#FF2A2A',12)})}
      if(C.badge){const b=C.badge;at(b.x,b.y,b.s||1,b.r??.1,()=>{let d='';for(let i=0;i<32;i++){const q=i*TAU/32,k=i%2?1:.86;d+=(i?'L':'M')+Math.cos(q)*250*k+' '+Math.sin(q)*170*k}S(P(d+'Z'),b.c||'#FF2A2A',14);b.text.forEach((v,i)=>tx(v,0,(i-(b.text.length-1)/2)*84+30,fit(v,340,b.text.length>1?84:120),i%2?'#FFE14D':'#FFFFFF',16))})}
      const [a,z]=C.text;at(C.tx||870,C.ty||806,1,-.03,()=>tx(a,0,0,fit(a,C.tw||1450,180),'#FFFFFF',46));at(C.tx||870,1010,1,-.03,()=>tx(z,0,0,fit(z,C.tw||1450,215),'#FFE14D',50));return c.toDataURL('image/jpeg',.95).slice(23)}""",C)
    Image.open(io.BytesIO(base64.b64decode(d))).convert('RGB').resize((1280,720),Image.LANCZOS).save(o,quality=92);print(o);b.close()
