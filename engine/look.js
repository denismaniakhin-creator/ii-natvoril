// Рисовка v3: тонкий контур, объём, руки с локтями и пальцами, игра, свет. Подключается после stage.js и заменяет старые функции.
let LW=.7;const INK='#2A1A22';
S=function(p,f,w=10,st=INK){if(f){g.fillStyle=f;g.fill(p)}if(w){g.lineWidth=w*LW;g.strokeStyle=st==O?INK:st;g.lineJoin='round';g.lineCap='round';g.stroke(p)}};
limb=function(d,w,f){const p=P(d);g.lineCap='round';g.lineJoin='round';g.lineWidth=w+16*LW;g.strokeStyle=INK;g.stroke(p);g.lineWidth=w;g.strokeStyle=f;g.stroke(p)};
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const dk=(c,k=.22)=>mix(c,'#3A1838',k),lt=(c,k=.25)=>mix(c,'#FFF2D8',k);
const ez=x=>{x=cl(x);return x*x*(3-2*x)},spring=t=>t<=0?0:1-Math.exp(-7*t)*Math.cos(13*t),fmt=n=>String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+$)/g,' ');
function joint(ax,ay,bx,by,l,dir){const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1,h=d>=2*l?0:Math.sqrt(l*l-d*d/4);return[(ax+bx)/2-dy/d*h*dir,(ay+by)/2+dx/d*h*dir]}
// конечность из двух частей: контур, тень снизу, блик
function bone(a,j,b,w,f){const d=(k,o)=>`M${a[0]+k} ${a[1]+o}L${j[0]+k} ${j[1]+o}L${b[0]+k} ${b[1]+o}`,q=(k,o,ww,c)=>{g.lineWidth=ww;g.strokeStyle=c;g.stroke(P(d(k,o)))};g.lineCap='round';g.lineJoin='round';q(0,0,w+15*LW,INK);q(0,0,w,dk(f,.2));q(-w*.08,-w*.07,w*.8,f);q(-w*.2,-w*.16,w*.16,lt(f,.38))}
function hand(x,y,r,open,sk,s=1){at(x,y,s,r,()=>{if(open){for(let i=0;i<4;i++){const a=-.62+i*.4,l=i==0||i==3?48:58;limb(`M${Math.cos(a)*16} ${Math.sin(a)*22}L${Math.cos(a)*l} ${Math.sin(a)*l}`,15,sk)}limb('M-6 -22L14 -52',16,sk);S(EL(0,0,33,31),sk,9);g.fillStyle=sk;g.beginPath();g.arc(10,2,24,0,TAU);g.fill()}
 else{S(RR(-34,-32,68,64,29),sk,9);S(P('M16 -20Q30 -18 30 -14M20 -3Q34 -2 33 3M17 14Q28 15 28 19'),null,6);S(P('M-14 -30Q8 -46 18 -26Q12 -14 -8 -16Z'),sk,7)}})}
