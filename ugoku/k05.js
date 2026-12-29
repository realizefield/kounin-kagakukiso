/* 第5単元　原子の構造と電子配置 */
(()=>{const {INK,RED,BLUE,GREEN,PURPLE,GRAY,GOLD,mix,n,seg,bg,g,mv,text,f,tag,head,line,arrow,box,dot,ball,elec,shells}=AN,D=DRAW;
/* 原子核の粒　p 陽子 q 中性子 */
const nuc=(x,y,p,q,r=13,big=1)=>{let a=[],m=p+q;for(let i=0;i<m;i++){const R=m<=1?0:r*1.05*Math.sqrt(i+.5)*big,th=i*2.4;a.push([x+R*Math.cos(th),y+R*Math.sin(th)])}let u=0;return a.map((c,i)=>{const isP=Math.floor((i+1)*p/m)>Math.floor(i*p/m);return dot(c[0],c[1],r,isP?"#f79a95":"#d3d6dd",INK,2)+(isP?text(c[0],c[1]+r*.38,"+",{s:r*1.2}):"")}).join("")};
/* ヘリウム　s0→1 原子核　1→2 陽子と中性子　2→3 電子 */
D.k05_he=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2);let x=bg()+head(o.cap,o.c)+dot(170,190,116,"#fbfdff","#b9b4c4",2.5);x+=g(a,nuc(170,190,2,2,19));for(let i=0;i<2;i++){const th=t*1.1+i*Math.PI;x+=g(c,dot(170+116*Math.cos(th),190+116*Math.sin(th),12,"#dcebfb",BLUE,3)+text(170+116*Math.cos(th),197+116*Math.sin(th),"−",{s:18,c:BLUE}))}
  return x+g(a,tag(390,82,"原子核",INK,20)+line("M348 86L208 166",INK,2.5))+g(b,dot(328,140,14,"#f79a95",INK,2)+text(328,146,"+",{s:18})+text(352,147,"陽子（＋）",{s:21,a:"start",c:RED})+dot(328,186,14,"#d3d6dd",INK,2)+text(352,193,"中性子",{s:21,a:"start"}))+g(c,dot(328,232,12,"#dcebfb",BLUE,3)+text(328,238,"−",{s:18,c:BLUE})+text(352,239,"電子（−）",{s:21,a:"start",c:BLUE}))+(o.eq?box(302,262,170,50,"#fff3c4",GOLD,3)+text(387,294,"陽子＝電子の数",{s:20}):"")};
/* 表記　s0→1 質量数 1→2 原子番号 2→3 計算 */
D.k05_sym=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2);return bg()+head(o.cap,o.c)+text(166,196,o.e||"Na",{s:104})+text(58,136,o.A,{s:42,c:RED})+text(58,216,o.Z,{s:42,c:BLUE})+g(a,box(248,70,214,72,"#fff0f0",RED,3)+text(355,99,"質量数",{s:22,c:RED})+text(355,129,"陽子＋中性子の数",{s:20})+(line("M246 108L96 118",RED,2.5)))+g(b,box(248,158,214,72,"#eef6ff",BLUE,3)+text(355,187,"原子番号",{s:22,c:BLUE})+text(355,217,"陽子の数",{s:20})+line("M246 204L96 212",BLUE,2.5))+g(c,box(40,254,400,58,"#fff3c4",GOLD,3)+text(240,292,`中性子の数 ＝ ${o.A} − ${o.Z} ＝ ${o.A-o.Z}`,{s:25}))};
D.k05_iso=(t,s,o)=>{const a=seg(s,0);return bg()+head(o.cap,o.c)+[[126,"水素1",0],[354,"水素2（重水素）",1]].map(([x,l,q],i)=>{const th=t*1.2+i;return g(i?a:1,dot(x,168,82,"#fff","#b9b4c4",2.5)+nuc(x,168,1,q,24)+dot(x+82*Math.cos(th),168+82*Math.sin(th),10,"#dcebfb",BLUE,3)+text(x,284,l,{s:21})+text(x,312,q?"陽子1・中性子1":"陽子1・中性子0",{s:18,c:q?RED:INK}))}).join("")};
/* 電子配置　o.sh 最終形、s で電子が入る */
D.k05_fill=(t,s,o)=>{const T=o.sh.reduce((a,b)=>a+b,0),full=o.all?1:0;let left=Math.round(o.n?o.n(s):T*seg(s,0));const sh=o.sh.map(c=>{const v=Math.min(c,Math.max(0,left));left-=c;return v});let x=bg()+head(o.cap,o.c)+shells(160,192,o.z+"+",sh,t,{r0:44,dr:33,nr:24,er:8,hot:o.hot});
  ["K殻","L殻","M殻"].forEach((l,i)=>{const y=86+i*62,on=i<o.sh.length;x+=on?box(312,y,154,52,o.hot===i?"#fff3c4":"#fff",o.hot===i?RED:INK,o.hot===i?4:2.5,12)+text(334,y+35,l,{s:22,a:"start"})+text(446,y+36,o.max?["2","8","18"][i]+"個":sh[i]+"個",{s:22,a:"end",c:BLUE}):""});return x+(o.max?text(389,72,"入れる数",{s:18,c:GRAY}):text(389,72,o.nm,{s:20}))+(o.tag?tag(389,296,o.tag,RED,20):"")};
