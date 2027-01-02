// Постановка: места действия, движение, действия. Описание в README.
const FL=1500;
const bake=(w,f)=>{const n=new OffscreenCanvas(w,1920),o=g;g=n.getContext('2d');f(w);g=o;return n};
const box=(k,x,y,w,h)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
function win(x,y,w,h,day){S(RR(x-26,y-26,w+52,h+52,8),'#8D5B3E',12);S(RR(x,y,w,h,4),day?'#9ED8F5':'#182346',9);g.save();g.clip(RR(x,y,w,h,4));
 if(day){g.fillStyle='#fff';[[.25,.3],[.7,.55]].forEach(q=>{g.beginPath();g.ellipse(x+w*q[0],y+h*q[1],60,24,0,0,TAU);g.ellipse(x+w*q[0]+35,y+h*q[1]-16,36,26,0,0,TAU);g.fill()})}
 else{for(let i=0;i<30;i++){g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(x+(i*97)%w,y+(i*61)%(h*.7),1.5+i%3,0,TAU);g.fill()}g.fillStyle='#FFF1C2';g.beginPath();g.arc(x+w*.72,y+h*.25,40,0,TAU);g.fill()}
 g.restore();S(P(`M${x+w/2} ${y}L${x+w/2} ${y+h}M${x} ${y+h*.45}L${x+w} ${y+h*.45}`),null,10)}
