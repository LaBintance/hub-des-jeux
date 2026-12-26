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
 {const cx=X+w/2,cy=Y+h/2;x.fillStyle=lin(x,cx-24,0,cx+24,0,OR);x.fillRect(cx-23,Y,46,h);x.fillStyle=lin(x,0,cy-24,0,cy+24,OR);x.fillRect(X,cy-23,w,46);
  for(const d of[-1,1]){x.save();x.translate(cx,cy);x.scale(d,1);x.fillStyle=lin(x,40,-120,210,40,OR);x.beginPath();x.moveTo(30,0);x.bezierCurveTo(60,-150,220,-150,206,-46);x.bezierCurveTo(196,34,80,34,30,0);x.fill();x.beginPath();x.moveTo(30,30);x.lineTo(150,150);x.lineTo(98,150);x.lineTo(84,186);x.lineTo(14,60);x.fill();x.fillStyle='rgba(110,66,8,.5)';x.beginPath();x.moveTo(62,-14);x.bezierCurveTo(90,-98,176,-100,172,-48);x.bezierCurveTo(164,2,100,10,62,-14);x.fill();x.restore()}}
 x.fillStyle='#0c0d10';x.beginPath();x.arc(X+w/2,Y+h/2,h*.13,0,7);x.fill();x.strokeStyle='#ffe28a';x.lineWidth=7;x.stroke();x.textAlign='center';x.fillStyle='#fff';x.font=F(900,h*.2);x.fillText('?',X+w/2,Y+h/2+h*.07)}
/* ---------- Noël ---------- */
const OR=[[0,'#8a5a14'],[.2,'#fbe39a'],[.45,'#d69c35'],[.6,'#fff3c4'],[1,'#a86c17']];
function sapin(x,cx,by,h,sd){const w=h*.6;x.save();x.fillStyle='#4a2a16';x.fillRect(cx-h*.035,by-h*.12,h*.07,h*.12);
 for(let k=0;k<5;k++){const y1=by-h*.09-k*h*.165,ww=w*.5*(1-k*.185),y0=y1-h*.29;x.beginPath();x.moveTo(cx,y0);x.quadraticCurveTo(cx+ww*.35,y1-h*.1,cx+ww,y1);for(let i=0;i<=8;i++)x.lineTo(cx+ww-i*ww/4,y1+(i%2?-h*.012:h*.026));x.quadraticCurveTo(cx-ww*.35,y1-h*.1,cx,y0);x.fillStyle=lin(x,cx-ww,0,cx+ww,0,[[0,'#0f5a34'],[.45,'#1f8a4e'],[1,'#07331d']]);x.fill();
  x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=h*.017;x.lineCap='round';x.beginPath();for(let i=0;i<=8;i++)x[i?'lineTo':'moveTo'](cx+ww-i*ww/4,y1+(i%2?-h*.016:h*.018));x.stroke();
  for(let i=0;i<7-k;i++){const u=(i+.5)/(7-k)*2-1,X=cx+u*ww*.78,Y=y1-h*.045-(1-u*u)*-h*.02,c=[...VIFS,'255,226,140'][(i+k*2+sd)%5];x.globalCompositeOperation='lighter';x.fillStyle=rad(x,X,Y,h*.05,[[0,`rgba(${c},1)`],[.3,`rgba(${c},.5)`],[1,`rgba(${c},0)`]]);x.fillRect(X-h*.05,Y-h*.05,h*.1,h*.1);x.globalCompositeOperation='source-over';x.fillStyle='#fff';x.beginPath();x.arc(X,Y,h*.0075,0,7);x.fill()}}
 const sy=by-h*.09-4*h*.165-h*.29;x.globalCompositeOperation='lighter';x.fillStyle=rad(x,cx,sy,h*.17,[[0,'rgba(255,230,150,.9)'],[1,'rgba(255,200,80,0)']]);x.fillRect(cx-h*.17,sy-h*.17,h*.34,h*.34);x.globalCompositeOperation='source-over';x.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.571,q=h*(i%2?.022:.052);x.lineTo(cx+Math.cos(a)*q,sy+Math.sin(a)*q)}x.closePath();x.fillStyle='#ffe28a';x.fill();
 [[-.26,.13,'#d9342b','#fff'],[.12,.17,'#12a5d6','#ffe28a'],[-.09,.1,'#f3f5f8','#17a35a']].forEach(([u,q,c,f])=>{const X=cx+u*h,W_=q*h;x.fillStyle=c;x.fillRect(X,by-W_*.8,W_,W_*.8);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(X+W_*.7,by-W_*.8,W_*.3,W_*.8);x.fillStyle=f;x.fillRect(X+W_*.42,by-W_*.8,W_*.16,W_*.8);x.beginPath();x.ellipse(X+W_*.36,by-W_*.86,W_*.17,W_*.09,.4,0,7);x.ellipse(X+W_*.64,by-W_*.86,W_*.17,W_*.09,-.4,0,7);x.fill()});x.restore()}
function bonnet(x){x.save();x.fillStyle=lin(x,60,40,330,250,[[0,'#ff5a4c'],[.5,'#d9241f'],[1,'#8a0f10']]);x.beginPath();x.moveTo(70,250);x.bezierCurveTo(80,120,150,40,235,44);x.bezierCurveTo(330,50,372,110,366,190);x.bezierCurveTo(338,150,312,140,290,142);x.bezierCurveTo(322,180,330,215,332,250);x.fill();
 x.strokeStyle='rgba(90,0,0,.35)';x.lineWidth=7;x.beginPath();x.moveTo(290,142);x.bezierCurveTo(262,128,240,128,222,136);x.stroke();
 const f=(X,Y,q)=>{x.fillStyle='#cdd8e6';x.beginPath();x.arc(X,Y+5,q,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X,Y,q,0,7);x.fill()};for(let i=0;i<10;i++)f(62+i*31,262+(i%2)*5,29);f(368,205,36);x.restore()}
function floc(x,r){x.strokeStyle='#fff';x.lineWidth=r*.13;x.lineCap='round';for(let i=0;i<6;i++){x.save();x.rotate(i*1.0472);x.beginPath();x.moveTo(0,0);x.lineTo(0,-r);x.moveTo(0,-r*.55);x.lineTo(r*.27,-r*.82);x.moveTo(0,-r*.55);x.lineTo(-r*.27,-r*.82);x.moveTo(0,-r*.28);x.lineTo(r*.17,-r*.45);x.moveTo(0,-r*.28);x.lineTo(-r*.17,-r*.45);x.stroke();x.restore()}}
function boule(x,cx,cy,r,c){x.save();x.translate(cx,cy);x.fillStyle='#d6a63c';x.fillRect(-r*.18,-r*1.2,r*.36,r*.3);x.strokeStyle='#f7dc8c';x.lineWidth=r*.07;x.beginPath();x.arc(0,-r*1.3,r*.14,0,7);x.stroke();x.beginPath();x.arc(0,0,r,0,7);x.fillStyle=c;x.fill();x.save();x.clip();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=r*.1;x.beginPath();for(let i=0;i<=12;i++)x.lineTo(-r+i*r/6,(i%2?-.12:.12)*r);x.stroke();x.restore();ombre(x,r);x.restore()}
function neigeBord(x,pts,q){let n=0;const B=[];for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,d]=pts[i],L=Math.hypot(c-a,d-b);for(let e=0;e<L;e+=q*.8)B.push([a+(c-a)*e/L,b+(d-b)*e/L,q*(.62+R(n++)*.62)])}for(const[c,o]of[['#b9cbe0',.34],['#ffffff',0]]){x.fillStyle=c;for(const[X,Y,z]of B){x.beginPath();x.ellipse(X,Y+z*o,z,z*.86,0,0,7);x.fill()}}}
let sapS,bonS,flocS,bouS;
function coiffe(cx,cy,w,rot,a=1){g.save();g.globalAlpha=cl(a);g.translate(cx,cy);g.rotate(rot);g.drawImage(bonS,-w*.5,-w*.62,w,w*.75);g.restore()}
function arbre(i,cx,by,h,a=1){g.globalAlpha=cl(a);g.drawImage(sapS[i%2],cx-h*.4,by-h,h*.8,h);g.globalAlpha=1}
function neige(t,n,v=1,vent=0,a=1){for(let i=0;i<n;i++){const z=R(i+900),q=z>.93?26+z*26:3+z*9,sp=(90+z*330)*v,y=((R(i+910)*(H+120)+t*sp)%(H+120))-60,x=(((R(i+920)*(W+200)+t*vent*(.4+z)+Math.sin(t*(.6+z)+i)*34)%(W+200))+W+200)%(W+200)-100;if(q<9){g.globalAlpha=a*(.45+.5*z);g.fillStyle='#fff';g.beginPath();g.arc(x,y,q*.5,0,7);g.fill()}else spr(gW,x,y,q*2.6,0,a*(q>25?.34:.9))}g.globalAlpha=1}
function guirlande(x0,y0,x1,y1,fl,n,t,q=1){const p=u=>[mix(x0,x1,u),mix(y0,y1,u)+4*u*(1-u)*fl];g.strokeStyle='#0c2417';g.lineWidth=4*q;g.beginPath();for(let i=0;i<=20;i++)g.lineTo(...p(i/20));g.stroke();add(()=>{for(let i=0;i<n;i++){const[x,y]=p((i+.5)/n),a=.45+.55*Math.pow(Math.sin(t*3.4+i*2.1),2);spr(gS[i%4],x,y+9*q,92*q,0,a);spr(gW,x,y+9*q,24*q,0,1)}})}
/* ---------- PACK ---------- */
const PW=660,PH=1040,TEAR=150;
function packPath(x){x.beginPath();x.moveTo(14,0);for(let i=0;i<=33;i++)x.lineTo(14+i*(PW-28)/33,i%2?16:0);
 x.bezierCurveTo(PW-4,300,PW-18,740,PW-14,PH);for(let i=0;i<=33;i++)x.lineTo(PW-14-i*(PW-28)/33,PH-(i%2?16:0));x.bezierCurveTo(18,740,4,300,14,0);x.closePath()}
