/* 第10単元　金属結合と結晶のくらべ方 */
(()=>{const {INK,RED,BLUE,GREEN,PURPLE,GRAY,GOLD,EL,mix,n,seg,bg,g,mv,text,f,tag,head,line,arrow,box,dot,ball,elec,burst,flame}=AN,D=DRAW;
const bounce=v=>{v=((v%2)+2)%2;return v>1?2-v:v};
const metal=(x0,y0,c,r,q,t,o={})=>{let z="";for(let i=0;i<r;i++)for(let j=0;j<c;j++){const X=x0+j*q+(o.sh&&i<o.half?o.sh:0),Y=y0+i*q;z+=dot(X,Y,q*.4,"#ffe1a8",INK,2.5)+text(X,Y+q*.14,"+",{s:q*.44,c:RED})}const W=(c-1)*q,H=(r-1)*q;for(let i=0;i<(o.e??12);i++){const X=o.flow?x0+W-(((t*70+i*47)%(W+q))-q/2):x0-q*.4+(W+q*.8)*bounce(t*.12+i*.37),Y=o.flow?y0-q*.5+((i*31)%100)/100*(H+q):y0-q*.4+(H+q*.8)*bounce(t*.16+i*.53);z+=dot(X,Y,6,BLUE)}return z};
D.k10_sea=(t,s,o)=>{const a=seg(s,0);return bg()+head(o.cap,o.c)+box(48,58,384,206,"#fffdf4","#d9cdb8",3)+metal(94,94,6,3,58,t,{e:a>.5?14:0})+g(a,dot(120,302,7,BLUE)+text(136,309,"＝ 自由電子",{s:21,a:"start",c:BLUE}))+dot(300,302,14,"#ffe1a8",INK,2.5)+text(300,308,"+",{s:16,c:RED})+text(322,309,"＝ 金属原子",{s:19,a:"start"})};
D.k10_flow=(t,s,o)=>{const a=seg(s,0);return bg()+head(o.cap,o.c)+box(70,70,340,150,"#fffdf4",INK,3)+metal(112,113,5,2,64,t,{e:14,flow:a>.3})+line("M70 145H28V284H210M410 145H452V284H262",GRAY,5)+line("M210 258V310",INK,5)+line("M262 270V298",INK,9)+text(196,322,"＋",{s:22,c:RED})+text(282,322,"−",{s:26,c:BLUE})+g(a,tag(240,244,"自由電子が動く ＝ 電気が流れる",BLUE,18))};
D.k10_hit=(t,s,o)=>{const a=seg(s,0);return bg()+head(o.cap,o.c)+metal(140,110,5,4,52,t,{e:12,sh:52*a,half:2})+mv(mix(56,78,a),mix(74,130,a),1,`<g transform="rotate(${n(mix(-50,-6,a))})"><rect x="-52" y="-7" width="56" height="14" fill="#c98d52" stroke="${INK}" stroke-width="3"/><rect x="0" y="-26" width="28" height="52" rx="5" fill="#9aa1ad" stroke="${INK}" stroke-width="3"/></g>`)+g(a,tag(240,320,"ずれても、つながったまま",RED,21))};
D.k10_gold=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,o.c)+g(a,box(22,64,212,250,"#fff",GOLD,3)+`<path d="M${n(128-mix(26,88,a))} ${n(mix(120,166,a))}h${n(2*mix(26,88,a))}v${n(mix(60,9,a))}h-${n(2*mix(26,88,a))}Z" fill="#f2c33a" stroke="${INK}" stroke-width="3"/>`+text(128,240,"展性",{s:32,c:RED})+text(128,280,"うすく広がる",{s:21}))+g(b,box(246,64,212,250,"#fff",GOLD,3)+box(258,140,44,60,"#f2c33a",INK,3,8)+line(`M302 170H${n(mix(302,446,b))}`,"#d9a81f",6)+text(352,240,"延性",{s:32,c:RED})+text(352,280,"細長くのびる",{s:21}))};
D.k10_four=(t,s,o)=>{const N=[["イオン結晶","塩化ナトリウム",RED,"かたいが、もろい"],["分子結晶","ドライアイス",BLUE,"やわらかい、とけやすい"],["共有結合の結晶","ダイヤモンド",PURPLE,"とてもかたい"],["金属結晶","銅・鉄",GOLD,"電気を通す、のびる"]];const Pic=[
  ()=>[0,1,2].map(i=>[0,1,2].map(j=>{const p=(i+j)%2;return dot(-26+j*26,-26+i*26,p?14:11,p?EL.Cl:EL.Na,INK,2)}).join("")).join(""),
  ()=>[[-22,-20,30],[22,-14,-30],[-14,22,-30],[26,26,30]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})">${dot(-10,0,7,EL.O,INK,1.8)+dot(10,0,7,EL.O,INK,1.8)+dot(0,0,8,EL.C,INK,1.8)}</g>`).join(""),
  ()=>{const P=[[0,-36],[-32,-12],[32,-12],[0,-4],[-20,26],[22,26]];return [[0,3],[1,3],[2,3],[1,4],[2,5],[3,4],[3,5]].map(([a,b])=>line(`M${P[a]}L${P[b]}`,INK,3.5)).join("")+P.map(p=>dot(p[0],p[1],8,"#8d939f",INK,2)).join("")},
  ()=>[0,1,2].map(i=>[0,1,2].map(j=>dot(-26+j*26,-26+i*26,11,"#ffe1a8",INK,2)).join("")).join("")+[0,1,2,3,4].map(i=>dot(-38+76*bounce(t*.3+i*.4),-38+76*bounce(t*.26+i*.7),4.5,BLUE)).join("")];
  return bg()+head(o.cap,o.c)+N.map(([a,b,c,d],i)=>{const k=seg(s,i),X=14+(i%2)*230,Y=54+Math.floor(i/2)*142;return g(k,box(X,Y,222,134,"#fff",c,3)+mv(X+50,Y+56,.95,Pic[i]())+text(X+156,Y+36,a,{s:a.length>5?16:20,c})+text(X+156,Y+68,b,{s:b.length>6?15:18})+text(X+111,Y+122,d,{s:18}))}).join("")};
