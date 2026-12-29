/* 第7単元　イオン結合と組成式 */
(()=>{const {INK,RED,BLUE,GREEN,PURPLE,GRAY,GOLD,EL,mix,n,seg,bg,g,mv,text,f,tag,head,line,arrow,box,dot,ball,elec,cross,maru,burst}=AN,D=DRAW;
/* Na が Cl に電子をわたす　0→1 わたす　1→2 引き合ってくっつく */
D.k07_give=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),x1=mix(120,186,b),x2=mix(360,292,b),w=b>=1?0:2*Math.sin(t*3);let x=bg()+head(o.cap,o.c);x+=dot(x1,185,mix(62,44,a),EL.Na,INK,3)+f(x1,196,a>.6?"Na^+":"Na",{s:32})+dot(x2,185,mix(54,66,a),EL.Cl,INK,3)+f(x2,196,a>.6?"Cl^-":"Cl",{s:32});
  if(a<1)x+=dot(mix(182,304,a),mix(150,150,a)-50*Math.sin(Math.PI*a),11,BLUE);if(b>0&&b<1)x+=arrow(x1-30,258,x1+20,258,RED,6)+arrow(x2+30,258,x2-20,258,RED,6);
  return x+g(b,tag(240,300,"プラスとマイナスが引き合う",RED,21))};
const lat=(x,y,c,r,q,o={})=>{let z="";for(let i=0;i<r;i++)for(let j=0;j<c;j++){const na=(i+j)%2===0,p=o.p?o.p(i,j):[0,0];z+=ball(x+j*q+p[0],y+i*q+p[1],na?q*.42:q*.54,na?"Na":"Cl",{chg:na?"+":"-",s:q*.36})}return z};
D.k07_lat=(t,s,o)=>{const a=seg(s,0);return bg()+head(o.cap,o.c)+lat(130,86,5,5,55,{p:(i,j)=>[(1-a)*(j-2)*26,(1-a)*(i-2)*4]})};
/* 組成式　2個目の Cl- が来る */
D.k07_ca=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2);return bg()+head(o.cap,o.c)+ball(150,140,46,"Ca",{chg:"2+",s:32})+text(150,222,"＋が2つ",{s:22,c:RED})+g(a,ball(mix(440,276,a),106,34,"Cl",{chg:"-",s:26}))+g(b,ball(mix(440,276,b),182,34,"Cl",{chg:"-",s:26})+text(388,150,"−が2つ",{s:22,c:BLUE}))+g(c,box(150,240,180,72,"#fff3c4",RED,4)+f(240,290,"CaCl2",{s:44,c:RED}))};
/* たすきがけ */
D.k07_x=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,o.c)+box(70,64,140,84,"#fff0f0",RED,3)+f(140,120,"Al^3+",{s:44})+box(270,64,140,84,"#eef6ff",BLUE,3)+f(340,120,"O^2−",{s:44})+g(a,arrow(172,152,322,214,RED,5)+arrow(312,152,168,214,BLUE,5)+text(140,252,"2個",{s:32,c:BLUE})+text(340,252,"3個",{s:32,c:RED}))+g(b,box(150,268,180,62,"#fff3c4",GOLD,3)+f(240,312,"Al2O3",{s:40,c:RED}))};
/* たたくと割れる　0→1 ずれる　1→2 反発して割れる */
D.k07_hit=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);let x=bg()+head(o.cap,o.c);x+=lat(122,112,5,4,58,{p:(i,j)=>i<2?[a*58,-b*40]:[0,b*14]});x+=mv(mix(70,84,a),mix(70,128,a),1,`<g transform="rotate(${n(mix(-50,-8,a))})"><rect x="-62" y="-7" width="66" height="14" fill="#c98d52" stroke="${INK}" stroke-width="3"/><rect x="0" y="-26" width="28" height="52" rx="5" fill="#9aa1ad" stroke="${INK}" stroke-width="3"/></g>`);return x+(a>.6&&b<.9?burst(114,152,20):"")+g(b,tag(240,324,"同じ符号どうしが反発して、割れる",RED,20))};
/* 電気　3つの状態 */
D.k07_el=(t,s,o)=>{const it=[["固体",0],["とかした液体",1],["水溶液",1]];return bg()+head(o.cap,o.c)+it.map(([l,ok],i)=>{const k=seg(s,i),X=16+i*152,mvn=ok*k;let z=box(X,96,144,130,i===2?"#dceefb":i===1?"#ffe9d2":"#fff",INK,3)+line(`M${X+16} 82V210M${X+128} 82V210`,GRAY,7)+text(X+16,78,"−",{s:22,c:BLUE})+text(X+128,78,"＋",{s:18,c:RED});for(let j=0;j<6;j++){const p=j%2,q=((t*.18+j*.16)%1),bx=X+44+(j%3)*28,by=132+Math.floor(j/3)*46;const px=ok?mix(bx,p?X+30+84*q:X+114-84*q,mvn>0?1:0):bx;z+=dot(px,ok?by+((j*13)%22)-8:by+((j===1||j===4)?0:0),12,p?EL.Cl:EL.Na,INK,2)+text(px,(ok?by+((j*13)%22)-8:by)+6,p?"−":"+",{s:17})}
    return z+text(X+72,254,l,{s:i===1?19:21})+g(k,text(X+72,296,ok?"通す":"通さない",{s:26,c:ok?RED:BLUE}))}).join("")};