function hatch(p,f){g.save();g.clip(p);f();g.restore()}
// ---------- человек (начало координат: шея, ступни на 690)
man=function(o){const T=o.T,sk=o.skin||'#EDB184',m=o.mouth||0,e=o.emo,br=Math.sin(T*2.2),bob=br*3-m*6,pn=o.pants||'#3F5C8C',sl=o.sleeve||sk;
 const shoe=(x,y,r=0)=>at(x,y,1,r,()=>{const c=o.shoe||'#9A5140';S(P('M-52 44Q-60 -6 -18 -10Q12 -12 34 10Q88 14 88 44Z'),c,9);g.fillStyle=lt(c,.3);g.fill(P('M-34 4Q-14 -4 8 2L0 12Q-20 8 -36 16Z'));S(P('M-54 44L90 44L88 56L-52 56Z'),dk(c,.45),7);if(o.fluff)S(P('M-50 0q-8 -20 14 -18q8 -16 24 -4q20 -10 26 10q18 0 12 18q-40 14 -76 -6Z'),'#FFF3F6',7)});
 // ноги
 if(o.sit)[-1,1].forEach(q=>{const k=[q*82+26,432],f=[q*92+20,566];bone([q*66,402],k,f,78,pn);shoe(f[0]-6,f[1]-8)});
 else if(o.walk!=null)[-1,1].forEach(q=>{const a=o.walk+(q>0?Math.PI:0),R=o.run,k=R?1.5:1,fx=Math.sin(a)*112*k,up=Math.max(0,Math.cos(a))*(R?128:62),f=[fx,628-up];bone([q*30,405],joint(q*30,405,f[0],f[1],R?142:126,-1),f,76,q<0?dk(pn,.16):pn);shoe(fx-2,626-up,Math.cos(a)>0?-.25*Math.sin(a)+.18:0)});
 else[-1,1].forEach(q=>{const f=[q*78,630];bone([q*66,405],joint(q*66,405,f[0],f[1],114,-q*.35),f,80,pn);if(o.stripe){}shoe(q*78,628)});
 g.save();g.translate(0,bob*.45);
 const hp=(q,h)=>o[q<0?'hl':'hr']||[q*(195+70*(1-Math.abs(h))),330-300*Math.max(0,h)];
 const arm=(q,h)=>{if(o.noArms)return;const [hx,hy]=hp(q,h),sx=q*132,sy=92,j=joint(sx,sy,hx,hy,152,q*(hy<sy-40?1:-1)),r=Math.atan2(hy-j[1],hx-j[0]);bone([sx,sy],j,[hx,hy],54,sl);
  if(o.sleeve){const u=[Math.cos(r),Math.sin(r)];g.lineWidth=60;g.strokeStyle=INK;g.lineCap='butt';g.stroke(P(`M${hx-u[0]*30} ${hy-u[1]*30}L${hx-u[0]*4} ${hy-u[1]*4}`));g.lineWidth=50;g.strokeStyle=o.cuff||lt(sl,.45);g.stroke(P(`M${hx-u[0]*26} ${hy-u[1]*26}L${hx-u[0]*8} ${hy-u[1]*8}`));g.lineCap='round'}
  else if(o.watch&&q<0){const u=[Math.cos(r),Math.sin(r)];g.lineWidth=58;g.strokeStyle='#3B2A35';g.lineCap='butt';g.stroke(P(`M${hx-u[0]*52} ${hy-u[1]*52}L${hx-u[0]*38} ${hy-u[1]*38}`));g.lineCap='round';S(EL(hx-u[0]*45,hy-u[1]*45,17,17),'#F4E7B8',7)}
  hand(hx,hy,r,(q<0?o.ol:o.or)&&!(q>0&&o.hold),sk)};
 if(!o.topL)arm(-1,o.la||0);
 const bw=1+br*.008,body=P('M-158 66Q-162 18 -88 4L88 4Q162 18 158 66Q176 200 176 300Q180 400 160 452Q0 474 -160 452Q-180 400 -176 300Q-176 200 -158 66Z');g.save();g.scale(bw,1);
 const sh=o.shirt||'#F6F0E2';S(body,sh);hatch(body,()=>{
  if(o.vest!==0)for(let y=74;y<470;y+=54){g.beginPath();g.moveTo(-210,y-6);g.quadraticCurveTo(0,y+40,210,y-6);g.lineWidth=19;g.strokeStyle='#3566B0';g.stroke()}
  if(o.dots){g.fillStyle=o.dots;for(let y=0;y<9;y++)for(let x=0;x<7;x++){g.beginPath();g.arc(-190+x*66+(y%2)*33,40+y*52,9,0,TAU);g.fill()}}
  if(o.robe){const r=o.robe;S(P('M-220 0L-34 0L-64 470L-220 470Z'),r,8);S(P('M220 0L34 0L64 470L220 470Z'),r,8);S(P('M-88 0L-30 0L-52 250L-104 190Z'),lt(r,.28),7);S(P('M88 0L30 0L52 250L104 190Z'),lt(r,.28),7);S(RR(-210,288,420,44,6),dk(r,.45),7);S(P('M-6 330L-26 430M10 330L34 420'),null,20);S(P('M-6 330L-26 430M10 330L34 420'),null,9,dk(r,.45));S(RR(86,360,70,64,8),lt(r,.12),6)}
  if(o.belt){S(RR(-210,276,420,46,6),o.belt,7);S(P('M20 300L70 392M30 300L4 400'),null,22);S(P('M20 300L70 392M30 300L4 400'),null,12,o.belt)}
  g.fillStyle='rgba(70,20,70,.20)';g.fill(P('M84 -10Q150 230 96 480L240 480L240 -10Z'));g.fillStyle='rgba(255,244,214,.30)';g.fill(P('M-200 20Q-128 200 -166 470L-140 470Q-104 220 -150 20Z'));g.fillStyle='rgba(70,20,70,.16)';g.fill(P('M-200 420Q0 452 200 420L200 490L-200 490Z'));g.fillStyle='rgba(50,15,50,.28)';g.beginPath();g.ellipse(0,0,104,44,0,0,TAU);g.fill();
  if(o.vest!==0){S(P('M-118 380Q-96 396 -70 388M118 330Q96 352 66 348'),null,6,'rgba(60,20,60,.4)');at(72,232,1,.1,()=>{S(RR(-32,-30,64,60,6),'#E9C46A',6);S(P('M-32 -14L-40 -14M-32 10L-40 10M32 -14L40 -14M32 10L40 10M-12 -30L-12 -38M12 -30L12 -38M-12 30L-12 38M12 30L12 38'),null,5)})}
 });S(body,null);g.restore();
 S(P('M-58 -26L-60 6Q0 66 60 6L58 -26Z'),sk,0);g.fillStyle='rgba(90,30,50,.28)';g.fill(P('M-58 -26L58 -26L58 0Q0 34 -58 0Z'));S(P('M-60 4Q0 64 60 4'),null,8);
 if(!o.topR){arm(1,o.ra||0)}if(o.hold&&!o.topR){o.hold();const [hx,hy]=hp(1,o.ra||0);hand(hx,hy,-.4,0,sk,.92)}
 g.restore();
 head(o,T,sk,m,e,bob);
 g.save();g.translate(0,bob*.45);if(o.topL)arm(-1,o.la||0);if(o.topR){arm(1,o.ra||0);if(o.hold){o.hold();const [hx,hy]=hp(1,o.ra||0);hand(hx,hy,-.4,0,sk,.92)}}g.restore()};
