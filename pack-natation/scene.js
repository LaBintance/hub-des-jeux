// Dessin de la scène : draw(t) peint l'image à l'instant t (secondes).
// motion.ph décale le flottement du pack, motion.tilt suit le pointeur.
const motion=window.motion={ph:0,tilt:0};
const W=1080,H=1920,CX=W/2,cv=document.getElementById('c'),g=cv.getContext('2d',{alpha:false});
const DISP='"Saira Extra Condensed","Anton","Oswald"',F=(w,s)=>`${w} ${s}px ${window.FONT||DISP}`;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const out=k=>1-Math.pow(1-k,3),out5=k=>1-Math.pow(1-k,5),inn=k=>k*k*k,io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const back=k=>1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);
const R=n=>{let x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const lin=(x,a,b,c,d,st)=>{const q=x.createLinearGradient(a,b,c,d);st.forEach(([o,k])=>q.addColorStop(o,k));return q};
const rad=(x,a,b,r,st)=>{const q=x.createRadialGradient(a,b,0,a,b,r);st.forEach(([o,k])=>q.addColorStop(o,k));return q};
const glow=(rgb)=>mk(256,256,(x)=>{x.fillStyle=rad(x,128,128,128,[[0,`rgba(${rgb},1)`],[.18,`rgba(${rgb},.55)`],[.45,`rgba(${rgb},.16)`],[1,`rgba(${rgb},0)`]]);x.fillRect(0,0,256,256)});
const gW=glow('255,255,255'),gG=glow('255,196,84'),gB=glow('24,176,222'),gO=glow('120,232,250'),gBul=mk(96,96,x=>{x.fillStyle=rad(x,48,48,46,[[0,'rgba(200,250,255,.05)'],[.75,'rgba(200,250,255,.18)'],[.95,'rgba(235,255,255,.85)'],[1,'rgba(235,255,255,0)']]);x.fillRect(0,0,96,96);x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(33,29,10,6,-.7,0,7);x.fill()});
function spr(s,x,y,w,h,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(s,x-w/2,y-(h||w)/2,w,h||w);g.globalAlpha=1}
const add=f=>{g.globalCompositeOperation='lighter';f();g.globalCompositeOperation='source-over'};
const GOLD=[[0,'#8a5a14'],[.18,'#f7dc8c'],[.36,'#c98f2c'],[.52,'#fff3c4'],[.7,'#d69c35'],[.86,'#fbe39a'],[1,'#7d4f10']];

/* ---------- Motifs natation ---------- */
function vagues(x,w,y,cols,amp){cols.forEach((c,k)=>{x.beginPath();x.moveTo(0,2000);for(let X=0;X<=w+8;X+=8)x.lineTo(X,y+k*44+Math.sin(X*(.016-k*.002)+k*2.1)*amp+Math.sin(X*.037+k)*amp*.35);x.lineTo(w+8,2000);x.closePath();x.fillStyle=c;x.fill();
 x.beginPath();for(let X=0;X<=w+8;X+=8)x.lineTo(X,y+k*44+Math.sin(X*(.016-k*.002)+k*2.1)*amp+Math.sin(X*.037+k)*amp*.35);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=5;x.stroke()})}
function lunettes(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.lineCap='round';
 x.strokeStyle='#e8402c';x.lineWidth=30;x.beginPath();x.moveTo(-330,-34);x.quadraticCurveTo(-250,-14,-205,0);x.moveTo(330,-34);x.quadraticCurveTo(250,-14,205,0);x.stroke();
 x.strokeStyle='#ff8a70';x.lineWidth=5;x.beginPath();x.moveTo(-330,-42);x.quadraticCurveTo(-250,-22,-205,-8);x.moveTo(330,-42);x.quadraticCurveTo(250,-22,205,-8);x.stroke();
 x.strokeStyle='#e8402c';x.lineWidth=18;x.beginPath();x.moveTo(-34,-8);x.quadraticCurveTo(0,-34,34,-8);x.stroke();
 for(const d of[-1,1]){x.save();x.translate(d*112,0);x.scale(d,1);
  const l=k=>{x.beginPath();x.moveTo(-86*k,-22*k);x.bezierCurveTo(-78*k,-78*k,60*k,-88*k,96*k,-28*k);x.bezierCurveTo(116*k,22*k,62*k,74*k,-8*k,70*k);x.bezierCurveTo(-58*k,66*k,-92*k,26*k,-86*k,-22*k);x.closePath()};
  x.shadowColor='rgba(0,30,46,.6)';x.shadowBlur=24;x.shadowOffsetY=14;l(1);x.fillStyle='#e8402c';x.fill();x.shadowColor='transparent';
  l(.8);x.fillStyle=lin(x,0,-70,0,70,[[0,'#06324a'],[.55,'#0b6f92'],[1,'#ffd65c']]);x.fill();x.save();l(.8);x.clip();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(-80,-20);x.lineTo(-20,-90);x.lineTo(16,-90);x.lineTo(-60,40);x.fill();x.restore();x.restore()}
 x.textAlign='center';x.fillStyle='#fff';x.font=F(900,104);x.fillText('?',-108,36);x.fillText('?',108,36);x.restore()}
/* ---------- PACK ---------- */
const PW=660,PH=1040,TEAR=150;
function packPath(x){x.beginPath();x.moveTo(14,0);for(let i=0;i<=33;i++)x.lineTo(14+i*(PW-28)/33,i%2?16:0);
 x.bezierCurveTo(PW-4,300,PW-18,740,PW-14,PH);for(let i=0;i<=33;i++)x.lineTo(PW-14-i*(PW-28)/33,PH-(i%2?16:0));x.bezierCurveTo(18,740,4,300,14,0);x.closePath()}
let pack,front,backC,stad0,stad1;
function build(){
pack=mk(PW,PH,(x)=>{packPath(x);x.clip();
 x.fillStyle=lin(x,0,0,PW,PH,[[0,'#04546f'],[.35,'#12b4cf'],[.6,'#0784a6'],[1,'#033a55']]);x.fillRect(0,0,PW,PH);
 // éclats
 const cx=PW/2,cy=490;
 for(let i=0;i<26;i++){const a=i/26*6.283+.07,w=.05+R(i)*.09,r0=170+R(i+50)*60;x.beginPath();x.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);x.lineTo(cx+Math.cos(a-w)*1000,cy+Math.sin(a-w)*1000);x.lineTo(cx+Math.cos(a+w)*1000,cy+Math.sin(a+w)*1000);x.closePath();
  x.fillStyle=i%3==0?'rgba(255,255,255,.8)':i%3==1?'rgba(150,240,250,.45)':'rgba(1,40,62,.45)';x.fill()}
 // vagues puis lunettes
 vagues(x,PW,640,['#8fe9f2','#19a9c8','#04506c'],15);
 lunettes(x,cx,cy-30,1.32);x.textAlign='center';
 x.fillStyle=lin(x,0,740,0,820,[[0,'rgba(1,34,52,0)'],[1,'rgba(1,34,52,.92)']]);x.fillRect(0,740,PW,PH-740);
 x.fillStyle='#fff';x.font=F(900,112);x.fillText('PACK NATATION',cx,884);
 x.fillStyle='#ffd77a';x.font=F(700,44);x.fillText('1 CARTE ULTRA RARE',cx,942);
 // plis du film
 for(const y of[0,PH-70]){for(let i=0;i<70;i++){x.fillStyle=i%2?'rgba(255,255,255,.16)':'rgba(0,0,20,.25)';x.fillRect(i*PW/70,y,PW/70,70)}}
 x.globalCompositeOperation='screen';
 for(let i=0;i<9;i++){const X=R(i+9)*PW,w=20+R(i+3)*70;x.save();x.translate(X,0);x.transform(1,0,-.18+R(i)*.3,1,0,0);x.fillStyle=lin(x,-w,0,w,0,[[0,'rgba(160,200,255,0)'],[.5,`rgba(190,215,255,${.1+R(i+7)*.18})`],[1,'rgba(160,200,255,0)']]);x.fillRect(-w,0,2*w,PH);x.restore()}
 x.globalCompositeOperation='source-over';
 x.fillStyle=lin(x,0,0,PW,0,[[0,'rgba(0,0,20,.6)'],[.12,'rgba(0,0,20,0)'],[.88,'rgba(0,0,20,0)'],[1,'rgba(0,0,20,.65)']]);x.fillRect(0,0,PW,PH);
});
/* ---------- CARTE ---------- */
const cardPath=(x,o)=>{const w=CWd,h=CHt;x.beginPath();x.moveTo(w*.5,o);x.lineTo(w*.62,46+o);x.lineTo(w-70,46+o);x.lineTo(w-o,130+o*.4);x.lineTo(w-o,h-190-o*.4);x.lineTo(w*.5,h-o*1.1);x.lineTo(o,h-190-o*.4);x.lineTo(o,130+o*.4);x.lineTo(70,46+o);x.lineTo(w*.38,46+o);x.closePath()};
const base=(x,dark)=>{const w=CWd,h=CHt;cardPath(x,2);x.fillStyle=lin(x,0,0,w,h,GOLD);x.fill();
 cardPath(x,16);x.save();x.clip();
 x.fillStyle=dark?lin(x,0,0,w,h,[[0,'#04546f'],[.5,'#14b0cc'],[1,'#033a55']]):lin(x,0,0,w*.6,h,[[0,'#fff1bd'],[.3,'#f1c65c'],[.62,'#d99e34'],[1,'#a86c17']]);x.fillRect(0,0,w,h);
 const cx=w*.56,cy=430;for(let i=0;i<40;i++){const a=i/40*6.283,b=.03+R(i+2)*.07;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a-b)*1400,cy+Math.sin(a-b)*1400);x.lineTo(cx+Math.cos(a+b)*1400,cy+Math.sin(a+b)*1400);x.closePath();x.fillStyle=dark?(i%2?'rgba(190,250,255,.2)':'rgba(255,255,255,.2)'):(i%2?'rgba(255,255,255,.3)':'rgba(130,75,5,.16)');x.fill()}
 x.restore()};