const wall=(a,b,w,st=90)=>{box(a,0,0,w,1920);for(let x=0;x<w;x+=st)box(b,x,0,st/2,FL)};
const planks=(k,w)=>{box(k,0,FL-30,w,460);for(let i=0;i<7;i++)S(P(`M0 ${FL+i*62}L${w} ${FL+i*62}`),null,4);S(P(`M0 ${FL-30}L${w} ${FL-30}`),null,12)};
function fishy(x,y,s,k='#8FB4C9',r=0){at(x,y,s,r,()=>{S(P('M-90 0Q-30 -56 60 -10L104 -44L96 0L104 44L60 10Q-30 56 -90 0Z'),k,8);S(EL(-52,-8,9,9),'#fff',5);S(P('M-28 -26Q-14 0 -28 26'),null,5)})}
const LOC={
 kitchen:{w:1500,bg:()=>kitchen(),night:.2,li:[[620,400,560,1]],back:(T,st)=>{clock(T);lamp(T);at(1180,FL,.93,0,()=>fridge({open:st.fridge,inside:st.fridge?insTins(9):null}));at(760,FL+5,1,0,stool)}},
 living:{w:1900,night:.1,li:[[1560,560,620,1],[420,900,420,.8]],make:w=>{wall('#B98B6B','#C2967A',w,120);planks('#7C5138',w);
   S(RR(620,330,620,430,6),'#8E2F35',12);S(RR(660,370,540,350,4),'#B5474A',8,'#E8C37A');S(P('M930 390L1080 545L930 700L780 545Z'),'#E8C37A',9);S(P('M930 450L1020 545L930 640L840 545Z'),'#3E6F78',8);for(let i=0;i<21;i++)S(P(`M${632+i*30} 760L${632+i*30} 796`),null,5,'#E8C37A');
   win(1310,330,330,480,false);S(RR(150,1130,470,330,12),'#6B4630',12);S(P('M385 1150L385 1450'),null,8);
   S(RR(690,1000,680,330,60),'#4E7C6B',13);S(RR(640,1130,130,330,44),'#5E917E',13);S(RR(1290,1130,130,330,44),'#5E917E',13);S(RR(750,1240,560,170,30),'#67A08B',12);S(P('M1030 1245L1030 1405'),null,8);
   S(P('M1700 1480L1700 700'),null,22);S(P('M1700 1480L1700 700'),null,10,'#C9A24B');S(P('M1610 700L1790 700L1750 540L1650 540Z'),'#FFD98A',11);S(EL(1700,1484,90,20),'#6B4630',10);
   S(EL(900,1640,620,120),'#A34F45',12);S(EL(900,1640,520,88),null,8,'#E8C37A')},
  back:T=>{S(RR(190,880,390,270,20),'#2A2A33',13);const k=Math.floor(T*2.4)%4;S(RR(215,905,300,220,14),['#6FC7E8','#8FD694','#F2A65A','#B79BE8'][k],9);g.save();g.clip(RR(215,905,300,220,14));at(365+Math.sin(T*2)*60,1050,.8,0,()=>fishy(0,0,1,'#fff'));g.restore();S(P('M385 880L320 780M385 880L460 770'),null,8);S(EL(547,950,14,14),'#E2574C',6);S(EL(547,1000,14,14),'#6BBF73',6)}},
 livday:{w:1900,night:0,li:[[1560,560,620,1],[420,900,420,.8]],make:w=>{wall('#F0C98F','#F5D5A3',w,120);planks('#7C5138',w);
   S(RR(620,330,620,430,6),'#8E2F35',12);S(RR(660,370,540,350,4),'#B5474A',8,'#E8C37A');S(P('M930 390L1080 545L930 700L780 545Z'),'#E8C37A',9);S(P('M930 450L1020 545L930 640L840 545Z'),'#3E6F78',8);for(let i=0;i<21;i++)S(P(`M${632+i*30} 760L${632+i*30} 796`),null,5,'#E8C37A');
   win(1310,330,330,480,true);S(RR(150,1130,470,330,12),'#6B4630',12);S(P('M385 1150L385 1450'),null,8);
   S(RR(690,1000,680,330,60),'#4E7C6B',13);S(RR(640,1130,130,330,44),'#5E917E',13);S(RR(1290,1130,130,330,44),'#5E917E',13);S(RR(750,1240,560,170,30),'#67A08B',12);S(P('M1030 1245L1030 1405'),null,8);
   S(P('M1700 1480L1700 700'),null,22);S(P('M1700 1480L1700 700'),null,10,'#C9A24B');S(P('M1610 700L1790 700L1750 540L1650 540Z'),'#FFD98A',11);S(EL(1700,1484,90,20),'#6B4630',10);
   S(EL(900,1640,620,120),'#A34F45',12);S(EL(900,1640,520,88),null,8,'#E8C37A')},
  back:T=>{S(RR(190,880,390,270,20),'#2A2A33',13);const k=Math.floor(T*2.4)%4;S(RR(215,905,300,220,14),['#6FC7E8','#8FD694','#F2A65A','#B79BE8'][k],9);g.save();g.clip(RR(215,905,300,220,14));at(365+Math.sin(T*2)*60,1050,.8,0,()=>fishy(0,0,1,'#fff'));g.restore();S(P('M385 880L320 780M385 880L460 770'),null,8);S(EL(547,950,14,14),'#E2574C',6);S(EL(547,1000,14,14),'#6BBF73',6)}},
 bedroom:{w:1700,night:.28,li:[[300,860,430,1],[1240,560,420,.7]],make:w=>{wall('#5D5F8C','#666899',w,110);planks('#6B4A3C',w);win(1080,310,330,470,false);S(P('M1050 270Q1100 560 1050 850L1130 850Q1110 520 1160 270Z'),'#8C6FB0',10);S(P('M1450 270Q1400 560 1450 850L1370 850Q1390 520 1340 270Z'),'#8C6FB0',10);
   S(RR(1450,420,300,1050,10),'#8A5A3C',13);S(P('M1600 440L1600 1450'),null,8);S(RR(1570,900,14,90,7),'#E8C37A',6);S(RR(190,1090,220,380,10),'#A8714A',12);S(P('M190 1230L410 1230'),null,8);S(EL(300,1160,12,12),'#E8C37A',6);S(P('M300 1090L300 960'),null,16);S(P('M210 960L390 960L350 810L250 810Z'),'#FFD98A',11);
   S(RR(470,820,60,650,24),'#7A4A30',13);S(RR(510,1180,860,180,20),'#E9E2D0',13);S(RR(1340,1080,56,390,22),'#7A4A30',13);S(RR(530,1100,250,120,44),'#fff',11);[[560],[1290]].forEach(q=>S(RR(q[0],1355,40,115,6),'#7A4A30',10))}},
 stairs:{w:1800,night:.08,li:[[820,240,720,1]],make:w=>{box('#D9DDCB',0,0,w,900);box('#5F8F7B',0,900,w,1100);S(P(`M0 900L${w} 900`),null,12);box('#8E8F96',0,FL-30,w,460);for(let x=0;x<w;x+=150)S(P(`M${x} ${FL-30}L${x-120} 1920`),null,4);S(P(`M0 ${FL-30}L${w} ${FL-30}`),null,12);
   [[230,'48','#4D6A8C'],[820,'47','#8C4F36']].forEach(q=>{S(RR(q[0]-30,520,430,950,6),'#6B4630',12);S(RR(q[0],550,370,920,4),q[2],11);S(RR(q[0]+40,600,290,360,6),null,7);S(RR(q[0]+40,1020,290,360,6),null,7);S(EL(q[0]+325,1010,18,18),'#E8C37A',8);S(RR(q[0]+135,625,100,70,8),'#E8C37A',8);tx(q[1],q[0]+185,676,40,O)});
   for(let i=0;i<8;i++)S(RR(1360+i*62,FL-30-(i+1)*82,500,82,3),i%2?'#A9AAB2':'#B9BAC2',9);S(P('M1340 1300L1800 700'),null,24);S(P('M1340 1300L1800 700'),null,11,'#7A4A30');for(let i=0;i<4;i++)S(RR(1240,640+i*70,90,60,4),['#7CA6C9','#9BB7CE','#7CA6C9','#8FAFC9'][i],7);tx('5',1290,520,110,'#5F8F7B')},
  back:T=>{at(820+185,0,1,Math.sin(T)*.02,()=>{S(P('M0 0L0 170'),null,8);S(EL(0,205,34,42),'#FFF3B8',8)})}},
 yard:{w:2700,sky:1,make:w=>{box('#9ED8F5',0,0,w,1400);S(EL(2250,260,95,95),'#FFE27A',11);
   [[60,'#D8CFC0'],[1000,'#C9D3D6'],[1840,'#DCC8B4']].forEach((b,n)=>{S(RR(b[0],380,820,1010,4),b[1],12);for(let y=0;y<6;y++)for(let x=0;x<6;x++){const on=(x*3+y*5+n)%7==0;S(RR(b[0]+44+x*128,430+y*150,86,96,4),on?'#FFE9A6':'#6E93AD',7);if((x+y)%3==0)S(RR(b[0]+34+x*128,500+y*150,106,42,4),'#B98B6B',6)}});
   box('#8CC27A',0,1330,w,600);S(P(`M0 1330L${w} 1330`),null,12);box('#C9B79A',0,1450,w,170);S(P(`M0 1450L${w} 1450M0 1620L${w} 1620`),null,8);
   [[330,1],[1560,1.15],[2480,.95]].forEach(t=>at(t[0],1400,t[1],0,()=>{S(P('M-26 0L-20 -330L20 -330L26 0Z'),'#8A5A3C',11);S(P('M-190 -330Q-260 -470 -130 -520Q-110 -660 30 -640Q190 -650 180 -510Q270 -430 170 -330Q0 -270 -190 -330Z'),'#5FA35A',12);S(P('M-90 -420Q-40 -390 0 -430M60 -520Q100 -490 130 -520'),null,7)}));
   S(RR(720,1250,440,40,8),'#C98A4F',10);S(RR(720,1150,440,36,8),'#C98A4F',10);S(RR(720,1090,440,36,8),'#C98A4F',10);[760,1110].forEach(x=>S(RR(x,1090,26,370,4),'#555B66',9));
   S(P('M1960 1450L2020 1040L2080 1450M2280 1450L2340 1040L2400 1450M2020 1040L2340 1040'),null,20);S(P('M1960 1450L2020 1040L2080 1450M2280 1450L2340 1040L2400 1450M2020 1040L2340 1040'),null,8,'#E2574C')},
  back:T=>{for(let i=0;i<4;i++){const x=((i*760+T*26)%3000)-150;g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.ellipse(x,170+i%2*90,110,40,0,0,TAU);g.ellipse(x+55,140+i%2*90,66,46,0,0,TAU);g.fill()}at(2180,1040,1,Math.sin(T*1.8)*.25,()=>{S(P('M-44 0L-44 250M44 0L44 250'),null,7);S(RR(-64,248,128,24,6),'#F2A65A',8)})}},
 market:{w:1900,sky:1,make:w=>{box('#BFE3F0',0,0,w,1400);for(let i=0;i<7;i++)S(RR(i*290-40,560+(i%3)*50,270,900,4),['#E3C9A8','#D3B59A','#E8D6B8'][i%3],10);box('#A8A39B',0,1330,w,600);S(P(`M0 1330L${w} 1330`),null,12);
   const stall=(x,n,a,b)=>{S(P(`M${x+20} 760L${x+20} 1460M${x+580} 760L${x+580} 1460`),null,24);S(P(`M${x+20} 760L${x+20} 1460M${x+580} 760L${x+580} 1460`),null,11,'#8A5A3C');for(let i=0;i<6;i++)S(P(`M${x+i*100} 620L${x+(i+1)*100} 620L${x+(i+1)*100} 760Q${x+i*100+50} 820 ${x+i*100} 760Z`),i%2?a:'#FFF6E3',10);S(RR(x+130,520,340,100,14),b,11);tx(n,x+300,592,62,'#FFF6E3',12);S(RR(x-10,1130,620,330,8),'#A8714A',13);S(RR(x-30,1090,660,54,8),'#DDE8EC',11)};
   stall(180,'РЫБА','#4C8FBF','#2F5DA8');stall(1150,'ОВОЩИ','#6BBF73','#3F8F57');for(let i=0;i<4;i++)fishy(270+i*140,1070-(i%2)*14,.72,i%2?'#A9C7D6':'#E79B7A');for(let i=0;i<11;i++)S(EL(1190+i*52,1070-(i%2)*24,30,28),['#E2574C','#F2A65A','#6BBF73'][i%3],8)},
  back:T=>{g.fillStyle='#fff';for(let i=0;i<3;i++){const x=(i*700+T*30)%2100-100;g.beginPath();g.ellipse(x,230+i*70,100,34,0,0,TAU);g.fill()}}}};