function head(o,T,sk,m,e,bob){const sq=o.pop?1+.10*Math.exp(-6*o.pop)*Math.cos(20*o.pop):1;g.save();g.translate(0,-150+bob);g.rotate((o.tilt||0)+Math.sin(T*1.3)*.015+(o.nod||0));g.translate(0,150);g.scale(2-sq,sq);g.translate(0,-150);
 const pd=dk(sk,.26);
 if(o.hair=='rollers')S(P('M-168 60Q-214 -140 -112 -196Q0 -236 112 -196Q214 -140 168 60Z'),'#6E3320',9);
 [-1,1].forEach(q=>{S(EL(q*170,18,33,44),sk);S(P(`M${q*176} -8Q${q*192} 18 ${q*172} 38M${q*166} 4Q${q*178} 16 ${q*166} 26`),null,6,pd);if(o.ear)S(EL(q*174,74,12,16),o.ear,6)});
 const hd=P('M-163 -20Q-170 -182 0 -186Q170 -182 163 -20Q172 122 98 160Q0 194 -98 160Q-172 122 -163 -20Z');S(hd,sk);
 hatch(hd,()=>{g.fillStyle='rgba(110,35,60,.17)';g.fill(P('M88 -200Q138 0 62 210L220 210L220 -200Z'));g.fillStyle='rgba(255,240,205,.34)';g.fill(P('M-150 -60Q-140 -150 -60 -172Q-118 -120 -128 -50Z'));
  if(!o.young){g.fillStyle='rgba(95,70,90,.20)';g.fill(P('M-190 66Q-90 40 0 52Q90 40 190 66L190 220L-190 220Z'));g.fillStyle='rgba(70,45,60,.45)';for(let i=0;i<34;i++){const a=(i*47)%300-150,b=110+(i*29)%62;g.fillRect(a,b,3,8)}}
  g.fillStyle='rgba(225,80,80,.22)';[-1,1].forEach(q=>{g.beginPath();g.ellipse(q*112,62,36,24,0,0,TAU);g.fill()});
  if(e=='shock'){g.fillStyle='rgba(110,150,225,.26)';g.fillRect(-190,-200,380,120)}if(e=='angry'){g.fillStyle='rgba(230,50,40,.20)';g.fillRect(-190,-70,380,280)}});S(hd,null);
 if(o.hair=='bald'){S(P('M-70 -132Q0 -146 70 -132M-52 -108Q0 -120 52 -108'),null,6,pd);[-1,1].forEach(q=>{S(P(`M${q*156} -78Q${q*204} -84 ${q*200} -44Q${q*222} -24 ${q*200} 2Q${q*200} 26 ${q*166} 22Q${q*150} -20 ${q*156} -78Z`),'#D9D7DE',9);S(P(`M${q*172} -56Q${q*188} -46 ${q*182} -28M${q*180} -14Q${q*192} -8 ${q*182} 6`),null,5,'#9C98A8')});const w=Math.sin(T*3)*8;S(P(`M-16 -184Q${-46+w} -238 ${-10+w} -236M8 -186Q${12+w} -248 ${44+w} -234M-2 -186Q${-6+w} -222 ${14+w} -226`),null,7)}
 if(o.hair=='curl'){S(P('M-172 -30Q-218 -110 -148 -148Q-152 -224 -70 -212Q-14 -262 50 -216Q134 -232 142 -156Q214 -118 172 -30Q150 -62 146 -100Q110 -86 84 -116Q40 -84 0 -114Q-44 -84 -84 -114Q-112 -84 -146 -100Q-150 -62 -172 -30Z'),o.hc||'#9A4A28');S(P('M-128 -150Q-104 -186 -66 -170M-30 -196Q10 -220 44 -186M92 -186Q128 -178 122 -142'),null,8,lt(o.hc||'#9A4A28',.3))}
 if(o.hair=='rollers'){S(P('M-166 -6Q-176 -120 -90 -164Q-40 -112 40 -128Q120 -130 166 -6Q186 -190 0 -200Q-186 -190 -166 -6Z'),'#8B4429',9);for(let i=0;i<5;i++)at(-124+i*62,-172-Math.sin(i/4*Math.PI)*44,1,(i-2)*.26+Math.sin(T*6+i)*.02,()=>{S(RR(-31,-28,62,56,16),i%2?'#F391B4':'#7FD0C8',8);S(P('M-11 -26L-11 26M11 -26L11 26'),null,5,'rgba(60,20,50,.45)');S(EL(0,-28,28,7),i%2?'#FFC2D8':'#B6ECE4',5)})}
 // глаза
 const bl=(T+(o.bk||1.5))%3.3<.11||e=='sleep',big=e=='shock'?1.24:1,lk=o.look||0;
 [-1,1].forEach(q=>{const x=q*66;S(P(`M${x-46} 36Q${x} 60 ${x+44} 36`),null,6,pd);if(!o.young)S(P(`M${x-34} 50Q${x} 68 ${x+32} 50`),null,5,pd);
  if(bl){S(P(`M${x-44} -4Q${x} 18 ${x+44} -4`),null,10)}
  else if(e=='happy'){S(P(`M${x-44} 8Q${x} -48 ${x+44} 8`),null,11)}
  else{const p=EL(x,-8,46*big,37*big);S(p,'#FFFAEE',8);hatch(p,()=>{g.fillStyle='rgba(120,60,90,.18)';g.fillRect(x-60,-60,120,34);const px=x+lk*18+Math.sin(T*.9)*2,r=e=='shock'?10:17;g.fillStyle=o.iris||'#5B3A2A';g.beginPath();g.arc(px,-5,r+(e=='shock'?2:7),0,TAU);g.fill();g.fillStyle='#1B1016';g.beginPath();g.arc(px,-5,r*.72,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(px+6,-13,5.5,0,TAU);g.fill();
    if(e!='shock'){const h=e=='angry'?26:o.young?20:30;g.fillStyle=o.lid||dk(sk,.12);g.fill(P(`M${x-64} -70L${x+64} -70L${x+64} ${-60+h+(e=='angry'?q*-12:4)}Q${x} ${-66+h} ${x-64} ${-60+h+(e=='angry'?q*12:4)}Z`));S(P(`M${x-64} ${-60+h+(e=='angry'?q*12:4)}Q${x} ${-66+h} ${x+64} ${-60+h+(e=='angry'?q*-12:4)}`),null,8)}});S(p,null,8);
   if(o.lash)S(P(`M${x+q*40} -26L${x+q*60} -40M${x+q*46} -14L${x+q*68} -22`),null,8)}
  const by=(e=='shock'?-90:e=='happy'?-78:-62)-m*7,t=e=='angry'?q*-20:e=='shock'?q*9:q*5;S(P(`M${x-q*44} ${by-t*q}Q${x} ${by-10} ${x+q*46} ${by+t*q}`),null,o.young?20:26,o.brow||'#B9B6C2');if(!o.young)S(P(`M${x-q*36} ${by-t*q-2}Q${x} ${by-12} ${x+q*38} ${by+t*q-3}`),null,7,'#E8E6EE')});
 if(o.glass){[-1,1].forEach(q=>{S(EL(q*68,-6,60,55),'rgba(190,230,255,.20)',10,'#4A2F28');S(P(`M${q*68-30} -34L${q*68-6} -48M${q*68-36} -14L${q*68-26} -20`),null,7,'rgba(255,255,255,.85)')});S(P('M-9 -10Q0 -20 9 -10M-128 -10L-164 -2M128 -10L164 -2'),null,9,'#4A2F28')}
 // рот
 const my=112,wd=46*(.82+.22*Math.sin(T*15)*Math.min(1,m*2));
 if(m>.09){const mo=10+m*56,p=P(`M${-wd} ${my}Q0 ${my-14} ${wd} ${my}Q${wd*.92} ${my+mo} 0 ${my+mo+3}Q${-wd*.92} ${my+mo} ${-wd} ${my}Z`);S(p,'#5A1424',8);hatch(p,()=>{g.fillStyle='#FFF7E8';g.fillRect(-60,my-14,120,17);g.fillStyle='#E4687E';g.beginPath();g.ellipse(4,my+mo+4,26,14,0,0,TAU);g.fill()});if(o.lips)S(p,null,13,o.lips);S(p,null,6)}
 else S(P(e=='angry'?`M-36 ${my+16}Q0 ${my-6} 36 ${my+16}`:e=='shock'?`M-14 ${my+10}a14 17 0 1 0 28 0a14 17 0 1 0 -28 0`:e=='happy'?`M-48 ${my-2}Q0 ${my+42} 48 ${my-2}`:`M-34 ${my+6}Q4 ${my+12} 36 ${my+2}`),e=='shock'?'#5A1424':null,o.lips?14:9,o.lips||INK);
 S(P('M-24 36Q-50 74 0 78Q50 74 24 36'),sk,8);g.fillStyle='rgba(255,240,215,.6)';g.beginPath();g.ellipse(-12,54,8,6,-.5,0,TAU);g.fill();g.fillStyle='rgba(225,80,80,.25)';g.beginPath();g.ellipse(4,64,26,11,0,0,TAU);g.fill();
 if(o.stache){const w=m*9+Math.sin(T*2)*1.5,p=P(`M0 86Q-40 72 -86 104Q-116 ${120+w} -142 ${92+w}Q-128 ${152+w} -72 ${142+w*.3}Q-28 138 0 114Q28 138 72 ${142+w*.3}Q128 ${152+w} 142 ${92+w}Q116 ${120+w} 86 104Q40 72 0 86Z`);S(p,'#DAD8E0',9);S(P(`M-34 100Q-66 108 -88 126M-22 114Q-44 124 -62 130M34 100Q66 108 88 126M22 114Q44 124 62 130`),null,5,'#A6A2B2')}
 if(e=='shock')for(let i=0;i<3;i++){const k=(T*1.1+i*.34)%1;S(P(`M${184+i*22} ${-130+k*120+i*12}q-13 22 0 30q13 -8 0 -30Z`),'#9BD6F7',5)}
 if(e=='angry'&&!bl)at(120,-150,1+.12*Math.sin(T*14),0,()=>S(P('M-22 -8Q-6 -6 -8 -22M8 -22Q6 -6 22 -8M22 8Q6 6 8 22M-8 22Q-6 6 -22 8'),null,9,'#D6413C'));
 if(o.cry)[-1,1].forEach(q=>{const k=(T*1.3+q)%1;S(P(`M${q*70-12} 34Q${q*78} ${90+k*20} ${q*92} 170L${q*92+20} 160Q${q*96} 80 ${q*70+16} 30Z`),'#9BD6F7',5)});
 g.restore()}
// ---------- кот Борис (начало координат: низ, ступни на 0)
cat=function(o){const T=o.T,m=o.mouth||0,e=o.emo,F=o.F&&o.F!='#34303F'?o.F:'#3A3546',F2=o.F2&&o.F2!='#46415A'?o.F2:'#5A5470',W='#FBF4E6',br=Math.sin(T*2.4)*4;
 const tw=Math.sin(T*2.1)*40*(e=='angry'?1.7:1),tl=P(`M100 -58C230 -30 ${266+tw*.4} -150 ${226+tw} -256C${212+tw} -300 ${248+tw} -344 ${284+tw} -330`),q=(w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke(tl)};g.lineCap='round';q(62,INK);q(50,F);g.save();g.translate(-7,-6);q(9,F2);g.restore();S(EL(286+tw,-331,20,19),W,0);
 if(o.legs){[-1,1].forEach(k=>{const a=o.walk==null?null:o.walk+(k>0?Math.PI:0),r=o.run?1.5:1,fx=a==null?k*58:Math.sin(a)*80*r,up=a==null?0:Math.max(0,Math.cos(a))*48*r;bone([k*48,-122],joint(k*48,-122,fx,-24-up,56,-1),[fx,-24-up],52,k<0?dk(F,.2):F);S(EL(fx+14,-14-up,52,26),W,9);S(P(`M${fx+36} ${-24-up}L${fx+38} ${-8-up}M${fx+18} ${-26-up}L${fx+20} ${-8-up}`),null,5)});g.translate(0,-78)}
 else[-1,1].forEach(k=>{S(P(`M${k*60} -10Q${k*188} 8 ${k*164} -108Q${k*130} -190 ${k*50} -150Z`),F);S(P(`M${k*92} -120Q${k*140} -96 ${k*138} -56`),null,6,F2)});
 const b=P(`M-114 -20Q-160 -200 -92 ${-330+br}L92 ${-330+br}Q160 -200 114 -20Q0 22 -114 -20Z`);S(b,F);hatch(b,()=>{S(P(`M-58 ${-340+br}Q-92 -150 -54 -6L54 -6Q92 -150 58 ${-340+br}Z`),W,0);g.fillStyle='rgba(15,5,40,.26)';g.fill(P('M66 -345Q126 -170 78 12L220 12L220 -345Z'));g.fillStyle='rgba(255,240,210,.16)';g.fill(P('M-150 -300Q-120 -150 -140 0L-116 0Q-96 -160 -124 -300Z'));g.fillStyle='rgba(15,5,40,.22)';g.beginPath();g.ellipse(0,-338,130,40,0,0,TAU);g.fill();S(P('M-26 -96q8 12 16 0M6 -70q8 12 16 0M-12 -48q8 12 16 0'),null,5,'#D9CDB6')});S(b,null);
 if(!o.legs)[-1,1].forEach(k=>{S(EL(k*72,-8,60,30),W,9);S(P(`M${k*72-16} -24L${k*72-16} -8M${k*72+16} -24L${k*72+16} -8`),null,6)});
 const tz=Math.sin(T*2.6)*.03+(o.walk!=null?Math.sin(o.walk*2)*.08:0);if(o.fem)for(let i=0;i<9;i++){const a=-1.25+i*.3125;S(EL(Math.sin(a)*92,-318+br+Math.cos(a)*40,14,14),i%2?'#FFFDF4':'#F7D9E3',7)}else if(!o.bare)at(0,-318+br,1,tz,()=>{S(P('M-64 -20L0 22L64 -20L84 14L22 40L0 22L-22 40L-84 14Z'),'#FFFFFF',8);const p=P('M-22 14L22 14L14 44L36 172L0 212L-36 172L-14 44Z');S(p,'#D8433F',8);hatch(p,()=>{for(let i=0;i<5;i++)S(P(`M-50 ${80+i*36}L50 ${44+i*36}`),null,12,'#F2B25A');g.fillStyle='rgba(60,0,30,.25)';g.fillRect(8,0,60,230)});S(p,null,8);S(RR(-24,8,48,36,10),'#B93330',8)});
 const paw=(k,h,f)=>{const ex=o[k<0?'hl':'hr'],x=ex?ex[0]:k*(122+60*h),y=ex?ex[1]:-170-130*h,j=joint(k*88,-285,x,y,84,k*(y<-300?1:-1));bone([k*88,-285],j,[x,y],46,k<0?dk(F,.12):F);f&&f(x,y);S(EL(x,y,36,33),W,9);S(P(`M${x-11} ${y-29}L${x-9} ${y-14}M${x+11} ${y-29}L${x+9} ${y-14}`),null,5)};
 paw(-1,o.la||0);paw(1,o.ra||0,o.hold);
 const sq=o.pop?1+.10*Math.exp(-6*o.pop)*Math.cos(20*o.pop):1;
 at(0,-455+br-m*5,1,(o.tilt||0)+Math.sin(T*1.5)*.02+(o.nod||0),()=>{g.scale(2-sq,sq);const ear=(T%4.1<.16?.14:0)+(e=='angry'?.25:e=='shock'?-.08:0);
  [-1,1].forEach(k=>{g.save();g.translate(k*110,-120);g.rotate(k*ear);g.translate(-k*110,120);S(P(k<0?'M-162 -58L-174 -236Q-120 -214 -40 -140Z':'M162 -58L174 -240Q120 -214 40 -140Z'),F);S(P(`M${k*142} -108L${k*153} -198Q${k*112} -178 ${k*78} -138Z`),'#F0A4AE',6);S(P(`M${k*120} -112L${k*128} -160M${k*106} -118L${k*106} -152`),null,6,W);g.restore()});
  const h=P('M-190 -10Q-200 -160 0 -165Q200 -160 190 -10Q206 48 178 70Q190 92 160 98Q128 140 80 150Q0 162 -80 150Q-128 140 -160 98Q-190 92 -178 70Q-206 48 -190 -10Z');S(h,F);hatch(h,()=>{g.fillStyle=F2;g.fill(P('M-26 -170L-14 -110L0 -170L14 -110L26 -170Z'));g.fill(P('M-76 -164L-56 -116L-46 -168ZM76 -164L56 -116L46 -168Z'));g.fillStyle=W;g.fill(P('M0 -122Q-26 0 -120 58Q-150 170 0 184Q150 170 120 58Q26 0 0 -122Z'));g.fillStyle='rgba(15,5,40,.22)';g.fill(P('M112 -180Q166 0 92 180L230 180L230 -180Z'));g.fillStyle='rgba(255,240,210,.18)';g.fill(P('M-176 -40Q-170 -130 -80 -150Q-140 -100 -146 -30Z'));g.fillStyle='rgba(235,110,120,.20)';[-1,1].forEach(k=>{g.beginPath();g.ellipse(k*98,66,34,20,0,0,TAU);g.fill()})});S(h,null);
  const bl=(T+1.1)%3.1<.1,lk=o.look||0;
  [-1,1].forEach(k=>{const x=k*84;if(bl||e=='happy'){S(P(bl?`M${x-44} -18Q${x} 6 ${x+44} -18`:`M${x-44} -2Q${x} -56 ${x+44} -2`),null,14,'#F4D650');return}
   const p=EL(x,-20,51,49);S(p,'#F4D650',9);hatch(p,()=>{g.fillStyle='#BFE06A';g.beginPath();g.arc(x+lk*10,-6,36,0,TAU);g.fill();g.fillStyle='rgba(60,20,60,.20)';g.fillRect(x-60,-80,120,42);g.fillStyle='#1B1016';g.beginPath();g.ellipse(x+lk*18,-18,e=='shock'?31:e=='smug'?10:15,36,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+lk*18+9,-32,9,0,TAU);g.arc(x+lk*18-8,-4,4,0,TAU);g.fill();
    if(e!='shock'){const y=e=='smug'?(k>0?-62:-44):-66,sl=e=='angry'?k*-16:0;g.fillStyle=F;g.fill(P(`M${x-70} -90L${x+70} -90L${x+70} ${y+sl+6}Q${x} ${y} ${x-70} ${y-sl+6}Z`));S(P(`M${x-70} ${y-sl+6}Q${x} ${y} ${x+70} ${y+sl+6}`),null,9)}});S(p,null,9)});
  if(o.fem){[-1,1].forEach(k=>S(P(`M${k*126} -46Q${k*146} -56 ${k*158} -74M${k*134} -28Q${k*152} -32 ${k*168} -44`),null,9));at(0,0,1,Math.sin(T*2)*.01,()=>{S(P('M-188 -118Q-60 -196 0 -192Q60 -196 188 -118Q206 -96 184 -88Q0 -158 -184 -88Q-206 -96 -188 -118Z'),'#1E9C96',9);const p=P('M-108 -146Q-112 -276 0 -276Q112 -276 108 -146Q0 -184 -108 -146Z');S(p,'#24B0A8',9);hatch(p,()=>{g.fillStyle='rgba(255,255,255,.22)';g.fill(P('M-90 -160Q-96 -256 -30 -270L-10 -274Q-70 -230 -66 -160Z'));S(P('M-112 -160Q0 -196 112 -160'),null,26,'#FFD35A')});S(p,null,9);for(let i=0;i<6;i++)S(EL(74+Math.cos(i*TAU/6)*25,-198+Math.sin(i*TAU/6)*25,16,16),'#F391B4',6);S(EL(74,-198,13,13),'#FFE27A',6)})}
  if(e=='smug')S(P(`M46 ${-104-m*6}Q88 ${-132-m*6} 130 ${-116-m*6}`),null,15,W);if(e=='angry')[-1,1].forEach(k=>S(P(`M${k*40} -84L${k*120} -116`),null,15,W));
  S(P('M-24 32Q0 22 24 32Q14 58 0 60Q-14 58 -24 32Z'),'#F0A4AE',8);g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(-7,38,7,4,-.3,0,TAU);g.fill();S(P('M0 60L0 76'),null,8);
  if(m>.1){const p=P(`M-36 78Q0 68 36 78Q36 ${98+m*52} 0 ${102+m*52}Q-36 ${98+m*52} -36 78Z`);S(p,'#6E1A2E',8);hatch(p,()=>{g.fillStyle='#EC7488';g.beginPath();g.ellipse(0,106+m*52,26,16,0,0,TAU);g.fill();g.fillStyle='#fff';g.fill(P('M-24 70L-10 70L-17 92ZM24 70L10 70L17 92Z'))});S(p,null,8)}
  else S(P(e=='smug'?'M-34 88Q-8 100 0 76Q18 108 62 66':e=='angry'?'M-36 96Q0 70 36 96':'M-44 78Q-22 104 0 76Q22 104 44 78'),null,8);
  const wh=Math.sin(T*3)*3;[-1,1].forEach(k=>S(P(`M${k*104} 56Q${k*170} ${40+wh} ${k*236} ${34+wh}M${k*106} 74Q${k*170} ${74+wh} ${k*240} ${82+wh}M${k*102} 92Q${k*160} ${104+wh} ${k*226} ${122+wh}`),null,4.5,'#FFF8EA'));
  if(e=='shock')for(let i=0;i<2;i++){const k=(T*1.2+i*.5)%1;S(P(`M${206+i*22} ${-110+k*110}q-13 22 0 30q13 -8 0 -30Z`),'#9BD6F7',5)}})};
Object.assign(LOOK.T,{watch:1,pants:'#46618F',shoe:'#A65A48'});Object.assign(LOOK.A,{sleeve:'#4E7C6B',cuff:'#7FB09C',iris:'#3E7A5C',lid:'#D99A6C'});Object.assign(LOOK.L,{sleeve:'#C24E7C',shirt:'#C24E7C',dots:'#F7D3E0',belt:'#8C2F58',cuff:'#F7D3E0',shoe:'#F391B4',fluff:1,lash:1,lips:'#C2304A',ear:'#F2B25A',iris:'#3B6E9E',lid:'#8FB7D9',pants:'#E3A07A'});