front=mk(CWd,CHt,(x,w,h)=>{base(x,false);x.save();cardPath(x,16);x.clip();
 vagues(x,w,556,['#a5eef5','#1fb3cf','#04506c'],15);
 x.fillStyle=lin(x,0,600,0,715,[[0,'rgba(1,32,48,0)'],[1,'rgba(1,32,48,.96)']]);x.fillRect(0,600,w,h);x.restore();
 const ink='#2a1a02';x.textAlign='center';x.fillStyle=ink;
 x.font=F(900,220);x.fillText('80',160,282);x.font=F(800,84);x.fillText('CC',160,364);
 x.fillRect(100,392,120,5);x.font=F(800,50);x.fillText('ADIDAS',160,452);
 // carte cadeau
 x.save();x.translate(490,445);x.rotate(-.13);
 x.shadowColor='rgba(60,30,0,.65)';x.shadowBlur=46;x.shadowOffsetY=26;const gw=430,gh=274;
 x.beginPath();x.roundRect(-gw/2,-gh/2,gw,gh,26);x.fillStyle='#0b0d14';x.fill();x.shadowColor='transparent';x.save();x.clip();
 x.fillStyle=lin(x,-gw/2,-gh/2,gw/2,gh/2,[[0,'#0c5672'],[.45,'#032a3d'],[1,'#0a4058']]);x.fillRect(-gw/2,-gh/2,gw,gh);
 x.fillStyle=lin(x,0,-gh/2,0,gh/2,[[0,'#ff6a52'],[1,'#c92d1b']]);x.fillRect(82,-gh/2,46,gh);x.fillRect(-gw/2,-72,gw,40);x.restore();
 // noeud
 x.fillStyle=lin(x,20,-130,190,10,[[0,'#ff9a86'],[.5,'#ee4a34'],[1,'#a82012']]);
 for(const s of[-1,1]){x.save();x.translate(105,-52);x.scale(s,1);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(28,-88,128,-92,118,-26);x.bezierCurveTo(112,24,40,24,0,0);x.fill();x.beginPath();x.moveTo(0,0);x.lineTo(74,74);x.lineTo(46,78);x.lineTo(36,100);x.closePath();x.fill();
  x.fillStyle='rgba(90,8,0,.45)';x.beginPath();x.moveTo(12,-6);x.bezierCurveTo(40,-52,92,-58,92,-28);x.bezierCurveTo(88,2,40,8,12,-6);x.fill();x.fillStyle=lin(x,0,-90,110,30,[[0,'#ff9a86'],[.5,'#ee4a34'],[1,'#a82012']]);x.restore()}
 x.beginPath();x.roundRect(82,-76,46,48,12);x.fillStyle='#ffc0b4';x.fill();
 x.textAlign='left';x.fillStyle='#fff';x.font=F(900,122);x.fillText('80 €',-190,98);x.restore();
 // nom + stats
 x.textAlign='center';x.fillStyle='#ffe7a6';x.font=F(900,118);x.fillText('CARTE CADEAU',w/2,776);
 x.fillStyle='rgba(255,215,120,.6)';x.fillRect(120,800,w-240,3);
 const S=[['80','EUROS'],['99','CRAWL'],['99','DOS'],['99','PAPILLON']];
 S.forEach(([a,b],i)=>{const X=i%2?w*.5:w*.2,Y=868+(i>>1)*68;x.textAlign='left';x.fillStyle='#fff';x.font=F(900,68);x.fillText(a,X,Y);x.fillStyle='#ffd77a';x.font=F(600,60);x.fillText(b,X+76,Y)});
 x.fillStyle='#ffd77a';x.beginPath();x.moveTo(w/2,984);x.lineTo(w/2+13,1000);x.lineTo(w/2,1016);x.lineTo(w/2-13,1000);x.fill();
});
backC=mk(CWd,CHt,(x,w,h)=>{base(x,true);lunettes(x,w/2,h*.47,1.02)});
/* ---------- STADE ---------- */
const stade=lit=>mk(W,H,(x)=>{x.fillStyle=lin(x,0,0,0,HZ,lit?[[0,'#04293c'],[.55,'#0b6a88'],[1,'#3fc3da']]:[[0,'#000a10'],[1,'#021b27']]);x.fillRect(0,0,W,HZ);
 for(let tier=0;tier<3;tier++){const top=HZ-430+tier*140;x.beginPath();x.moveTo(0,top-130);x.quadraticCurveTo(CX,top+150,W,top-130);x.lineTo(W,HZ);x.lineTo(0,HZ);x.closePath();x.fillStyle=lit?['#06425a','#07506b','#085d7a'][tier]:['#010d14','#01121b','#021822'][tier];x.fill();
  x.strokeStyle=lit?'rgba(170,240,250,.5)':'rgba(60,140,170,.18)';x.lineWidth=3;x.stroke();
  for(let i=0;i<1500;i++){const X=R(i+tier*5000)*W,k=X/W,cur=top-130+2*k*(1-k)*280,Y=cur+12+R(i*3+tier*77)*126;if(Y>HZ-60)continue;const b=R(i*7+tier);x.fillStyle=lit?(b>.93?'rgba(255,240,200,.95)':b>.5?'rgba(160,235,245,.42)':'rgba(1,30,44,.6)'):(b>.965?'rgba(190,240,255,.7)':'rgba(40,110,140,.22)');x.beginPath();x.arc(X,Y,b>.93?2.4:3,0,7);x.fill()}}
 // plage et plots de départ
 x.fillStyle=lit?'#e9f7f8':'#0a2029';x.fillRect(0,HZ-46,W,46);x.fillStyle=lit?'#a9d5dc':'#061820';x.fillRect(0,HZ-12,W,12);
 for(let i=0;i<8;i++){const X=CX+(i-3.5)*132;x.fillStyle=lit?'#ffffff':'#12303c';x.beginPath();x.moveTo(X-38,HZ-104);x.lineTo(X+38,HZ-104);x.lineTo(X+46,HZ-84);x.lineTo(X-46,HZ-84);x.fill();x.fillStyle=lit?'#e8402c':'#2a1512';x.fillRect(X-30,HZ-84,60,66);x.fillStyle=lit?'#fff':'#3b5560';x.textAlign='center';x.font=F(900,56);x.fillText(i+1,X,HZ-32)}
 // bassin
 x.fillStyle=lin(x,0,HZ,0,H,lit?[[0,'#5fdcea'],[.3,'#16aecb'],[1,'#045a7c']]:[[0,'#032634'],[1,'#010c13']]);x.fillRect(0,HZ,W,H-HZ);
 const px=(i,k)=>CX+i*132*(1+k*3.1);
 for(let i=-4;i<4;i++){x.beginPath();x.moveTo(px(i+.44,0),HZ);x.lineTo(px(i+.56,0),HZ);x.lineTo(px(i+.58,1),H);x.lineTo(px(i+.42,1),H);x.fillStyle=lit?'rgba(2,50,80,.4)':'rgba(0,0,0,.3)';x.fill()}
 for(let i=0;i<260;i++){const k=Math.pow(R(i+31),1.4),Y=HZ+k*(H-HZ),w=(20+R(i+8)*70)*(1+k*2.4);x.fillStyle=lit?`rgba(235,255,255,${.10+R(i+3)*.25})`:'rgba(120,200,220,.05)';x.beginPath();x.ellipse(R(i+77)*W,Y,w/2,1.5+k*4,0,0,7);x.fill()}
 for(let i=-4;i<=4;i++)for(let n=0;n<62;n++){const k=Math.pow(n/61,2.1),Y=HZ+k*(H-HZ),X=px(i,k),q=5+k*22;if(X<-40||X>W+40)continue;const c=(n>>1)%2?'#ffffff':Math.abs(i)==4?'#23b26d':Math.abs(i)<2?'#ffd23c':'#e8402c';x.globalAlpha=lit?1:.2;x.fillStyle=c;x.beginPath();x.ellipse(X,Y,q,q*.72,0,0,7);x.fill();x.fillStyle='rgba(0,50,70,.28)';x.beginPath();x.ellipse(X,Y+q*.3,q*.9,q*.38,0,0,7);x.fill();x.globalAlpha=1}});
