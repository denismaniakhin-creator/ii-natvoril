import hashlib,sys,json,wave,os,re,glob,difflib,numpy as np,sherpa_onnx as so
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ep=json.load(open(sys.argv[1]));B=R+'/build';os.makedirs(B,exist_ok=True)
d=glob.glob(R+'/voices/sherpa-onnx-supertonic-3*')[0];a=glob.glob(R+'/voices/sherpa-onnx-nemo-ctc-giga*')[0]
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'/duration_predictor.int8.onnx',text_encoder=d+'/text_encoder.int8.onnx',vector_estimator=d+'/vector_estimator.int8.onnx',vocoder=d+'/vocoder.int8.onnx',tts_json=d+'/tts.json',unicode_indexer=d+'/unicode_indexer.bin',voice_style=d+'/voice.bin'),num_threads=2)))
rec=so.OfflineRecognizer.from_nemo_ctc(model=a+'/model.int8.onnx',tokens=a+'/tokens.txt',num_threads=2,feature_dim=64)
SR=44100
CAST=json.load(open(R+'/engine/cast.json')) # голос, темп, высота
def norm(s): return re.sub(r'[^а-я ]','',s.lower().replace('ё','е')).strip()
def f0sd(x):
    v=[]
    for i in range(0,len(x)-2048,1024):
        w=x[i:i+2048]
        if np.sqrt((w**2).mean())<.04: continue
        c=np.correlate(w,w,'full')[2047:];k=116+c[116:680].argmax()
        if c[k]>.5*c[0]: v.append(12*np.log2(SR/k))
    return np.std(v) if len(v)>3 else 0
def say(who,txt,emo):
    os.makedirs(B+'/cache',exist_ok=True);fn=B+'/cache/'+hashlib.md5(json.dumps([CAST[who],txt,emo]).encode()).hexdigest()+'.npy'
    if os.path.exists(fn): return np.load(fn)
    x=say_(who,txt,emo);np.save(fn,x);return x
def say_(who,txt,emo):
    c=CAST[who];best=None
    for k in range(4):
        if k>=2 and best and best[1]>=.97: break
        g=so.GenerationConfig();g.sid=c['sid'];g.num_steps=16;g.speed=c['speed']*(1.06 if emo in('angry','shock') else 1);g.extra={'lang':'ru'}
        x=np.array(tts.generate(txt,g).samples,np.float32);nz=np.where(np.abs(x)>.012)[0]
        if not len(nz): continue
        x=x[max(0,nz[0]-400):nz[-1]+1800]
        q=rec.create_stream();q.accept_waveform(SR,x);rec.decode_stream(q)
        ok=difflib.SequenceMatcher(None,norm(q.result.text),norm(txt)).ratio();sc=ok*10+min(f0sd(x),4)*.3
        if best is None or sc>best[0]: best=(sc,ok,x,q.result.text)
    _,ok,x,h=best;p=c.get('pitch',1)
    if p!=1: n=int(len(x)/p);x=np.interp(np.arange(n)*p,np.arange(len(x)),x).astype(np.float32)
    if ok<.93: print('  ?',flush=True,end=' ');print('?',round(ok,2),txt,'->',h)
    v=x[np.abs(x)>.02];return x/np.sqrt((v**2).mean())*.13*(1.12 if emo in('angry','shock') else 1)
T=.2;parts=[];caps=[];G=[];pend={}
def mg(a,b):
    r={k:(dict(v) if isinstance(v,dict) else v) for k,v in a.items()}
    for k,v in b.items(): r[k]={**r[k],**v} if isinstance(v,dict) and isinstance(r.get(k),dict) else v
    return r
for it in ep['lines']:
    if isinstance(it,dict) and 'scene' in it and 'act' not in it: pend=it;continue
    z={}
    if pend: z.update(scene=pend['scene'],label=pend.get('label'));mv0=pend.get('mv',{});pend={}
    else: mv0={}
    if isinstance(it,dict): # немое действие
        z.update(s=round(T,3),e=round(T,3),cam=it.get('cam','wide'),mv=mg(mv0,it.get('mv',{})),scene=it.get('scene',z.get('scene')),label=it.get('label',z.get('label')),sfx=it.get('sfx'),ins=it.get('ins'));T+=it['act'];G.append(z);continue
    w,s,cam,emo=it[:4];x4=dict(it[4]) if len(it)>4 else {};xi=x4.pop('ins',None);xf=x4.pop('sfx',None)
    x=say(w,s,emo);du=len(x)/SR;parts.append((T,x));ws=s.split();ch=[[]]
    for q in ws:
        if ch[-1] and (len(' '.join(ch[-1]+[q]))>22 or ch[-1][-1][-1] in '.?!:' or ch[-1][-1][-1]==',' and len(' '.join(ch[-1]))>=13): ch.append([ch[-1].pop()] if len(ch[-1])>1 and ch[-1][-1].lower() in('и','не','в','на','за','с','а','из-под','я','по','у','к','от','что') else [])
        ch[-1].append(q)
    W=[len(' '.join(c))+(6 if c[-1][-1] in '.?!:' else 1) for c in ch];W[-1]-=4;t=T
    for c,k in zip(ch,W): e=t+du*k/sum(W);caps.append([round(t,3),round(e,3),' '.join(c)]);t=e
    ins=xi or cam if xi or cam in('paper','deal','bowl','vote','lift0','lift','arkady','arkady0') else None
    z.update(w=w,emo=emo,cam=cam,ins=ins,sfx=xf,mv=mg(mv0,x4),s=round(T,3),e=round(T+du,3));G.append(z);T+=du+.16+(.25 if cam.endswith('2') else 0)
END=round(T+1.1,2)
for i in range(len(G)): G[i]['end']=G[i+1]['s'] if i+1<len(G) else END
G[0]['s']=0
A=np.zeros(int((END+1)*SR),np.float32)
for p,x in parts:i=int(p*SR);A[i:i+len(x)]+=x
A=np.tanh(A*1.3)/1.3
w=wave.open(B+'/voice.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(A,-1,1)*32000).astype('<i2').tobytes())
h=SR//30;env=[round(float(min(1,np.sqrt(np.mean(A[i*h:(i+1)*h]**2))*4.6)),2) for i in range(int(END*30)+2)]
lines=[dict(s=z['s'],end=z['end'],shot=('ins:'+z['ins']['t'] if isinstance(z.get('ins'),dict) else z.get('ins') or z['cam'])) for z in G]
open(B+'/data.js','w').write('const D='+json.dumps(dict(v2=1,src=os.path.relpath(os.path.abspath(sys.argv[1]),R),title=ep['title'],vote=ep['vote'],votepic=ep.get('votepic'),voteemo=ep.get('voteemo'),share=ep.get('share'),end=END,lines=lines,segs=G,caps=caps,env=env),ensure_ascii=False))
print(END)
