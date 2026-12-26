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
const gW=glow('255,255,255'),gG=glow('255,232,205'),gB=glow('140,165,200'),gO=glow('255,150,40');
function spr(s,x,y,w,h,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(s,x-w/2,y-(h||w)/2,w,h||w);g.globalAlpha=1}
const add=f=>{g.globalCompositeOperation='lighter';f();g.globalCompositeOperation='source-over'};
const GOLD=[[0,'#5a5f68'],[.18,'#ffffff'],[.36,'#9aa1ad'],[.52,'#ffffff'],[.7,'#aab0ba'],[.86,'#f3f5f8'],[1,'#50555e']];
const VERT='#17a35a',ORANGE='#f27a1a',ROUGE='#d9342b',BLEU='#12a5d6',SPORTS=[VERT,ORANGE,ROUGE,BLEU];

/* ---------- Objets de sport ---------- */
function foot(x,cx,cy,r,rot=0){x.save();x.translate(cx,cy);x.rotate(rot);x.beginPath();x.arc(0,0,r,0,7);x.fillStyle='#fff';x.fill();x.save();x.clip();
 const pt=(a,d)=>[Math.cos(a)*d*r,Math.sin(a)*d*r],T5=6.2832/5;x.fillStyle='#15171b';x.strokeStyle='#15171b';x.lineWidth=r*.045;x.lineJoin='round';
 x.beginPath();for(let i=0;i<5;i++)x.lineTo(...pt(i*T5-1.571,.33));x.closePath();x.fill();
 for(let i=0;i<5;i++){const a=i*T5-1.571;x.beginPath();x.moveTo(...pt(a,.33));x.lineTo(...pt(a,.66));x.lineTo(...pt(a+.33,.8));x.moveTo(...pt(a,.66));x.lineTo(...pt(a-.33,.8));x.stroke();
  x.beginPath();x.moveTo(...pt(a+T5/2-.3,.8));x.lineTo(...pt(a+T5/2+.3,.8));x.lineTo(...pt(a+T5/2+.24,1.1));x.lineTo(...pt(a+T5/2-.24,1.1));x.fill()}
 x.restore();x.rotate(-rot);ombre(x,r);x.restore()}