UGOKU.k05={title:"原子の中を、のぞいてみよう",sub:"陽子・中性子・電子と、電子配置がわかります",sum:[["原子番号","陽子の数。電子の数とも同じ。"],["質量数","陽子の数 ＋ 中性子の数。"],["同位体","陽子の数が同じで、中性子の数がちがう原子。"],["電子配置","K殻2個、L殻8個、M殻18個まで。内側から入る。"],["価電子","いちばん外の殻の電子（貴ガスは0個とする）。"]],lines:[
{t:"ヘリウムの原子を、大きくしてみます。@まん中にあるのが、[[原子核]]です。",sc:"k05_he",o:{cap:"ヘリウム原子"}},
{t:"原子核の中には、@プラスの電気をもつ[[陽子]]と、電気をもたない[[中性子]]があります。",sc:"k05_he",o:{cap:"ヘリウム原子"}},
{t:"そのまわりに、@マイナスの電気をもつ[[電子]]があります。",sc:"k05_he",o:{cap:"ヘリウム原子"},hold:600},
{t:"陽子と電子は、数が同じです。だから、原子全体では、電気がうち消し合います。",sc:"k05_he",o:{cap:"陽子の数 ＝ 電子の数",c:RED,eq:1},hold:800},
{t:"原子は、このように書きます。左上は、@[[質量数]]。左下は、@[[原子番号]]です。",sc:"k05_sym",o:{cap:"ナトリウム原子の表し方",A:23,Z:11},hold:600},
{t:"中性子の数は、引き算で出せます。@{23|にじゅうさん}引く11で、12個です。",sc:"k05_sym",o:{cap:"中性子の数 ＝ 質量数 − 原子番号",A:23,Z:11,c:RED},hold:1000},
{t:"同じ水素でも、@中性子の数がちがう原子があります。これを、[[同位体]]といいます。",sc:"k05_iso",o:{cap:"同位体：中性子の数がちがう"},hold:900},
{t:"電子は、[[電子殻]]という部屋に入っています。内側から、{K殻|ケイかく}、{L殻|エルかく}、{M殻|エムかく}です。",sc:"k05_fill",s:0,o:{cap:"電子殻に入れる数",sh:[2,8,1],z:11,max:1},hold:300},
{t:"入れる数は、{K殻|ケイかく}が2個、{L殻|エルかく}が8個、{M殻|エムかく}が18個までです。",sc:"k05_fill",s:0,o:{cap:"電子殻に入れる数",sh:[2,8,1],z:11,max:1},hold:700},
{t:"では、電子が11個のナトリウムです。@内側から順に、2個、8個、1個と入ります。",sc:"k05_fill",s:0,d:3.4,o:{cap:"内側から、順に入る",sh:[2,8,1],z:11,nm:"ナトリウム"},hold:700},
{t:"いちばん外の電子を、[[価電子]]といいます。ナトリウムの価電子は、1個です。原子の性質を決める、大事な電子です。",sc:"k05_fill",s:1,o:{cap:"いちばん外の電子 ＝ 価電子",sh:[2,8,1],z:11,nm:"ナトリウム",hot:2,c:RED,tag:"価電子1個"},hold:900},
{t:"まとめます。@原子番号は、陽子の数。@質量数は、陽子と中性子の数の合計。@電子は、2個、8個、18個まで、内側から入ります。",sc:"cards",o:{cap:"まとめ",w:120,it:[["原子番号","陽子の数（＝電子の数）",BLUE],["質量数","陽子＋中性子の数",RED],["電子","K 2個・L 8個・M 18個まで",GREEN]]},hold:2000}]};
})();
