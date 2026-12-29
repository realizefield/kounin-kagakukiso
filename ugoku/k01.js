/* 第1単元　純物質・混合物と分離 */
(()=>{const {INK,RED,BLUE,GREEN,PURPLE,GRAY,GOLD,mix,n,seg,bg,g,mv,text,f,tag,head,line,arrow,box,dot,beaker,flame,bubbles}=AN,D=DRAW;
/* 粒で見る　s0→1 拡大図が出る　o.salt */
D.k01_mix=(t,s,o)=>{const k=seg(s,0);let x=bg()+head(o.cap,o.c)+beaker(36,150,120,140,.75,"#cfe6fb")+text(96,318,o.nm,{s:20});
  x+=g(k,line("M150 210L214 120M150 240L214 290","#d9cdb8",3)+dot(335,196,124,"#eaf4fe",BLUE,4)+Array.from({length:23},(_,i)=>{const r=[0,46,92][i<1?0:i<8?1:2],m=i<1?1:i<8?7:15,a=(i<1?0:i<8?i-1:i-8)*2*Math.PI/m+.12*Math.sin(t*.9+i),X=335+r*Math.cos(a)+3*Math.sin(t*3+i*2),Y=196+r*Math.sin(a)+3*Math.cos(t*2.6+i),q=o.salt&&i%3===1;return q?dot(X,Y,14,"#ffb27a",INK,2.5):dot(X,Y,14,"#8fc1f2",INK,2.5)}).join(""));
  if(k>.6)x+=tag(160,70,"水の粒",BLUE,18)+(o.salt?tag(60,100,"食塩の粒","#b85a00",18):"");return x};
/* ろ過　s0→1 流れる　1→2 砂が残る */
D.k01_roka=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),lv=.12+.5*a;let x=bg()+head(o.cap,o.c);
  x+=beaker(180,212,120,112,lv,o.salt?"#dfeaf8":"#cfe6fb",{in:o.salt?[0,1,2,3,4].map(i=>dot(198+i*21,304-(i%2)*18,6,"#ffb27a",INK,1.5)).join(""):""});
  x+=`<path d="M150 84H330L252 180H228Z" fill="#fff" stroke="${INK}" stroke-width="3.5"/><path d="M168 90H312L246 172H234Z" fill="${o.salt?"#dfeaf8":"#e8d8bd"}" opacity="${n(1-.55*a)}"/><path d="M160 86H320L244 176H236Z" fill="none" stroke="#b9a98a" stroke-width="3" stroke-dasharray="5 5"/>`;
  x+=line("M234 180V214H246V180",INK,3);if(a>0&&a<1)x+=[0,1,2].map(i=>dot(240,196+((t*60+i*20)%60),5,o.salt&&i===1?"#ffb27a":"#5aa3e8")).join("");
  if(!o.salt)x+=[...Array(11)].map((_,i)=>dot(mix(180+i*12,214+(i%6)*10,b),mix(104+(i*17)%40,160-Math.floor(i/6)*10-(i%2)*3,b),6,"#a5763f",INK,1.5)).join("");
  x+=tag(394,108,"ろ紙",GRAY)+line("M366 108L322 112",GRAY,3);if(b>.5&&!o.salt)x+=tag(86,150,"砂が残る","#8a5a20")+line("M132 154L214 160","#8a5a20",3);
  return x+tag(382,280,o.salt?"食塩も通る":"水は通る",o.salt?RED:BLUE)};
