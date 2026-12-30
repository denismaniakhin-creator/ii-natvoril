# Обложка 1280x720 для длинной серии: python3 engine/cover.py films/film02.json -> videos/film02-cover.jpg
# В файле фильма поле "cover": {"scene":"livday","sx":150,"text":["ДЕД ПОДАРИЛ","КОТА ТЁЩЕ!"],"who":[{"k":"B","x":420,"y":1120,"s":1.6,"emo":"shock","look":0.7,"la":0.7,"ra":0.9}, ...]}
# Кликбейт (просьба Дениса 26.12.2026): "bg":["#цвет","#цвет"] яркие лучи, "circle":[x,y,rx,ry] красный круг на улике, "arrow":[x1,y1,x2,y2] стрелка, "badge":{"text":["5 КГ"],"x":..,"y":..} наклейка. Холст 1920x1080.
# Кто в списке раньше, тот дальше от зрителя. Человек: y около 440-480, s 1.15-1.35 (точка шеи); кот: y около 1120, s 1.6 (точка пола).
# ВЕРТИКАЛЬНАЯ обложка 1080x1920 для TikTok и Shorts (с 27.12.2026): python3 engine/cover.py episodes/ep21.json -> videos/ep21-cover.jpg
# Поле "cover" в файле серии, холст 1080x1920: "text":["СТРОКА","СТРОКА"] сверху, "who" герои-наклейки, "back" и "front" рисунки кодом до и после героев
# (["bigChq(540,1400,1.4,-.05)"]), "circle", "arrow", "badge" как у длинных. Всё важное держать в y 250-1670: сетка профиля TikTok режет верх и низ.
# Вертикальная обложка длинной серии для TikTok: поле "cover9", запуск с ключом --tall -> videos/film02-tall-cover.jpg
import sys,os,json,base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));J=json.load(open(sys.argv[1]));N=os.path.basename(sys.argv[1])[:-5];TALL='--tall' in sys.argv or J.get('format')!='film'
C=J['cover9'] if J.get('format')=='film' and TALL else J['cover'];o=f"{R}/videos/{N}{'-tall' if J.get('format')=='film' and TALL else ''}-cover.jpg";os.makedirs(R+'/videos',exist_ok=True)
JS9="""C=>{const T=C.T??0.9;g.setTransform(1,0,0,1,0,0);const sw=C.sw||1080;g.drawImage(loc(C.scene),C.sx||0,C.sy||0,sw,Math.min(1920-(C.sy||0),sw*16/9),0,0,1080,1920);
  const [bx,by]=C.sun||[540,980];g.globalAlpha=C.ba??.84;g.fillStyle=grad(0,0,1080,1920,[[0,C.bg[0]],[1,C.bg[1]]]);g.fillRect(0,0,1080,1920);g.globalAlpha=1;
  g.save();g.translate(bx,by);for(let i=0;i<18;i++){g.rotate(TAU/18);g.fillStyle='rgba(255,255,255,.17)';g.fill(P('M0 0L-170 -1900L170 -1900Z'))}g.restore();
  const v=g.createRadialGradient(bx,by,80,bx,by,760);v.addColorStop(0,'rgba(255,244,190,.75)');v.addColorStop(1,'rgba(255,244,190,0)');g.fillStyle=v;g.fillRect(0,0,1080,1920);
  // наклейка: белый контур вокруг рисунка и мягкая тень
  const stick=(f,r=13)=>{const o=g,A=new OffscreenCanvas(1080,1920),B=new OffscreenCanvas(1080,1920);g=A.getContext('2d');f();const b=B.getContext('2d');b.drawImage(A,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#FFFFFF';b.fillRect(0,0,1080,1920);g=o;
   g.save();g.shadowColor='rgba(30,0,50,.55)';g.shadowBlur=46;g.shadowOffsetY=16;g.drawImage(B,0,0);g.restore();if(r)for(let i=0;i<36;i++){const a=i*TAU/36;g.drawImage(B,Math.cos(a)*r,Math.sin(a)*r)}g.drawImage(A,0,0)};
  const run=(a,r)=>(a||[]).forEach(q=>stick(()=>eval(q),r));
  run(C.back,C.br??10);
  C.who.forEach(w=>stick(()=>at(w.x,w.y,w.s,w.r||0,()=>{const q={T:w.T??T,emo:w.emo||'shock',mouth:w.mouth??.85,look:w.look??0,la:w.la??.6,ra:w.ra??.6,pop:9,ol:1,or:1};if(w.noTail)q.noTail=1;if(w.hl)q.hl=w.hl;if(w.hr)q.hr=w.hr;if(w.face)g.scale(w.face,1);
   const h=w.hold&&ITEM[w.hold];if(h){const hx=q.hr?q.hr[0]:195+70*(1-Math.abs(q.ra)),hy=q.hr?q.hr[1]:330-300*Math.max(0,q.ra);q.hold=CATS[w.k]?h:()=>h(hx,hy)}CATS[w.k]?cat({...q,...CATS[w.k],cw:w.wear}):man({...q,...LOOK[w.k],...WEAR[w.wear]})})));
  run(C.front,C.fr??10);
  if(C.circle){const [x,y,a1,b1]=C.circle;S(EL(x,y,a1,b1),null,44,'#FFFFFF');S(EL(x,y,a1,b1),null,28,'#FF2A2A')}
  if(C.arrow){const [x1,y1,x2,y2]=C.arrow,r=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);at(x1,y1,1,r,()=>{const q=P(`M0 -34Q${l*.45} -74 ${l-112} -38L${l-124} -104L${l} 0L${l-124} 104L${l-112} 38Q${l*.45} 4 0 34Z`);S(q,null,46,'#FFFFFF');S(q,'#FF2A2A',12)})}
  if(C.badge){const b=C.badge;at(b.x,b.y,b.s||1,b.r??.1,()=>{let d='';for(let i=0;i<32;i++){const q=i*TAU/32,k=i%2?1:.86;d+=(i?'L':'M')+Math.cos(q)*250*k+' '+Math.sin(q)*170*k}S(P(d+'Z'),null,46,'#FFFFFF');S(P(d+'Z'),b.c||'#FF2A2A',14);b.text.forEach((v,i)=>tx(v,0,(i-(b.text.length-1)/2)*84+30,fit(v,340,b.text.length>1?84:120),i%2?'#FFE14D':'#FFFFFF',16))})}
  // текст: первая строка белая, вторая жёлтая на красной плашке
  const [a,z]=C.text,W=C.tw||960,f1=fit(a,W,C.f1||190),f2=fit(z,W-90,C.f2||210),y1=C.ty||(262+f1*.80),y2=y1+f2*1.16+44;
  at(540,y1,1,C.tr??-.03,()=>{tx(a,0,0,f1,'#FFFFFF',44)});
  at(540,y2,1,C.tr??-.03,()=>{g.font=`900 ${f2}px U`;const w=g.measureText(z).width,p=RR(-w/2-44,-f2*.93,w+88,f2*1.22,30);g.save();g.shadowColor='rgba(30,0,50,.5)';g.shadowBlur=34;g.shadowOffsetY=12;S(p,'#FFFFFF',30,'#FFFFFF');g.restore();S(p,C.plate||'#E5202B',10);tx(z,0,0,f2,'#FFE14D',22)});
  return c.toDataURL('image/jpeg',.95).slice(23)}"""
