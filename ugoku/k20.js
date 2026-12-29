/* 第20単元　中和滴定の器具と指示薬 */
(()=>{const {INK,RED,BLUE,GREEN,PURPLE,PINK,GRAY,GOLD,EL,mix,n,seg,bg,g,mv,text,f,tag,head,line,arrow,box,dot,ball,beaker,cross,maru}=AN,D=DRAW;
const L="#b9dcf8";
/* 器具の絵（0,0 が中心、高さ約 180） */
const T={mes:()=>`<path d="M-12 -84V-6Q-50 14 -50 50Q-50 84 -24 84H24Q50 84 50 50Q50 14 12 -6V-84Z" fill="#fff" stroke="${INK}" stroke-width="3.2"/><path d="M-10 -40V-4Q-47 15 -47 50Q-47 81 -24 81H24Q47 81 47 50Q47 15 10 -4V-40Z" fill="${L}"/>`+line("M-16 -40H16",RED,3.5),
 hol:()=>`<path d="M-5 -90V-34Q-20 -28 -20 -8V20Q-20 38 -5 46V88H5V46Q20 38 20 20V-8Q20 -28 5 -34V-90Z" fill="${L}" stroke="${INK}" stroke-width="3.2"/>`+line("M-12 -58H12",RED,3.5),
 bur:()=>box(-10,-90,20,140,L,INK,3.2,2)+[...Array(9)].map((_,i)=>line(`M-10 ${-78+i*14}H${i%2?-3:2}`,INK,2)).join("")+box(-20,52,40,12,"#e0a020",INK,2.5,4)+line("M0 64V88",INK,6),
 kon:()=>`<path d="M-20 -50V-34L-50 76Q-50 84 -42 84H42Q50 84 50 76L20 -34V-50Z" fill="#fff" stroke="${INK}" stroke-width="3.2"/><path d="M-37 40L-47 76Q-47 81 -42 81H42Q47 81 47 76L37 40Z" fill="${L}"/>`};
D.k20_tools=(t,s,o)=>bg()+head(o.cap,o.c)+[["mes","メスフラスコ","決まったこさに"],["hol","ホールピペット","正確にはかり取る"],["bur","ビュレット","少しずつ落とす"],["kon","コニカルビーカー","中和させる"]].map(([k,a,b],i)=>{const q=seg(s,i),now=s>i+.1&&s<=i+1.02;return g(q,box(8+i*117,56,113,264,now?"#fff3c4":"#fff",now?RED:INK,now?4:2.5,12)+mv(64+i*117,158,.94,T[k]())+text(64+i*117,276,a,{s:a.length>7?13:14.5})+text(64+i*117,304,b,{s:b.length>7?12.5:14,c:RED}))}).join("");
/* 共洗い */
D.k20_wash=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,o.c)+g(a,box(14,56,220,264,"#fff0f0",RED,3.5)+text(124,90,"共洗いする",{s:25,c:RED})+mv(80,184,.95,T.hol())+mv(170,184,.95,T.bur())+text(124,292,"ぬれていると、うすまる",{s:17.5}))+g(b,box(246,56,220,264,"#eef6ff",BLUE,3.5)+text(356,90,"純水でぬれたままOK",{s:20,c:BLUE})+mv(302,184,.85,T.mes())+mv(410,184,.85,T.kon())+text(356,292,"mol が変わらない",{s:19}))};
/* 滴定の装置　s0→1 滴下　1→2 色が変わる */
const app=(t,a,b,o={})=>{const lv=mix(70,150,a);let x=line("M60 316H200M84 316V46M84 96H128",GRAY,6)+box(128,40,24,170,"#fff",INK,3,2)+`<rect x="130" y="${n(lv)}" width="20" height="${n(208-lv)}" fill="${L}"/>`+[...Array(8)].map((_,i)=>line(`M128 ${56+i*18}H${i%2?134:139}`,INK,2)).join("")+box(120,212,40,10,"#e0a020",INK,2.5,4)+line("M140 222V236",INK,6);if(a>0&&a<1)x+=[0,1].map(i=>dot(140,240+((t*50+i*22)%44),4.5,"#4a95e0")).join("");
  x+=`<path d="M124 248V256L98 304Q98 311 105 311H175Q182 311 182 304L156 256V248Z" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M116 276L101 304Q101 308 105 308H175Q179 308 179 304L164 276Z" fill="${b>0?`rgba(236,120,170,${n(.15+.55*b)})`:"#eaf4fd"}"/>`;return x};