const BG={},LT={};
function loc(n){const L=LOC[n];return BG[n]||(BG[n]=L.bg?L.bg():bake(L.w,L.make))}
function dark(n){const L=LOC[n];if(!L.night)return;if(!LT[n]){const c2=new OffscreenCanvas(L.w/4,480),q=c2.getContext('2d');q.fillStyle=`rgba(16,14,56,${L.night})`;q.fillRect(0,0,L.w/4,480);q.globalCompositeOperation='destination-out';L.li.forEach(h=>{const [x,y,r]=h.map(v=>v/4),z=q.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,`rgba(0,0,0,${h[3]})`);z.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=z;q.fillRect(0,0,L.w/4,480)});LT[n]=c2}g.drawImage(LT[n],0,478,L.w/4,1,0,1918,L.w,900);g.drawImage(LT[n],0,1,L.w/4,1,0,-900,L.w,902);g.drawImage(LT[n],0,0,L.w,1920)}
// предметы в руке
const ITEM={key:(x,y)=>at(x+10,y-60,1.25,.15,()=>{S(P('M0 0L0 110M0 70L34 70M0 104L40 104'),null,30);S(P('M0 0L0 110M0 70L34 70M0 104L40 104'),null,14,'#FFD35A');S(EL(0,-30,42,42),'#FFD35A',9);S(EL(0,-34,15,15),'#1C1420',0)}),
 folder:(x,y)=>at(x+20,y-50,1,.08,()=>{S(P('M-90 -80L-20 -80L0 -56L90 -56L90 80L-90 80Z'),'#3E7CB1',10);S(RR(-56,-20,112,44,6),'#FFF8E6',6);S(P('M-36 2L36 2'),null,6)}),
pillow:(x,y)=>at(x+10,y-30,1,.1,()=>S(P('M-110 -80Q0 -60 110 -80Q90 0 110 80Q0 60 -110 80Q-90 0 -110 -80Z'),'#fff',10)),phone,
 paper:(x,y)=>at(x+20,y-70,1,.08,()=>{S(RR(-70,-95,140,190,6),'#FFF8E6',9);S(P('M-45 -60L45 -60M-45 -30L45 -30M-45 0L30 0'),null,6,'#8899AA');S(EL(24,56,18,16),'#D6413C',0)}),
 broom:(x,y)=>at(x,y,1,.12,()=>{S(P('M0 -230L0 250'),null,24);S(P('M0 -230L0 250'),null,11,'#C98A4F');S(P('M-34 250L34 250L62 370L-62 370Z'),'#E5B04A',10)}),
 bag:(x,y)=>at(x,y+30,1,0,()=>{S(P('M-34 40L-24 0L24 0L34 40'),null,9);S(P('M-80 40L80 40L96 210L-96 210Z'),'#F2A65A',10);fishy(10,20,.5,'#8FB4C9',-1.2)}),
 suitcase:(x,y)=>at(x,y+30,1,0,()=>{S(P('M-30 30L-30 0L30 0L30 30'),null,11);S(RR(-105,30,210,160,18),'#3E7CB1',11);S(P('M-60 34L-60 186M60 34L60 186'),null,8)}),
 fish:(x,y)=>fishy(x+10,y-40,1.1,'#8FB4C9',-1.3),sausage:(x,y)=>sausage(x+20,y-60,.9,-1),
 bowl:(x,y)=>at(x+30,y-20,1,0,()=>{for(let i=0;i<9;i++)S(EL(-52+i*13,-30-(i%3)*9,16,13),'#B5743C',5);S(P('M-90 -28L90 -28Q80 50 46 54L-46 54Q-80 50 -90 -28Z'),'#E2574C',10)}),
 megaphone:(x,y)=>at(x+30,y-40,1,-.2,()=>{S(P('M-30 -22L70 -66L70 66L-30 22Z'),'#E2574C',10);S(RR(-62,-22,34,44,8),'#fff',8)})};