let NOM='',fairePack,faireCarte;
window.personnalise=n=>{NOM=n.toUpperCase();fairePack();faireCarte()};
let pack,front,backC,stad0,stad1,bal,balp,tranche,blanche,trib,solF,solB,contour;
const SEQ=['10 €','50 €','20 €','90 €','40 €','70 €','30 €','60 €','100 €'],VIFS=['60,235,140','255,150,60','255,90,75','70,205,255'],gS=VIFS.map(glow);
function balle(k,x,y,q,rot,a=1){g.save();g.globalAlpha=cl(a);g.translate(x,y);g.rotate(rot);g.drawImage(q<55?balp[k]:bal[k],-q,-q,2*q,2*q);g.restore()}
function build(){
fairePack=()=>{pack=mk(PW,PH,(x)=>{packPath(x);x.clip();
 x.fillStyle=lin(x,0,0,PW,PH,[[0,'#2a2d34'],[.4,'#17191e'],[1,'#08090b']]);x.fillRect(0,0,PW,PH);
 const cx=PW/2;tuiles(x,0,165,PW,570);x.textAlign='center';
 x.fillStyle=lin(x,0,740,0,820,[[0,'rgba(8,9,11,0)'],[1,'rgba(8,9,11,.95)']]);x.fillRect(0,745,PW,PH-745);
 x.fillStyle='#fff';x.font=F(900,94);x.fillText('PACK DE NOËL',cx,884);
 x.fillStyle='#d5d9e0';x.font=F(700,44);x.fillText(NOM?'POUR '+NOM:'1 CARTE ULTRA RARE',cx,942);
 // plis du film
 for(const y of[0,PH-70]){for(let i=0;i<70;i++){x.fillStyle=i%2?'rgba(255,255,255,.16)':'rgba(0,0,20,.25)';x.fillRect(i*PW/70,y,PW/70,70)}}
 x.globalCompositeOperation='screen';
 for(let i=0;i<9;i++){const X=R(i+9)*PW,w=20+R(i+3)*70;x.save();x.translate(X,0);x.transform(1,0,-.18+R(i)*.3,1,0,0);x.fillStyle=lin(x,-w,0,w,0,[[0,'rgba(160,200,255,0)'],[.5,`rgba(190,215,255,${.1+R(i+7)*.18})`],[1,'rgba(160,200,255,0)']]);x.fillRect(-w,0,2*w,PH);x.restore()}
 x.globalCompositeOperation='source-over';
 x.fillStyle=lin(x,0,0,PW,0,[[0,'rgba(0,0,20,.6)'],[.12,'rgba(0,0,20,0)'],[.88,'rgba(0,0,20,0)'],[1,'rgba(0,0,20,.65)']]);x.fillRect(0,0,PW,PH);
});
neigeBord(pack.getContext('2d'),[[10,10],[PW-10,10]],24)};fairePack();
/* ---------- CARTE ---------- */
const cardPath=(x,o)=>{const w=CWd,h=CHt;x.beginPath();x.moveTo(w*.5,o);x.lineTo(w*.62,46+o);x.lineTo(w-70,46+o);x.lineTo(w-o,130+o*.4);x.lineTo(w-o,h-190-o*.4);x.lineTo(w*.5,h-o*1.1);x.lineTo(o,h-190-o*.4);x.lineTo(o,130+o*.4);x.lineTo(70,46+o);x.lineTo(w*.38,46+o);x.closePath()};
const base=(x,dark)=>{const w=CWd,h=CHt;cardPath(x,2);x.fillStyle=lin(x,0,0,w,h,GOLD);x.fill();
 cardPath(x,16);x.save();x.clip();
 x.fillStyle=dark?lin(x,0,0,w,h,[[0,'#2a2d34'],[1,'#08090b']]):lin(x,0,0,w*.6,h,[[0,'#e3e7ee'],[.35,'#c0c7d2'],[.65,'#98a1af'],[1,'#676f7d']]);x.fillRect(0,0,w,h);
 const cx=w*.56,cy=430;for(let i=0;i<40;i++){const a=i/40*6.283,b=.03+R(i+2)*.07;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a-b)*1400,cy+Math.sin(a-b)*1400);x.lineTo(cx+Math.cos(a+b)*1400,cy+Math.sin(a+b)*1400);x.closePath();x.fillStyle=dark?(i%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.12)'):(i%2?'rgba(255,255,255,.38)':'rgba(40,50,70,.16)');x.fill()}
 x.restore()};
faireCarte=()=>{front=mk(CWd,CHt,(x,w,h)=>{base(x,false);x.save();cardPath(x,16);x.clip();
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
 x.textAlign='left';x.fillStyle='#fff';x.font=F(900,122);x.fillText('80 €',-190,98);x.font=F(800,36);x.fillText('CARTE CADEAU',-192,-89);x.restore();
 // nom + stats
 x.textAlign='center';x.fillStyle='#fff';x.font=F(900,118);x.font=F(900,NOM&&NOM.length<8?158:118);x.fillText(NOM||'CARTE CADEAU',w/2,780);
 x.fillStyle='rgba(255,255,255,.4)';x.fillRect(120,800,w-240,3);
 const S=[['99','FOOT','#35d680'],['99','BASKET','#ff9a45'],['99','SPRINT','#ff6a5f'],['99','CRAWL','#45cdf7']];
 S.forEach(([a,b,c],i)=>{const X=i%2?w*.55:w*.215,Y=868+(i>>1)*68;x.textAlign='left';x.fillStyle=c;x.font=F(900,68);x.fillText(a,X,Y);x.fillStyle='#fff';x.font=F(600,60);x.fillText(b,X+76,Y)});
 x.fillStyle='#fff';x.beginPath();x.moveTo(w/2,984);x.lineTo(w/2+13,1000);x.lineTo(w/2,1016);x.lineTo(w/2-13,1000);x.fill();
});
neigeBord(front.getContext('2d'),[[66,58],[CWd*.38,54],[CWd*.5,14],[CWd*.62,54],[CWd-66,58]],19)};faireCarte();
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
bal=[mk(900,900,x=>foot(x,450,450,446)),mk(900,900,x=>basket(x,450,450,446))];
balp=[mk(120,120,x=>foot(x,60,60,58)),mk(120,120,x=>basket(x,60,60,58))];
contour=cardPath;sapS=[0,1].map(i=>mk(720,900,x=>sapin(x,360,890,715,i*2)));bonS=mk(420,315,bonnet);flocS=mk(120,120,x=>{x.translate(60,60);floc(x,54)});bouS=['#d9241f','#e2b13c','#17a35a','#eef2f7'].map(c=>mk(200,240,x=>boule(x,100,136,88,c)));tranche=mk(CWd,CHt,x=>{cardPath(x,2);x.fillStyle='#4d525c';x.fill()});
blanche=mk(CWd,CHt,x=>{cardPath(x,2);x.fillStyle='#fff';x.fill()});
trib=SPORTS.slice(0,3).map((c,n)=>gradins(c,n));solF=pelouse();solB=parquet();
for(const v of[...SEQ,'?? €'])mot(v,440);mot('CARTE CADEAU',290);mot('ADIDAS',400);mot('LÉGENDAIRE',330);mot('80 € CHEZ ADIDAS',186,960);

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
 tx.fillStyle=lin(tx,X-150,0,X+150,0,[[0,'rgba(255,255,255,0)'],[.42,'rgba(255,255,255,.15)'],[.5,'rgba(255,255,255,.75)'],[.58,'rgba(255,255,255,.15)'],[1,'rgba(255,255,255,0)']]);tx.fillRect(X-150,0,300,CHt);tx.restore();if(src===front){tx.save();contour(tx,16);tx.clip();tx.beginPath();tx.rect(0,0,CWd,690);tx.clip();tx.globalCompositeOperation='overlay';const d=k*700;tx.fillStyle=lin(tx,-300+d,0,CWd+d,900,[[0,'rgba(60,235,140,.55)'],[.2,'rgba(255,240,150,.4)'],[.4,'rgba(255,110,80,.5)'],[.6,'rgba(200,120,255,.45)'],[.8,'rgba(70,205,255,.55)'],[1,'rgba(60,235,140,.4)']]);tx.fillRect(0,0,CWd,690);tx.restore()}tx.globalCompositeOperation='source-over';return tmp}