function ombre(x,r){const q=x.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r);q.addColorStop(0,'rgba(255,255,255,.35)');q.addColorStop(.45,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(0,0,10,.5)');x.fillStyle=q;x.beginPath();x.arc(0,0,r,0,7);x.fill()}
function basket(x,cx,cy,r,rot=0){x.save();x.translate(cx,cy);x.rotate(rot);x.beginPath();x.arc(0,0,r,0,7);x.fillStyle='#ee7a22';x.fill();x.save();x.clip();x.strokeStyle='#2a1206';x.lineWidth=r*.055;
 x.beginPath();x.moveTo(-r,0);x.lineTo(r,0);x.moveTo(0,-r);x.lineTo(0,r);x.stroke();for(const d of[-1,1]){x.beginPath();x.arc(d*r*1.25,0,r*.88,0,7);x.stroke()}
 x.restore();x.rotate(-rot);ombre(x,r);x.restore()}
function chrono(x,cx,cy,r){x.save();x.translate(cx,cy);x.fillStyle='#23262d';x.fillRect(-r*.16,-r*1.3,r*.32,r*.34);x.save();x.rotate(.7);x.fillRect(-r*.1,-r*1.2,r*.2,r*.3);x.restore();x.beginPath();x.arc(0,0,r,0,7);x.fillStyle='#23262d';x.fill();x.beginPath();x.arc(0,0,r*.8,0,7);x.fillStyle='#fff';x.fill();
 x.strokeStyle='#23262d';x.lineWidth=r*.06;for(let i=0;i<12;i++){const a=i*.5236;x.beginPath();x.moveTo(Math.cos(a)*r*.6,Math.sin(a)*r*.6);x.lineTo(Math.cos(a)*r*.72,Math.sin(a)*r*.72);x.stroke()}
 x.strokeStyle='#d9342b';x.lineWidth=r*.1;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(r*.34,-r*.44);x.stroke();x.beginPath();x.arc(0,0,r*.1,0,7);x.fillStyle='#d9342b';x.fill();x.restore()}
function lunettes(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle='#fff';x.lineWidth=18;x.beginPath();x.moveTo(-34,-8);x.quadraticCurveTo(0,-34,34,-8);x.stroke();
 for(const d of[-1,1]){x.save();x.translate(d*112,0);x.scale(d,1);const l=k=>{x.beginPath();x.moveTo(-86*k,-22*k);x.bezierCurveTo(-78*k,-78*k,60*k,-88*k,96*k,-28*k);x.bezierCurveTo(116*k,22*k,62*k,74*k,-8*k,70*k);x.bezierCurveTo(-58*k,66*k,-92*k,26*k,-86*k,-22*k);x.closePath()};
  l(1);x.fillStyle='#fff';x.fill();l(.78);x.fillStyle=lin(x,0,-70,0,70,[[0,'#06324a'],[1,'#1c9cc9']]);x.fill();x.save();l(.78);x.clip();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.moveTo(-80,-20);x.lineTo(-20,-90);x.lineTo(16,-90);x.lineTo(-60,40);x.fill();x.restore();x.restore()}x.restore()}
const OBJ=[foot,basket,chrono,(x,a,b,r)=>lunettes(x,a,b,r/150)];
/* quatre tuiles, un sport chacune, et le « ? » au centre */
function tuiles(x,X,Y,w,h){for(let i=0;i<4;i++){const a=X+(i%2)*w/2,b=Y+(i>>1)*h/2;x.fillStyle=SPORTS[i];x.fillRect(a,b,w/2,h/2);x.save();x.beginPath();x.rect(a,b,w/2,h/2);x.clip();
  x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=7;x.beginPath();
  if(i==0){x.arc(a+w/4,b+h/4,h*.2,0,7);x.moveTo(a+w/4,b);x.lineTo(a+w/4,b+h/2)}else if(i==1){x.arc(a+w/2,b+h/4,h*.26,0,7);x.moveTo(a,b+h/4);x.lineTo(a+w/2,b+h/4)}
  else if(i==2){for(let k=1;k<5;k++){x.moveTo(a+k*w/10-20,b+h/2);x.lineTo(a+k*w/10+30,b)}}else for(let k=1;k<5;k++){for(let q=0;q<=w/2;q+=8)x[q?'lineTo':'moveTo'](a+q,b+k*h/10+Math.sin(q*.05+k)*8)}
  x.stroke();x.restore();OBJ[i](x,a+w/4+(i%2?18:-18),b+h/4+(i>1?22:-14)+(i==2?8:0),h*.145)}
 x.fillStyle='#0c0d10';x.beginPath();x.arc(X+w/2,Y+h/2,h*.13,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=7;x.stroke();x.textAlign='center';x.fillStyle='#fff';x.font=F(900,h*.2);x.fillText('?',X+w/2,Y+h/2+h*.07)}
/* ---------- PACK ---------- */
const PW=660,PH=1040,TEAR=150;
function packPath(x){x.beginPath();x.moveTo(14,0);for(let i=0;i<=33;i++)x.lineTo(14+i*(PW-28)/33,i%2?16:0);
 x.bezierCurveTo(PW-4,300,PW-18,740,PW-14,PH);for(let i=0;i<=33;i++)x.lineTo(PW-14-i*(PW-28)/33,PH-(i%2?16:0));x.bezierCurveTo(18,740,4,300,14,0);x.closePath()}
let pack,front,backC,stad0,stad1,bal;
function balle(k,x,y,q,rot,a=1){g.save();g.globalAlpha=cl(a);g.translate(x,y);g.rotate(rot);g.drawImage(bal[k],-q,-q,2*q,2*q);g.restore()}
function build(){
pack=mk(PW,PH,(x)=>{packPath(x);x.clip();
 x.fillStyle=lin(x,0,0,PW,PH,[[0,'#2a2d34'],[.4,'#17191e'],[1,'#08090b']]);x.fillRect(0,0,PW,PH);
 const cx=PW/2;tuiles(x,0,165,PW,570);x.textAlign='center';
 x.fillStyle=lin(x,0,740,0,820,[[0,'rgba(8,9,11,0)'],[1,'rgba(8,9,11,.95)']]);x.fillRect(0,745,PW,PH-745);
 x.fillStyle='#fff';x.font=F(900,94);x.fillText('PACK MULTISPORT',cx,884);
 x.fillStyle='#d5d9e0';x.font=F(700,44);x.fillText('1 CARTE ULTRA RARE',cx,942);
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
 x.fillStyle=dark?lin(x,0,0,w,h,[[0,'#2a2d34'],[1,'#08090b']]):lin(x,0,0,w*.6,h,[[0,'#ffffff'],[.35,'#e6e9ee'],[.65,'#c8cdd6'],[1,'#8e95a1']]);x.fillRect(0,0,w,h);
 const cx=w*.56,cy=430;for(let i=0;i<40;i++){const a=i/40*6.283,b=.03+R(i+2)*.07;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a-b)*1400,cy+Math.sin(a-b)*1400);x.lineTo(cx+Math.cos(a+b)*1400,cy+Math.sin(a+b)*1400);x.closePath();x.fillStyle=dark?(i%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.12)'):(i%2?'rgba(255,255,255,.3)':'rgba(50,60,80,.10)');x.fill()}
 x.restore()};
front=mk(CWd,CHt,(x,w,h)=>{base(x,false);x.save();cardPath(x,16);x.clip();
 x.fillStyle=lin(x,0,600,0,715,[[0,'rgba(8,9,11,0)'],[1,'rgba(8,9,11,.97)']]);x.fillRect(0,600,w,h);x.restore();
 const ink='#0c0d10';x.textAlign='center';x.fillStyle=ink;
 x.font=F(900,220);x.fillText('80',160,282);x.font=F(800,84);x.fillText('CC',160,364);
 x.fillRect(100,392,120,5);x.font=F(800,50);x.fillText('ADIDAS',160,452);
 // ballons, chrono et lunettes autour de la carte cadeau
 foot(x,630,268,84,.4);chrono(x,372,268,58);basket(x,322,590,84,.5);lunettes(x,600,604,.5);
 x.save();x.translate(490,445);x.rotate(-.13);
 x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=46;x.shadowOffsetY=26;const gw=430,gh=274;
 x.beginPath();x.roundRect(-gw/2,-gh/2,gw,gh,26);x.fillStyle='#0b0d14';x.fill();x.shadowColor='transparent';x.save();x.clip();
 x.fillStyle=lin(x,-gw/2,-gh/2,gw/2,gh/2,[[0,'#3a3e47'],[.45,'#101216'],[1,'#26292f']]);x.fillRect(-gw/2,-gh/2,gw,gh);
 x.fillStyle=lin(x,0,-gh/2,0,gh/2,[[0,'#ffffff'],[1,'#b9bfc9']]);x.fillRect(82,-gh/2,46,gh);x.fillRect(-gw/2,-72,gw,40);x.restore();
 // noeud
 x.fillStyle=lin(x,20,-130,190,10,[[0,'#ffffff'],[.5,'#dde1e7'],[1,'#8e95a1']]);
 for(const s of[-1,1]){x.save();x.translate(105,-52);x.scale(s,1);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(28,-88,128,-92,118,-26);x.bezierCurveTo(112,24,40,24,0,0);x.fill();x.beginPath();x.moveTo(0,0);x.lineTo(74,74);x.lineTo(46,78);x.lineTo(36,100);x.closePath();x.fill();
  x.fillStyle='rgba(30,34,44,.45)';x.beginPath();x.moveTo(12,-6);x.bezierCurveTo(40,-52,92,-58,92,-28);x.bezierCurveTo(88,2,40,8,12,-6);x.fill();x.fillStyle=lin(x,0,-90,110,30,[[0,'#ffffff'],[.5,'#dde1e7'],[1,'#8e95a1']]);x.restore()}
 x.beginPath();x.roundRect(82,-76,46,48,12);x.fillStyle='#ffffff';x.fill();
 x.textAlign='left';x.fillStyle='#fff';x.font=F(900,122);x.fillText('80 €',-190,98);x.restore();
 // nom + stats
 x.textAlign='center';x.fillStyle='#fff';x.font=F(900,118);x.fillText('CARTE CADEAU',w/2,776);
 x.fillStyle='rgba(255,255,255,.4)';x.fillRect(120,800,w-240,3);
 const S=[['99','FOOT','#35d680'],['99','BASKET','#ff9a45'],['99','SPRINT','#ff6a5f'],['99','CRAWL','#45cdf7']];
 S.forEach(([a,b,c],i)=>{const X=i%2?w*.55:w*.215,Y=868+(i>>1)*68;x.textAlign='left';x.fillStyle=c;x.font=F(900,68);x.fillText(a,X,Y);x.fillStyle='#fff';x.font=F(600,60);x.fillText(b,X+76,Y)});
 x.fillStyle='#fff';x.beginPath();x.moveTo(w/2,984);x.lineTo(w/2+13,1000);x.lineTo(w/2,1016);x.lineTo(w/2-13,1000);x.fill();
});
backC=mk(CWd,CHt,(x,w,h)=>{base(x,true);x.save();cardPath(x,16);x.clip();tuiles(x,0,190,w,640);x.restore()});
/* ---------- STADE ---------- */
const stade=lit=>mk(W,H,(x)=>{x.fillStyle=lin(x,0,0,0,HZ,lit?[[0,'#0d0f13'],[.55,'#2a2f38'],[1,'#7c8796']]:[[0,'#000'],[1,'#0b0d10']]);x.fillRect(0,0,W,HZ);
 for(let tier=0;tier<3;tier++){const top=HZ-430+tier*140;x.beginPath();x.moveTo(0,top-130);x.quadraticCurveTo(CX,top+150,W,top-130);x.lineTo(W,HZ);x.lineTo(0,HZ);x.closePath();x.fillStyle=lit?['#1b1e24','#23272e','#2b3038'][tier]:['#050608','#08090c','#0b0d10'][tier];x.fill();x.strokeStyle=lit?'rgba(230,238,250,.45)':'rgba(140,150,170,.15)';x.lineWidth=3;x.stroke();
  for(let i=0;i<1500;i++){const X=R(i+tier*5000)*W,k=X/W,cur=top-130+2*k*(1-k)*280,Y=cur+12+R(i*3+tier*77)*126;if(Y>HZ)continue;const b=R(i*7+tier);x.globalAlpha=lit?(b>.5?.8:.35):(b>.965?.7:.15);x.fillStyle=b>.86?SPORTS[i%4]:b>.5?'#cfd6e0':'#69717d';x.beginPath();x.arc(X,Y,3,0,7);x.fill()}x.globalAlpha=1}
 const hx=i=>i*270,bx=i=>CX+(i-2)*430,at=(i,k)=>hx(i)+(bx(i)-hx(i))*k,D=H-HZ;
 for(let i=0;i<4;i++){x.save();x.beginPath();x.moveTo(at(i,0),HZ);x.lineTo(at(i+1,0),HZ);x.lineTo(at(i+1,1),H);x.lineTo(at(i,1),H);x.closePath();x.clip();x.fillStyle=['#1c9a55','#d08a45','#c4382c','#14a3cf'][i];x.fillRect(-400,HZ,W+800,D);x.strokeStyle='rgba(255,255,255,.75)';
  if(i==0){for(let n=0;n<8;n+=2){x.fillStyle='rgba(0,50,20,.22)';x.fillRect(-400,HZ+D*Math.pow(n/8,1.7),W+800,D*(Math.pow((n+1)/8,1.7)-Math.pow(n/8,1.7)))}x.lineWidth=7;x.beginPath();x.ellipse(at(0,.35)+150,HZ+D*.35,190,60,0,0,7);x.stroke()}
  if(i==1){x.strokeStyle='rgba(90,45,10,.45)';x.lineWidth=2;for(let n=0;n<=12;n++){x.beginPath();x.moveTo(at(1+n/12,0),HZ);x.lineTo(at(1+n/12,1),H);x.stroke()}x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=7;x.beginPath();x.ellipse(at(2,.4),HZ+D*.4,170,56,0,0,7);x.stroke()}
  if(i==2){x.lineWidth=6;for(let n=1;n<4;n++){x.beginPath();x.moveTo(at(2+n/4,0),HZ);x.lineTo(at(2+n/4,1),H);x.stroke()}}
  if(i==3){for(let n=0;n<90;n++){const k=Math.pow(R(n+31),1.4);x.fillStyle=`rgba(235,255,255,${.15+R(n+3)*.35})`;x.beginPath();x.ellipse(at(3+R(n+77),k),HZ+k*D,(12+R(n)*34)*(1+k*1.6),1.5+k*4,0,0,7);x.fill()}for(let n=0;n<56;n++){const k=Math.pow(n/55,2);x.fillStyle=(n>>1)%2?'#fff':'#ffd23c';x.beginPath();x.arc(at(3.5,k),HZ+k*D,4+k*17,0,7);x.fill()}}
  x.restore()}
 x.strokeStyle='#fff';for(let i=1;i<4;i++){x.fillStyle='#fff';x.beginPath();x.moveTo(at(i,0)-2,HZ);x.lineTo(at(i,0)+2,HZ);x.lineTo(at(i,1)+11,H);x.lineTo(at(i,1)-11,H);x.fill()}
 x.fillStyle=lin(x,0,HZ,0,H,lit?[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.45)']]:[[0,'rgba(0,0,0,.82)'],[1,'rgba(0,0,0,.93)']]);x.fillRect(0,HZ,W,D);
 x.fillStyle=lit?'#eef1f5':'#15171b';x.fillRect(0,HZ-14,W,14)});
bal=[mk(200,200,x=>foot(x,100,100,98)),mk(200,200,x=>basket(x,100,100,98))];
stad0=stade(false);stad1=stade(true);
}
const HZ=1290,CWd=760,CHt=1090;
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

function scPack(t){const m=t+motion.ph;
 g.fillStyle='#08090b';g.fillRect(0,0,W,H);const cy=930,ten=P(t,1.5,T.tear);
 add(()=>{['30,200,110','255,135,40','240,60,50','30,175,230'].forEach((c,i)=>rays(CX,cy,6,m*.12+i*.262+i*1.571,1350,c,.3+.6*ten));spr(gB,CX,cy,1700,2000,.55);spr(gG,CX,cy,1500,1700,ten*.7)});
 // projecteurs au sol
 add(()=>{spr(gB,CX,1590,1100,170,.7);spr(gG,CX,1590,900,130,ten*.8)});
 for(let i=0;i<70;i++){const s=R(i+400),y=((R(i)*H-(m+ten*ten*3)*(40+s*120))%H+H)%H;add(()=>spr(i%3?gB:gG,R(i+99)*W,y,8+s*22,0,.35+.5*R(i+5)))}
 const inS=.86+.14*out5(P(t,-.25,.8)),amp=Math.pow(ten,2)*17,sh=n=>Math.sin(t*(61+n*9)+n)*amp;
 const sc=inS*(1+.09*ten)*(1+.025*Math.sin(m*2.1)),a=(Math.sin(m*1.75)*.3+motion.tilt)*(1-ten*.85),X=CX+sh(1),Y=cy+Math.sin(m*2)*13+sh(2);
 const k=P(t,T.tear,T.tun);
 g.save();g.translate(X,Y);g.rotate(sh(3)*.0016);g.translate(-X,-Y);
 const top=Y-PH*sc/2+TEAR*sc;
 if(k<=0)turn(pack,X,Y,sc,a);else{const w=PW*sc,x=X-w/2;
  g.drawImage(pack,0,TEAR,PW,PH-TEAR,x,top+k*60,w,(PH-TEAR)*sc);
  add(()=>{g.save();g.globalAlpha=1;g.fillStyle=lin(g,0,top-1100,0,top+40,[[0,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,1)']]);g.beginPath();g.moveTo(x+30,top+k*60);g.lineTo(x+w-30,top+k*60);g.lineTo(x+w+260,top-1100);g.lineTo(x-260,top-1100);g.fill();g.restore();spr(gW,X,top,1500,700,1)});
  g.save();g.translate(x+w,top);g.rotate(out(k)*1.1);g.translate(out(k)*160,-out(k)*420);g.drawImage(pack,0,0,PW,TEAR,-w,-TEAR*sc,w,TEAR*sc);g.restore()}
 if(ten>0&&k<=0){const w=PW*sc*Math.cos(a)*ten; // la fente s'illumine
  add(()=>{spr(gG,X,top,w*1.5,190*ten,1);spr(gW,X,top,w*1.25,46+40*ten,1);spr(gW,X-w/2,top,120,120,ten)})}
 g.restore();
 if(k>0)for(let i=0;i<60;i++){const an=-1.57+(R(i)-.5)*2.2,v=(500+R(i+8)*2600)*k;add(()=>spr(gG,X+Math.cos(an)*v*.8,top+Math.sin(an)*v,20+R(i+2)*50,0,1))}
 flash(inn(P(t,T.tear+.12,T.tun)));
}
function hexP(cx,cy,w,h){const c=.26;g.beginPath();g.moveTo(cx-w*(1-c),cy-h);g.lineTo(cx+w*(1-c),cy-h);g.lineTo(cx+w,cy-h*(1-c));g.lineTo(cx+w,cy+h);g.lineTo(cx-w,cy+h);g.lineTo(cx-w,cy-h*(1-c));g.closePath()}
function clue(t,t0,t1,lab,val,sz,col){if(t<t0||t>t1)return;const a=out5(P(t,t0,t0+.38)),e=inn(P(t,t1-.24,t1)),s=mix(.08,1,a)*(1+.07*(t-t0))*(1+e*3.2),al=P(t,t0,t0+.1)*(1-e);
 g.save();g.globalAlpha=al;g.translate(CX,900);g.scale(s,s*.62);g.fillStyle=rad(g,0,0,720,[[0,'rgba(8,9,11,.74)'],[.55,'rgba(8,9,11,.6)'],[1,'rgba(8,9,11,0)']]);g.fillRect(-720,-720,1440,1440);g.restore();
 add(()=>{spr(gG,CX,900,1300*s,560*s,.3*al);const f=1-P(t,t0,t0+.55);spr(gW,CX,900,2200,60+260*f,f*al)});
 g.save();g.translate(CX,900);g.scale(s,s);g.translate(-CX,-900);
 txt(lab,CX,752,800,104,'#ffffff',al);
 g.font=F(900,sz);txt(val,CX,770+sz*.86,900,sz,lin(g,0,790,0,770+sz*.86,col),al,880);g.restore()}
const cw=[[0,'#ffffff'],[1,'#dfe3ea']],cg=[[0,'#ffffff'],[1,'#cfd5de']];
const HO=1180;
function decor(haut,bas,sol){g.fillStyle=lin(g,0,0,0,HO,[[0,haut],[1,bas]]);g.fillRect(0,0,W,HO);g.fillStyle=sol;g.fillRect(0,HO,W,H-HO)}
function public_(t,c){for(let i=0;i<220;i++){g.globalAlpha=.25+.5*R(i+3);g.fillStyle=i%5?'#dfe6ee':c;g.beginPath();g.arc(R(i)*W,HO-250+R(i+9)*220+Math.sin(t*9+i)*5,4.5,0,7);g.fill()}g.globalAlpha=1}
function spots(col){add(()=>{for(const x of[90,330,750,990]){spr(gW,x,150,420,330,.9);g.fillStyle=lin(g,0,150,0,1300,[[0,'rgba(255,255,255,.22)'],[1,'rgba(255,255,255,0)']]);g.beginPath();g.moveTo(x-20,150);g.lineTo(x+20,150);g.lineTo(CX+(x-CX)*.2+230,1300);g.lineTo(CX+(x-CX)*.2-230,1300);g.fill()}})}
function scFoot(t){const u=t-T.tun,cam=u*5;decor('#04160d','#0f5b35','#178a4a');public_(t,'#35d680');spots();
 for(let i=0;i<26;i++){const z=i*1-(cam%1)+.25,id=Math.floor(cam)+i;if(id%2)continue;const a=HO+520/(z+1),b=HO+520/Math.max(.2,z);g.fillStyle='rgba(0,45,20,.33)';g.fillRect(0,a,W,b-a)}
 const s=.8+u*.17,gw=400*s,gh=250*s,gy=HO+300*s-20,k=P(t,T.c1,T.c1+.62),but=t>T.c1+.62?Math.exp(-(t-T.c1-.62)*4):0;
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=8;g.beginPath();g.moveTo(0,gy);g.lineTo(W,gy);g.moveTo(CX-gw*1.5,gy);g.lineTo(CX-gw*2.1,gy+170*s);g.lineTo(CX+gw*2.1,gy+170*s);g.lineTo(CX+gw*1.5,gy);g.stroke();
 g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2.5;const nx=CX+gw*.6,ny=gy-gh*.72,d=(x,y)=>{const q=Math.exp(-((x-nx)**2+(y-ny)**2)/9000)*but*46;return y-q};
 for(let i=0;i<=16;i++){g.beginPath();for(let j=0;j<=8;j++){const x=CX-gw+i*gw/8,y=gy-j*gh/8;g[j?'lineTo':'moveTo'](x,d(x,y))}g.stroke()}for(let j=0;j<=8;j++){g.beginPath();for(let i=0;i<=16;i++){const x=CX-gw+i*gw/8,y=gy-j*gh/8;g[i?'lineTo':'moveTo'](x,d(x,y))}g.stroke()}
 g.strokeStyle='#fff';g.lineWidth=20*s;g.lineJoin='round';g.beginPath();g.moveTo(CX-gw,gy);g.lineTo(CX-gw,gy-gh);g.lineTo(CX+gw,gy-gh);g.lineTo(CX+gw,gy);g.stroke();
 const e=out(k),bx=mix(CX,nx,e),by=k<=0?1590+Math.abs(Math.sin(u*8))*-26:mix(1590,ny,e)-Math.sin(k*3.14)*120,q=mix(215,34,e);
 if(k<.5){g.fillStyle='rgba(0,25,10,.4)';g.beginPath();g.ellipse(mix(CX,nx,e),mix(1800,gy,e),q,q*.2,0,0,7);g.fill()}
 const chute=t>T.c1+.62?out(P(t,T.c1+.62,T.c1+1.1)):0;balle(0,bx,mix(by,gy-36,chute),q,u*9)}
function scBasket(t){const u=t-T.c2;decor('#1a0b04','#8a3d10','#d3924e');public_(t,'#ff9a45');spots();
 for(let i=-14;i<=14;i++){g.strokeStyle='rgba(90,42,10,.4)';g.lineWidth=3;g.beginPath();g.moveTo(CX+i*50,HO);g.lineTo(CX+i*230,H);g.stroke()}
 g.fillStyle='#e2571c';g.beginPath();g.moveTo(CX-150,HO);g.lineTo(CX+150,HO);g.lineTo(CX+400,1640);g.lineTo(CX-400,1640);g.fill();g.strokeStyle='#fff';g.lineWidth=9;g.stroke();g.beginPath();g.ellipse(CX,1640,400,105,0,0,7);g.stroke();
 // panier
 const y=395;g.fillStyle='#e9edf2';g.fillRect(CX-225,y-230,450,265);g.fillStyle='rgba(20,30,45,.16)';g.fillRect(CX-225,y-230,450,265);g.strokeStyle='#fff';g.lineWidth=14;g.strokeRect(CX-225,y-230,450,265);g.strokeStyle='#e2571c';g.lineWidth=10;g.strokeRect(CX-85,y-110,170,115);
 g.strokeStyle='#fff';g.lineWidth=5;for(let i=0;i<=8;i++){const a=i/8*2-1,b=(i+1)/8*2-1;g.beginPath();g.moveTo(CX+a*100,y+38);g.lineTo(CX+Math.min(1,b)*78,y+92);g.lineTo(CX+a*62,y+150);g.moveTo(CX+a*100,y+38);g.lineTo(CX+Math.max(-1,a-.25)*78,y+92);g.lineTo(CX+a*62,y+150);g.stroke()}g.strokeStyle='#ff5a1c';g.lineWidth=15;g.beginPath();g.ellipse(CX,y+36,105,22,0,0,7);g.stroke();
 const b=(u/.4)%1,h=4*b*(1-b),x=CX+Math.sin(u*2.6-1.2)*250,yb=1600-h*330,sq=b<.08||b>.92?.94:1;g.fillStyle=`rgba(60,20,0,${.5-.3*h})`;g.beginPath();g.ellipse(x,1790,185*(1-.35*h),32*(1-.35*h),0,0,7);g.fill();g.save();g.translate(x,1790);g.scale(1/sq,sq);balle(1,0,yb-1790,185,u*4);g.restore()}
function scPiste(t){const u=t-T.c3,rise=P(t,T.c3,T.black),cam=u*7+u*u*2.4,bob=Math.sin(u*15.7)*12,x=(L,z)=>CX+L/z,y=(v,z)=>HO+bob+v/z;decor('#16060a','#6d1c20','#c23a2c');g.fillStyle='#c23a2c';g.fillRect(0,HO+bob-14,W,H);public_(t,'#ff6a5f');spots();
 for(let i=0;i<34;i++){const z=((R(i)*9-cam)%9+9)%9+.25;g.fillStyle='rgba(90,10,8,.35)';g.fillRect(x((R(i+4)-.5)*3400,z),y(700,z),130/z,8/z)}
 g.fillStyle='#fff';for(let i=-4;i<=4;i++){const L=(i+.5)*330;g.beginPath();g.moveTo(x(L-6,30),y(700,30));g.lineTo(x(L+6,30),y(700,30));g.lineTo(x(L+9,.6),y(700,.6));g.lineTo(x(L-9,.6),y(700,.6));g.fill()}
 for(let n=5;n>=0;n--){const z=n*3.4-(cam%3.4)+.45,a=cl(1.3-z/14);if(z<.5)continue;g.globalAlpha=a;for(const L of[-660,-330,0,330,660]){const X=x(L,z),Y=y(700,z),q=1/z;if(X<-400||X>W+400)continue;g.fillStyle='#20232a';g.fillRect(X-128*q,Y-215*q,11*q,215*q);g.fillRect(X+117*q,Y-215*q,11*q,215*q);g.fillStyle='#fff';g.fillRect(X-140*q,Y-250*q,280*q,52*q);g.fillStyle='#20232a';g.fillRect(X-140*q,Y-250*q,60*q,52*q);g.fillRect(X+80*q,Y-250*q,60*q,52*q)}g.globalAlpha=1}
 g.lineCap='round';for(let i=0;i<46;i++){const a=R(i)*6.283,z=((R(i+70)*6-cam*.8)%6+6)%6+.3,q=520+R(i+3)*500;g.strokeStyle=`rgba(255,255,255,${.5*cl(1-z/6)*(.4+rise)})`;g.lineWidth=cl(4/z,1,8);g.beginPath();g.moveTo(CX+Math.cos(a)*q/z,900+Math.sin(a)*q*1.4/z);g.lineTo(CX+Math.cos(a)*q/(z+.5),900+Math.sin(a)*q*1.4/(z+.5));g.stroke()}}
function scTun(t){(t<T.c2?scFoot:t<T.c3?scBasket:scPiste)(t);
 g.fillStyle=rad(g,CX,960,1350,[[0,'rgba(0,0,0,0)'],[.6,'rgba(0,0,0,.05)'],[1,'rgba(0,0,0,.6)']]);g.fillRect(0,0,W,H);
 clue(t,T.c1,T.c2-.02,'POSTE','CARTE CADEAU',290,cw);
 clue(t,T.c2,T.c3-.02,'CLUB','ADIDAS',400,cw);
 {const seq=['10 €','50 €','20 €','90 €','40 €','70 €','30 €','60 €','100 €'],q=t-T.c3;const n=Math.floor(q*(q<.9?13:9));clue(t,T.c3,T.black+.3,'VALEUR',q<1.25?seq[((n%9)+9)%9]:'?? €',440,cg)}
 flash(1-P(t,T.tun,T.tun+.4));for(const c of[T.c2,T.c3])if(t>=c)flash(.9*(1-P(t,c,c+.22)));
}
function lamp(x,y,on,t,s){const fl=on<=0?0:(on<.12?(Math.floor(on*50)%2?1:.3):1);
 g.fillStyle='#0c0d10';g.fillRect(x-105,y-62,210,124);
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){g.fillStyle=fl?`rgba(255,253,240,${fl})`:'#24272d';g.beginPath();g.arc(x-80+c*40,y-38+r*38,15,0,7);g.fill()}
 if(fl)add(()=>{spr(gW,x,y,620,520,.95*fl);spr(gB,x,y,1200,1000,.4*fl);
  g.save();g.translate(x,y);g.rotate(s*(-.5+.05*Math.sin(t*1.1+s)));g.fillStyle=lin(g,0,0,0,1500,[[0,`rgba(215,230,255,${.27*fl})`],[1,'rgba(170,200,255,0)']]);g.beginPath();g.moveTo(-60,0);g.lineTo(60,0);g.lineTo(330,1500);g.lineTo(-330,1500);g.fill();g.restore()})}
function scStad(t){
 const b=t-T.boom,lv=[T.l1,T.l2,T.l3].reduce((s,x)=>s+(t>x+.1?1:0),0)/3,shk=b>=0?Math.exp(-b*5)*34:0;
 g.save();g.fillStyle='#000';g.fillRect(0,0,W,H);
 const zm=1+.06*out(P(t,T.l3,T.boom))+(b>=0?.05*Math.exp(-b*4)+.012*Math.min(b,6)/5:0);g.translate(CX,960);g.scale(zm,zm);g.translate(-CX+Math.sin(t*83)*shk,-960+Math.cos(t*71)*shk);
 g.drawImage(stad0,-0,0);g.globalAlpha=lv;g.drawImage(stad1,0,0);g.globalAlpha=1;
 g.fillStyle='#000';g.fillRect(-60,-60,W+120,60);
 // téléphones du public
 for(let i=0;i<60;i++){const X=R(i+800)*W,k=X/W,Y=860-130+2*k*(1-k)*280+30+R(i+60)*330,f=Math.pow(cl(Math.sin(t*(2+R(i)*5)+i)),14);if(f>.02)add(()=>spr(gW,X,Y,70*f+10,0,f*(.3+lv)))}
 lamp(175,560,t-T.l1,t,1);lamp(905,560,t-T.l1,t,-1);lamp(175,390,t-T.l2,t,1);lamp(905,390,t-T.l2,t,-1);lamp(175,220,t-T.l3,t,1);lamp(905,220,t-T.l3,t,-1);
 const cy=840,ex=b>=0?1:0;
 if(t>T.rise){const r=P(t,T.rise,T.boom);
  add(()=>{const e=ex?1:r;['30,200,110','255,135,40','240,60,50','30,175,230'].forEach((c,i)=>rays(CX,cy,6,t*.16+i*.262+i*1.571,1500,c,ex?.6+.4*Math.exp(-b*2):.4*r));if(ex)rays(CX,cy,18,-t*.11,1300,'255,245,215',.35);spr(gG,CX,cy,1300*e,1700*e,.5*e);spr(gG,CX,1560,1000,170,e)});
  // fumée
  add(()=>{for(let i=0;i<14;i++)spr(i%2?gB:gW,R(i)*W+Math.sin(t*.4+i)*80,1510+R(i+4)*230,800,300,.10)});
  // jets d'étincelles
  if(ex)for(const s of[-1,1])for(let i=0;i<34;i++){const life=.7+R(i)*.7,age=(b+R(i+44)*life)%life;if(age>b)continue;const v=1150+R(i+5)*1000,an=(R(i+9)-.5)*.34,x=CX+s*445+Math.sin(an)*v*age-s*60*age,y=1610-v*age+900*age*age,f=1-age/life;balle(i%2,x,y,20+R(i+3)*20,b*6+i,f*3)}
  // carte
  let y,sc,a;if(!ex){const q=out(P(t,T.rise,T.boom-.12));y=mix(2300,cy,q);sc=mix(.42,.86,q);a=Math.PI+(1-Math.pow(1-r,1.7))*Math.PI*5-Math.PI*5+0;a=Math.PI*(1+5*(r*.75+.25*r*r))}
  else{y=cy+Math.sin(b*1.9)*9;sc=mix(1.32,1,out5(P(b,0,.42)))*(1+.012*Math.sin(b*1.9));a=(Math.sin(b*1.25)*.22+motion.tilt)*P(b,.3,1.2)}
  const fr=Math.cos(a)>=0,im=ex||t>T.boom?shiny(front,((b-.55)%2.3)/1.05):(fr?front:backC);
  if(!ex&&fr){tx.globalCompositeOperation='copy';tx.fillStyle='#fff';tx.drawImage(front,0,0);tx.globalCompositeOperation='source-in';tx.fillStyle=lin(tx,0,0,CWd,CHt,GOLD);tx.fillRect(0,0,CWd,CHt);tx.globalCompositeOperation='source-over';turn(tmp,CX,y,sc,a)}
  else turn(im,CX,y,sc,fr?a:a+Math.PI);
 }
 if(ex){ // onde de choc
  const q=out(P(b,0,.7));add(()=>{g.strokeStyle=`rgba(255,255,255,${1-q})`;g.lineWidth=60*(1-q)+2;g.beginPath();g.ellipse(CX,cy,1300*q,1500*q,0,0,7);g.stroke()});
  const cols=['#ffffff','#35d680','#ff9a45','#ff5a4c','#45cdf7'];
  for(let i=0;i<190;i++){const an=R(i)*6.283,v=500+R(i+20)*1300,dr=(1-Math.exp(-b*2.2))/2.2,x=CX+Math.cos(an)*v*dr*1.25+Math.sin(b*3+i)*26,y=cy-120+Math.sin(an)*v*dr*1.5-260*dr+(70+R(i+3)*150)*b*b*.42;if(y>H+40||x<-30||x>W+30)continue;
   if(Math.abs(x-CX)<400&&Math.abs(y-cy)<570)continue;
   const s=14+R(i+6)*18;g.save();g.translate(x,y);g.rotate(b*(2+R(i)*5)+i);g.scale(1,Math.cos(b*(4+R(i+1)*6)+i));g.fillStyle=cols[i%5];g.fillRect(-s/2,-s*.3,s,s*.6);g.restore()}
 }
 g.restore();
 if(ex){const k1=P(b,.75,1.1),k2=P(b,.95,1.4);
  g.fillStyle=lin(g,0,1380,0,H,[[0,'rgba(8,9,11,0)'],[.32,`rgba(8,9,11,${.84*k1})`],[1,`rgba(8,9,11,${.95*k1})`]]);g.fillRect(0,1380,W,H);
  if(k1>0){txt('CHAMPION TOUTES CATÉGORIES',CX,1530+30*(1-out(k1)),700,84,'#ffffff',k1)}
  if(k2>0){g.save();const s=mix(1.5,1,out5(k2));g.translate(CX,1650);g.scale(s,s);g.translate(-CX,-1650);txt('80 € CHEZ ADIDAS',CX,1700,900,186,lin(g,0,1560,0,1705,cg),P(k2,0,.4),960);g.restore()}
  flash(1-P(b,0,.45),'255,248,224')}
 else flash(inn(P(t,T.boom-.16,T.boom))*.9,'255,240,200');
}
window.draw=t=>{g.globalAlpha=1;g.globalCompositeOperation='source-over';if(t<T.tun)scPack(t);else if(t<T.black)scTun(t);else if(t<T.black+.12){scTun(t);flash(P(t,T.black,T.black+.12),'0,0,0')}else scStad(t)};
window.ready=(async()=>{await Promise.all([600,700,800,900].map(w=>document.fonts.load(F(w,50),'A€É')));build();return 1})();