const CATS={B:{},M:{F:'#E0813A',F2:'#F2A45C',fem:1}};
// двенадцать котят: выбегают слева и садятся в ряд перед героями (mv: "kit":1)
function kittens(T){const k0=SEG.find(z=>z.pr.kit).s,C=[['#34303F','#46415A'],['#E0813A','#F2A45C'],['#9A9AA8','#B9B9C6'],['#D9B27C','#EBCB9C']];for(let j=0;j<12;j++){const i=11-j,to=230+i*98,x0=-120-j*105,d=Math.max(0,T-k0)*620,x=Math.min(to,x0+d),mv=x<to,ph=T*17+j;at(x,FL+95+(i%2)*62-(mv?Math.abs(Math.sin(ph))*26:0),.27,0,()=>cat({T:T+i*.37,F:C[i%4][0],F2:C[i%4][1],bare:1,mouth:mv?0:Math.max(0,Math.sin(T*5+i*2)-.6),emo:'calm',look:mv?.8:0,la:0,ra:0,legs:mv,walk:mv?ph:null,run:1}))}}
const V={man:430,run:900,cat:480};
const LOOK={T:{hair:'bald',stache:1},A:{hair:'curl',glass:1,vest:0,shirt:'#E9E2D0',robe:'#4E7C6B',brow:'#8A3F22',young:1,pants:'#C9B79A'},L:{hair:'rollers',vest:0,shirt:'#B5446E',pants:'#3B2A45',shoe:'#2B1C2B',brow:'#5A2E22',young:1}};
// раскадровка состояний
const SEG=[];if(D.v2){stage=()=>{};let ln='kitchen',st={},pr={};D.segs.forEach(z=>{if(z.scene){ln=z.scene;st={};pr={}}
 const a={};for(const k in st)a[k]={...st[k]};const mv=z.mv||{};
 for(const k in mv){if(!'TBLAMZSDGKRUCFEPIJVWX'.includes(k)){pr={...pr,[k]:mv[k]};continue}const m=mv[k];if(!a[k])a[k]={x:m.from??m.x??500,y:m.from==null?(m.y||0):0};if(m.from!=null)a[k].x=m.from}
 const b={};for(const k in a){const m=mv[k]||{};b[k]={...a[k],pose:m.pose??(m.x!=null&&m.from==null&&!m.pose?null:a[k].pose),...m};if(m.pose===undefined&&m.x!=null)b[k].pose=null;if(m.hold===undefined)b[k].hold=a[k].hold;if(m.emo===undefined)b[k].emo=null;if(m.y===undefined)b[k].y=m.x!=null?0:a[k].y;
  const dx=Math.abs(b[k].x-a[k].x);b[k].dur=dx?Math.min(dx/(m.run?V.run:CATS[k]?V.cat:V.man),Math.max(.4,z.end-z.s-.05)):0;if(m.seat===undefined&&m.x!=null)b[k].seat=0;b[k].jump=(b[k].y!=a[k].y)}
 SEG.push({...z,loc:ln,a,b,pr});st={};for(const k in b)if(!(mv[k]&&mv[k].exit)){st[k]={x:b[k].x,y:b[k].y,pose:b[k].pose,hold:b[k].hold,seat:b[k].seat,wear:b[k].wear,tub:b[k].tub,hide:b[k].hide,helm:b[k].helm,shade:b[k].shade,inbus:b[k].inbus,out:b[k].out,win:b[k].win}}});}
