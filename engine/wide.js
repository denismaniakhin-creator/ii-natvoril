// Горизонтальный кадр 1920x1080 для длинных видео YouTube. Включается адресом page.html#wide (см. engine/wide.py).
// Сцены, герои и вставки те же, что в вертикальных сериях; здесь своя камера, свои подписи и своя карточка выбора.
// Свой кадр для реплики: "mv":{"wcam":[x,y,зум]} (центр кадра в координатах сцены), действует только на эту реплику.
if(location.hash=='#wide'){
 const VW=1920,VH=1080;c.width=VW;c.height=VH;SHC.width=VW;SHC.height=VH;
 // заливка «на весь кадр» в коде вставок записана как 0,0,1080,1920: на широком экране она должна закрывать всё
 [CanvasRenderingContext2D,OffscreenCanvasRenderingContext2D].forEach(K=>['fillRect','clearRect'].forEach(n=>{const f=K.prototype[n];K.prototype[n]=function(x,y,w,h){return x===0&&y===0&&w===1080&&h===1920?f.call(this,-3000,-3000,8000,8000):f.call(this,x,y,w,h)}}));
 const COL={B:'#FFDD78',L:'#FFB3D1',A:'#B9EFC0',M:'#FFC08A',Z:'#D9B8FF',S:'#FFB0A0',D:'#A6DCFF',G:'#9FEBDD',I:'#FFC6E8',K:'#FFCF9A',R:'#FFA98F',U:'#A9CBFF',C:'#FFE9C9',E:'#FF9FC0',P:'#B8F5FF',V:'#FFC76E'};
 const EXT=n=>LOC[n].w<2000?330:0,mm=(v,a,b)=>Math.max(a,Math.min(b,v));let ZOOM=null;
 function camW(z,T){const W=LOC[z.loc].w,e=EXT(z.loc),t=T-z.s,cm=z.cam||'wide',id=cm[0],zmin=VW/(W+2*e)+.004,mc=z.mv&&z.mv.wcam;let x,y,k;
  const base=k=>{const H=VH/k;return H>1090?FL+130-H/2:FL-960+H/2},tall=(x,k)=>Object.keys(z.b).some(j=>!CATS[j]&&!z.b[j].inbus&&Math.abs(pos(z,j,T).x-x)<VW/2/k+150); // рядом стоит человек: голову ему не срезать
  if(mc){x=mc[0];y=mc[1];k=mc[2]+.008*t}
  else if('TBLAMZSDGKRUCFEPIJVWX'.includes(id)&&z.b[id]){const q=pos(z,id,T),b=z.b[id],cat_=!!CATS[id],two=cm[1]=='2';k=two?(cat_?1.42:1.30)+.24*out(t/.28)+.01*t:(cat_?1.36:1.24)+.014*t;x=q.x+(two?0:110*(b.face||0));y=FL-q.y-(cat_?300:b.pose=='lie'?160:b.pose=='sit'?500:590);if(cat_&&tall(x,k)){k=two?1.10+.12*out(t/.28)+.008*t:1.10+.012*t;y=base(k)}}
  else if(id=='@'){const a=cm.slice(1).split(',').map(Number);const near=a[2]>=1.45;x=a[0];k=near?1.45:mm(a[2]*(a[2]<.7?1.26:1.42),.74,1.25);if(!near&&tall(x,k))k=Math.min(k,1.12);k+=Math.min(.012,a[3]??.012)*t;y=near?a[1]+40:base(k)}
  else{const xs=Object.keys(z.b).map(k=>pos(z,k,T).x).filter(v=>v>-e&&v<W+e),lo=Math.min(...xs),hi=Math.max(...xs);x=xs.length?(lo+hi)/2:W/2;k=mm(VW/((hi-lo)+900),.98,1.08)+.008*t;y=base(k)}
  if(ZOOM){const [zx,zy,zk,u]=ZOOM;x+=(zx-x)*u;y+=(zy-y)*u;k+=(zk-k)*u}
  k=Math.max(k,zmin);x+=Math.sin(T*.7)*7;y+=Math.sin(T*.9)*5;const h=VW/2/k;return[mm(x,h-e,W+e-h),Math.min(y,1920+260-VH/2/k),k]}
 // точка героя на экране нужна облаку мыслей
 const SMW=new OffscreenCanvas(96,54);
 blurBg=a=>{const q=SMW.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,0,0,96,54);g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingQuality='high';g.globalAlpha=a;g.drawImage(SMW,0,0,VW,VH);g.globalAlpha=1;g.fillStyle=`rgba(40,14,48,${.42*a})`;g.fillRect(0,0,VW,VH);g.restore()};
 // вставки, которым нужна своя широкая раскладка
 FULL.hero=1;INS.hero=(o,T,t)=>{g.setTransform(1,0,0,1,0,0);const k=o.color||'#E2574C',w=o.who||'B',p=spring(t);g.fillStyle=grad(0,0,VW,VH,[[0,k],[1,dk(k,.4)]]);g.fillRect(0,0,VW,VH);g.save();g.translate(560,560);g.rotate(T*.12);g.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<12;i++){g.rotate(TAU/12);g.fill(P('M0 0L-190 -2000L190 -2000Z'))}g.restore();
  at(560-(1-p)*900,CATS[w]?1010:w=='V'?585:500,w=='I'?1.24:CATS[w]?1.5:1.2,0,()=>CATS[w]?cat({T,...CATS[w],emo:o.emo||'smug',legs:1,la:.2,ra:.5,look:0,pop:t+.01}):man({T,...LOOK[w],emo:o.emo||'calm',la:.2,ra:.4,look:.3,pop:t+.01}));
  S(P('M900 372L1920 316L1920 742L900 716Z'),INK,0);at(1410,520,spring(t-.2)||.01,-.03,()=>tx(o.title||'',0,0,fit(o.title||' ',860,130),'#FFD35A',22));(o.rows||[]).slice(0,2).forEach((r,i)=>{const q=ez((t-.5-i*.25)/.25);g.globalAlpha=q;tx(r,1410,600+i*70,fit(r,880,50),'#FFF6E3');g.globalAlpha=1})};
 {const s=INS.mug.toString().replace('M0 ${y}L1080 ${y}','M-900 ${y}L1980 ${y}');INS.mug=eval('('+s+')')}
 {let s=INS.cctv.toString();[['g.translate(540,900)','g.translate(960,600)'],['g.scale(zm,zm)','g.scale(zm*1.30,zm*1.30)'],['g.translate(-955,-985)','g.translate(-850,-1165)'],['y<1920;y+=8)g.fillRect(0,y,1080,3)','y<1080;y+=8)g.fillRect(0,y,1920,3)'],['g.fillRect(0,by,1080,120)','g.fillRect(0,by,1920,120)'],['createRadialGradient(540,900,520,540,900,1200)','createRadialGradient(960,540,560,960,540,1250)'],['[[60,150,1,1],[1020,150,-1,1],[60,1330,1,-1],[1020,1330,-1,-1]]','[[60,60,1,1],[1860,60,-1,1],[60,1020,1,-1],[1860,1020,-1,-1]]'],['EL(122,232,22,22)','EL(132,132,22,22)'],["'REC',162,252","'REC',172,152"],[',960,252,46',',1800,152,46'],['at(540,1490,1,0','at(960,930,1,0']].forEach(r=>{if(!s.includes(r[0]))console.error('cctv: нет '+r[0]);s=s.replace(r[0],r[1])});INS.cctv=eval('('+s+')')}
 {let s=SH.vote.toString();[['at(540,250,','at(960,150,'],['at(540+(1-p)*(i?760:-760),560+i*390,','at((i?1435:485)+(1-p)*(i?900:-900),510,'],["540,1215,fit('1 или 2 в комментариях',820,60)","960,850,fit('1 или 2 в комментариях',1000,70)"],['at(540,1310,','at(960,950,']].forEach(r=>{if(!s.includes(r[0]))console.error('vote: нет '+r[0]);s=s.replace(r[0],r[1])});SH.vote=eval('('+s+')')}
 scr=(z,k,T)=>{const q=pos(z,k,T),y=FL-q.y-(CATS[k]?560:z.b[k].pose=='sit'||z.b[k].pose=='table'?760:850);return[960+(q.x-CAM[0])*CAM[2],540+(y-CAM[1])*CAM[2]]};
 {let s=INS.think.toString();[['Math.max(330,Math.min(750,','Math.max(330,Math.min(1590,'],['(q[0]>540?-150:150)','(q[0]>960?-430:430)'],['Math.max(330,up-170)','Math.max(215,up-170)']].forEach(r=>{if(!s.includes(r[0]))console.error('think: нет '+r[0]);s=s.replace(r[0],r[1])});INS.think=eval('('+s+')')}
 {let s=INS.label.toString();[['M-200 -300L1300 -300L1300 2300L-200 2300Z','M-1500 -900L2600 -900L2600 2900L-1500 2900Z'],['M-200 ${i*260}L1300 ${i*260+90}','M-1500 ${i*260-78}L2600 ${i*260+168}']].forEach(r=>{if(!s.includes(r[0]))console.error('label: нет '+r[0]);s=s.replace(r[0],r[1])});INS.label=eval('('+s+')')} // полосы носка на всю ширину
 // куда ставить вертикальную вставку: масштаб и какая её точка попадает в центр экрана
 const FIT={aid:[.62,800],mug:[.92,930],calc:[.68,765],receipt:[.80,790],chat:[.74,800],wanted:[.74,770],cctv:0,hero:0,think:0,news:[.70,745],push:[.85,560],munch:[.70,860],sitters:[.60,910],taxi:[.70,800],tub:[.68,800]},card=(t,f)=>{const m=FIT[t]===undefined?[.80,745]:FIT[t];g.save();if(m){g.translate(960,540);g.scale(m[0],m[0]);g.translate(-540,-m[1])}f();g.restore()};
 const say=(s,w,k=1)=>{const f=fit(s,1500,58);at(960,1016,k,0,()=>tx(s,0,0,f,COL[w]||'#fff',18))};
 const scene=(z,T,t,m)=>{const cam=camW(z,T),[cx,cy,zm]=cam,L=LOC[z.loc],e=EXT(z.loc);CAM=[cx,cy,zm];let hx=0,hy=0;if((z.cam||'')[1]=='2'&&t<.35||(z.sfx=='door'||z.sfx=='slam')&&t<.5){const p=Math.exp(-7*t)*13;hx=Math.sin(T*70)*p;hy=Math.cos(T*83)*p}else if(z.pr.drill){hx=Math.sin(T*91)*6*z.pr.drill;hy=Math.cos(T*77)*8*z.pr.drill}
  g.save();g.translate(960+hx,540+hy);g.scale(zm,zm);if(L.tilt)g.rotate(L.tilt(T,z.pr));g.translate(-cx,-cy);const bi=loc(z.loc);
  g.drawImage(bi,2,0,4,1920,-1400,-0,1404,1920);g.drawImage(bi,L.w-6,0,4,1920,L.w-4,0,1404,1920);
  g.drawImage(bi,2,1912,4,6,-1400,1910,1404,900);g.drawImage(bi,L.w-6,1912,4,6,L.w-4,1910,1404,900);g.drawImage(bi,2,2,4,4,-1400,-900,1404,906);g.drawImage(bi,L.w-6,2,4,4,L.w-4,-900,1404,906);
  g.drawImage(bi,0,1912,L.w,6,0,1910,L.w,900);g.drawImage(bi,0,2,L.w,4,0,-900,L.w,906);g.drawImage(bi,0,0);L.back&&L.back(T,z.pr);if(z.pr.tree)tree(z.pr.tree,T);
  Object.keys(z.b).sort((u,v)=>(z.b[u].pose=='lie'?-1:0)-(z.b[v].pose=='lie'?-1:0)||!!CATS[u]-!!CATS[v]).forEach(k=>actor(z,k,T,m));L.front&&L.front(T,z.pr);
  if(z.pr.xmas){g.save();g.translate(-e,0);garland(T,L.w+2*e);g.restore()}if(z.pr.kit){const o=LW;LW=1.15;kittens(T);LW=o}
  dark(z.loc,T);const G=LG[z.loc][0];g.save();g.globalCompositeOperation='multiply';g.drawImage(G,1,0,1,G.height,-1400,0,1400,1920);g.drawImage(G,G.width-2,0,1,G.height,L.w,0,1400,1920);g.restore();
  if(z.pr.night){nightOv(z,T,L.w);g.fillStyle='rgba(7,9,46,.76)';g.fillRect(-1400,-900,1400,3720);const nx=Math.min(L.w,1504);g.fillRect(nx,-900,L.w-nx+1400,3720)}g.restore();
  const vg=g.createRadialGradient(960,520,560,960,520,1250);vg.addColorStop(0,'rgba(40,10,50,0)');vg.addColorStop(1,'rgba(40,10,50,.34)');g.fillStyle=vg;g.fillRect(0,0,VW,VH)};
 const shot=(T,plain)=>{let i=0;while(i<SEG.length-1&&SEG[i].end<=T)i++;const z=SEG[i],t=Math.max(0,T-z.s),d=z.end-z.s,m=z.w&&T<z.e?(D.env[Math.round(T*30)]||0):0;g.setTransform(1,0,0,1,0,0);const I=z.ins&&typeof z.ins=='object'?z.ins:null,rw=I&&(I.t=='rewind'||I.t=='replay');BLP=bleepAt(T)?1:0;
  if(!(I&&FULL[I.t]))scene(z,T,t,m);
  if(z.pr.recap){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.6;g.fillStyle='#808080';g.fillRect(0,0,VW,VH);g.globalAlpha=1;g.globalCompositeOperation='multiply';g.fillStyle='#FFE3BE';g.fillRect(0,0,VW,VH);g.restore();at(330,92,1,-.02,()=>{S(RR(-270,-46,540,92,20),'#FFF6E3',10);tx('В ПРОШЛОЙ СЕРИИ',0,16,fit('В ПРОШЛОЙ СЕРИИ',470,60),INK)})}
  if(I&&!rw){if(!FULL[I.t]&&!OVER[I.t])blurBg(ez((t+(I.t0||0))/.18));card(I.t,()=>INS[I.t]&&INS[I.t](I,T,t,d,z));g.setTransform(1,0,0,1,0,0)}
  else if(z.ins=='vote'){blurBg(1);const pr=SEG[i-1];g.save();g.translate(960,500);g.scale(.92,.92);g.translate(-960,-540);SH.vote({w:z.w},T,pr&&pr.ins=='vote'?t+9:t,m);g.restore();if(pr&&pr.ins=='vote')at(960,1040,spring(t-.2)||.01,0,()=>tx('Продолжение в следующей серии',0,0,44,'#FFD35A',14))}
  if(plain)return;
  if(z.scene&&t<.3&&T>.5){const p=1-ez(t/.3);g.fillStyle=INK;g.beginPath();g.rect(0,0,VW,VH);g.arc(960,540,Math.max(0,1200*(1-p)),0,TAU,true);g.fill()}
  if(z.label&&t<2.2&&T>2.6){const p=spring(t)*(1-cl((t-1.9)/.3));at(960,130,Math.max(.001,p),-.02,()=>{const f=fit(z.label,900,60);g.font=`900 ${f}px U`;const w=g.measureText(z.label).width;S(RR(-w/2-46,-60,w+92,120,24),'#FFD35A',11);tx(z.label,0,f*.36,f,INK)})}
  const v=g.createLinearGradient(0,800,0,VH);v.addColorStop(0,'rgba(30,8,40,0)');v.addColorStop(1,'rgba(30,8,40,.45)');g.fillStyle=v;g.fillRect(0,800,VW,280);
  if(T<2.8&&!(I&&FULL[I.t])){const p=T<.1?1:1-out((T-2.5)/.25);[D.title].forEach(s=>at(960,96-(1-p)*300,1,-.008,()=>tx(s,0,0,fit(s,1500,78),'#FFD35A',22)))}
  const cc=D.caps.find(q=>T>=q[0]&&T<q[1]);if(cc)say(cc[2],z.w,.94+.06*out((T-cc[0])/.09))};
 // перемотка: "card":[x,y] вместо "world", если улика напечатана на вставке;
 // "scene" это номер сцены по порядку (или свойство сцены, по которому её найти), "at" время от её начала
 const heads=SEG.filter(z=>z.scene);
 // повтор без писка в широком кадре: "of" считается по репликам фильма, а не короткой серии
 const again=(T,z,I)=>{const q=SEG.filter(v=>v.w)[I.of],t=T-z.s,o0=q.s+(q==SEG[0]?.2:0),b=(D.bleeps||[]).find(v=>v[0]>=q.s&&v[0]<q.end),B=D.bleeps,E=D.env,tt=Math.min(o0+t,q.end-.03);D.bleeps=[];D.env=E.slice(Math.round((T-tt)*30));shot(tt,1);D.env=E;D.bleeps=B;g.setTransform(1,0,0,1,0,0);
  g.save();g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,196,110,.55)';g.fillRect(0,0,VW,VH);g.restore();if(t<.22)for(let i=0;i<5;i++){const y=(i*331+T*2300)%VH;g.fillStyle=i%2?'rgba(255,255,255,.40)':'rgba(20,10,40,.40)';g.fillRect(0,y,VW,14+i*7)}
  at(1490,96,spring(t-.02)||.01,.02,()=>{const s=I.text||'БЕЗ ПИСКА',f=fit(s,600,66);g.font=`900 ${f}px U`;const w=g.measureText(s).width;S(RR(-w/2-50,-70,w+100,140,26),'#3FA37C',12);tx(s,0,f*.36,f,'#FFFFFF')});
  const u=b?t-(b[0]-o0):t-.8;if(u>0)at(960,930,spring(u)||.01,-.03,()=>tx(I.word,0,0,fit(I.word,1300,170),'#FFE14D',34));else{const cc=D.caps.find(v=>T>=v[0]&&T<v[1]);if(cc)say(cc[2],z.w)}};
 draw2=T=>{const z=SEG.find(q=>T>=q.s&&T<q.end)||SEG[SEG.length-1],I=z.ins;if(I&&I.t=='replay')return again(T,z,I);if(!I||I.t!='rewind')return shot(T);
  const t=T-z.s,R=I.dur||.6,k=ez(t/R),h=typeof I.scene=='number'?heads[I.scene]:heads.filter(q=>q.s<z.s&&(q.loc==I.scene||q.pr[I.scene]!=null))[0],A=(h?h.s:0)+I.at,W=I.world,u=ez((t-R)/.4);
  if(k>=1&&W)ZOOM=[W[0],W[1],W[2],u];shot(k<1?(z.s-.04)+(A-(z.s-.04))*k:A+Math.min(.10,(t-R)*.05),1);ZOOM=null;g.setTransform(1,0,0,1,0,0);
  if(k<1){for(let i=0;i<5;i++){const y=(i*331+T*2300)%VH;g.fillStyle=i%2?'rgba(255,255,255,.34)':'rgba(20,10,40,.40)';g.fillRect(0,y,VW,14+i*7)}g.fillStyle='rgba(60,40,120,.22)';g.fillRect(0,0,VW,VH);[0,1].forEach(i=>S(P(`M${1040-i*160} 430L${880-i*160} 540L${1040-i*160} 650Z`),'#FFFFFF',14))}
  else{const p=ez((t-R-.3)/.35),x=W?960+(W[0]-CAM[0])*CAM[2]:960+(I.card[0]-540)*.8,y=W?540+(W[1]-CAM[1])*CAM[2]:540+(I.card[1]-745)*.8,r=(I.wr||I.r||118);if(p>0){g.lineCap='round';const e=new Path2D;e.ellipse(x,y,r,I.ry||r*.88,-.15,-.9,-.9+TAU*1.06*p);g.lineWidth=30;g.strokeStyle=INK;g.stroke(e);g.lineWidth=17;g.strokeStyle='#FF3B30';g.stroke(e)}}
  at(960,120,spring(t-.05)||.01,-.02,()=>{const s=I.text||'2-Я СЕКУНДА',f=fit(s,900,76);g.font=`900 ${f}px U`;const w=g.measureText(s).width;S(RR(-w/2-50,-70,w+100,140,26),'#FF3B30',12);tx(s,0,f*.36,f,'#FFFFFF')});
  const cc=D.caps.find(q=>T>=q[0]&&T<q[1]);if(cc)say(cc[2],z.w)};
}
