/* 第4単元　物質の三態と熱運動 */
(()=>{const {INK,RED,BLUE,GREEN,PURPLE,GRAY,GOLD,mix,n,seg,bg,g,mv,text,f,tag,head,line,arrow,box,dot,flame,beaker}=AN,D=DRAW;
const rnd=i=>((Math.sin(i*127.1)*43758.5)%1+1)%1,bounce=v=>{v=((v%2)+2)%2;return v>1?2-v:v};
/* 粒の部屋。m 0固体→1液体→2気体　h：動きの激しさ */
const room=(x,y,w,h,m,t,q,c)=>{let r=box(x,y,w,h,"#fff",INK,3,12);const R=Math.min(w,h)*.052,cols=6,rows=4;for(let i=0;i<24;i++){const cx=i%cols,cy=Math.floor(i/cols),sx=x+w/2+(cx-2.5)*R*2.15,sy=y+h-R*1.3-cy*R*2.1;
    const lx=x+R*1.5+(w-R*3)*bounce(rnd(i)*2+t*.09*q*(i%2?1:-1)),ly=y+h-R*1.4-(h*.36)*bounce(rnd(i+40)*2+t*.12*q);
    const gx=x+R*1.4+(w-R*2.8)*bounce(rnd(i+7)*2+t*(.35+.3*rnd(i))*q),gy=y+R*1.4+(h-R*2.8)*bounce(rnd(i+19)*2+t*(.3+.35*rnd(i+3))*q);
    const a=Math.min(1,m),b=Math.max(0,m-1),j=q*1.8*(1-b);r+=dot(mix(mix(sx,lx,a),gx,b)+j*Math.sin(t*17+i*3),mix(mix(sy,ly,a),gy,b)+j*Math.cos(t*19+i*5),R,c||["#8fb8f5","#7ed0b0","#ffb27a"][Math.round(m)],INK,1.8)}return r};
D.k04_nioi=(t,s,o)=>{const k=seg(s,0);let x=bg()+head(o.cap,o.c)+box(30,60,420,250,"#fffef8",INK,3,16);x+=box(52,236,46,60,"#f4d3e6",PURPLE,3,8)+box(63,214,24,24,"#fff",PURPLE,3,5);
  for(let i=0;i<26;i++){const X=60+375*bounce(rnd(i)*2+t*.12),Y=75+220*bounce(rnd(i+9)*2+t*.15);x+=dot(mix(75+(i%5-2)*5,X,k),mix(222-(i%4)*6,Y,k),6,"#c58be0",PURPLE,1.5)}return x+tag(180,284,"香水のふたを開けると",PURPLE,18)};
D.k04_netsu=(t,s,o)=>{const k=seg(s,0);return bg()+head(o.cap,o.c)+room(28,74,200,176,2,t*.35,1,"#8fb8f5")+room(252,74,200,176,2,t*mix(.35,1.5,k),1,"#ff9b80")+text(128,284,"温度が低い",{c:BLUE})+text(352,284,"温度が高い",{c:RED})+text(128,314,"ゆっくり",{s:18})+g(k,text(352,314,"激しい！",{s:22,c:RED}))};
D.k04_santai=(t,s,o)=>{let x=bg()+head(o.cap,o.c);["固体","液体","気体"].forEach((a,i)=>{const k=seg(s,i),X=14+i*154;x+=g(k,room(X,82,144,150,i,t,i===2?1.1:1)+text(X+72,72,a,{s:23,c:[BLUE,GREEN,"#b85a00"][i]})+text(X+72,264,["その場で","場所を","自由に"][i],{s:19})+text(X+72,290,["ふるえる","入れかわる","飛び回る"][i],{s:19}))});return x};
/* 加熱曲線　s0→5：A 氷、B とける、C 水、D 沸騰、E 水蒸気 */
D.k04_curve=(t,s,o)=>{const P=[[70,292],[122,232],[232,232],[322,118],[422,118],[456,80]],u=Math.max(0,Math.min(5,s)),i=Math.min(4,Math.floor(u)),q=u-i,X=mix(P[i][0],P[i+1][0],q),Y=mix(P[i][1],P[i+1][1],q);
  let x=bg()+head(o.cap,o.c)+line("M58 56V306H466",INK,3)+text(48,238,"0",{a:"end",s:18})+text(50,124,"100",{a:"end",s:18})+text(40,62,"℃",{s:18})+text(430,328,"加熱した時間",{s:17})+line("M60 232H460M60 118H460","#d8cfbf",2,'stroke-dasharray="5 6"');
  x+=line("M"+P.slice(0,i+1).concat([[X,Y]]).map(p=>n(p[0])+" "+n(p[1])).join("L"),RED,6)+dot(X,Y,9,"#ffd34d",RED,3);
  x+=g(seg(s,1),box(118,250,120,34,"#fff3c4",GOLD,2.5,10)+text(178,274,"氷と水",{s:19}))+g(seg(s,3),box(312,136,130,34,"#fff3c4",GOLD,2.5,10)+text(377,160,"水と水蒸気",{s:19}));
  x+=room(78,58,150,122,u<1?0:u<2?u-1:u<3?1:u<4?u-2:2,t,1)+tag(152,196,["氷","とけている","水","沸騰している","水蒸気"][i],[BLUE,GOLD,GREEN,GOLD,"#b85a00"][i],18);
  if(o.flat)x+=g(.6+.4*Math.sin(t*5),line("M122 232H232M322 118H422","#ffd34d",16))+line("M122 232H232M322 118H422",RED,6)+tag(300,206,"温度が上がらない！",RED,20);return x};
D.k04_name=(t,s,o)=>{const B=(X,Y,a,c)=>box(X-52,Y-28,104,56,"#fff",c,4)+text(X,Y+9,a,{s:26,c});let x=bg()+head(o.cap,o.c)+B(78,250,"固体",BLUE)+B(240,110,"液体",GREEN)+B(402,250,"気体","#b85a00");
  const A=(i,x1,y1,x2,y2,X,Y,w,c)=>g(seg(s,i),arrow(x1,y1,x2,y2,c,6)+tag(X,Y,w,c,20));
  return x+A(0,84,214,176,124,88,146,"融解",RED)+A(1,304,124,396,214,394,146,"蒸発",RED)+A(2,350,226,270,146,276,206,"凝縮",BLUE)+A(3,212,146,128,226,196,206,"凝固",BLUE)+A(4,138,262,342,262,240,288,"昇華",PURPLE)};
UGOKU.k04={title:"氷・水・水蒸気を、粒で見る",sub:"熱運動と状態変化がわかります",sum:[["拡散","粒がひとりでに広がっていくこと。"],["熱運動","粒がいつもしている動き。温度が高いほど激しい。"],["融解・凝固","固体から液体へ、液体から固体へ。"],["蒸発・凝縮","液体から気体へ、気体から液体へ。"],["昇華","固体から、直接気体になること。"]],lines:[
{t:"香水のふたを開けると、@香りが部屋じゅうに広がります。これを、[[拡散]]といいます。",sc:"k04_nioi",o:{cap:"粒が広がる ＝ 拡散"},hold:700},
{t:"広がるのは、粒がいつも動いているからです。この動きを、[[熱運動]]といいます。",sc:"k04_nioi",o:{cap:"粒の動き ＝ 熱運動",c:RED},hold:700},
{t:"温度が高いほど、@熱運動は激しくなります。",sc:"k04_netsu",o:{cap:"温度と熱運動"},hold:900},
{t:"@固体の粒は、その場でふるえています。@液体の粒は、場所を入れかわります。@気体の粒は、自由に飛び回っています。",sc:"k04_santai",o:{cap:"粒の動きを見くらべよう"},hold:1000},
{t:"では、氷を加熱してみましょう。@はじめは、温度が上がっていきます。",sc:"k04_curve",o:{cap:"氷を加熱すると"}},
{t:"0℃になると、@氷がとけはじめます。とけている間は、温度が上がりません。",sc:"k04_curve",o:{cap:"0℃：氷がとける"},hold:500},
{t:"全部とけると、@また温度が上がり、100℃になると、@水が沸騰します。",sc:"k04_curve",o:{cap:"100℃：水が沸騰する"},hold:500},
{t:"加えた熱が、粒のならび方を変えることに使われるので、この間は温度が一定です。",sc:"k04_curve",o:{cap:"平らなところは、温度が一定",flat:1,c:RED},hold:1000},
{t:"状態変化の名前です。@固体から液体は、[[融解]]。@液体から気体は、[[蒸発]]。",sc:"k04_name",o:{cap:"状態変化の名前"}},
{t:"気体から液体は、@[[凝縮]]。液体から固体は、@[[凝固]]。固体から直接気体になるのは、@[[昇華]]です。",sc:"k04_name",o:{cap:"状態変化の名前"},hold:900},
{t:"まとめます。@温度が高いほど、熱運動は激しい。@とけている間と、沸騰している間は、温度が一定です。",sc:"cards",o:{cap:"まとめ",w:120,it:[["熱運動","温度が高いほど激しい",RED],["温度","状態が変わる間は、一定",BLUE]]},hold:2000}]};
})();