function pos(z,k,T){const a=z.a[k],b=z.b[k],t=T-z.s;let p=b.dur?cl(t/b.dur):1,x=a.x+(b.x-a.x)*p,y=b.y,mov=b.dur&&p<1;
 if(b.jump){const d=Math.max(.38,Math.min(b.dur||.42,.6)),s0=b.dur?Math.max(0,b.dur-d):.05,q=cl((t-s0)/d);y=a.y+(b.y-a.y)*q+Math.sin(q*Math.PI)*170;if(!b.dur)x=b.x}
 return{x,y,mov,dir:Math.sign(b.x-a.x)||0}}
function actor(z,k,T,m){const b=z.b[k],q=pos(z,k,T),sp=z.w==k,oth=Object.keys(z.b).filter(j=>j!=k);const tgt=sp?oth.map(j=>pos(z,j,T)).sort((u,v)=>Math.abs(u.x-q.x)-Math.abs(v.x-q.x))[0]:z.w&&z.b[z.w]?pos(z,z.w,T):null;
 const face=q.mov?q.dir:b.face||(tgt?Math.sign(tgt.x-q.x)||1:1),emo=sp?z.emo:(b.emo||'calm'),run=b.run,ph=T*(run?17:10.5),po=q.mov?(b.pose=='sneak'?'sneak':null):b.pose;
 let la=sp&&emo!='calm'?.35+.3*Math.sin(T*7):-.05,ra=sp?.3+.25*Math.sin(T*5+1):0,tilt=0,dy=0,dx=0;
 if(q.mov){la=.3*Math.sin(ph)-.1;ra=-.3*Math.sin(ph)-.1;dy=-Math.abs(Math.sin(ph))*(run?26:12);if(run){la=.7+.3*Math.sin(ph);ra=.7-.3*Math.sin(ph)}}
 if(b.hold)ra=b.hold=='bag'||b.hold=='suitcase'?-.35:b.hold=='broom'?.35:.4;
 if(po=='wave')la=.95+.18*Math.sin(T*11);if(po=='dance'){la=.8+.3*Math.sin(T*8);ra=.8-.3*Math.sin(T*8);tilt=Math.sin(T*8)*.09;dy=-Math.abs(Math.sin(T*8))*40}
 if(po=='sweep'){dx=Math.sin(T*4.5)*34;tilt=Math.sin(T*4.5)*.05;ra=.35}if(po=='eat'){la=.95+.25*Math.sin(T*6)}if(po=='shake'){dx=Math.sin(T*46)*6}if(po=='push'){la=.55;ra=.55;dx=Math.sin(T*6)*14}if(po=='bow'){tilt=.22}
 const sit=po=='sit',hold=b.hold&&ITEM[b.hold];
 g.save();g.translate(q.x+dx,FL-q.y+dy);
 if(!q.mov||q.y<5){g.fillStyle='rgba(20,10,30,.22)';g.beginPath();g.ellipse(-dx,q.y>5?0:8-dy,CATS[k]?120:170,18,0,0,TAU);if(q.y<=5)g.fill()}
 if(po=='lie'){g.translate(-90,-60);g.rotate(-Math.PI/2+Math.sin(T*1.4)*.008);if(CATS[k]){g.rotate(Math.PI/2);g.translate(120,30);g.scale(.85,.85);cat({T,...CATS[k],mouth:sp?m:0,emo:sp?emo:'happy',look:0,la:-.3,ra:-.3})}else{g.scale(.95,.95);man({T,...LOOK[k],mouth:sp?m:0,emo:sp?emo:'sleep',look:0,noArms:1})}g.restore();return}
 if(sit&&b.seat)at(0,0,.8,0,stool);
 g.scale(face,1);g.rotate(tilt);
 if(CATS[k]){const s=.86;g.scale(s,s);const legs=q.mov||(!sit&&q.y<5)||po=='dance';cat({T,...CATS[k],mouth:sp?m:0,emo,look:b.look??(sp||z.w?.6:0),la,ra,tilt:sp?Math.sin(T*3)*.04:0,legs,walk:q.mov?ph:po=='dance'?T*8:null,run,hold:hold||null})}
 else{const s=.95;g.scale(s,s);g.translate(0,sit?-598:-690);man({T,...LOOK[k],mouth:sp?m:0,emo,look:b.look??.7,la,ra,sit,walk:q.mov?ph:null,run,hold:hold?()=>hold(150+70*(1-Math.abs(ra))+45,330-300*Math.max(0,ra)):null})}
 g.restore()}