stad0=stade(false);stad1=stade(true);
}
const HZ=1290,EAU=1575,CWd=760,CHt=1090;
/* rotation 3D d'une texture par colonnes */
function turn(img,cx,cy,sc,a,extra){const w=img.width*sc,h=img.height*sc,f=2300,ca=Math.cos(a),sa=Math.sin(a),st=3;
 const px=u=>{const z=u*w*sa;return u*w*ca*f/(f+z)};let x0=px(-.5),x1=px(.5);if(x0>x1)[x0,x1]=[x1,x0];
 for(let X=x0;X<x1;X+=st){const u=X*f/(w*(f*ca-X*sa)),z=u*w*sa,s=f/(f+z),uu=cl(u+.5,0,.9999),X2=Math.min(X+st,x1),u2=cl(X2*f/(w*(f*ca-X2*sa))+.5,0,1),s0=Math.min(uu,u2)*img.width,sw=Math.max(.5,Math.abs(u2-uu)*img.width);
  g.drawImage(img,Math.min(s0,img.width-sw),0,sw,img.height,cx+X,cy-h*s/2,X2-X+.8,h*s)}}
const tmp=mk(CWd,CHt,()=>{}),tx=tmp.getContext('2d');
function shiny(src,k){tx.globalCompositeOperation='copy';tx.drawImage(src,0,0);tx.globalCompositeOperation='source-atop';const X=mix(-500,CWd+500,k);tx.save();tx.transform(1,0,-.45,1,250,0);
 tx.fillStyle=lin(tx,X-150,0,X+150,0,[[0,'rgba(255,255,255,0)'],[.42,'rgba(255,255,255,.15)'],[.5,'rgba(255,255,255,.75)'],[.58,'rgba(255,255,255,.15)'],[1,'rgba(255,255,255,0)']]);tx.fillRect(X-150,0,300,CHt);tx.restore();tx.globalCompositeOperation='source-over';return tmp}