function rays(cx,cy,n,rot,len,col,al){g.save();g.translate(cx,cy);g.rotate(rot);g.globalAlpha=al;g.fillStyle=rad(g,0,0,len,[[0,`rgba(${col},.95)`],[.4,`rgba(${col},.35)`],[1,`rgba(${col},0)`]]);
 for(let i=0;i<n;i++){const a=i/n*6.283+R(i)*.2,w=.025+R(i+30)*.07;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-w)*len,Math.sin(a-w)*len);g.lineTo(Math.cos(a+w)*len,Math.sin(a+w)*len);g.fill()}g.restore();g.globalAlpha=1}
function txt(s,x,y,w,sz,fill,al=1,maxw=960){g.globalAlpha=al;g.textAlign='center';g.textBaseline='alphabetic';g.font=F(w,sz);const m=g.measureText(s).width;if(m>maxw)g.font=F(w,sz*maxw/m);g.fillStyle=fill;g.fillText(s,x,y);g.globalAlpha=1}
const T={tear:2.9,tun:3.3,c1:3.8,c2:6.9,c3:9.9,c4:13,black:15.9,l1:16.5,l2:16.9,l3:17.3,l4:17.7,rise:17.3,boom:18.85,end:27};
window.T=T;
function flash(a,c='255,255,255'){if(a>0){g.fillStyle=`rgba(${c},${cl(a)})`;g.fillRect(0,0,W,H)}}