D.k20_app=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,o.c)+app(t,a,b)+tag(258,84,"ビュレット",INK,18)+tag(278,288,"コニカルビーカー",INK,18)+text(330,140,"NaOH 水溶液",{s:20,c:BLUE})+text(340,240,"塩酸＋指示薬",{s:20,c:RED})+g(b,tag(346,190,"うすい赤になったら終わり",PINK,18))};
/* 指示薬 */
D.k20_ind=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),X=p=>42+p*28.4;const row=(y,nm,p1,p2,c1,c2,l1,l2,cc)=>text(42,y-12,nm,{s:21,a:"start"})+`<rect x="${X(0)}" y="${y}" width="${n(X(p1)-X(0))}" height="46" fill="${c1}"/><rect x="${n(X(p2))}" y="${y}" width="${n(X(14)-X(p2))}" height="46" fill="${c2}"/><linearGradient id="k20${nm.length}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><rect x="${n(X(p1))}" y="${y}" width="${n(X(p2)-X(p1))}" height="46" fill="url(#k20${nm.length})"/>`+box(X(0),y,398,46,"none",INK,3,4)+text((X(0)+X(p1))/2,y+31,l1,{s:20,c:"#24232b"})+text((X(p2)+X(14))/2,y+31,l2,{s:20,c:"#24232b"})+line(`M${n(X(p1))} ${y+46}V${y+58}M${n(X(p2))} ${y+46}V${y+58}`,RED,3)+text((X(p1)+X(p2))/2,y+78,`pH ${p1.toFixed(1)}〜${p2.toFixed(1)}`,{s:18,c:RED});
  return bg()+head(o.cap,o.c)+g(a,row(94,"フェノールフタレイン",8,9.8,"#ffffff","#f29ac4","無色","赤"))+g(b,row(228,"メチルオレンジ",3.1,4.4,"#f5938c","#ffe27a","赤","黄"))};
/* 滴定曲線　k: ss / ws / sw */
const cv=k=>v=>{const u=v-1;if(k==="ss")return u<-.004?1+(-.0)+.9*Math.pow(v,6)+(v>.9?(v-.9)*14:0):u>.004?12.6-.9*Math.exp(-u*5)-(v<1.1?(1.1-v)*14:0):7;if(k==="ws")return u<-.004?2.9+1.9*Math.pow(v,.7)+(v>.9?(v-.9)*18:0):u>.004?12.6-.9*Math.exp(-u*5)-(v<1.1?(1.1-v)*12:0):8.7;return u<-.004?1+.9*Math.pow(v,6)+(v>.9?(v-.9)*12:0):u>.004?9.6-1.6*Math.exp(-u*3)-(v<1.1?(1.1-v)*14:0):5.3};
D.k20_cur=(t,s,o)=>{const a=o.st?1:seg(s,0),b=seg(s,o.st?0:1),X=v=>70+v*170,Y=p=>300-p*17.4,fn=cv(o.k);let P=[];for(let v=0;v<=2*a+.0001;v+=.01)P.push(`${n(X(v))} ${n(Y(Math.max(.9,Math.min(13,fn(v)))))}`);let x=bg()+head(o.cap,o.c);const z=(p1,p2,c,l)=>`<rect x="70" y="${n(Y(p2))}" width="350" height="${n((p2-p1)*17.4)}" fill="${c}" opacity="${o.dim===l[0]?.18:.75}"/>`+text(416,Y((p1+p2)/2)+6,l,{s:15,a:"end",c:o.dim===l[0]?"#b9b4c4":INK});x+=g(b,z(8,9.8,"#f8bdd8","フェノールフタレイン")+z(3.1,4.4,"#ffd9a0","メチルオレンジ"));
  x+=line("M70 56V300H440",INK,3)+[0,7,14].map(p=>text(60,Y(p)+6,p,{s:16,a:"end"})).join("")+text(82,66,"pH",{s:17,a:"start"})+line(`M70 ${n(Y(7))}H430`,"#d8cfbf",2,'stroke-dasharray="5 6"')+text(400,326,"加えた塩基の量",{s:16})+(P.length?line("M"+P.join("L"),RED,5):"");return x+(a>=1?dot(X(1),Y(o.k==="ss"?7:o.k==="ws"?8.7:5.3),8,"#ffd34d",RED,3)+text(X(1)-14,Y(o.k==="ss"?7:o.k==="ws"?8.7:5.3)+6,"中和点",{s:18,a:"end",c:RED}):"")};