function rays(cx,cy,n,rot,len,col,al){g.save();g.translate(cx,cy);g.rotate(rot);g.globalAlpha=al;g.fillStyle=rad(g,0,0,len,[[0,`rgba(${col},.95)`],[.4,`rgba(${col},.35)`],[1,`rgba(${col},0)`]]);
 for(let i=0;i<n;i++){const a=i/n*6.283+R(i)*.2,w=.025+R(i+30)*.07;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-w)*len,Math.sin(a-w)*len);g.lineTo(Math.cos(a+w)*len,Math.sin(a+w)*len);g.fill()}g.restore();g.globalAlpha=1}
function txt(s,x,y,w,sz,fill,al=1,maxw=960){g.globalAlpha=al;g.textAlign='center';g.textBaseline='alphabetic';g.font=F(w,sz);const m=g.measureText(s).width;if(m>maxw)g.font=F(w,sz*maxw/m);g.fillStyle=fill;g.fillText(s,x,y);g.globalAlpha=1}
const T={tear:2.9,tun:3.3,c1:3.8,c2:5.4,c3:7.0,black:8.75,l1:9.35,l2:9.75,l3:10.15,rise:10.15,boom:11.7,end:17};
window.T=T;
function flash(a,c='255,255,255'){if(a>0){g.fillStyle=`rgba(${c},${cl(a)})`;g.fillRect(0,0,W,H)}}