const tpk=mk(PW,PH,()=>{}).getContext('2d');
function scPack(t){const m=t+motion.ph;
 g.fillStyle=lin(g,0,0,0,H,[[0,'#06070a'],[.6,'#15181f'],[.815,'#262b35'],[.82,'#0b0d11'],[1,'#040506']]);g.fillRect(0,0,W,H);const cy=930,ten=P(t,1.5,T.tear);
 add(()=>{for(let i=0;i<6;i++)faisceau([1,2,0,0,3,4][i],[40,250,440,640,830,1040][i],-90,([-1,-.55,-.2,.2,.55,1][i])*.36*-1+.10*Math.sin(m*.8+i*1.9),1950,620,.5+.45*ten);for(let i=0;i<12;i++)faisceau(1+i%4,CX,cy,i*.5236+m*.2,1500,360,.75*ten*ten);spr(gB,CX,cy,1700,2000,.55);spr(gG,CX,cy,1500,1700,ten*.7)});
 arbre(0,95,1580,900);arbre(1,985,1580,900);g.save();g.globalAlpha=.14;g.translate(0,3160);g.scale(1,-1);g.drawImage(sapS[0],95-360,680,720,900);g.drawImage(sapS[1],985-360,680,720,900);g.restore();guirlande(-40,40,560,60,150,11,m);guirlande(520,60,1120,40,150,11,m+1);brume(m,3,1480,.07);
 // projecteurs au sol
 add(()=>{spr(gB,CX,1590,1100,170,.7);spr(gG,CX,1590,900,130,ten*.8)});
 for(let i=0;i<70;i++){const s=R(i+400),y=((R(i)*H-(m+ten*ten*3)*(40+s*120))%H+H)%H;add(()=>spr(i%3?gB:gG,R(i+99)*W,y,8+s*22,0,.35+.5*R(i+5)))}
 const inS=.86+.14*out5(P(t,-.25,.8)),amp=Math.pow(ten,2)*17,sh=n=>Math.sin(t*(61+n*9)+n)*amp;
 const sc=inS*(1+.09*ten)*(1+.025*Math.sin(m*2.1)),a=(Math.sin(m*1.75)*.3+motion.tilt)*(1-ten*.85),X=CX+sh(1),Y=cy+Math.sin(m*2)*13+sh(2);
 const k=P(t,T.tear,T.tun);
 g.save();g.translate(X,Y);g.rotate(sh(3)*.0016);g.translate(-X,-Y);
 const top=Y-PH*sc/2+TEAR*sc;
 if(k<=0){tpk.globalCompositeOperation='copy';tpk.drawImage(pack,0,0);tpk.globalCompositeOperation='source-atop';const b=ten>0?Math.pow(Math.abs(Math.sin((t-1.5)*7.5)),2)*ten:0;
  for(let i=0;i<4;i++){tpk.globalAlpha=cl(b*.75);tpk.drawImage(gW,(i%2)*PW/2-90,165+(i>>1)*285-90,PW/2+180,465)}tpk.globalAlpha=1;const x=mix(-500,PW+700,(m*.34)%1);tpk.save();tpk.transform(1,0,-.5,1,240,0);tpk.fillStyle=lin(tpk,x-170,0,x+170,0,[[0,'rgba(255,255,255,0)'],[.4,'rgba(255,255,255,.12)'],[.5,'rgba(255,255,255,.62)'],[.6,'rgba(255,255,255,.12)'],[1,'rgba(255,255,255,0)']]);tpk.fillRect(x-170,0,340,PH);tpk.restore();g.save();g.globalAlpha=.26;g.translate(0,3150);g.scale(1,-1);turn(tpk.canvas,X,Y,sc,a);g.restore();g.fillStyle=lin(g,0,1590,0,1900,[[0,'rgba(6,7,10,0)'],[1,'rgba(6,7,10,.95)']]);g.fillRect(0,1590,W,H-1590);turn(tpk.canvas,X,Y,sc,a);coiffe(X-PW*.4*sc*Math.cos(a),Y-PH*sc*.5*(1+Math.sin(a)*.06)+18,300*sc,-.3)}else{const w=PW*sc,x=X-w/2;
  g.drawImage(pack,0,TEAR,PW,PH-TEAR,x,top+k*60,w,(PH-TEAR)*sc);
  add(()=>{g.save();g.globalAlpha=1;g.fillStyle=lin(g,0,top-1100,0,top+40,[[0,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,1)']]);g.beginPath();g.moveTo(x+30,top+k*60);g.lineTo(x+w-30,top+k*60);g.lineTo(x+w+260,top-1100);g.lineTo(x-260,top-1100);g.fill();g.restore();spr(gW,X,top,1500,700,1);for(let i=0;i<4;i++){g.save();g.translate(X+(i-1.5)*150,top);g.rotate((i-1.5)*.3);g.fillStyle=lin(g,0,0,0,-1500,[[0,`rgba(${VIFS[i]},.95)`],[1,`rgba(${VIFS[i]},0)`]]);g.beginPath();g.moveTo(-50,0);g.lineTo(50,0);g.lineTo(230,-1500);g.lineTo(-230,-1500);g.fill();g.restore()}});
  g.save();g.translate(x+w,top);g.rotate(out(k)*1.1);g.translate(out(k)*160,-out(k)*420);g.drawImage(pack,0,0,PW,TEAR,-w,-TEAR*sc,w,TEAR*sc);g.restore()}
 if(ten>0&&k<=0){const w=PW*sc*Math.cos(a)*ten; // la fente s'illumine
  add(()=>{spr(gG,X,top,w*1.5,190*ten,1);spr(gW,X,top,w*1.25,46+40*ten,1);spr(gW,X-w/2,top,120,120,ten)})}
 g.restore();
 if(k>0)for(let i=0;i<60;i++){const an=-1.57+(R(i)-.5)*2.2,v=(500+R(i+8)*2600)*k;add(()=>spr(gG,X+Math.cos(an)*v*.8,top+Math.sin(an)*v,20+R(i+2)*50,0,1))}
 if(k>0)coiffe(X-250-out(k)*420,top-120-out(k)*760,310,-.3-out(k)*4,1);neige(m,130,1,20,1);
 file(Math.max(.5*ten*Math.pow(Math.abs(Math.sin((t-1.5)*7.5)),6),k>0?1.2*(1-k*.4):0),930);flash(inn(P(t,T.tear+.12,T.tun)));
}
function hexP(cx,cy,w,h){const c=.26;g.beginPath();g.moveTo(cx-w*(1-c),cy-h);g.lineTo(cx+w*(1-c),cy-h);g.lineTo(cx+w,cy-h*(1-c));g.lineTo(cx+w,cy+h);g.lineTo(cx-w,cy+h);g.lineTo(cx-w,cy-h*(1-c));g.closePath()}
function clue(t,n,t0,t1,lab,o){if(t<t0||t>t1)return;const e=inn(P(t,t1-.2,t1)),s=(1+.016*(t-t0))*(1+e*1.6),al=1-e,coup=t0+.24+(o.L.length-1)*.03;
 g.save();g.globalAlpha=al;g.save();g.translate(CX,900);g.scale(1,.62);g.fillStyle=rad(g,0,0,760,[[0,'rgba(5,6,8,.72)'],[.5,'rgba(5,6,8,.55)'],[1,'rgba(5,6,8,0)']]);g.fillRect(-760,-760,1520,1520);g.restore();
 vue(s,0,0,t<coup+.3&&t>coup?Math.sin(t*95)*9*(1-(t-coup)/.3):0,900);
 const k=out5(P(t,t0,t0+.25));g.font=F(800,92);const lw=g.measureText(lab).width+84;g.save();g.translate(CX,712);g.transform(1,0,-.2,1,0,0);g.scale(k,1);g.fillStyle=SPORTS[n];g.fillRect(-lw/2,-62,lw,104);g.fillStyle='#fff';g.fillRect(-lw/2-18,-62,8,104);g.fillRect(lw/2+10,-62,8,104);g.restore();g.textAlign='center';g.fillStyle='#fff';g.globalAlpha=al*P(t,t0+.08,t0+.2);g.fillText(lab,CX,742);g.globalAlpha=al;
 pose(o,CX,775,t,t0+.04);
 if(t>coup-.05)add(()=>{const f=1-P(t,coup-.05,coup+.4);spr(gW,CX,775+o.sz*.55,2400,30+230*f,f*al);spr(gS[n],CX,775+o.sz*.55,1700*f+300,700*f+100,.8*f*al)});
 g.restore()}
const cw=[[0,'#ffffff'],[1,'#dfe3ea']],cg=[[0,'#ffffff'],[1,'#cfd5de']];
const HO=1180;
/* ---------- Lettres en relief, mises en cache ---------- */
const mots=new Map();
function mot(str,sz,maxw=890){const key=str+sz;if(mots.has(key))return mots.get(key);const m=document.createElement('canvas').getContext('2d');m.font=F(900,sz);let w=m.measureText(str).width;if(w>maxw){sz*=maxw/w;m.font=F(900,sz);w=m.measureText(str).width}
 const L=[...str].map((c,i)=>({c,x:m.measureText(str.slice(0,i)).width,w:m.measureText(c).width})).filter(l=>l.c!==' '),p=30,ep=Math.round(sz*.075);
 for(const l of L)l.im=mk(l.w+2*p,sz*1.15+2*p,x=>{x.font=F(900,sz);const Y=p+sz*.86;for(let d=ep;d>0;d--){x.fillStyle=d>ep*.7?'#0a0b0e':`rgb(${70-d*2},${75-d*2},${88-d*2})`;x.fillText(l.c,p,Y+d)}
  x.fillStyle=lin(x,0,p+sz*.16,0,Y,[[0,'#ffffff'],[.46,'#dfe4ec'],[.5,'#98a1b0'],[.75,'#d3d9e3'],[1,'#f6f8fb']]);x.fillText(l.c,p,Y);x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.strokeText(l.c,p,Y)});
 const o={L,w,sz,p};mots.set(key,o);return o}
function pose(o,cx,top,t,t0,pas=.03){o.L.forEach((l,i)=>{const k=P(t,t0+i*pas,t0+i*pas+.24);if(k<=0)return;const s=mix(3.1,1,out5(k)),iw=l.im.width,ih=l.im.height;g.save();g.globalAlpha*=cl(k*3);g.translate(cx-o.w/2+l.x+l.w/2,top+o.sz*.5);g.rotate((1-out5(k))*(i%2?.5:-.5));g.scale(s,s);g.drawImage(l.im,-iw/2,-ih/2,iw,ih);g.restore()})}
/* ---------- Caméra et lumière ---------- */
const lum=mk(270,480,()=>{}).getContext('2d'),lu2=mk(68,120,()=>{}).getContext('2d'),lu3=mk(270,480,()=>{}).getContext('2d');
function halo(a){g.save();g.setTransform(1,0,0,1,0,0);lum.globalCompositeOperation='copy';lum.drawImage(cv,0,0,270,480);lum.globalCompositeOperation='multiply';lum.drawImage(lum.canvas,0,0);lum.drawImage(lum.canvas,0,0);
 lu2.globalCompositeOperation='copy';lu2.drawImage(lum.canvas,0,0,68,120);lu3.globalCompositeOperation='copy';lu3.imageSmoothingQuality='high';lu3.drawImage(lu2.canvas,0,0,270,480);
 g.globalCompositeOperation='lighter';g.globalAlpha=a*.28;g.drawImage(lum.canvas,0,0,cv.width,cv.height);g.globalAlpha=a*.5;g.drawImage(lu3.canvas,0,0,cv.width,cv.height);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function file(k,cy=960){if(k<=.02)return;const w=cv.width,h=cv.height,n=w<700?3:6;g.save();g.setTransform(1,0,0,1,0,0);const y=cy/H*h;for(let i=1;i<=n;i++){const s=1+k*.05*(i*6/n)*.55;g.globalAlpha=.34*Math.min(1,k*1.6);g.drawImage(cv,w/2-w/2*s,y-y*s,w*s,h*s)}g.restore();g.globalAlpha=1}
function vue(z,rot=0,dx=0,dy=0,cy=960){g.translate(CX+dx,cy+dy);g.rotate(rot);g.scale(z,z);g.translate(-CX,-cy)}
/* ---------- Décors mis en cache ---------- */
function gradins(col,n){return mk(1300,900,(x,w,h)=>{x.fillStyle=lin(x,0,0,0,h,[[0,'#0b0d12'],[1,'#2c323d']]);x.fillRect(0,0,w,h);
 for(let j=0;j<26;j++){const y=60+j*33,cur=X=>Math.pow((X-w/2)/(w/2),2)*-70;x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=7;x.beginPath();for(let X=0;X<=w;X+=50)x.lineTo(X,y+16+cur(X));x.stroke();for(let i=0;i<120;i++){const q=i+j*120+n*4000,X=(i+R(q)*.7)*w/120,b=R(q+7),l=.5+.5*(j/26);x.globalAlpha=(b>.55?.75:.4)*l;x.fillStyle=b>.8?col:b>.5?'#cfd5de':b>.25?'#6b7280':'#343942';x.beginPath();x.arc(X,y+cur(X)+R(q+3)*8,5.2,0,7);x.fill();x.fillRect(X-6.5,y+cur(X)+7,13,12)}}
 x.globalAlpha=1;x.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const q=R(i+n*90),X=R(i+n*70+5)*w,Y=R(i+n*50+9)*h,rr=10+q*26;x.fillStyle=`rgba(255,255,255,${.05+R(i)*.13})`;x.beginPath();x.arc(X,Y,rr,0,7);x.fill()}
 x.globalCompositeOperation='source-over';x.fillStyle=lin(x,0,h-90,0,h,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.75)']]);x.fillRect(0,h-90,w,90);
 x.fillStyle='#0b0d11';x.fillRect(0,h-34,w,34);x.fillStyle=col;x.fillRect(0,h-34,w,6)})}
const SW=1500;
function pelouse(){return mk(SW,800,(x,w,h)=>{x.fillStyle=lin(x,0,0,0,h,[[0,'#2fae62'],[.3,'#1b8f4a'],[1,'#07391e']]);x.fillRect(0,0,w,h);
 for(let i=0;i<9;i+=2){const a=h*Math.pow(i/9,1.9),b=h*Math.pow((i+1)/9,1.9);x.fillStyle='rgba(0,40,18,.34)';x.fillRect(0,a,w,b-a)}
 for(let i=0;i<9000;i++){const k=Math.pow(R(i),.62),X=R(i+9001)*w,Y=k*h,l=2+k*k*30;x.strokeStyle=R(i+5)>.5?`rgba(120,240,150,${.12+.2*k})`:`rgba(0,35,14,${.16+.24*k})`;x.lineWidth=.8+k*2.2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(R(i+2)-.5)*l*.8,Y-l);x.stroke()}
 for(let i=0;i<150;i++){const k=Math.pow(R(i+70),.8),X=R(i+71)*w,Y=k*h,q=(30+R(i+72)*120)*(.35+k*1.6);x.fillStyle=rad(x,X,Y,q,[[0,'rgba(245,250,255,.62)'],[.6,'rgba(235,244,255,.3)'],[1,'rgba(235,244,255,0)']]);x.save();x.translate(0,Y*.72);x.scale(1,.28);x.fillRect(X-q,Y-q,2*q,2*q);x.restore()}
 x.strokeStyle='rgba(217,52,43,.9)';x.lineWidth=9;x.beginPath();x.moveTo(0,240);x.lineTo(w,240);x.moveTo(w/2-700,240);x.lineTo(w/2-860,470);x.lineTo(w/2+860,470);x.lineTo(w/2+700,240);x.stroke();
 x.fillStyle=rad(x,w/2,300,800,[[0,'rgba(220,255,225,.28)'],[1,'rgba(0,10,4,.45)']]);x.fillRect(0,0,w,h)})}
function parquet(){return mk(SW,800,(x,w,h)=>{const c=w/2,ex=(u,k)=>c+u*(1+k*3.6);
 for(let i=-34;i<34;i++){const e=R(i+60);x.fillStyle=`rgb(${196+e*34},${128+e*26},${66+e*18})`;x.beginPath();x.moveTo(ex(i*24,0),0);x.lineTo(ex(i*24+24.6,0),0);x.lineTo(ex(i*24+24.6,1),h);x.lineTo(ex(i*24,1),h);x.fill();
  x.strokeStyle='rgba(80,38,10,.5)';x.lineWidth=2;for(let j=0;j<4;j++){const k=Math.pow(R(i*7+j+90),1.5);x.beginPath();x.moveTo(ex(i*24,k),k*h);x.lineTo(ex(i*24+24,k),k*h);x.stroke()}x.beginPath();x.moveTo(ex(i*24,0),0);x.lineTo(ex(i*24,1),h);x.stroke()}
 x.fillStyle='rgba(214,66,18,.9)';x.beginPath();x.moveTo(c-150,0);x.lineTo(c+150,0);x.lineTo(c+430,470);x.lineTo(c-430,470);x.fill();x.strokeStyle='#fff';x.lineWidth=10;x.stroke();x.beginPath();x.ellipse(c,470,430,110,0,0,7);x.stroke();
 x.globalCompositeOperation='lighter';for(const u of[-420,-130,130,420]){x.fillStyle=lin(x,0,0,0,h,[[0,'rgba(255,235,205,.2)'],[1,'rgba(255,235,205,0)']]);x.beginPath();x.moveTo(c+u-34,0);x.lineTo(c+u+34,0);x.lineTo(c+u*1.4+80,h);x.lineTo(c+u*1.4-80,h);x.fill()}
 x.globalCompositeOperation='source-over';x.fillStyle=rad(x,c,240,850,[[0,'rgba(0,0,0,0)'],[1,'rgba(20,6,0,.72)']]);x.fillRect(0,0,w,h)})}
function flashs(t,n){for(let i=0;i<n;i++){const f=Math.pow(cl(Math.sin(t*(3+R(i)*6)+i*1.9)),18);if(f>.04)add(()=>spr(gW,R(i+800)*W,HO-420+R(i+60)*380,110*f+12,0,f))}}
function decor(haut,bas,sol){g.fillStyle=lin(g,0,0,0,HO,[[0,haut],[1,bas]]);g.fillRect(0,0,W,HO);g.fillStyle=sol;g.fillRect(0,HO,W,H-HO)}
function public_(t,c){for(let i=0;i<220;i++){g.globalAlpha=.25+.5*R(i+3);g.fillStyle=i%5?'#dfe6ee':c;g.beginPath();g.arc(R(i)*W,HO-250+R(i+9)*220+Math.sin(t*9+i)*5,4.5,0,7);g.fill()}g.globalAlpha=1}
function spots(k,t){add(()=>{[60,300,780,1020].forEach((x,i)=>{const a=(x-CX)*.0008+.13*Math.sin(t*1.5+i*1.7);spr(gW,x,120,460,380,1);spr(gW,x,120,1200,18,.5);faisceau(i%2?0:k,x,120,a,1650,560,.62);faisceau(k,x,120,a*1.8,1500,300,.35)})})}
const bS=['255,255,255',...VIFS].map(c=>mk(220,512,x=>{for(let y=0;y<512;y+=2){const w=14+y*.19,a=.95*Math.pow(1-y/512,1.25);x.fillStyle=lin(x,110-w,0,110+w,0,[[0,`rgba(${c},0)`],[.3,`rgba(${c},${a*.3})`],[.5,`rgba(${c},${a})`],[.7,`rgba(${c},${a*.3})`],[1,`rgba(${c},0)`]]);x.fillRect(110-w,y,2*w,2)}}));
function faisceau(k,x,y,rot,len,wid,a){if(a<=0)return;g.save();g.globalAlpha=cl(a);g.translate(x,y);g.rotate(rot);g.drawImage(bS[k],-wid/2,0,wid,len);g.restore()}
function brume(t,rgbk,y,a){add(()=>{for(let i=0;i<8;i++)spr(i%2?gS[rgbk]:gW,((R(i)*1500+t*(30+R(i+3)*50))%1500)-200,y+R(i+7)*120,900,260,a)})}
function fond(n,z,t){g.fillStyle='#050608';g.fillRect(0,0,W,H);g.drawImage(trib[n],CX-650*z,HO-560*z-60,1300*z,620*z);g.fillStyle=lin(g,0,300,0,HO,[[0,'#050608'],[.45,'rgba(5,6,8,.15)'],[1,'rgba(5,6,8,0)']]);g.fillRect(0,0,W,HO);flashs(t,26)}
function trainee(k,pos,n,col){add(()=>{for(let i=1;i<=n;i++){const p=pos(k-i*.022);if(p)spr(col,p[0],p[1],p[2]*3.1*(1-i/n*.5),0,.42*(1-i/n))}})}
function scFoot(t){const u=t-T.tun,hit=T.c1,f=t-hit,but=hit+.46,z=1+.024*u,sh=f>0?Math.exp(-f*9)*26:0,s2=t>but?Math.exp(-(t-but)*8)*14:0;
 g.save();vue(z+(f>0?.05*Math.exp(-f*5):0),.012*Math.sin(t*1.3),Math.sin(t*91)*(sh+s2),Math.cos(t*77)*(sh+s2),HO);
 fond(0,1.04,t);g.drawImage(solF,CX-SW/2,HO);spots(1,t);arbre(0,20,HO+110,760);arbre(1,1060,HO+110,760);guirlande(-40,300,CX,330,130,10,t);guirlande(CX,330,1120,300,130,10,t+1);brume(t,0,HO-40,.1);
 // but en profondeur
 const gw=440,gh=330,gy=HO+240,by=gy-46,bw=gw*.84,bh=gh*.8,nx=CX+290,ny=gy-gh*.68,q=t>but?Math.exp(-(t-but)*3.6)*Math.cos((t-but)*13):0,
 d=(x,y)=>{const e=Math.exp(-((x-nx*.98)**2+(y-ny)**2)/14000)*q;return[x+e*34,y-e*58]};
 g.strokeStyle='rgba(240,255,245,.5)';g.lineWidth=2.4;g.beginPath();for(let i=0;i<=20;i++)for(let j=0;j<=10;j++)g[j?'lineTo':'moveTo'](...d(CX-bw+i*bw/10,by-j*bh/10));for(let j=0;j<=10;j++)for(let i=0;i<=20;i++)g[i?'lineTo':'moveTo'](...d(CX-bw+i*bw/10,by-j*bh/10));
 for(const e of[-1,1])for(let j=0;j<=10;j++){g.moveTo(CX+e*gw,gy-j*gh/10);g.lineTo(CX+e*bw,by-j*bh/10)}for(let i=0;i<=20;i++){g.moveTo(CX-gw+i*gw/10,gy-gh);g.lineTo(CX-bw+i*bw/10,by-bh)}g.stroke();
 for(const[c,l]of[['#7d8794',26],['#ffffff',17]]){g.strokeStyle=c;g.lineWidth=l;g.lineJoin='round';g.beginPath();g.moveTo(CX-gw,gy);g.lineTo(CX-gw,gy-gh);g.lineTo(CX+gw,gy-gh);g.lineTo(CX+gw,gy);g.stroke()}
 // ballon : frappe, lucarne, puis il revient sur la caméra
 const pos=k=>k<=0?null:k>=1?null:[mix(CX,nx,k)+Math.sin(k*3.14)*-90,mix(1590,ny,out(k))-Math.sin(k*3.14)*70,mix(200,40,out(k))],k=f/.46;
 let B;if(f<=0){const pr=P(t,T.tun,hit);B=[CX,1590,200+Math.sin(u*20)*0];g.fillStyle='rgba(0,20,8,.55)';g.beginPath();g.ellipse(CX,1785,215,38,0,0,7);g.fill();add(()=>spr(gW,CX,1590,700,700,.35*pr))}
 else if(k<1){trainee(k,pos,16,gW);trainee(k,pos,10,gS[0]);B=pos(k)}else{const c=P(t,but,but+.45);B=[nx-c*30,mix(ny,gy-52,c*c),40]}
 const zf=T.c2-.46,av=t>zf;if(!av)balle(0,B[0],B[1],B[2],u*(f>0?17:1.2));if(f<=0)coiffe(CX+34,1412,250,.12);else if(f<1.1)coiffe(CX+34-f*420,1412-f*1150+f*f*1300,250,.12-f*8);
 if(f>0&&f<.9)for(let i=0;i<60;i++){const an=-1.57+(R(i)-.5)*2.3,v=500+R(i+4)*1300,x=CX+Math.cos(an)*v*f,y=1770+Math.sin(an)*v*f+1700*f*f;g.save();g.translate(x,y);g.rotate(i+f*12);g.fillStyle=i%4?'#fff':'#cfe0f2';g.beginPath();g.arc(0,0,5+R(i+2)*13,0,7);g.fill();g.restore()}
 if(f>0)add(()=>{spr(gW,CX,1590,1700*(1-P(f,0,.25)),0,1-P(f,0,.25));if(t>but)spr(gW,nx,ny,900*(1-P(t,but,but+.3)),0,1-P(t,but,but+.3))});
 g.restore();
 return av?()=>{const c=P(t,zf,T.c2),e=inn(c);balle(0,mix(nx,CX,out(c)),mix(gy-52,960,c),mix(40,1500,e*c),t*5)}:null}
function scBasket(t){const u=t-T.c2,z=1.02+.013*u,re=T.c2+.4,pan=T.c3-.62,tir=pan-.6,per=(tir-re)/3,sh=t>re?Math.exp(-(t-re)*9)*18:0,s2=t>pan?Math.exp(-(t-pan)*7)*20:0;
 g.save();vue(z,-.012*Math.sin(t*1.5),Math.sin(t*88)*(sh+s2),Math.cos(t*73)*(sh+s2),HO);
 fond(1,1.04,t);g.drawImage(solB,CX-SW/2,HO);spots(2,t);arbre(1,10,HO+90,780);arbre(0,1070,HO+90,780);brume(t,1,HO-60,.1);
 const y=372,e=t>pan?Math.exp(-(t-pan)*5)*Math.sin((t-pan)*22):0;g.save();g.translate(CX,y-230);g.rotate(e*.02);g.translate(-CX,-(y-230));
 g.fillStyle='#14161b';g.fillRect(CX-26,0,52,y-200);g.fillStyle='#8f98a5';g.fillRect(CX-262,y-262,524,316);g.fillStyle=lin(g,CX-250,y-250,CX+250,y+40,[[0,'#ffffff'],[.5,'#d9e0ea'],[.52,'#b8c2d0'],[1,'#eef2f7']]);g.fillRect(CX-250,y-250,500,292);guirlande(CX-250,y+44,CX+250,y+44,16,12,t,.8);guirlande(CX-262,y-262,CX-262,y+50,0,6,t+2,.8);guirlande(CX+262,y-262,CX+262,y+50,0,6,t+3,.8);neigeBord(g,[[CX-256,y-262],[CX+256,y-262]],17);coiffe(CX+225,y-262,230,.28);g.strokeStyle='#e2470f';g.lineWidth=13;g.strokeRect(CX-92,y-118,184,124);
 const ry=y+50+Math.max(0,e)*10,ne=t>pan-.05?Math.sin(P(t,pan-.05,pan+.4)*3.14):0;
 g.strokeStyle='#8c2a08';g.lineWidth=17;g.beginPath();g.ellipse(CX,ry,124,27,0,3.14,6.29);g.stroke();
 // trajectoire : arrivée plein cadre, rebond, panier, retour caméra
 let B,dev=null;const zf=pan+.12;
 if(t<re){const c=P(t,T.c2,re),o=out5(c);B=[mix(CX,CX-210,o),mix(960,1610,inn(c)*.35+c*.65),mix(1500,175,o)]}else if(t<tir){const c=((t-re)/per)%1;B=[CX-210,1610-4*c*(1-c)*360,175]}else if(t<pan){const c=(t-tir)/(pan-tir);B=[mix(CX-210,CX,c),mix(1610,y+40,c)-c*(1-c)*1500,mix(175,92,c)];}else B=[CX,mix(y+40,y+300,P(t,pan,zf)),92];
 const pos=c=>c<0||c>1?null:[mix(CX-210,CX,c),mix(1610,y+40,c)-c*(1-c)*1500,mix(175,92,c)];
 const dessine=()=>{g.globalAlpha=.24;if(B[1]>700)g.drawImage(bal[1],B[0]-B[2],3560-B[1]-B[2],B[2]*2,B[2]*2);g.globalAlpha=1;const hh=cl((1785-B[1])/1200);g.fillStyle=`rgba(45,14,0,${.6*(1-hh)})`;if(B[2]<400){g.beginPath();g.ellipse(B[0],1788,B[2]*(1.05+hh*.4),30,0,0,7);g.fill()}if(t>tir&&t<pan)trainee((t-tir)/(pan-tir),pos,14,gS[1]);balle(1,B[0],B[1],B[2],u*7)};
 if(t<zf&&t>=pan-.1)dessine();
 g.strokeStyle='#fff';g.lineWidth=5.5;const nl=165+ne*60,nw=ne*26;g.beginPath();for(let i=0;i<=10;i++)for(const s of[-1,1]){const a=i/5-1;for(let j=0;j<=4;j++){const v=j/4,b=Math.max(-1,Math.min(1,a+s*v*.42)),l=mix(122,66,v)+nw*Math.sin(v*3.14);g[j?'lineTo':'moveTo'](CX+b*l,ry+v*nl+(1-b*b)*12*(1-v))}}g.stroke();
 g.strokeStyle='#ff5412';g.lineWidth=19;g.beginPath();g.ellipse(CX,ry,124,27,0,0,3.15);g.stroke();g.restore();
 if(t>re)add(()=>{const rb=re+Math.min(3,Math.floor((t-re)/per+1e-6))*per,c=P(t,rb,rb+.35);g.strokeStyle=`rgba(255,220,180,${1-c})`;g.lineWidth=14*(1-c)+1;g.beginPath();g.ellipse(CX-210,1788,120+460*c,(120+460*c)*.17,0,0,7);g.stroke();if(t>pan)spr(gS[1],CX,ry,1500*(1-P(t,pan,pan+.4)),0,1-P(t,pan,pan+.4))});
 g.restore();
 if(t<pan-.1)return dessine;
 return t>=zf?()=>{const c=P(t,zf,T.c3);balle(1,CX,mix(y+300,960,c),mix(92,1500,inn(c)*c),u*7)}:null}
function scPiste(t){const u=t-T.c3,fin=P(t,T.c3,T.c4),cam=u*6+u*u*u*1.02,bob=Math.sin(u*17)*(12+8*fin),x=(L,z)=>CX+L/z,y=(v,z)=>HO+bob+v/z;
 g.save();vue(1.03+.05*fin,.02*Math.sin(u*8.5),0,0,HO);fond(2,1+.35*fin,t);
 g.fillStyle=lin(g,0,HO,0,H,[[0,'#e2553f'],[.35,'#c23524'],[1,'#5a100a']]);g.fillRect(-90,HO+bob-10,W+180,H);
 for(let i=0;i<150;i++){const z=((R(i)*8-cam)%8+8)%8+.22;g.fillStyle=i%2?'rgba(70,8,4,.4)':'rgba(255,170,140,.28)';g.fillRect(x((R(i+4)-.5)*3400,z),y(700,z),(20+R(i+8)*70)/z,Math.max(1.5,5/z))}
 g.fillStyle='#fff';for(let i=-4;i<=4;i++){const L=(i+.5)*330;g.beginPath();g.moveTo(x(L-6,30),y(700,30));g.lineTo(x(L+6,30),y(700,30));g.lineTo(x(L+10,.55),y(700,.55));g.lineTo(x(L-10,.55),y(700,.55));g.fill()}
 spots(3,t);
 for(const e of[-1,1]){g.fillStyle='#eaf2fb';g.beginPath();g.moveTo(x(e*1170,30),y(700,30));g.lineTo(x(e*1170,.4),y(700,.4));g.lineTo(CX+e*9000,y(700,.4));g.lineTo(CX+e*9000,y(700,30));g.fill()}
 for(let n=7;n>=0;n--){const z=n*1.5-(cam%1.5)+.5,id=Math.floor(cam/1.5)+n,h=2000/z;if(h<5200)for(const e of[-1,1])arbre(id,x(e*1430,z),y(705,z),h,cl(1.2-z/12))}
 // public qui défile sur les côtés
 add(()=>{for(let i=0;i<150;i++){const z=((R(i+20)*10-cam*1.15)%10+10)%10+.35,sg=i%2?1:-1,X=x(sg*(1050+R(i+60)*900),z),Y=y(-120-R(i+90)*1250,z);if(X<-300||X>W+300)continue;const X2=x(sg*(1050+R(i+60)*900),z+.25+fin*.7),Y2=y(-120-R(i+90)*1250,z+.25+fin*.7);g.strokeStyle=`rgba(${i%3?'255,235,225':'255,95,75'},${.75*cl(1.15-z/10)})`;g.lineWidth=cl(9/z,1.5,26);g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X2,Y2);g.stroke()}});
 for(let n=6;n>=0;n--){const z=n*3.6-(cam%3.6)+.42,a=cl(1.3-z/18);if(z<.5)continue;g.globalAlpha=a;for(const L of[-660,-330,0,330,660]){const X=x(L,z),Y=y(700,z),q=1/z;if(X<-400||X>W+400)continue;g.fillStyle='rgba(50,4,2,.45)';g.beginPath();g.ellipse(X,Y+4*q,150*q,14*q,0,0,7);g.fill();g.fillStyle='#e9edf2';g.fillRect(X-130*q,Y-215*q,13*q,215*q);g.fillRect(X+117*q,Y-215*q,13*q,215*q);g.fillStyle='#fff';g.fillRect(X-142*q,Y-254*q,284*q,56*q);g.fillStyle='#e0261f';for(let e=0;e<5;e++){g.beginPath();g.moveTo(X+(-142+e*58)*q,Y-198*q);g.lineTo(X+(-114+e*58)*q,Y-198*q);g.lineTo(X+(-90+e*58)*q,Y-254*q);g.lineTo(X+(-118+e*58)*q,Y-254*q);g.fill()}g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X-142*q,Y-206*q,284*q,8*q)}g.globalAlpha=1}
 // la lumière de l'arrivée
 add(()=>{const e=Math.pow(fin,5);spr(gW,CX,HO+bob-20,600+2600*e,500+2600*e,.45+.55*fin*fin);spr(gS[2],CX,HO,1500+1500*e,900+1700*e,.6*fin);spr(gW,CX,HO+bob-16,2600,40+90*fin,.6)});
 g.restore();return null}
const FILES=[scFoot,scBasket,scPiste,scNat];
function bulle(x,y,q,a){if(a<=0)return;g.globalAlpha=a;g.drawImage(gBul,x-q,y-q,q*2,q*2);g.globalAlpha=1}
const gBul=mk(96,96,x=>{x.fillStyle=rad(x,48,48,46,[[0,'rgba(200,250,255,.05)'],[.75,'rgba(200,250,255,.18)'],[.95,'rgba(235,255,255,.85)'],[1,'rgba(235,255,255,0)']]);x.fillRect(0,0,96,96);x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(33,29,10,6,-.7,0,7);x.fill()});
function scNat(t){
 const u=t-T.c4,vx=CX+Math.sin(t*.9)*26,vy=860+Math.sin(t*1.3)*16+260*P(t,T.black-1.3,T.black)**2,cam=u*4.6+u*u*.5,rise=P(t,T.black-1.3,T.black);
 const beat=Math.exp(-u*3.4);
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
 for(let i=11;i>=0;i--){const z=((R(i+640)*6-cam*.8)%6+6)%6+.45,an=i*2.4+.4,q=560+R(i+650)*420,sz=150/z;if(sz<620){g.save();g.globalAlpha=cl(1.2-z/6.5);g.translate(vx+Math.cos(an)*q/z,vy+Math.sin(an)*q*1.35/z);g.rotate(Math.sin(t*2+i)*.35);g.drawImage(bouS[i%4],-sz/2,-sz*.6,sz,sz*1.2);g.restore()}}
 guirlande(-60,210,CX,250,150,10,t);guirlande(CX,250,1140,210,150,10,t+1);
 // gerbe de bulles du plongeon
 if(u<1.2)for(let i=0;i<90;i++){const an=R(i+700)*6.283,v=260+R(i+710)*1500,p=out(cl(u/1.2)),x=CX+Math.cos(an)*v*p,y=960+Math.sin(an)*v*p-420*u*u;bulle(x,y,(14+R(i+720)*62)*(1-.5*p),1.3*(1-u/1.2))}
 return null}
function scTun(t){const n=t<T.c2?0:t<T.c3?1:t<T.c4?2:3,devant=FILES[n](t);if(n<3)neige(t,n==2?150:120,n==2?2.4:1.1,n==1?-60:60,n==2?.9:1);
 g.fillStyle=rad(g,CX,960,1300,[[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,.08)'],[1,'rgba(0,0,0,.72)']]);g.fillRect(0,0,W,H);
 if(n==1&&t<T.c2+.12)devant();
 clue(t,0,T.c1,T.c2-.06,'SOUS LE SAPIN',mot('CARTE CADEAU',290));
 clue(t,1,T.c2+.12,T.c3-.06,'CLUB',mot('ADIDAS',400));
 clue(t,3,T.c4+.12,T.black+.2,'RARETÉ',mot('LÉGENDAIRE',330));
 {const q=t-T.c3,v=q<1.7?SEQ[(((Math.floor(q*(q<1.1?11:6)))%9)+9)%9]:'?? €';clue(t,2,T.c3,T.c4-.04,'VALEUR',q<.35?mot('10 €',440):mot(v,440))}
 if(devant&&!(n==1&&t<T.c2+.12))devant();
 file(Math.max(Math.exp(-Math.max(0,t-T.tun)*7)*(t<T.c1?1:0),t>T.c1?1.1*Math.exp(-(t-T.c1)*9):0,.9*P(t,T.c2-.3,T.c2)*(t<T.c2?1:0),t>=T.c2?Math.exp(-(t-T.c2)*9):0,.9*P(t,T.c3-.3,T.c3)*(t<T.c3?1:0),t>=T.c3&&t<T.c4?.03+1.05*Math.pow(P(t,T.c4-1.3,T.c4),2)+Math.exp(-(t-T.c3)*8):0,t>=T.c4?1.2*Math.exp(-(t-T.c4)*6)+.8*Math.pow(P(t,T.black-.8,T.black),2):0),n==2?HO:n==3?700:960);
 flash(1-P(t,T.tun,T.tun+.35));for(const c of[T.c2,T.c3])if(t>=c)flash(.75*(1-P(t,c,c+.16)));flash(t<T.c4?inn(P(t,T.c4-.35,T.c4)):Math.max(1-P(t,T.c4,T.c4+.3),inn(P(t,T.black-.3,T.black))));
}
let eclat=1;
function lamp(x,y,on,t,s){const fl=on<=0?0:(on<.12?(Math.floor(on*50)%2?1:.3):1);
 g.fillStyle='#0c0d10';g.fillRect(x-105,y-62,210,124);
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){g.fillStyle=fl?`rgba(255,253,240,${fl})`:'#24272d';g.beginPath();g.arc(x-80+c*40,y-38+r*38,15,0,7);g.fill()}
 if(fl)add(()=>{spr(gW,x,y,620,520,.95*fl*eclat);spr(gB,x,y,1200,1000,.4*fl*eclat);
  faisceau(0,x,y,s*(-.5+.07*Math.sin(t*1.1+s)),1750,760,.5*fl*eclat)})}
function artifice(t,b){for(let n=0;n<9;n++){const per=3.6,t0=.55+n*.4,l=b-t0;if(l<0)continue;const q=l%per,cy_=Math.floor(l/per),sd=n+cy_*13;if(q>1.5)continue;const x=(n%2?.8:.2)*W+(R(sd)-.5)*300,y=190+R(sd+5)*520,c=sd%4,d=(1-Math.exp(-q*3.2))/3.2,f=Math.pow(1-q/1.5,1.4);
  add(()=>{if(q<.15)spr(gW,x,y,700*(1-q/.15),0,1);g.lineCap='round';for(let i=0;i<34;i++){const a=i/34*6.283+R(sd+i)*.2,v=620+R(i+sd*7)*560,px=x+Math.cos(a)*v*d,py=y+Math.sin(a)*v*d+190*q*q,d2=Math.max(0,d-.045);g.strokeStyle=`rgba(${VIFS[c]},${f})`;g.lineWidth=5*f+1;g.beginPath();g.moveTo(x+Math.cos(a)*v*d2,y+Math.sin(a)*v*d2+190*q*q*.9);g.lineTo(px,py);g.stroke();spr(gW,px,py,20*f+6,0,f)}})}}
function eclats(b){if(b>1.3)return;for(let i=0;i<64;i++){const a=R(i+500)*6.283,v=700+R(i+510)*2100,p=out(P(b,0,1.3)),x=CX+Math.cos(a)*v*p,y=840+Math.sin(a)*v*p*1.2,q=(18+R(i+520)*62)*(1+p*1.7),f=1-P(b,.5,1.3);g.save();g.globalAlpha=f;g.translate(x,y);g.rotate(i+b*(3+R(i)*7));if(i%2){g.drawImage(flocS,-q,-q,2*q,2*q);g.restore();continue}g.fillStyle=i%5==4?'#fff':SPORTS[i%4];g.beginPath();g.moveTo(-q,-q*.4);g.lineTo(q*.9,-q*.15);g.lineTo(-q*.1,q*.8);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(-q,-q*.4);g.lineTo(q*.9,-q*.15);g.lineTo(0,0);g.fill();g.restore()}
 for(let i=0;i<12;i++){const a=i/12*6.283+.3,p=P(b,0,.95),x=CX+Math.cos(a)*1500*out(p),y=840+Math.sin(a)*1700*out(p);balle(i%2,x,y,40+230*p*p,b*9+i,1-P(b,.7,.95))}}
function scStad(t){eclat=1-.5*P(t,T.boom+.3,T.boom+1.3);
 const b=t-T.boom,lv=[T.l1,T.l2,T.l3].reduce((s,x)=>s+(t>x+.1?1:0),0)/3,shk=b>=0?Math.exp(-b*5)*34:0;
 g.save();g.fillStyle='#000';g.fillRect(0,0,W,H);
 const zm=1+.06*out(P(t,T.l3,T.boom))+(b>=0?.05*Math.exp(-b*4)+.012*Math.min(b,6)/5:0);g.translate(CX,960);g.scale(zm,zm);g.translate(-CX+Math.sin(t*83)*shk,-960+Math.cos(t*71)*shk);
 g.drawImage(stad0,-0,0);g.save();g.beginPath();g.rect(-60,-60,W+120,HZ+60);g.clip();g.globalAlpha=lv;g.drawImage(stad1,0,0);g.restore();
 [T.l1,T.l2,T.l3,T.l4].forEach((l,i)=>{if(t<l)return;const f=Math.exp(-(t-l)*5),a=x=>(i+x)*270,b_=x=>CX+(i+x-2)*430;g.save();g.beginPath();g.moveTo(a(0),HZ);g.lineTo(a(1),HZ);g.lineTo(b_(1),H);g.lineTo(b_(0),H);g.clip();g.drawImage(stad1,0,0);g.restore();
  add(()=>{const x1=(a(.5)+b_(.5))/2;faisceau(i+1,a(.5),-80,-Math.atan2(x1-a(.5),1700),2000,620,(.32+.68*f)*(.35+.65*eclat));spr(gS[i],x1,1560,900,380,.35+.9*f)})});
 g.fillStyle='#000';g.fillRect(-60,-60,W+120,60);
 // téléphones du public
 for(let i=0;i<60;i++){const X=R(i+800)*W,k=X/W,Y=860-130+2*k*(1-k)*280+30+R(i+60)*330,f=Math.pow(cl(Math.sin(t*(2+R(i)*5)+i)),14);if(f>.02)add(()=>spr(gW,X,Y,70*f+10,0,f*(.3+lv)))}
 lamp(175,560,t-T.l1,t,1);lamp(905,560,t-T.l1,t,-1);lamp(175,390,t-T.l2,t,1);lamp(905,390,t-T.l2,t,-1);lamp(175,220,t-T.l3,t,1);lamp(905,220,t-T.l3,t,-1);
 {const a=.18+.82*lv;arbre(0,40,HZ+70,1080,a);arbre(1,1040,HZ+70,1080,a);if(lv>.3){guirlande(-60,70,CX,110,190,12,t);guirlande(CX,110,1140,70,190,12,t+1);guirlande(-60,250,1140,250,150,20,t+2,.8)}}
 const cy=840,ex=b>=0?1:0;
 if(t>T.rise){const r=P(t,T.rise,T.boom);
  add(()=>{const e=ex?1:r;for(let i=0;i<16;i++)faisceau(1+i%4,CX,cy,i*.3927+t*.14,1700,430,(ex?.72+.5*Math.exp(-b*1.6):.3*r)*(.7+.3*Math.sin(t*1.7+i*2)));spr(gG,CX,cy,1300*e,1700*e,.5*e);spr(gG,CX,1560,1000,170,e)});
  // fumée
  add(()=>{for(let i=0;i<14;i++)spr(i%2?gB:gW,R(i)*W+Math.sin(t*.4+i)*80,1510+R(i+4)*230,800,300,.10)});
  // fontaines d'étincelles aux couleurs des sports
  if(ex)add(()=>{for(const s of[-1,1])for(let i=0;i<70;i++){const life=.7+R(i)*.6,age=(b+R(i+44)*life)%life;if(age>b)continue;const v=1250+R(i+5)*900,an=(R(i+9)-.5)*.36,x=CX+s*455+Math.sin(an)*v*age-s*50*age,y=1640-v*age+950*age*age,f=1-age/life,c=(s<0?0:2)+i%2;spr(gS[c],x,y,40*f+16,0,f);spr(gW,x,y,15,0,f)}});
  // la carte monte d'un puits de lumière
  add(()=>{const e=ex?1:out(P(t,T.rise,T.rise+.4));spr(gW,CX,1575,760*e,110*e,.8);spr(gW,CX,1100,820,1500,.42*e)});
  if(ex){g.fillStyle=`rgba(5,6,9,${.2*P(b,.35,1.3)})`;g.fillRect(-60,-60,W+120,H+120);add(()=>spr(gW,CX,cy,1250,1650,.3));artifice(t,b)}
  g.save();if(!ex){g.beginPath();g.rect(-60,-60,W+120,1635);g.clip()}
  let y,sc,a;if(!ex){const q=out(P(t,T.rise,T.boom-.12));y=mix(2300,cy,q);sc=mix(.42,.86,q);a=Math.PI+(1-Math.pow(1-r,1.7))*Math.PI*5-Math.PI*5+0;a=Math.PI*(1+5*(r*.75+.25*r*r))}
  else{y=cy+Math.sin(b*1.9)*9;sc=mix(1.32,1,out5(P(b,0,.42)))*(1+.012*Math.sin(b*1.9));a=(Math.sin(b*1.25)*.22+motion.tilt)*P(b,.3,1.2)}
  const fr=Math.cos(a)>=0,im=ex||t>T.boom?shiny(front,((b-.55)%2.3)/1.05):(fr?front:backC);
  {const da=Math.sin(a)*13;for(let i=3;i>0;i-=1)turn(tranche,CX-da*i*.5,y,sc,fr?a:a+Math.PI)}
  if(ex&&b<.12){turn(blanche,CX,y,sc,a)}else if(!ex&&fr){tx.globalCompositeOperation='copy';tx.fillStyle='#fff';tx.drawImage(front,0,0);tx.globalCompositeOperation='source-in';tx.fillStyle=lin(tx,0,0,CWd,CHt,GOLD);tx.fillRect(0,0,CWd,CHt);tx.globalCompositeOperation='source-over';turn(tmp,CX,y,sc,a)}
  else turn(im,CX,y,sc,fr?a:a+Math.PI);
  if(ex)coiffe(CX-CWd*.44*sc*Math.cos(a),y-CHt*sc*.5+62,330*sc*mix(1.6,1,out5(P(b,.2,.6))),-.34,P(b,.2,.3));
  g.restore();
 }
 if(ex){for(let i=0;i<4;i++){const q=out(P(b,.05+i*.09,.8+i*.12));if(q>0&&q<1)add(()=>{g.strokeStyle=`rgba(${VIFS[i]},${1-q})`;g.lineWidth=46*(1-q)+3;g.beginPath();g.ellipse(CX,cy,1350*q,1600*q,0,0,7);g.stroke()})}
  eclats(b); // onde de choc
  const q=out(P(b,0,.7));add(()=>{g.strokeStyle=`rgba(255,255,255,${1-q})`;g.lineWidth=60*(1-q)+2;g.beginPath();g.ellipse(CX,cy,1300*q,1500*q,0,0,7);g.stroke()});
  const cols=['#ffe28a','#35d680','#ffd36a','#ff5a4c','#ffffff'];
  for(let i=0;i<190;i++){const an=R(i)*6.283,v=500+R(i+20)*1300,dr=(1-Math.exp(-b*2.2))/2.2,x=CX+Math.cos(an)*v*dr*1.25+Math.sin(b*3+i)*26,y=cy-120+Math.sin(an)*v*dr*1.5-260*dr+(70+R(i+3)*150)*b*b*.42;if(y>H+40||x<-30||x>W+30)continue;
   if(Math.abs(x-CX)<400&&Math.abs(y-cy)<570)continue;
   const s=14+R(i+6)*18;g.save();g.translate(x,y);g.rotate(b*(2+R(i)*5)+i);if(i%2)g.drawImage(flocS,-s*.9,-s*.9,s*1.8,s*1.8);else{g.scale(1,Math.cos(b*(4+R(i+1)*6)+i));g.fillStyle=cols[i%5];g.fillRect(-s/2,-s*.3,s,s*.6)}g.restore()}
 }
 g.restore();
 neige(t,150,1,30,ex?1:.8);
 if(ex){const k1=P(b,.75,1.1),k2=P(b,.95,1.4);
  g.fillStyle=lin(g,0,1380,0,H,[[0,'rgba(8,9,11,0)'],[.32,`rgba(8,9,11,${.84*k1})`],[1,`rgba(8,9,11,${.95*k1})`]]);g.fillRect(0,1380,W,H);
  const o=mot('80 € CHEZ ADIDAS',186,960);if(k1>0){txt(NOM?'JOYEUX NOËL '+NOM+' !':'JOYEUX NOËL !',CX,1510+30*(1-out(k1)),900,NOM?112:80,'#ffffff',k1);const e=out5(P(b,.85,1.4));for(let i=0;i<4;i++){g.fillStyle=SPORTS[i];g.fillRect(CX-400*e+i*200*e,1532,200*e-8,9)}}
  if(b>.95){const co=1.19+(o.L.length-1)*.025;g.save();if(b>co&&b<co+.3)g.translate(0,Math.sin(t*95)*10*(1-(b-co)/.3));pose(o,CX,1556,b,.95,.025);if(b>co-.05)add(()=>{const f=1-P(b,co-.05,co+.5);spr(gW,CX,1650,2400,24+180*f,f)});g.restore()}
  file(1.5*Math.exp(-b*5.5),840);flash(1-P(b,0,.38),'255,255,255')}
 else{file(P(t,T.boom-.5,T.boom)*.8,840);flash(inn(P(t,T.boom-.16,T.boom))*.9)};
}
window.draw=t=>{g.globalAlpha=1;g.globalCompositeOperation='source-over';if(t<T.tun)scPack(t);else if(t<T.black)scTun(t);else if(t<T.black+.12){scTun(t);flash(P(t,T.black,T.black+.12),'0,0,0')}else scStad(t);halo(t<T.tun?.75:t<T.black?.5:t<T.boom?.34:.17)};
window.ready=(async()=>{await Promise.all([600,700,800,900].map(w=>document.fonts.load(F(w,50),'A€É')));build();return 1})();