UGOKU.k07={title:"プラスとマイナスが、くっつく",sub:"イオン結合と、組成式のつくり方がわかります",sum:[["イオン結合","陽イオンと陰イオンが、電気の力で引き合う結合。"],["組成式","プラスとマイナスの合計が0になる、いちばん簡単な個数の比で書く。"],["イオン結晶","かたいが、もろい。固体は電気を通さず、液体や水溶液は通す。"]],lines:[
{t:"ナトリウムと、塩素が出会いました。@ナトリウムが、電子を1個、塩素にわたします。",sc:"k07_give",o:{cap:"ナトリウムと塩素"}},
{t:"ナトリウムは陽イオンに、塩素は陰イオンになり、@プラスとマイナスで引き合います。これが、[[イオン結合]]です。",sc:"k07_give",o:{cap:"イオン結合",c:RED},hold:800},
{t:"@たくさんのイオンが、交互にならんで、食塩の結晶ができます。",sc:"k07_lat",d:2,o:{cap:"塩化ナトリウムの結晶"},hold:700},
{t:"次は、式の作り方です。カルシウムイオンは、プラスが2つ。そこへ、@塩化物イオンが1個来ても、まだプラスが1つあまります。",sc:"k07_ca",o:{cap:"プラスとマイナスを、同じにする"}},
{t:"@もう1個来ると、合計が0になります。だから、式は、@{CaCl2|シーエーシーエルツー}です。これを、[[組成式]]といいます。",sc:"k07_ca",o:{cap:"プラスとマイナスを、同じにする"},hold:900},
{t:"アルミニウムイオンは3価、酸化物イオンは2価です。@数字を入れかえると、個数がわかります。@{Al2O3|エーエルツー、オースリー}です。",sc:"k07_x",o:{cap:"数字を入れかえると、個数になる"},hold:900},
{t:"イオン結晶は、かたいけれど、もろいです。強くたたくと、@列がずれて、@同じ符号どうしが反発し、割れてしまいます。",sc:"k07_hit",o:{cap:"たたくと、どうなる？"},hold:900},
{t:"電気は、どうでしょう。@固体は、イオンが動けないので、通しません。@とかした液体と、@水溶液は、イオンが動けるので、通します。",sc:"k07_el",o:{cap:"電気を通す？"},hold:1000},
{t:"まとめます。@イオン結合は、プラスとマイナスが引き合う結合。@組成式は、合計を0に。@固体は、電気を通しません。",sc:"cards",o:{cap:"まとめ",z:20,it:[["イオン結合","＋と−が引き合う",RED],["組成式","＋と−の合計を0にする",BLUE],["電気","固体は× 液体・水溶液は○",GREEN]]},hold:2000}]};
})();