function bulle(x,y,q,a){if(a<=0)return;g.globalAlpha=a;g.drawImage(gBul,x-q,y-q,q*2,q*2);g.globalAlpha=1}
function scPack(t){const m=t+motion.ph;
 g.fillStyle=lin(g,0,0,0,H,[[0,'#06607c'],[.45,'#033c54'],[1,'#011019']]);g.fillRect(0,0,W,H);const cy=930,ten=P(t,1.5,T.tear);
 add(()=>{for(let i=0;i<7;i++){const X=80+i*160+Math.sin(m*.5+i*1.7)*60;g.fillStyle=lin(g,0,0,0,1500,[[0,`rgba(170,245,255,${.20+.1*Math.sin(m*.9+i*2)})`],[1,'rgba(120,230,250,0)']]);g.beginPath();g.moveTo(X,-10);g.lineTo(X+70+i*9,-10);g.lineTo(X-160,1500);g.lineTo(X-380,1500);g.fill()}rays(CX,cy,22,m*.12,1350,'90,225,245',.12+.4*ten);rays(CX,cy,16,-m*.17,1250,'255,190,80',.1+.55*ten);spr(gB,CX,cy,1700,2000,.55);spr(gG,CX,cy,1500,1700,ten*.7)});
 // projecteurs au sol
 add(()=>{spr(gB,CX,1590,1100,170,.7);spr(gG,CX,1590,900,130,ten*.8)});
 for(let i=0;i<46;i++){const q=R(i+400),y=((R(i)*(H+80)-(m+ten*ten*3)*(70+q*170))%(H+80)+H+80)%(H+80)-40;bulle(R(i+99)*W+Math.sin(m*2+i)*14,y,5+q*17,.75)}
 const inS=.86+.14*out5(P(t,-.25,.8)),amp=Math.pow(ten,2)*17,sh=n=>Math.sin(t*(61+n*9)+n)*amp;
 const sc=inS*(1+.09*ten)*(1+.025*Math.sin(m*2.1)),a=(Math.sin(m*1.75)*.3+motion.tilt)*(1-ten*.85),X=CX+sh(1),Y=cy+Math.sin(m*2)*13+sh(2);
 const k=P(t,T.tear,T.tun);
 g.save();g.translate(X,Y);g.rotate(sh(3)*.0016);g.translate(-X,-Y);
 const top=Y-PH*sc/2+TEAR*sc;
 if(k<=0)turn(pack,X,Y,sc,a);else{const w=PW*sc,x=X-w/2;
  g.drawImage(pack,0,TEAR,PW,PH-TEAR,x,top+k*60,w,(PH-TEAR)*sc);
  add(()=>{g.save();g.globalAlpha=1;g.fillStyle=lin(g,0,top-1100,0,top+40,[[0,'rgba(120,235,255,0)'],[1,'rgba(240,255,255,1)']]);g.beginPath();g.moveTo(x+30,top+k*60);g.lineTo(x+w-30,top+k*60);g.lineTo(x+w+260,top-1100);g.lineTo(x-260,top-1100);g.fill();g.restore();spr(gW,X,top,1500,700,1)});
  g.save();g.translate(x+w,top);g.rotate(out(k)*1.1);g.translate(out(k)*160,-out(k)*420);g.drawImage(pack,0,0,PW,TEAR,-w,-TEAR*sc,w,TEAR*sc);g.restore()}
 if(ten>0&&k<=0){const w=PW*sc*Math.cos(a)*ten; // la fente s'illumine
  add(()=>{spr(gG,X,top,w*1.5,190*ten,1);spr(gW,X,top,w*1.25,46+40*ten,1);spr(gW,X-w/2,top,120,120,ten)})}
 g.restore();
 if(k>0)for(let i=0;i<60;i++){const an=-1.57+(R(i)-.5)*2.2,v=(500+R(i+8)*2600)*k;bulle(X+Math.cos(an)*v*.8,top+Math.sin(an)*v,16+R(i+2)*44,1)}
 flash(inn(P(t,T.tear+.12,T.tun)));
}
function hexP(cx,cy,w,h){const c=.26;g.beginPath();g.moveTo(cx-w*(1-c),cy-h);g.lineTo(cx+w*(1-c),cy-h);g.lineTo(cx+w,cy-h*(1-c));g.lineTo(cx+w,cy+h);g.lineTo(cx-w,cy+h);g.lineTo(cx-w,cy-h*(1-c));g.closePath()}
function clue(t,t0,t1,lab,val,sz,col){if(t<t0||t>t1)return;const a=out5(P(t,t0,t0+.38)),e=inn(P(t,t1-.24,t1)),s=mix(.08,1,a)*(1+.07*(t-t0))*(1+e*3.2),al=P(t,t0,t0+.1)*(1-e);
 g.save();g.globalAlpha=al;g.translate(CX,900);g.scale(s,s*.62);g.fillStyle=rad(g,0,0,720,[[0,'rgba(1,30,45,.86)'],[.55,'rgba(1,30,45,.72)'],[1,'rgba(1,30,45,0)']]);g.fillRect(-720,-720,1440,1440);g.restore();
 add(()=>{spr(gG,CX,900,1300*s,560*s,.3*al);const f=1-P(t,t0,t0+.55);spr(gW,CX,900,2200,60+260*f,f*al)});
 g.save();g.translate(CX,900);g.scale(s,s);g.translate(-CX,-900);
 txt(lab,CX,752,800,104,'#ffffff',al);
 g.font=F(900,sz);txt(val,CX,770+sz*.86,900,sz,lin(g,0,790,0,770+sz*.86,col),al,880);g.restore()}
