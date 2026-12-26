# Длинное видео 16:9. После voice.py: python3 engine/wide.py test [секунды...] -> build/wsheet*.jpg; python3 engine/wide.py full -> build/silent.mp4
import sys,os,base64,subprocess,io
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));FPS=30
def page(p):
    ch=[q for q in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(q)]
    b=p.chromium.launch(args=['--allow-file-access-from-files'],**({'executable_path':ch[0]} if ch else {}));pg=b.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)));pg.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
    pg.goto(f'file://{R}/engine/page.html#wide');pg.evaluate('ready.then(()=>1)');return b,pg,er
if sys.argv[1]=='test':
    from PIL import Image,ImageDraw
    with sync_playwright() as p:
        b,pg,er=page(p);f=lambda t:Image.open(io.BytesIO(base64.b64decode(pg.evaluate('t=>frame(t)',t)))).convert('RGB')
        L=pg.evaluate('D.lines.map(l=>[l.s,l.end])');ts=[float(x) for x in sys.argv[2:]] or [s+min(1.6,(e-s)*.7) for s,e in L]
        n=24
        for j in range(0,len(ts),n):
            q=ts[j:j+n];s=Image.new('RGB',(4*480,-(-len(q)//4)*270))
            for i,t in enumerate(q):
                im=f(t).resize((480,270));ImageDraw.Draw(im).text((6,4),f'{j+i} {t:.1f}',fill='#f0f');s.paste(im,((i%4)*480,(i//4)*270))
            s.save(f'{R}/build/wsheet{j//n}.jpg',quality=88)
        print(len(ts),er[:5]);b.close()
elif sys.argv[1]=='part': # часть кадров, вызывается из full
    a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
    with sync_playwright() as p:
        b,pg,er=page(p);ff=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate {FPS} -c:v mjpeg -i - -c:v libx264 -crf 26 -preset faster -vf eq=saturation=1.22:contrast=1.03,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 {o}'.split(),stdin=subprocess.PIPE)
        for i in range(a,z): ff.stdin.write(base64.b64decode(pg.evaluate('t=>frame(t)',i/FPS)))
        ff.stdin.close();assert ff.wait()==0;print('ok',a,z,er[:3],flush=True);b.close()
else:
    import json
    N=int(json.loads(open(R+'/build/data.js').read()[8:])['end']*FPS);J=os.cpu_count() or 2;K=[N*i//J for i in range(J+1)];P=[f'{R}/build/w{i}.mp4' for i in range(J)]
    q=[subprocess.Popen([sys.executable,__file__,'part',str(K[i]),str(K[i+1]),P[i]]) for i in range(J)];assert all([x.wait()==0 for x in q])
    open(R+'/build/w.txt','w').write(''.join(f"file '{x}'\n" for x in P));subprocess.check_call(f'ffmpeg -y -loglevel error -f concat -safe 0 -i {R}/build/w.txt -c copy {R}/build/silent.mp4'.split());print('готово',N/FPS)
