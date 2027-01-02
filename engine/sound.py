import json,os,wave,numpy as np
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));B=R+'/build';D=json.loads(open(B+'/data.js').read()[8:]);sr=44100;N=int(D['end']*sr);m=np.zeros(N+3*sr);rng=np.random.default_rng(3)
def add(t,x,g=1):
    i=int(max(0,t)*sr);n=min(len(x),len(m)-i);m[i:i+n]+=g*x[:n]
T=lambda d:np.arange(int(d*sr))/sr
def piz(f,d=.32):
    t=T(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-(9+5*k)*t)/k for k in(1,2,3,4))*np.minimum(1,t*600)
sc=[(z['s'],z['scene']) for z in D.get('segs',[]) if z.get('scene')]
def day(t):
    n=[x for s,x in sc if s<=t+.01];return bool(n) and n[-1] in('yard','winter','market','livday','dacha','road','cabin','gate','room','balk','izba','hlev')
mel=[0,None,3,None,7,6,3,None,0,None,-2,None,3,2,-5,None];mel2=[5,None,8,None,12,11,8,None,7,None,5,3,2,None,-1,None];bs=[0,7,0,7,5,0,7,-5]
q=.25;n=0;t=0
while t<D['end']-.6:
    bar=(n//16)%4;a=(mel2 if bar==2 else mel)[n%16]
    if a is not None: add(t,piz(293.66*2**((a+(1 if day(t) and a%12 in(3,) else 0))/12)*(1.189 if day(t) else 1)),.16)
    if n%2==0: add(t,piz(73.42*2**(bs[(n//2)%8]/12)*(1.189 if day(t) else 1),.5),.30)
    if n%4==2: x=T(.05);add(t,np.diff(rng.standard_normal(len(x)+1))*np.exp(-90*x),.05)
    n+=1;t+=q
if any((z.get('mv') or {}).get('xmas') for z in D.get('segs',[])): # бубенцы в новогодних сериях
    t=0
    while t<D['end']-.6: x=T(.09);h=np.diff(np.diff(rng.standard_normal(len(x)+2)));add(t,h*np.exp(-45*x),.028);add(t+.125,h*np.exp(-60*x),.014);t+=.25
fx=np.zeros_like(m);mus,m=m,fx
def thudk(): x=T(.12);return np.sin(2*np.pi*95*x)*np.exp(-30*x)+.35*rng.standard_normal(len(x))*np.exp(-80*x)
# ночная засада ("night":1): музыка почти стихает, слышны сердце и часы
nt=0;ne=np.ones(len(mus))
for z in D.get('segs',[]):
    if z.get('scene'): nt=(z.get('mv') or {}).get('night',0)
    if nt:
        a_,b_=int(z['s']*sr),int(z['end']*sr);ne[a_:b_]=.10;t=z['s']+.1
        while t<z['end']-.1:
            for q_,v_ in((0,.45 if z.get('w') else .9),(.17,.3 if z.get('w') else .6)): x=T(.16);add(t+q_,np.sin(2*np.pi*(62-40*x)*x)*np.exp(-22*x),v_)
            x=T(.02);add(t+.42,np.diff(rng.standard_normal(len(x)+1))*np.exp(-260*x),.30);t+=.84
for z in D.get('segs',[]): # "hush":1 в mv кадра: музыка обрывается, остаётся ветер (число меньше 1 делает ветер тише, под репликой 0.12)
    if (z.get('mv') or {}).get('hush'):
        a_,b_=int(z['s']*sr),int(z['end']*sr);ne[a_:b_]=.02;x=np.arange(b_-a_)/sr;add(z['s'],np.convolve(rng.standard_normal(len(x)+90),np.ones(45)/45,'same')[:len(x)]*(.7+.5*np.sin(2*np.pi*.9*x)),.9*min(1,float(z['mv']['hush'])))
ne=np.convolve(ne,np.ones(4410)/4410,'same');mus*=ne
on=0 # шум воды, пока в сцене "water"
for z in D.get('segs',[]):
    if z.get('scene'): on=(z.get('mv') or {}).get('water',0)
    if on: n_=int((z['end']-z['s'])*sr);w=np.convolve(rng.standard_normal(n_+40),np.ones(9)/9,'same')[:n_];add(z['s'],w*(1+.35*np.sin(2*np.pi*3.1*np.arange(n_)/sr)),.10)
on=0 # мотор, пока во дворе автобус ("bus")
for z in D.get('segs',[]):
    if z.get('scene'): on=(z.get('mv') or {}).get('bus',0)
    if on: x=np.arange(int((z['end']-z['s'])*sr))/sr;add(z['s'],(np.tanh(1.6*np.sin(2*np.pi*46*x+.6*np.sin(2*np.pi*11*x)))+.35*np.sin(2*np.pi*92*x))*(.8+.2*np.sin(2*np.pi*11*x)),.085)
on=0 # дрель за стеной ("drill": сила 0..1), под репликами тише
for z in D.get('segs',[]):
    q_=z.get('mv') or {}
    if z.get('scene'): on=0
    on=q_.get('drill',on)
    if on:
        n_=int((z['end']-z['s'])*sr);x=np.arange(n_)/sr;rv=np.minimum(1,x*7+.35) if q_.get('drill')==1 else np.ones(n_);ph=2*np.pi*np.cumsum(118*rv+5*np.sin(2*np.pi*3.3*x))/sr
        w=np.tanh(2.6*np.sin(ph)+1.2*np.sin(2.01*ph)+.8*np.sin(5.03*ph))+.55*np.convolve(rng.standard_normal(n_+4),np.ones(3)/3,'same')[:n_]*(.6+.4*np.sin(ph*.5));add(z['s'],w*np.minimum(1,x*40)*np.minimum(1,(n_/sr-x)*40+.2),(.42 if not z.get('w') else .10)*min(1,on+.25))
on=0 # дача едет ("go" в cabin, "hutx" в road): ветер и гул полозьев
for z in D.get('segs',[]):
    q_=z.get('mv') or {}
    if z.get('scene'): on=0
    if 'go' in q_ or 'hutx' in q_: on=1 if q_.get('go',1) else 0
    if on: n_=int((z['end']-z['s'])*sr);w=np.convolve(rng.standard_normal(n_+60),np.ones(30)/30,'same')[:n_];x=np.arange(n_)/sr;add(z['s'],w*(1+.4*np.sin(2*np.pi*1.7*x))+.10*np.sin(2*np.pi*58*x+2*np.sin(2*np.pi*7*x)),.30)
for i,l in enumerate(D['lines']):
    s=l['s'];sh=l['shot']
    if sh in('T2','B2'):
        x=T(.5);add(s-.08,np.sin(2*np.pi*(110-60*x)*x)*np.exp(-7*x)+.25*rng.standard_normal(len(x))*np.exp(-40*x),.7)
    if sh=='lift':
        add(s-.12,piz(1318,.9),.5);add(s+.05,piz(1046,1.0),.5)
    if sh=='fish':
        for k in range(12): add(s+.9+k*.05,piz(500+90*(k%5),.12),.35)
    if sh in('arkady0','phone','vote','fish','lift0','paper','deal','bowl'):
        x=T(.28);w=np.convolve(rng.standard_normal(len(x)),np.ones(10)/10,'same')*np.sin(np.pi*x/.28)**2;add(s-.14,w,.5)
    if sh=='vote': [add(s+.5+k*.35,piz(660*(1+k*.33),.4),.5) for k in(0,1)]
    if sh.startswith('ins:'):
        k=sh[4:];o=D['segs'][i]['ins'];x=T(.28);w=np.convolve(rng.standard_normal(len(x)),np.ones(10)/10,'same')*np.sin(np.pi*x/.28)**2;add(s-.1,w,.6)
        tick=lambda f,d=.05:piz(f,d)
        if k in('balance','debt','meter','graph'):
            n=int(o.get('dur',1.3)*16);up=o.get('to',1)>o.get('from',0) if k!='graph' else True
            for j in range(n): add(s+.45+j/16,tick(900*(1+(j/n)*(.6 if up else -.45)),.06),.28)
            x=T(.5);add(s+.5+n/16,(np.sin(2*np.pi*(120-60*x)*x)*np.exp(-7*x)) if k!='meter' else piz(180,.5),.7)
        if k=='debt' and o.get('stamp'): x=T(.2);add(s+1.52,np.sin(2*np.pi*80*x)*np.exp(-20*x)+.5*rng.standard_normal(len(x))*np.exp(-45*x),1.1)
        if k=='receipt':
            for j in range(int((.5+.3*len(o.get('rows',[])))*22)): x=T(.03);add(s+j/22,np.diff(rng.standard_normal(len(x)+1))*np.exp(-60*x),.16)
        if k=='chat':
            for j,q in enumerate(o.get('msgs',[])):
                t_=s+.35+j*o.get('gap',.75)-o.get('t0',0)
                if s-.01<=t_<l['end']: [add(t_+a_,piz(f_,.2),.5) for a_,f_ in ([(0,740)] if q[0]=='me' else [(0,523),(.09,392)] if q[0]=='sys' else [(0,988)])]
        if k=='call':
            r=0
            while r<l['end']-s-.3:
                for j in range(5): add(s+r+j*.09,piz(1175 if j%2 else 932,.12),.30)
                r+=.72
        if k=='speed':
            n=int(o.get('dur',1.1)*16)
            for j in range(n): add(s+.25+j/16,tick(420*(1+1.4*j/n),.06),.30)
            x=T(.9);add(s+.4,np.convolve(rng.standard_normal(len(x)),np.ones(8)/8,'same')*np.sin(np.pi*x/.9)**2,.7)
        if k in('board','fork','menu'): [add(s+.25+j*.24,piz(784*(1+j*.25),.3),.38) for j in range(2 if k=='fork' else 3)]
        if k=='fine': add(s+.55,piz(1046,.35),.45);add(s+.63,piz(1568,.45),.45);x=T(.18);add(s+.97,np.sin(2*np.pi*90*x)*np.exp(-22*x)+.4*rng.standard_normal(len(x))*np.exp(-50*x),.8)
        if k=='count':
            for q_ in [c for c in D['caps'] if s-.02<=c[0]<l['end']]: x=T(.5);add(q_[0],np.sin(2*np.pi*(150-60*x)*x)*np.exp(-8*x),.9);add(q_[0]+.01,piz(880,.45),.45)
        if k=='push': add(s+.08,piz(1046,.3),.5);add(s+.2,piz(1568,.4),.5)
        if k=='price' and o.get('old'): add(s+.95,piz(1318,.4),.45)
        if k=='days':
            for j in range(o.get('n',3)): add(s+.5+j*o.get('step',.28),w,.7)
        if k in('hero','flash'): x=T(.6);add(s,np.sin(2*np.pi*(150-80*x)*x)*np.exp(-6*x),.8);[add(s+.02,piz(293.66*r_,.7),.35) for r_ in(1,1.19,1.5)]
        if k=='stars': [add(s+.35+j*.12,piz(700+j*90,.2),.3) for j in range(o.get('n',1))]
        if k=='mug': # затвор фотоаппарата и вспышка
            for q_,v_ in((0,.6),(.075,.4)): x=T(.045);add(s+q_,(np.diff(rng.standard_normal(len(x)+1))*np.exp(-95*x)+.8*np.sin(2*np.pi*210*x)*np.exp(-70*x)),v_)
            x=T(.55);add(s+.05,np.sin(2*np.pi*(5200+2600*x)*x)*np.exp(-6*x)*.10,.5)
            if o.get('stamp'): x=T(.2);add(s+.78,np.sin(2*np.pi*85*x)*np.exp(-20*x)+.5*rng.standard_normal(len(x))*np.exp(-45*x),.45)
        if k=='cctv':
            for q_ in(0,.14): x=T(.09);add(s+.06+q_,np.sin(2*np.pi*1900*x)*np.minimum(1,(.09-x)*60),.22)
            r=.35
            while r<l['end']-s-.2: x=T(.11);add(s+r,np.convolve(rng.standard_normal(len(x)),np.ones(5)/5,'same')*np.sin(np.pi*x/.11)**2*(1+.6*np.sin(2*np.pi*48*x)),.85);r+=.34
        if k=='rewind':
            u=o.get('dur',.55);x=T(u);add(s,np.sign(np.sin(2*np.pi*(700*x+1500*x*x)))*.16*(.6+.4*np.sin(2*np.pi*31*x))+.25*np.diff(rng.standard_normal(len(x)+1)),.75);add(s+u,thudk(),1.0);add(s+u+.32,piz(1568,.5),.55);add(s+u+.42,piz(2093,.6),.5)
        if k=='track':
            n=len(o.get('rows',[]));[add(s+.3+j*o.get('step',.3),piz(700+j*70,.2),.4) for j in range(n)];x=T(.22);add(s+.44+(n-1)*o.get('step',.3),np.sin(2*np.pi*80*x)*np.exp(-20*x)+.5*rng.standard_normal(len(x))*np.exp(-45*x),1.1)
        if k=='quiet':
            for j in range(9): x=T(.03);add(s+.7+j*.047,np.diff(rng.standard_normal(len(x)+1))*np.exp(-120*x),.6)
            x=T(.3);add(s+1.12,np.sin(2*np.pi*(120-90*x)*x)*np.exp(-13*x)+.5*rng.standard_normal(len(x))*np.exp(-40*x),1.2);add(s+1.14,piz(196,.8),.5);add(s+1.14,piz(207.6,.8),.5)
        if k=='cert': x=T(.2);add(s+1.02,np.sin(2*np.pi*80*x)*np.exp(-20*x)+.5*rng.standard_normal(len(x))*np.exp(-45*x),1.1)
        if k=='clicks':
            for j in range(int(o.get('dur',1.8)*12)): x=T(.035);add(s+.25+j/12,(np.diff(rng.standard_normal(len(x)+1))*np.exp(-140*x)+.6*np.sin(2*np.pi*(700+j*18)*x)*np.exp(-90*x)),.45)
            add(s+.3+o.get('dur',1.8),piz(1046,.6),.5)
        if k=='munch': # коза жуёт договор
            u=o.get('dur',1.3);r=.15
            while r<u+.15: x=T(.13);add(s+r,np.convolve(np.diff(rng.standard_normal(len(x)+4)),np.ones(3)/3,'same')[:len(x)]*np.exp(-22*x)*(.5+.5*np.sin(2*np.pi*41*x)),1.5);add(s+r,.35*thudk());r+=.2
            add(s+u+.12,piz(1046,.4),.45);add(s+u+.22,piz(1568,.5),.45)
        if k=='copies': # копир печатает
            n=int(o.get('dur',1.1)*16)
            for j in range(n): add(s+.4+j/16,tick(700*(1+.7*j/n),.06),.25)
            for q_ in(.05,.55,1.05): x=T(.42);add(s+q_,np.sin(2*np.pi*(240+420*x)*x)*np.sin(np.pi*x/.42)*.22+np.convolve(rng.standard_normal(len(x)),np.ones(9)/9,'same')*np.sin(np.pi*x/.42)**2*.6,.6)
            add(s+.45+n/16,piz(1046,.5),.5);add(s+.53+n/16,piz(1568,.6),.45)
        if k=='peep': x=T(1.6);add(s,sum(np.sin(2*np.pi*f_*x) for f_ in(65.4,69.3,98))*np.minimum(1,x*8)*np.exp(-1.6*x),.42)
        if k=='calc': # калькулятор: клавиши и итог
            for j in range(9): add(s+.2+j*.085,tick(1250 if j%3 else 1500,.05),.36);add(s+.2+j*.085,.25*thudk())
            [add(s+1.05+q_,piz(f_,.5),.5) for q_,f_ in((0,1046),(.09,1568))]
        if k=='qnum': # талон: печать и два сигнала
            for j in range(9): x=T(.03);add(s+.05+j/24,np.diff(rng.standard_normal(len(x)+1))*np.exp(-60*x),.3)
            [add(s+q_,piz(f_,.35),.45) for q_,f_ in((.45,880),(.80,659))]
        if k=='prize':
            for j in range(16): add(s+.35+j*.055,tick(900+j*70,.06),.28)
            [add(s+1.25+q_,piz(f_,.7),.5) for q_,f_ in((0,784),(.09,988),(.18,1175),(.27,1568))]
        if k=='exhib': # каталог находок: три штампа
            for j in range(len(o.get('rows',[]))): add(s+.30+j*.42,thud(1.0) if 'thud' in globals() else .9*thudk());add(s+.32+j*.42,piz(660*(1+j*.25),.35),.42)
        if k=='tub': # ложка скребёт, тазик наполняется, три строки
            for j in range(3): add(s+.12+j*.38,thudk(),.9);add(s+.14+j*.38,piz(660*(1+j*.25),.35),.42)
            for j in range(3): x=T(.3);add(s+.45+j*.741,np.sin(2*np.pi*(260+900*x)*x)*np.sin(np.pi*x/.3)**2,.35)
        if k=='cut': # нож по тарелке, половинки, три таблички, печать
            x=T(.22);add(s+.08,np.diff(rng.standard_normal(len(x)+1))*np.exp(-14*x)*.5,.8);add(s+.28,thudk(),1.1);add(s+.30,piz(2093,.5),.3)
            for j in range(3): add(s+.62+j*.24,piz(660*(1+j*.25),.35),.42)
            add(s+1.4,thudk(),1.1)
        if k=='cowpass': # три строки и печать
            for j in range(3): add(s+.38+j*.3,piz(660*(1+j*.25),.35),.42)
            add(s+1.36,thudk(),1.5)
        if k=='calls': # сорок звонков подряд
            for j in range(14): add(s+.2+j*.088,piz((932,1175)[j%2],.10),.34)
            add(s+1.5,thudk(),1.3);add(s+1.52,piz(1568,.5),.4)
        if k=='taxi': # счётчик такси и гудок
            for j in range(12): add(s+.28+j*.075,tick(800+j*60,.05),.3)
            [add(s+1.25+q_,piz(f_,.5),.5) for q_,f_ in((0,784),(.10,1046))]
        if k=='vows': # записки и печать
            n_=len(o.get('rows',[]))
            for j in range(n_): add(s+.14+j*.38,.8*thudk(),.8);add(s+.16+j*.38,piz(740*(1+j*.2),.3),.35)
            add(s+.24+n_*.38,thudk(),1.6)
        if k=='think': add(s,piz(1318,.3),.25);add(s+.12,piz(1760,.35),.22)
# шаги, прыжки, двери
def thud(g=1): x=T(.09);return g*(np.sin(2*np.pi*95*x)*np.exp(-38*x)+.3*rng.standard_normal(len(x))*np.exp(-90*x))
P={}
for z in D.get('segs',[]):
    s=z['s']
    if z.get('scene'): P={};x=T(.3);add(s-.06,np.convolve(rng.standard_normal(len(x)),np.ones(12)/12,'same')*np.sin(np.pi*x/.3)**2,.28)
    for k,m_ in (z.get('mv') or {}).items():
        if k not in 'TBLAMZSDGKRUCFEPIJVWX': continue
        old=P.get(k,{'x':m_.get('from',m_.get('x',0)),'y':0});a=m_.get('from',old['x']);b=m_.get('x',a);y=m_.get('y',0 if 'x' in m_ else old['y'])
        run=m_.get('run');sp=900 if run else 480 if k in 'BMD' else 430;d=min(abs(b-a)/sp,z['end']-s);st=.185 if run else .3;n=0
        while n*st<d: add(s+n*st,thud(.16 if k in 'BMD' else .28));n+=1
        if y!=old['y']: x=T(.28);add(s+(max(0,d-.45)),np.sin(2*np.pi*(260*x+900*x*x))*np.exp(-9*x),.28)
        P[k]={'x':b,'y':y}
    if z.get('sfx')=='door':
        for k in(0,.16,.32): add(s+k,thud(1.1))
    if z.get('sfx')=='poof': x=T(.5);add(s,np.convolve(rng.standard_normal(len(x)),np.ones(6)/6,'same')*np.exp(-9*x),1.3);[add(s+.05+j*.05,piz(1318*2**(j*2/12),.35),.3) for j in range(6)]
    if z.get('sfx')=='slam': x=T(.4);add(s,np.sin(2*np.pi*(120*x-90*x*x))*np.exp(-13*x),1.5);y_=T(.09);add(s,np.convolve(rng.standard_normal(len(y_)),np.ones(4)/4,'same')*np.exp(-45*y_),1.2)
    if z.get('sfx')=='buzz': x=T(.34);add(max(s,z['end']-.42),np.tanh(3*np.sin(2*np.pi*155*x))*np.minimum(1,(.34-x)*14)*(np.abs(x-.15)>.03),.30)
    if z.get('sfx')=='click': [add(s+k,thud(.5)[:1400]+np.diff(rng.standard_normal(1401))*np.exp(-np.arange(1400)/160)*.7,1.2) for k in(0,.09)]
    if z.get('sfx')=='rip': x=T(1.0);add(s+.15,np.diff(rng.standard_normal(len(x)+1))*(.35+.65*(np.sin(2*np.pi*23*x)>0))*np.sin(np.pi*x),.55);add(s+1.1,thud(1.2))
    if z.get('sfx')=='case': add(s+.01,thud(1.0));x=T(.25);add(s+.03,np.convolve(rng.standard_normal(len(x)),np.ones(10)/10,'same')*np.exp(-16*x),.6);[add(s+.12+q_,np.sin(2*np.pi*1900*T(.05))*np.exp(-60*T(.05)),.25) for q_ in(0,.07)]
    if z.get('sfx')=='cash': add(s+.02,thud(.8));[add(s+.03+q_,piz(f_,.5),.42) for q_,f_ in((0,2093),(.07,2637),(.15,3136))];x=T(.16);add(s+.02,np.diff(rng.standard_normal(len(x)+1))*np.exp(-34*x),.45)
    if z.get('sfx')=='pass':
        for q_ in(.10,.24,.62,.76): x=T(.09);add(s+q_,np.sin(2*np.pi*(1760 if q_ in(.10,.62) else 2217)*x)*np.minimum(1,(.09-x)*60)*np.minimum(1,x*200),.26)
    if z.get('sfx')=='choir': x=T(max(1.5,z['end']-s+.5));e_=np.minimum(1,x*6)*np.exp(-1.1*np.maximum(0,x-.7));add(s,sum(np.sin(2*np.pi*f_*x+.5*np.sin(2*np.pi*5.2*x))/n_ for f_,n_ in((523.25,1),(659.25,1.2),(783.99,1.3),(1046.5,1.6)))*e_,.13);[add(s+.1+j*.07,piz(2093*2**([0,4,7,12,16][j]/12),.6),.16) for j in range(5)]
    if z.get('sfx')=='party': x=T(.62);add(s+.02,np.tanh(2.2*np.sin(2*np.pi*(430+240*np.minimum(1,x*4))*x))*np.minimum(1,x*30)*np.exp(-2.2*x),.26);[add(s+.1+j*.09,piz(1318*2**(j%5*2/12),.3),.22) for j in range(12)]
    if z.get('sfx')=='horn':
        for q_ in(0,.26): x=T(.2);add(s+q_,(np.tanh(2*np.sin(2*np.pi*349*x))+np.tanh(2*np.sin(2*np.pi*440*x)))*np.minimum(1,(.2-x)*30)*np.minimum(1,x*60),.16)
    if z.get('sfx')=='clang': x=T(1.1);add(s+.02,sum(np.sin(2*np.pi*f_*x)*np.exp(-d_*x)*v_ for f_,d_,v_ in((412,7,1),(987,9,.8),(1531,11,.6),(2270,14,.45),(3340,18,.3))),.24);add(s+.02,thud(.6))
    if z.get('sfx')=='sting': [add(s+.02,piz(f_,1.1),.62) for f_ in(110,155.56,220,311.13)];x=T(.5);add(s+.02,np.sin(2*np.pi*(90-50*x)*x)*np.exp(-6*x),.9)
    if z.get('sfx')=='fridge': add(s,thud(.9));x=T(1.0);add(s+.03,np.convolve(rng.standard_normal(len(x)),np.ones(14)/14,'same')*np.exp(-4*x),.55);x=T(max(.3,z['end']-s));add(s+.05,np.sin(2*np.pi*98*x)*.5+np.sin(2*np.pi*196*x)*.25,.10);r=.35
    if z.get('sfx')=='fridge':
        while r<z['end']-s-.1: x=T(.11);add(s+r,np.convolve(rng.standard_normal(len(x)),np.ones(5)/5,'same')*np.sin(np.pi*x/.11)**2,.9);r+=.3
    if z.get('sfx')=='dig': # лопата: скрежет и шлепок снега
        r=0
        while r<z['end']-s-.25: x=T(.2);add(s+r,np.convolve(rng.standard_normal(len(x)),np.ones(4)/4,'same')*np.sin(np.pi*x/.2)**2,.75);x=T(.14);add(s+r+.27,np.convolve(rng.standard_normal(len(x)),np.ones(22)/22,'same')*np.exp(-26*x),1.6);r+=.42
    if z.get('sfx')=='creak': x=T(.8);add(s+.05,np.tanh(3*np.sin(2*np.pi*(95*x+50*x*x)+3*np.sin(2*np.pi*13*x)))*np.sin(np.pi*x/.8),.30);add(s+.75,thud(1.3))
    if z.get('sfx')=='slide': x=T(max(.4,z['end']-s));add(s,np.convolve(rng.standard_normal(len(x)),np.ones(7)/7,'same')*np.minimum(1,x*5),.55);[add(s+.1+j*.09,piz(1318*2**(-j/12),.2),.2) for j in range(9)]
    if z.get('sfx')=='ding': add(s+.02,piz(1318.5,.9),.62);add(s+.34,piz(1046.5,1.1),.62)
    if z.get('sfx')=='crick': # пусто: сверчок в тишине
        r=.12
        while r<z['end']-s-.15: x=T(.13);add(s+r,np.sin(2*np.pi*4300*x)*(np.sin(2*np.pi*38*x)>0)*np.sin(np.pi*x/.13),.20);r+=.30
    if z.get('sfx')=='meh': # коза: блеяние
        x=T(.85);f_=250-40*x;ph=2*np.pi*np.cumsum(f_*(1+.05*np.sin(2*np.pi*8.5*x)))/sr;w=sum(np.sin(k*ph)*a_ for k,a_ in((1,.5),(2,.8),(3,1),(4,.8),(5,.35),(6,.4),(8,.2)));add(s+.18,w*(.55+.45*np.sin(2*np.pi*8.5*x))*np.minimum(1,x*18)*np.minimum(1,(.85-x)*6),.17);add(s+.02,thud(1.0))
    if z.get('sfx')=='copy': # каретка копира туда и обратно
        for q_,d_ in((.02,1),(.5,-1)): x=T(.44);add(s+q_,(np.sin(2*np.pi*(260+d_*260*x)*x)*.3+np.convolve(rng.standard_normal(len(x)),np.ones(9)/9,'same')*.8)*np.sin(np.pi*x/.44)**2,.7)
        add(s,thud(.7))
    if z.get('sfx')=='bang': # тяжёлый стук в дверь
        for q_ in(.05,.33,.61): x=T(.3);add(s+q_,np.sin(2*np.pi*(95*x-60*x*x))*np.exp(-14*x),1.5);add(s+q_,thud(1.2))
    if (z.get('mv') or {}).get('cnt'): # пересчёт родни, тик на каждого
        for j in range(30): add(s+j*.045,piz(620*(1+j/40),.06),.26)
        add(s+1.37,piz(1318,.6),.5)
    if z.get('sfx')=='tins': # лавина консервных банок
        x=T(.5);add(s,np.convolve(rng.standard_normal(len(x)),np.ones(12)/12,'same')*np.sin(np.pi*x/.5)**2,.8)
        for j in range(26):
            q_=.18+j*.05+.02*rng.random();f0_=900+700*rng.random();x=T(.22);add(s+q_,(np.sin(2*np.pi*f0_*x)+.6*np.sin(2*np.pi*f0_*2.37*x)+.3*np.sin(2*np.pi*f0_*3.9*x))*np.exp(-26*x),.17);add(s+q_,thudk(),.22)
    if z.get('sfx')=='sneeze': # чих за люком: вдох и «пчхи»
        x=T(.32);add(s+.02,np.convolve(rng.standard_normal(len(x)),np.ones(6)/6,'same')*(x/.32)**2,.55);x=T(.34);add(s+.40,(np.diff(rng.standard_normal(len(x)+1))*.8+np.tanh(3*np.sin(2*np.pi*(330-420*x)*x))*.35)*np.exp(-11*x),1.0);add(s+.42,thud(1.3));add(s+.62,thud(1.0))
    if z.get('sfx')=='lowbat': # слуховой аппарат пищит: тот же тон, что и «мат»
        for q_ in(.12,.52,.92,1.32): x=T(.2);add(s+q_,np.sin(2*np.pi*1000*x)*np.minimum(1,x*120)*np.minimum(1,(.2-x)*120),.20)
    if z.get('sfx')=='newbat': add(s+.05,np.sin(2*np.pi*1900*T(.05))*np.exp(-60*T(.05)),.5);add(s+.07,thud(.5));[add(s+.30+j*.13,piz(f_,.8),.5) for j,f_ in enumerate((784,1046.5,1318.5))]
    if z.get('sfx')=='crash': # полка: скрип, удар, звон, книги
        x=T(.26);add(s,np.tanh(3*np.sin(2*np.pi*(170*x+260*x*x)+3*np.sin(2*np.pi*17*x)))*np.sin(np.pi*x/.26),.22)
        x=T(.5);add(s+.60,np.sin(2*np.pi*(105*x-70*x*x))*np.exp(-9*x)+.6*rng.standard_normal(len(x))*np.exp(-26*x),1.5)
        for j in range(9): x=T(.3);f0_=1700+2300*rng.random();add(s+.60+j*.035+.02*rng.random(),(np.sin(2*np.pi*f0_*x)+.5*np.sin(2*np.pi*f0_*1.61*x))*np.exp(-17*x),.16)
        for j in range(4): add(s+.52+j*.09,thud(1.1))
    if z.get('sfx')=='whistle': # свисток тренера
        for q_,d_ in((.0,.16),(.21,.42)): x=T(d_);add(s+q_,np.sin(2*np.pi*(2350*x)+26*np.sin(2*np.pi*34*x))*np.minimum(1,x*90)*np.minimum(1,(d_-x)*60),.30);add(s+q_,np.diff(rng.standard_normal(len(x)+1))*np.minimum(1,(d_-x)*60),.05)
    if z.get('sfx')=='tvon': # щелчок пульта и заставка телепередачи
        add(s,thud(.5));x=T(.35);add(s+.03,np.sin(2*np.pi*(300+1500*x)*x)*np.exp(-9*x),.22);[add(s+.16+q_,piz(f_,.45),.42) for q_,f_ in((0,659),(.11,784),(.22,1046.5),(.36,784),(.47,1318.5))]
    if z.get('sfx')=='plop': # половник из-за календаря: скрип петли, шлепок, горошек
        x=T(.3);add(s+.04,np.tanh(3*np.sin(2*np.pi*(260*x+300*x*x)+2*np.sin(2*np.pi*19*x)))*np.sin(np.pi*x/.3),.14);x=T(.28);add(s+.93,np.sin(2*np.pi*(190*x-230*x*x))*np.exp(-12*x)+.7*np.convolve(rng.standard_normal(len(x)),np.ones(9)/9,'same')*np.exp(-20*x),1.5);[add(s+1.02+j*.05,piz(1318+j*130,.08),.16) for j in range(5)]
    if z.get('sfx')=='cowbell': # коровий колокольчик
        for q_ in(0,.21,.38): x=T(.55);add(s+q_,(np.sin(2*np.pi*812*x)+.7*np.sin(2*np.pi*1187*x)+.35*np.sin(2*np.pi*2290*x))*np.exp(-9*x),.30)
    if z.get('sfx')=='snip': # ножницы: чик-чик
        for q_ in(.0,.30,.60): x=T(.07);add(s+q_,np.diff(rng.standard_normal(len(x)+1))*np.exp(-50*x)+.4*np.sin(2*np.pi*3100*x)*np.exp(-60*x),.45);add(s+q_+.07,np.sin(2*np.pi*2400*T(.05))*np.exp(-70*T(.05)),.35)
    if z.get('sfx')=='chew': # хруст сена
        r=.08
        while r<z['end']-s-.15: x=T(.13);add(s+r,np.convolve(np.diff(rng.standard_normal(len(x)+4)),np.ones(3)/3,'same')[:len(x)]*np.exp(-20*x)*(.5+.5*np.sin(2*np.pi*47*x)),1.5);r+=.235
    if z.get('sfx')=='bells': [add(s+j*.11,piz(2093 if j%2 else 2637,.3),.22) for j in range(8)]
for z in D.get('segs',[]): # счётчик на доске «итоги года»: перелистнулся и звякнул
    q_=z.get('mv') or {}
    if 'yn' in q_ and not z.get('scene') and q_['yn'] not in(3,4000): add(z['s']+.02,thud(.9));[add(z['s']+.05+j,piz(f_,.6),.60) for j,f_ in((0,1568),(.10,2093))]
    elif q_.get('yb') and not z.get('scene'): x=T(.22);add(z['s']-.02,np.convolve(rng.standard_normal(len(x)),np.ones(8)/8,'same')*np.sin(np.pi*x/.22)**2,.55);add(z['s']+.12,thud(.6))
    o=z.get('ins')
    if isinstance(o,dict) and o['t']=='oath': add(z['s']+.02,thudk(),1.0);[add(z['s']+.14+j,piz(f_,.5),.45) for j,f_ in(((0,1046.5),(.09,1318.5),(.18,1568)) if o.get('year') else ((0,392),(.14,370)))]
    if isinstance(o,dict) and o['t']=='ask': [add(z['s']+.10+j*.16,piz(660*(1+j*.33),.35),.45) for j in(0,1)]
on=0 # салют далеко за стеклом ("fw":1), тихо
for z in D.get('segs',[]):
    q_=z.get('mv') or {}
    if z.get('scene'): on=0
    on=q_.get('fw',on)
    if on and not (isinstance(z.get('ins'),dict) and z['ins']['t']!='rewind'):
        r=.15
        while r<z['end']-z['s']-.1: x=T(.5);add(z['s']+r,np.convolve(rng.standard_normal(len(x)),np.ones(40)/40,'same')*np.exp(-9*x)*3+np.sin(2*np.pi*(75-40*x)*x)*np.exp(-10*x)*.6,.13);r+=.55+.3*rng.random()
for z in D.get('segs',[]): # строки вставки "stuck"
    o=z.get('ins')
    if isinstance(o,dict) and o['t']=='stuck':
        for j in range(len(o.get('rows',[]))): add(z['s']+.18+j*.36,piz(660*(1+j*.2),.3),.42);add(z['s']+.16+j*.36,thud(.8))
        for j in range(5): add(z['s']+j*.5,np.sin(2*np.pi*1900*T(.03))*np.exp(-90*T(.03)),.35)
def wr(n,a):
    a=np.clip(a[:N]*.9,-1,1);a[-9000:]*=np.linspace(1,0,9000);w=wave.open(B+'/'+n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((a*32767).astype('<i2').tobytes())
wr('music.wav',mus);wr('fx.wav',fx)