function camAt(z,T){const W=LOC[z.loc].w,t=T-z.s,cm=z.cam||'wide',id=cm[0],ks=Object.keys(z.b);let x,y,zm;
 if('TBLAMZSDGKRUCFEPIJVWX'.includes(id)&&z.b[id]){const q=pos(z,id,T),lie=z.b[id].pose=='lie';x=q.x+(lie?60:0);zm=cm[1]=='2'?1.45+.4*out(t/.28):1.28+.016*t;y=CATS[id]?FL-q.y-330:lie?FL-q.y-160:FL-q.y-(z.b[id].pose=='sit'?470:560);x+=cm[1]=='2'?0:70*(z.b[id].face||0)}
 else if(cm=='queue'){const k=cl((t-.15)/1.5),e=k*k*(3-2*k);x=620+620*e;y=880;zm=1.0-.10*e}
 else if(cm=='tree'){x=z.pr.tree-90;y=FL-500;zm=1.12+.03*t}
 else{const xs=ks.map(k=>pos(z,k,T).x).filter(v=>v>-100&&v<W+100),lo=Math.min(...xs),hi=Math.max(...xs);x=xs.length?(lo+hi)/2:W/2;zm=Math.min(1.12,Math.max(.84,1080/((hi-lo)+620)))+.008*t;y=940}
 x+=Math.sin(T*.7)*8;y+=Math.sin(T*.9)*6;const hw=540/zm;x=W<2*hw?W/2:Math.max(hw,Math.min(W-hw,x));const up=860/zm;y=Math.max(up,Math.min(1920-1060/zm,y));return[x,y,zm]}