UGOKU.k20={title:"中和滴定の、道具と色",sub:"4つの器具、指示薬、滴定曲線がわかります",sum:[["共洗い","中に入れる溶液で、器具を数回すすぐこと。"],["共洗いする","ホールピペットとビュレット（溶液を上から落とす器具）。"],["ぬれたままOK","メスフラスコとコニカルビーカー。"],["弱酸＋強塩基","フェノールフタレインを使う。"],["強酸＋弱塩基","メチルオレンジを使う。"]],lines:[
{t:"こさのわからない酸を、こさのわかっている塩基で中和して、こさを調べる実験を、[[中和滴定]]といいます。",sc:"k20_app",s:0,o:{cap:"中和滴定"}},
{t:"使う器具は、4つです。@決まったこさの溶液をつくる、[[メスフラスコ]]。@決まった体積をはかり取る、[[ホールピペット]]。",sc:"k20_tools",o:{cap:"4つの器具"}},
{t:"@少しずつ落とす、[[ビュレット]]。@中和させる容器の、[[コニカルビーカー]]です。",sc:"k20_tools",o:{cap:"4つの器具"},hold:900},
{t:"上から落とす、@ホールピペットとビュレットは、使う溶液ですすぎます。これが、[[共洗い]]です。ぬれていると、うすまってしまうからです。",sc:"k20_wash",o:{cap:"洗い方のちがい"}},
{t:"下に置く、@メスフラスコとコニカルビーカーは、純水でぬれたままで使えます。中の溶質の量が、変わらないからです。",sc:"k20_wash",o:{cap:"洗い方のちがい"},hold:900},
{t:"では、滴定です。@ビュレットから、水酸化ナトリウムを少しずつ落とします。@ふっても、うすい赤色が消えなくなったら、終わりです。",sc:"k20_app",s:0,d:2.6,o:{cap:"滴定のようす"},hold:900},
{t:"色で知らせてくれるのが、[[指示薬]]です。@フェノールフタレインは、塩基性で赤くなります。@メチルオレンジは、酸性で赤、そのあと黄色になります。",sc:"k20_ind",o:{cap:"指示薬の、色が変わるところ"},hold:900},
{t:"pHの変化をグラフにすると、@中和点の近くで、急に変わります。@強い酸と強い塩基なら、どちらの指示薬も使えます。",sc:"k20_cur",s:0,d:2.4,o:{cap:"強酸 ＋ 強塩基",k:"ss"},hold:700},
{t:"弱い酸と強い塩基では、中和点が塩基性にずれます。@だから、フェノールフタレインを使います。",sc:"k20_cur",s:0,o:{cap:"弱酸 ＋ 強塩基",k:"ws",st:1,dim:"メ"},hold:700},
{t:"強い酸と弱い塩基では、中和点が酸性にずれます。@だから、メチルオレンジを使います。",sc:"k20_cur",s:0,o:{cap:"強酸 ＋ 弱塩基",k:"sw",st:1,dim:"フ"},hold:900},
{t:"まとめます。@上から落とす器具は、共洗い。@下に置く器具は、ぬれたままでよい。@弱い酸なら、フェノールフタレイン。@弱い塩基なら、メチルオレンジです。",sc:"cards",o:{cap:"まとめ",z:19,w:150,it:[["上から落とす","共洗いする",RED],["下に置く","純水でぬれたままOK",BLUE],["弱酸＋強塩基","フェノールフタレイン",PINK],["強酸＋弱塩基","メチルオレンジ",GOLD]]},hold:2000}]};
})();