const cw=[[0,'#ffffff'],[.6,'#dcfaff'],[1,'#86e4f2']],cg=[[0,'#fff8dc'],[.5,'#ffd36a'],[1,'#d08c22']];
function scTun(t){
 const u=t-T.tun,vx=CX+Math.sin(t*.9)*26,vy=860+Math.sin(t*1.3)*16,cam=u*3.6+u*u*.28,rise=P(t,T.c3,T.black);
 const beat=Math.max(...[T.c1,T.c2,T.c3].map(b=>t>=b?Math.exp(-(t-b)*3.4):0));
 g.fillStyle=lin(g,0,0,0,H,[[0,'#4fd3e6'],[.2,'#12a0c0'],[.45,'#045a78'],[.6,'#04546f'],[1,'#033147']]);g.fillRect(0,0,W,H);
 const X=(x,z)=>vx+x/z,Y=(y,z)=>vy+y/z,F0=1150,S0=-880;
 // fond carrelé : lignes noires des couloirs
 for(const L of[-1240,0,1240]){g.fillStyle='rgba(1,22,34,.62)';g.beginPath();g.moveTo(X(L-95,14),Y(F0,14));g.lineTo(X(L+95,14),Y(F0,14));g.lineTo(X(L+95,.4),Y(F0,.4));g.lineTo(X(L-95,.4),Y(F0,.4));g.fill()}
 for(let i=0;i<30;i++){const z=i*.6-(cam%.6)+.45,a=cl(1.1-z/14);g.strokeStyle=`rgba(190,245,250,${.32*a})`;g.lineWidth=Math.max(1,5/z);g.beginPath();g.moveTo(0,Y(F0,z));g.lineTo(W,Y(F0,z));g.stroke()}
 g.strokeStyle='rgba(190,245,250,.16)';g.lineWidth=2;for(let i=-14;i<=14;i++){g.beginPath();g.moveTo(X(i*210,14),Y(F0,14));g.lineTo(X(i*210,.4),Y(F0,.4));g.stroke()}
 // surface vue d'en dessous
 add(()=>{for(let i=0;i<150;i++){const z=((R(i)*9-cam)%9+9)%9+.4,xx=(R(i+50)-.5)*5200,w=(170+R(i+9)*330)/z;spr(i%3?gO:gW,X(xx,z),Y(S0+Math.sin(t*3+i)*24,z),w*3.2,w*.5,.8*cl(1.1-z/9))}
  for(let i=0;i<6;i++){const x=i*210+Math.sin(t*.8+i*2)*70;g.fillStyle=lin(g,0,0,0,1500,[[0,`rgba(190,250,255,${.17+.12*beat})`],[1,'rgba(120,230,250,0)']]);g.beginPath();g.moveTo(x,-10);g.lineTo(x+90,-10);g.lineTo(x+(x-CX)*.6+230,1500);g.lineTo(x+(x-CX)*.6-60,1500);g.fill()}
  spr(gW,vx,vy,620+500*rise+300*beat,700+500*rise,.55+.4*rise);spr(gG,vx,vy,900,900,.7*rise)});
 // lignes d'eau
 for(let n=46;n>=0;n--){const z=n*.24-(cam%.24)+.42,id=Math.floor(cam/.24)+n;for(const L of[-1900,-640,640,1900]){const q=62/z,x=X(L,z),y=Y(S0+110+Math.sin(id*.5+t*2)*14,z);if(x<-q||x>W+q||q>400)continue;const a=cl(1.25-z/11);g.globalAlpha=a;g.fillStyle=(id>>1)%2?'#f4feff':Math.abs(L)>700?'#ffd23c':'#e8402c';g.beginPath();g.ellipse(x,y,q*.82,q,0,0,7);g.fill();g.fillStyle='rgba(0,46,66,.35)';g.beginPath();g.ellipse(x,y+q*.36,q*.72,q*.6,0,0,7);g.fill();g.globalAlpha=1}}
 // bulles qui filent vers nous
 for(let i=0;i<70;i++){const z=((R(i+70)*7-cam*1.3)%7+7)%7+.3,a=R(i)*6.283,q=420+R(i+33)*620;bulle(X(Math.cos(a)*q,z),Y(Math.sin(a)*q*1.3,z)-20/z,cl((9+R(i+5)*17)/z,2,70),cl(1.15-z/7))}
 g.fillStyle=rad(g,CX,900,1300,[[0,'rgba(1,24,36,0)'],[.5,'rgba(1,24,36,.08)'],[1,'rgba(1,16,25,.72)']]);g.fillRect(0,0,W,H);
 clue(t,T.c1,T.c2-.02,'ÉPREUVE','CARTE CADEAU',290,cw);
 clue(t,T.c2,T.c3-.02,'CLUB','ADIDAS',400,cw);
 {const seq=['10 €','50 €','20 €','90 €','40 €','70 €','30 €','60 €','100 €'],q=t-T.c3;const n=Math.floor(q*(q<.9?13:9));clue(t,T.c3,T.black+.3,'VALEUR',q<1.25?seq[((n%9)+9)%9]:'?? €',440,cg)}
 flash(1-P(t,T.tun,T.tun+.4));
}
function lamp(x,y,on,t,s){const fl=on<=0?0:(on<.12?(Math.floor(on*50)%2?1:.3):1);
 g.fillStyle='#04202c';g.fillRect(x-105,y-62,210,124);
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){g.fillStyle=fl?`rgba(255,253,240,${fl})`:'#123440';g.beginPath();g.arc(x-80+c*40,y-38+r*38,15,0,7);g.fill()}
 if(fl)add(()=>{spr(gW,x,y,620,520,.95*fl);spr(gB,x,y,1200,1000,.4*fl);
  g.save();g.translate(x,y);g.rotate(s*(-.5+.05*Math.sin(t*1.1+s)));g.fillStyle=lin(g,0,0,0,1500,[[0,`rgba(215,230,255,${.27*fl})`],[1,'rgba(170,200,255,0)']]);g.beginPath();g.moveTo(-60,0);g.lineTo(60,0);g.lineTo(330,1500);g.lineTo(-330,1500);g.fill();g.restore()})}
