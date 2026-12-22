import json,os,wave,numpy as np
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));B=R+'/build';D=json.loads(open(B+'/data.js').read()[8:]);sr=44100;N=int(D['end']*sr);m=np.zeros(N+3*sr);rng=np.random.default_rng(3)
def add(t,x,g=1):
    i=int(max(0,t)*sr);n=min(len(x),len(m)-i);m[i:i+n]+=g*x[:n]
T=lambda d:np.arange(int(d*sr))/sr
def piz(f,d=.32):
    t=T(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-(9+5*k)*t)/k for k in(1,2,3,4))*np.minimum(1,t*600)
mel=[0,None,3,None,7,6,3,None,0,None,-2,None,3,2,-5,None];mel2=[5,None,8,None,12,11,8,None,7,None,5,3,2,None,-1,None];bs=[0,7,0,7,5,0,7,-5]
q=.25;n=0;t=0
while t<D['end']-.6:
    bar=(n//16)%4;a=(mel2 if bar==2 else mel)[n%16]
    if a is not None: add(t,piz(293.66*2**(a/12)),.16)
    if n%2==0: add(t,piz(73.42*2**(bs[(n//2)%8]/12),.5),.30)
    if n%4==2: x=T(.05);add(t,np.diff(rng.standard_normal(len(x)+1))*np.exp(-90*x),.05)
    n+=1;t+=q
fx=np.zeros_like(m);mus,m=m,fx
for i,l in enumerate(D['lines']):
    s=l['s'];sh=l['shot']
    if sh in('T2','B2'):
        x=T(.5);add(s-.08,np.sin(2*np.pi*(110-60*x)*x)*np.exp(-7*x)+.25*rng.standard_normal(len(x))*np.exp(-40*x),.7)
    if sh=='lift':
        add(s-.12,piz(1318,.9),.5);add(s+.05,piz(1046,1.0),.5)
    if sh=='fish':
        for k in range(12): add(s+.9+k*.05,piz(500+90*(k%5),.12),.35)
    if sh in('arkady0','phone','vote','fish','lift0','paper','bowl'):
        x=T(.28);w=np.convolve(rng.standard_normal(len(x)),np.ones(10)/10,'same')*np.sin(np.pi*x/.28)**2;add(s-.14,w,.5)
    if sh=='vote': [add(s+.5+k*.35,piz(660*(1+k*.33),.4),.5) for k in(0,1)]
def wr(n,a):
    a=np.clip(a[:N]*.9,-1,1);a[-9000:]*=np.linspace(1,0,9000);w=wave.open(B+'/'+n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((a*32767).astype('<i2').tobytes())
wr('music.wav',mus);wr('fx.wav',fx)