function draw2(T){let i=0;while(i<SEG.length-1&&SEG[i].end<=T)i++;const z=SEG[i],t=Math.max(0,T-z.s),m=z.w&&T<z.e?(D.env[Math.round(T*30)]||0):0;g.setTransform(1,0,0,1,0,0);
 {const [cx,cy,zm]=camAt(z,T),L=LOC[z.loc];g.save();g.translate(540,860);g.scale(zm,zm);g.translate(-cx,-cy);const bi=loc(z.loc);g.drawImage(bi,0,1912,L.w,6,0,1910,L.w,900);g.drawImage(bi,0,2,L.w,4,0,-900,L.w,906);g.drawImage(bi,0,0);L.back&&L.back(T,z.pr);
  const ks=Object.keys(z.b).sort((u,v)=>(z.b[u].pose=='lie'?-1:0)-(z.b[v].pose=='lie'?-1:0)||!!CATS[u]-!!CATS[v]);ks.forEach(k=>{actor(z,k,T,m);
   if(z.b[k].pose=='lie'&&z.loc=='bedroom'&&!CATS[k])S(P('M760 1130Q900 1050 1330 1110L1345 1350L740 1350Q720 1230 760 1130Z'),'#C96F5B',12)});
  if(z.pr.kit)kittens(T);dark(z.loc);g.restore()}
 if(z.ins)SH[z.ins]({w:z.w,emo:z.emo,shot:z.ins},T,t,m);
 if(z.scene&&t<.32&&T>.5){g.fillStyle='#1C1420';const p=1-out(t/.32);g.fillRect(0,0,1080,960*p);g.fillRect(0,1920-960*p,1080,960*p)}
 if(z.label&&t<2.2&&T>2.6){const p=out(t/.3)*(1-cl((t-1.9)/.3));at(540,300,p,-.03,()=>{const f=fit(z.label,820,66);g.font=`900 ${f}px U`;const w=g.measureText(z.label).width;S(RR(-w/2-46,-66,w+92,132,24),'#FFD35A',11);tx(z.label,0,f*.36,f,O)})}
 const v=g.createLinearGradient(0,1200,0,1920);v.addColorStop(0,'rgba(10,6,20,0)');v.addColorStop(1,'rgba(10,6,20,.5)');g.fillStyle=v;g.fillRect(0,1200,1080,720);
 if(T<2.6){const p=T<.1?1:1-out((T-2.3)/.3),q=D.title.split(' '),h=Math.ceil(q.length/2);[q.slice(0,h).join(' '),q.slice(h).join(' ')].forEach((s,k)=>at(540,250+k*125-(1-p)*500,1,-.025,()=>{const f=fit(s,900,96);tx(s,0,0,f,k?'#FFD35A':'#FFF6E3',26)}))}
 const cc=D.caps.find(q=>T>=q[0]&&T<q[1]);if(cc){const f=fit(cc[2],850,70),k=.92+.08*out((T-cc[0])/.1);at(520,1400,k,0,()=>tx(cc[2],0,0,f,({B:'#FFD35A',L:'#FF9DC4',A:'#A8E6B0',M:'#FFB068'})[z.w]||'#fff',20))}}