ch=[q for q in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(q)]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'],**({'executable_path':ch[0]} if ch else {}));pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto(f'file://{R}/engine/page.html'+('' if TALL else '#wide'));pg.evaluate('ready.then(()=>1)')
    if TALL:
        Image.open(io.BytesIO(base64.b64decode(pg.evaluate(JS9,C)))).convert('RGB').save(o,quality=93);print(o,er[:3]);b.close();sys.exit()
    d=pg.evaluate("""C=>{const T=0.9;g.setTransform(1,0,0,1,0,0);g.drawImage(loc(C.scene),C.sx||0,560,1500,844,0,0,1920,1080);g.fillStyle='rgba(60,20,70,.35)';g.fillRect(0,0,1920,1080);
      const v=g.createRadialGradient(760,520,200,760,520,1100);v.addColorStop(0,'rgba(255,214,120,.55)');v.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=v;g.fillRect(0,0,1920,1080);
      if(C.bg){const [bx,by]=C.sun||[960,520];g.globalAlpha=.86;g.fillStyle=grad(0,0,1920,1080,[[0,C.bg[0]],[1,C.bg[1]]]);g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.save();g.translate(bx,by);for(let i=0;i<16;i++){g.rotate(TAU/16);g.fillStyle='rgba(255,255,255,.17)';g.fill(P('M0 0L-150 -1700L150 -1700Z'))}g.restore()}
      const glow=(w,f)=>{g.save();g.shadowColor='#FFFFFF';g.shadowBlur=46;f();g.restore()};
      C.who.forEach(w=>at(w.x,w.y,w.s,w.r||0,()=>{const q={T,emo:w.emo||'shock',mouth:w.mouth??.85,look:w.look??0,la:w.la??.6,ra:w.ra??.6,pop:9};CATS[w.k]?cat({...q,...CATS[w.k]}):man({...q,...LOOK[w.k],...WEAR[w.wear]})}));
      (C.front||[]).forEach(q=>eval(q));
      if(C.circle){const [x,y,a1,b1]=C.circle;S(EL(x,y,a1,b1),null,38,'#FFFFFF');S(EL(x,y,a1,b1),null,24,'#FF2A2A')}
      if(C.arrow){const [x1,y1,x2,y2]=C.arrow,r=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);at(x1,y1,1,r,()=>{const q=P(`M0 -30Q${l*.45} -70 ${l-100} -34L${l-112} -92L${l} 0L${l-112} 92L${l-100} 34Q${l*.45} 0 0 30Z`);S(q,null,40,'#FFFFFF');S(q,'#FF2A2A',12)})}
      if(C.badge){const b=C.badge;at(b.x,b.y,b.s||1,b.r??.1,()=>{let d='';for(let i=0;i<32;i++){const q=i*TAU/32,k=i%2?1:.86;d+=(i?'L':'M')+Math.cos(q)*250*k+' '+Math.sin(q)*170*k}S(P(d+'Z'),b.c||'#FF2A2A',14);b.text.forEach((v,i)=>tx(v,0,(i-(b.text.length-1)/2)*84+30,fit(v,340,b.text.length>1?84:120),i%2?'#FFE14D':'#FFFFFF',16))})}
      const [a,z]=C.text;at(C.tx||870,C.ty||806,1,-.03,()=>tx(a,0,0,fit(a,C.tw||1450,180),'#FFFFFF',46));at(C.tx||870,1010,1,-.03,()=>tx(z,0,0,fit(z,C.tw||1450,215),'#FFE14D',50));return c.toDataURL('image/jpeg',.95).slice(23)}""",C)
    im=Image.open(io.BytesIO(base64.b64decode(d))).convert('RGB');im.save(o.replace('-cover.jpg','-cover-1080.jpg'),quality=94);im.resize((1280,720),Image.LANCZOS).save(o,quality=92);print(o);b.close() # -1080 для вставки в ролик, ytcover.sh
