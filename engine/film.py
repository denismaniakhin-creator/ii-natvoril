import sys,os,base64,subprocess,io,glob
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ch=[p for p in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(p)]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'],**({'executable_path':ch[0]} if ch else {}));pg=b.new_page()
    er=[];pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto(f'file://{R}/engine/page.html');pg.evaluate('ready.then(()=>1)')
    f=lambda t:base64.b64decode(pg.evaluate('t=>frame(t)',t))
    if sys.argv[1]=='test':
        from PIL import Image,ImageEnhance as IE
        L=pg.evaluate('D.lines.map(l=>[l.s,l.end])');ts=[0]+[s+min(1.6,(e-s)*.7) for s,e in L];ts=[float(x) for x in sys.argv[2:]] or ts
        if os.environ.get('BIG'):
            for i,t in enumerate(ts): open(f'{R}/build/big{i}.jpg','wb').write(f(t))
        n=len(ts);c=7;s=Image.new('RGB',(c*280,-(-n//c)*490))
        for i,t in enumerate(ts): s.paste(IE.Contrast(IE.Color(Image.open(io.BytesIO(f(t))).convert('RGB').resize((270,480))).enhance(1.22)).enhance(1.03),((i%c)*280,(i//c)*490))
        s.save(R+'/build/sheet.jpg',quality=88);print(n,er[:3])
    else:
        # обложка (поле "cover" в файле серии) встаёт последними кадрами ролика: TikTok берёт обложку только из кадров видео (thumbnailOffset)
        src=pg.evaluate('D.src||""');cov=None;CF=4 if pg.evaluate('D.fmt')=='mini' else 12 # в мини обложка мелькает 0,13 с, иначе она рвёт повтор
        if src and os.path.exists(R+'/'+src):
            import json;J=json.load(open(R+'/'+src));film=J.get('format')=='film'
            if 'cover9' in J or ('cover' in J and not film):
                cov=subprocess.run([sys.executable,R+'/engine/cover.py',R+'/'+src]+(['--tall'] if film else []),capture_output=True,text=True,check=True).stdout.split()[0]
        o=R+'/build/silent.mp4';ff=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -crf 27 -preset veryfast -vf eq=saturation=1.22:contrast=1.03,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 {o}.tmp.mp4'.split(),stdin=subprocess.PIPE)
        N=int(pg.evaluate('D.end')*30)
        for i in range(N): ff.stdin.write(f(i/30))
        if cov: [ff.stdin.write(open(cov,'rb').read()) for _ in range(CF)]
        ff.stdin.close();assert ff.wait()==0;os.rename(o+'.tmp.mp4',o);print('ok',er[:3])
        print(f'обложка {cov} в последних {CF} кадрах, в create_post TikTok: "metadata":{{"thumbnailOffset":{round((N+CF/2)/30*1000)}}}' if cov else 'ВНИМАНИЕ: обложки нет, добавь поле "cover"')
    b.close()
