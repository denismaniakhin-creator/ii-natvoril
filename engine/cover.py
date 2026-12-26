# Обложка 1280x720 для длинной серии: python3 engine/cover.py films/film02.json -> videos/film02-cover.jpg
# В файле фильма поле "cover": {"scene":"livday","sx":150,"text":["ДЕД ПОДАРИЛ","КОТА ТЁЩЕ!"],"who":[{"k":"B","x":420,"y":1120,"s":1.6,"emo":"shock","look":0.7,"la":0.7,"ra":0.9}, ...]}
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
      C.who.forEach(w=>at(w.x,w.y,w.s,w.r||0,()=>{const q={T,emo:w.emo||'shock',mouth:w.mouth??.85,look:w.look??0,la:w.la??.6,ra:w.ra??.6,pop:9};CATS[w.k]?cat({...q,...CATS[w.k]}):man({...q,...LOOK[w.k],...WEAR[w.wear]})}));
      const [a,z]=C.text;at(870,840,1,-.03,()=>tx(a,0,0,fit(a,1450,150),'#FFF6E3',38));at(870,1012,1,-.03,()=>tx(z,0,0,fit(z,1450,170),'#FFD35A',42));return c.toDataURL('image/jpeg',.95).slice(23)}""",C)
    Image.open(io.BytesIO(base64.b64decode(d))).convert('RGB').resize((1280,720),Image.LANCZOS).save(o,quality=92);print(o);b.close()