/* 蒸留　s0→1 水蒸気　1→2 冷えて水に　2→3 たまる　o.cool：冷却水 */
D.k01_joryu=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2);let x=bg()+head(o.cap,o.c);
  x+=flame(84,306,.75,t)+line("M50 308H120",INK,4)+dot(84,204,46,"#fff",INK,3.5)+`<path d="M40 212A46 46 0 0 0 128 212Z" fill="#cfe0f8"/>`+[0,1,2,3].map(i=>dot(62+i*15,232-(i%2)*9,5,"#ffb27a",INK,1.5)).join("")+bubbles(56,212,56,28,t,6)+line("M70 160V92H98V160",INK,3.5)+line("M98 112L380 196",INK,11)+line("M98 112L380 196","#fff",5);
  x+=`<g transform="translate(150 128) rotate(16.6)"><rect x="0" y="-20" width="180" height="40" rx="9" fill="#d5ecfb" stroke="${BLUE}" stroke-width="3"/>${line("M0 0H180",INK,11)+line("M0 0H180","#fff",5)}</g>`;
  x+=beaker(362,206,82,100,.1+.45*c,"#cfe6fb");
  const st=i=>{const p=(t*.22+i/7)%1;return p<.28?[84+6*Math.sin(i*2+t),180-p/.28*66]:[mix(98,376,(p-.28)/.72),mix(112,195,(p-.28)/.72)]};
  for(let i=0;i<7;i++){const [X,Y]=st(i),cold=X>200;if(a>0&&(!cold||b>0))x+=g(cold?b:a,dot(X,Y,cold?4.5:7,cold?"#4a95e0":"#bfe0fb",BLUE,1.5))}
  if(c>0)x+=dot(380,204+((t*70)%60),5,"#4a95e0");
  x+=g(o.cool?0:a,tag(170,82,"水だけが、水蒸気に",BLUE,18))+g(b*(o.cool?0:1),tag(300,232,"冷えて水に",BLUE,18))+(o.cool?arrow(312,250,312,200,BLUE,6)+tag(312,268,"入れる（下）",BLUE,18)+arrow(178,112,178,78,"#5aa3e8",6)+tag(196,64,"出す（上）",BLUE,18):g(c,tag(402,326,"水",BLUE,18)));
  return x};
UGOKU.k01={title:"まざったものを、分ける",sub:"ろ過と蒸留のしくみがわかります",sum:[["純物質","1種類の物質だけのもの。"],["混合物","2種類以上の物質がまざったもの。"],["ろ過","溶けていない固体を、ろ紙で分ける。"],["蒸留","沸点のちがいを使う。蒸気にして、冷やす。"],["抽出","溶けやすさのちがいを使い、溶かし出す。"],["再結晶","温度による溶解度のちがいを使う。"]],lines:[
{t:"食塩水を、粒で見てみましょう。@水の粒と、食塩の粒が、まざっています。",sc:"k01_mix",o:{cap:"食塩水を、粒で見ると",nm:"食塩水",salt:1}},
{t:"このように、2種類以上の物質がまざったものを、[[混合物]]といいます。",sc:"k01_mix",o:{cap:"2種類以上 ＝ 混合物",nm:"食塩水",salt:1,c:RED},hold:800},
{t:"水だけなら、粒は1種類です。これが、[[純物質]]です。",sc:"k01_mix",o:{cap:"1種類だけ ＝ 純物質",nm:"水",c:BLUE},hold:800},
{t:"どろ水は、[[ろ過]]で分けます。@水は、ろ紙を通ります。@溶けていない砂は、ろ紙に残ります。",sc:"k01_roka",o:{cap:"ろ過：どろ水を分ける"},hold:800},
{t:"でも、食塩水は、ろ過では分けられません。@食塩の粒はとても小さくて、ろ紙を通ってしまうからです。",sc:"k01_roka",s:0,o:{cap:"食塩水は、ろ過では分けられない",salt:1,c:RED},hold:800},
{t:"そこで、[[蒸留]]を使います。食塩水を加熱すると、@水だけが、水蒸気になります。",sc:"k01_joryu",o:{cap:"蒸留：蒸気にして、冷やす"}},
{t:"水蒸気を冷やすと、@また水にもどります。@これで、水だけを取り出せます。",sc:"k01_joryu",o:{cap:"蒸留：蒸気にして、冷やす"},hold:800},
{t:"冷却水は、下から入れて、上から出します。冷却器の中を、水で満たすためです。",sc:"k01_joryu",o:{cap:"冷却水は、下から上へ",cool:1,c:RED},hold:900},
{t:"まとめます。@溶けていない固体は、ろ過。@沸点のちがいは、蒸留。@溶けやすさのちがいは、[[抽出]]。@温度による溶解度のちがいは、[[再結晶]]です。",sc:"cards",o:{cap:"何のちがいで分ける？",it:[["ろ過","溶けていない固体",GREEN],["蒸留","沸点のちがい",RED],["抽出","溶けやすさのちがい",PURPLE],["再結晶","温度による溶解度のちがい",BLUE]]},hold:2000}]};
})();