UGOKU.k10={title:"金属は、なぜ電気を通すの？",sub:"自由電子と、4種類の結晶がわかります",sum:[["自由電子","金属の中を、自由に動き回る電子。"],["金属結合","自由電子を、みんなで共有する結合。"],["展性・延性","うすく広がる性質と、細長くのびる性質。"],["合金","2種類以上の金属をまぜたもの。黄銅、青銅、ステンレス鋼など。"]],lines:[
{t:"金属の中を見てみましょう。金属の原子が、きれいにならんでいます。",sc:"k10_sea",s:0,o:{cap:"金属の中"}},
{t:"@外側の電子は、原子からはなれて、自由に動き回っています。これが、[[自由電子]]です。",sc:"k10_sea",o:{cap:"自由電子が、動き回る"},hold:500},
{t:"自由電子を、みんなでいっしょに使う結合を、[[金属結合]]といいます。",sc:"k10_sea",o:{cap:"自由電子による結合 ＝ 金属結合",c:RED},hold:800},
{t:"電池をつなぐと、@自由電子が動いて、電気が流れます。熱をよく伝えるのも、自由電子のはたらきです。",sc:"k10_flow",o:{cap:"電気をよく通す"},hold:800},
{t:"では、たたいてみます。@原子の列がずれても、自由電子がつないでいるので、割れません。",sc:"k10_hit",o:{cap:"たたいても、割れない"},hold:800},
{t:"だから、金属は、@うすく広がります。これが[[展性]]。@細長くのびるのが、[[延性]]です。",sc:"k10_gold",d:1.6,o:{cap:"展性と延性"},hold:900},
{t:"2種類以上の金属をまぜたものは、[[合金]]です。@黄銅、@青銅、@ステンレス鋼などが、あります。",sc:"cards",o:{cap:"合金の例",z:20,it:[["黄銅","銅＋亜鉛　（5円玉）",GOLD],["青銅","銅＋スズ　（銅像）",GREEN],["ステンレス鋼","鉄＋クロムなど（さびにくい）",BLUE]]},hold:900},
{t:"結晶は、4種類あります。@[[イオン結晶]]は、かたいが、もろい。@[[分子結晶]]は、やわらかくて、とけやすい。",sc:"k10_four",o:{cap:"4種類の結晶"}},
{t:"@[[共有結合の結晶]]は、とてもかたい。@[[金属結晶]]は、電気を通して、よくのびます。",sc:"k10_four",o:{cap:"4種類の結晶"},hold:1000},
{t:"まとめます。@金属の性質は、自由電子で決まります。@電気や熱を伝え、@広がったり、のびたりします。",sc:"cards",o:{cap:"まとめ",w:120,it:[["自由電子","金属の中を動き回る",BLUE],["電気と熱","よく伝える",RED],["展性・延性","広がる・のびる",GOLD]]},hold:2000}]};
})();