function goutte(x,y,q,a){if(a<=0)return;g.globalAlpha=cl(a);g.fillStyle='#c9f6fc';g.beginPath();g.ellipse(x,y,q*.75,q,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-q*.2,y-q*.3,q*.34,0,7);g.fill();g.globalAlpha=1}
function scStad(t){
 const b=t-T.boom,lv=[T.l1,T.l2,T.l3].reduce((s,x)=>s+(t>x+.1?1:0),0)/3,shk=b>=0?Math.exp(-b*5)*34:0;
 g.save();g.fillStyle='#000';g.fillRect(0,0,W,H);
 const zm=1+.06*out(P(t,T.l3,T.boom))+(b>=0?.05*Math.exp(-b*4)+.012*Math.min(b,6)/5:0);g.translate(CX,960);g.scale(zm,zm);g.translate(-CX+Math.sin(t*83)*shk,-960+Math.cos(t*71)*shk);
 g.drawImage(stad0,-0,0);g.globalAlpha=lv;g.drawImage(stad1,0,0);g.globalAlpha=1;
 add(()=>{for(let i=0;i<80;i++){const k=Math.pow(R(i+31),1.3),f=Math.sin(t*(1.6+R(i)*2)+i*2.3);if(f>0)spr(gW,R(i+12)*W+Math.sin(t+i)*20,HZ+20+k*600,(60+150*k)*(.5+f),10+16*k,f*.55*(.12+.88*lv))}});
 g.fillStyle='#000';g.fillRect(-60,-60,W+120,60);
 // téléphones du public
 for(let i=0;i<60;i++){const X=R(i+800)*W,k=X/W,Y=860-130+2*k*(1-k)*280+30+R(i+60)*330,f=Math.pow(cl(Math.sin(t*(2+R(i)*5)+i)),14);if(f>.02)add(()=>spr(gW,X,Y,70*f+10,0,f*(.3+lv)))}
 lamp(175,560,t-T.l1,t,1);lamp(905,560,t-T.l1,t,-1);lamp(175,390,t-T.l2,t,1);lamp(905,390,t-T.l2,t,-1);lamp(175,220,t-T.l3,t,1);lamp(905,220,t-T.l3,t,-1);
 const cy=840,ex=b>=0?1:0;
 if(t>T.rise){const r=P(t,T.rise,T.boom);
  add(()=>{const e=ex?1:r;rays(CX,cy,26,t*.16,1500,'255,200,95',ex?.55+.45*Math.exp(-b*2):.35*r);if(ex)rays(CX,cy,18,-t*.11,1300,'255,245,215',.35);spr(gG,CX,cy,1500*e,1900*e,.75*e);spr(gW,CX,EAU,1000,150,.8*e)});
  // fumée
  add(()=>{for(let i=0;i<14;i++)spr(i%2?gB:gW,R(i)*W+Math.sin(t*.4+i)*80,1400+R(i+4)*150,800,240,.07)});
  // jets d'étincelles
  if(ex)for(const s of[-1,1])for(let i=0;i<110;i++){const life=.7+R(i)*.7,age=(b+R(i+44)*life)%life;if(age>b)continue;const v=1150+R(i+5)*1000,an=(R(i+9)-.5)*.34,x=CX+s*445+Math.sin(an)*v*age-s*60*age,y=1640-v*age+900*age*age,f=1-age/life;spr(gO,x,y,60*f+20,0,f*.8);goutte(x,y,5+R(i+3)*10,f*1.3)}
  // ondes à la surface
  for(let i=0;i<5;i++){const q=((t*.55+i/5)%1),a=(1-q)*.75*(ex?1:r);g.strokeStyle=`rgba(240,255,255,${a})`;g.lineWidth=9*(1-q)+2;g.beginPath();g.ellipse(CX,EAU,150+560*q,(150+560*q)*.2,0,0,7);g.stroke()}
  // carte : tant qu'elle monte, elle est coupée par la surface
  g.save();if(!ex){g.beginPath();g.rect(-60,-60,W+120,EAU+60);g.clip()}
  let y,sc,a;if(!ex){const q=out(P(t,T.rise,T.boom-.12));y=mix(2300,cy,q);sc=mix(.42,.86,q);a=Math.PI+(1-Math.pow(1-r,1.7))*Math.PI*5-Math.PI*5+0;a=Math.PI*(1+5*(r*.75+.25*r*r))}
  else{y=cy+Math.sin(b*1.9)*9;sc=mix(1.32,1,out5(P(b,0,.42)))*(1+.012*Math.sin(b*1.9));a=(Math.sin(b*1.25)*.22+motion.tilt)*P(b,.3,1.2)}
  const fr=Math.cos(a)>=0,im=ex||t>T.boom?shiny(front,((b-.55)%2.3)/1.05):(fr?front:backC);
  if(!ex&&fr){tx.globalCompositeOperation='copy';tx.fillStyle='#fff3c8';tx.drawImage(front,0,0);tx.globalCompositeOperation='source-in';tx.fillStyle=lin(tx,0,0,CWd,CHt,GOLD);tx.fillRect(0,0,CWd,CHt);tx.globalCompositeOperation='source-over';turn(tmp,CX,y,sc,a)}
  else turn(im,CX,y,sc,fr?a:a+Math.PI);
  g.restore();
  const bas=y+CHt*sc/2;if(!ex&&bas>EAU-60)for(let i=0;i<46;i++){const L=.35+R(i)*.35,ag=(t+R(i+4)*L)%L,sx=(R(i+8)-.5)*2;goutte(CX+sx*(230+420*ag),EAU-(520+R(i+2)*520)*ag+1700*ag*ag,7+R(i+6)*13,1-ag/L)}
 }
 if(ex){ // onde de choc
  const q=out(P(b,0,.7));add(()=>{g.strokeStyle=`rgba(225,252,255,${1-q})`;g.lineWidth=60*(1-q)+2;g.beginPath();g.ellipse(CX,cy,1300*q,1500*q,0,0,7);g.stroke()});
  for(let i=0;i<120;i++){const an=-1.571+(R(i+300)-.5)*1.9,v=900+R(i+310)*1500,x=CX+Math.cos(an)*v*b*.9,y=EAU+Math.sin(an)*v*b+1250*b*b;if(y<H&&b<2&&!(Math.abs(x-CX)<390&&Math.abs(y-cy)<560))goutte(x,y,8+R(i+320)*22,1.2)}
  const cols=['#ffd36a','#ffffff','#e8402c','#f2a93b','#7fe6f2'];
  for(let i=0;i<190;i++){const an=R(i)*6.283,v=500+R(i+20)*1300,dr=(1-Math.exp(-b*2.2))/2.2,x=CX+Math.cos(an)*v*dr*1.25+Math.sin(b*3+i)*26,y=cy-120+Math.sin(an)*v*dr*1.5-260*dr+(70+R(i+3)*150)*b*b*.42;if(y>H+40||x<-30||x>W+30)continue;
   if(Math.abs(x-CX)<400&&Math.abs(y-cy)<570)continue;
   const s=14+R(i+6)*18;g.save();g.translate(x,y);g.rotate(b*(2+R(i)*5)+i);g.scale(1,Math.cos(b*(4+R(i+1)*6)+i));g.fillStyle=cols[i%5];g.fillRect(-s/2,-s*.3,s,s*.6);g.restore()}
 }
 g.restore();
 if(ex){const k1=P(b,.75,1.1),k2=P(b,.95,1.4);
  g.fillStyle=lin(g,0,1380,0,H,[[0,'rgba(1,26,40,0)'],[.32,`rgba(1,26,40,${.82*k1})`],[1,`rgba(1,18,28,${.94*k1})`]]);g.fillRect(0,1380,W,H);
  if(k1>0){txt('TU DÉCROCHES L’OR',CX,1530+30*(1-out(k1)),700,84,'#c4f5fb',k1)}
  if(k2>0){g.save();const s=mix(1.5,1,out5(k2));g.translate(CX,1650);g.scale(s,s);g.translate(-CX,-1650);txt('80 € CHEZ ADIDAS',CX,1700,900,186,lin(g,0,1560,0,1705,cg),P(k2,0,.4),960);g.restore()}
  flash(1-P(b,0,.45),'255,248,224')}
 else flash(inn(P(t,T.boom-.16,T.boom))*.9,'255,240,200');
}
window.draw=t=>{g.globalAlpha=1;g.globalCompositeOperation='source-over';if(t<T.tun)scPack(t);else if(t<T.black)scTun(t);else if(t<T.black+.12){scTun(t);flash(P(t,T.black,T.black+.12),'0,0,0')}else scStad(t)};
window.ready=(async()=>{await Promise.all([600,700,800,900].map(w=>document.fonts.load(F(w,50),'A€É')));build();return 1})();
