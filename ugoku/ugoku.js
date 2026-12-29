/* 動く解説：四国めたん（VOICEVOX）の声に合わせてイラストが動き、1回押すと最後まで自動で進む。
   絵と文は ugoku/kNN.js、声は ugoku/audio/kNN_i.mp3、動く時刻は ugoku/time.js（作り方は README）。
   UGOKU[単元]={title,sub,sum:[[語句,意味]],lines:[{t,sc,o,s,hold}]}
     t：字幕。[[語句]]＝赤字、{表示|読み}＝化学式など、@＝絵の進み具合 s を1つ進める所
     sc：場面（DRAW の名前）　o：場面の設定　s：はじめの進み具合（書かなければ、同じ場面なら前の続き、ちがう場面なら0）　hold：次の文までの間（ミリ秒） */
var UGOKU=window.UGOKU||{}, DRAW=window.DRAW||{}, UGTIME=window.UGTIME||{};
var AN=(function(){
  const INK="#24232b",RED="#c92b3b",BLUE="#2563a8",GREEN="#23794a",PURPLE="#6f4fb3",PINK="#b8326a",GRAY="#6b6875",GOLD="#8a6200",ORANGE="#b85a00";
  const EL={H:"#f4f6f8",O:"#f79a95",C:"#b9bec7",N:"#9cc4f5",Cl:"#a9e2b0",Na:"#ffd08a",Mg:"#d9c8f5",S:"#ffe37a",Ca:"#cfe0c0",K:"#e3c2ee",Al:"#d5dbe2",Zn:"#c3ccd8",Cu:"#eab08a",Fe:"#c9c3bd",Ag:"#e6e9ee",F:"#c8f0d8"};
  const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,n=x=>(+x).toFixed(1),seg=(s,i)=>ease(s-i);
  const bg=c=>`<rect width="480" height="340" fill="${c||"#fffaf2"}"/>`;
  const g=(o,x)=>o<=0?"":o>=1?x:`<g opacity="${o.toFixed(2)}">${x}</g>`;
  const mv=(x,y,k,b)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${(+k||1).toFixed(3)})">${b}</g>`;
  /* 文字。化学式は f()：H2SO4、Cu^2+、10^-3 のように書く */
  const text=(x,y,s,o={})=>`<text x="${n(x)}" y="${n(y)}" text-anchor="${o.a||"middle"}" font-size="${o.s||20}" font-weight="900" fill="${o.c||INK}">${s}</text>`;
  /* tspan の dy は自分の字の大きさが基準なので、px で計算し直す */
  const f=(x,y,s,o={})=>{const z=o.s||24;let r="",d=0;const put=(tx,lv,sm)=>{const v=lv*z;r+=`<tspan dy="${n(v-d)}"${sm?` font-size="${n(z*.66)}"`:""}>${tx}</tspan>`;d=v};
    const re=/\^([−-](?:[0-9]+|n)|[0-9]*[+\-−]|[0-9]+|n)|([A-Za-z)])(\d+)|([\s\S])/g;let m,buf="";const fl=()=>{if(buf){put(buf,0);buf=""}};
    while(m=re.exec(s)){if(m[1]!=null){fl();put(m[1].replace("-","−"),-.36,1)}else if(m[2]!=null){buf+=m[2];fl();put(m[3],.2,1)}else buf+=m[4]}fl();
    return `<text x="${n(x)}" y="${n(y)}" text-anchor="${o.a||"middle"}" font-size="${z}" font-weight="900" fill="${o.c||INK}">${r}</text>`};
  const tw=(s,z)=>[...s].reduce((a,c)=>a+(/[ -~]/.test(c)?z*.62:z),0);
  const tag=(x,y,s,c=INK,z=19)=>{const w=tw(s.replace(/\^/g,""),z)+22;x=Math.max(w/2+4,Math.min(476-w/2,x));return `<rect x="${n(x-w/2)}" y="${n(y-z*.95)}" width="${n(w)}" height="${n(z*1.6)}" rx="${n(z*.8)}" fill="#fff" stroke="${c}" stroke-width="2.5"/>`+f(x,y+z*.22,s,{s:z,c})};
  const head=(s,c=INK)=>s?tag(240,26,s,c,20):"";
  const line=(d,c,w=5,x="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const arrow=(x1,y1,x2,y2,c=GRAY,w=5)=>{const a=Math.atan2(y2-y1,x2-x1),q=b=>n(x2-13*Math.cos(a+b))+" "+n(y2-13*Math.sin(a+b));return line(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}M${q(.6)}L${n(x2)} ${n(y2)}L${q(-.6)}`,c,w)};
  const box=(x,y,w,h,fill="#fff",c=INK,sw=3,r=14)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0,w))}" height="${n(Math.max(0,h))}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
  const dot=(x,y,r,fill,c="none",sw=0)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
  /* 原子・イオンの球。chg に「+」「2-」などを入れるとイオンになる */
  const ball=(x,y,r,sy,o={})=>dot(x,y,r,o.fill||EL[String(sy).replace(/[^A-Za-z]/g,"")]||"#fff",o.c||INK,2.5)+(sy?f(x,y+r*.32,sy+(o.chg?"^"+o.chg:""),{s:o.s||Math.max(11,r*.95),c:o.tc}):"");
  const elec=(x,y,r=5)=>dot(x,y,r,BLUE);
  const em=(x,y,r=11)=>dot(x,y,r,"#dcebfb",BLUE,2.5)+f(x,y+r*.42,"e^-",{s:r*1.15,c:BLUE});
  /* 電子殻の図。sh＝[2,8,1]、hot＝光らせる殻、cut＝いちばん外の電子がはなれる割合 */
  const shells=(x,y,z,sh,t=0,o={})=>{const r0=o.r0||30,dr=o.dr||17;let r="";sh.forEach((c,k)=>{const R=r0+k*dr;r+=dot(x,y,R,"none",o.hot===k?RED:"#b9b4c4",o.hot===k?4:2)});
    r+=dot(x,y,o.nr||17,"#fbd0d0",RED,2.5)+text(x,y+6,z,{s:16,c:RED});sh.forEach((c,k)=>{const R=r0+k*dr;for(let j=0;j<c;j++){const a=2*Math.PI*j/Math.max(c,1)-Math.PI/2+(o.spin===0?0:t*(.5-.1*k));r+=elec(x+R*Math.cos(a),y+R*Math.sin(a),o.er||5)}});return r};
  const beaker=(x,y,w,h,lv,col="#cfe6fb",o={})=>{const top=y+h*(1-lv);return (lv>0?`<path d="M${n(x+3)} ${n(top)}H${n(x+w-3)}V${n(y+h-9)}Q${n(x+w-3)} ${n(y+h-3)} ${n(x+w-9)} ${n(y+h-3)}H${n(x+9)}Q${n(x+3)} ${n(y+h-3)} ${n(x+3)} ${n(y+h-9)}Z" fill="${col}"/>`:"")+(o.in||"")+line(`M${n(x-5)} ${n(y)}H${n(x)}V${n(y+h-8)}Q${n(x)} ${n(y+h)} ${n(x+8)} ${n(y+h)}H${n(x+w-8)}Q${n(x+w)} ${n(y+h)} ${n(x+w)} ${n(y+h-8)}V${n(y)}H${n(x+w+5)}`,INK,3.5)};
  const flame=(x,y,k,t,c="#ff9a3c",c2="#ffe08a")=>mv(x,y,k*(1+.05*Math.sin(t*11)),`<path d="M0 0C-26 0 -26 -26 -10 -44C-10 -30 -2 -34 2 -62C22 -40 28 0 0 0Z" fill="${c}"/><path d="M0 -2C-13 -2 -12 -16 -4 -24C0 -18 4 -22 5 -32C14 -18 14 -2 0 -2Z" fill="${c2}"/>`);
  const bubbles=(x,y,w,h,t,m=8,c="#fff")=>Array.from({length:m},(_,i)=>{const p=((t*.35+i*.37)%1);return dot(x+((i*53)%100)/100*w+3*Math.sin(t*4+i),y+h*(1-p),2.5+i%3*1.4,c,"#8fb6da",1.5)}).join("");
  const burst=(x,y,r,c="#ffd34d")=>`<path d="M${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=i%2?r*.55:r;return n(x+q*Math.cos(a))+" "+n(y+q*Math.sin(a))}).join("L")}Z" fill="${c}"/>`;
  const glow=(x,y,r,t)=>dot(x,y,r,"#ffd34d").replace("/>",` opacity="${n(.4+.25*Math.sin(t*4))}"/>`);
  const cross=(x,y,r=22)=>line(`M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}`,RED,8), maru=(x,y,r=22)=>dot(x,y,r,"none",RED,7);
  /* きまった場面 */
  const cardsH=(m)=>Math.min(74,(282-(m-1)*9)/m);
  DRAW.cards=(t,s,o)=>{const m=o.it.length,h=cardsH(m),y0=52+(286-(m*h+(m-1)*9))/2;return bg()+head(o.cap,o.c)+o.it.map((r,i)=>{const [a,b,c=INK]=r,k=o.all?1:seg(s,i),y=y0+i*(h+9),now=!o.all&&s>i+.2&&s<=i+1.05&&i<m;
      const w=o.w||150,z=o.z||Math.min(23,h*.42),fit=Math.min(z,(432-w-34)/Math.max(1,tw(String(b).replace(/\^/g,""),1)));
      return g(k,mv(mix(30,0,k),0,1,box(24,y,432,h,now?"#fff3c4":"#fff",c,now?4.5:2.5,14)+f(24+w/2+4,y+h/2+z*.36,a,{s:Math.min(z,(w-10)/tw(String(a).replace(/\^/g,""),1)),c})+line(`M${24+w+8} ${n(y+10)}V${n(y+h-10)}`,"#e4dccb",2)+f(24+w+18,y+h/2+fit*.36,b,{s:fit,a:"start"})))}).join("")};
  /* 大きな式。it＝[[出る番号, x, y, 式, 大きさ, 色]…]　fr＝背景に足す絵 */
  DRAW.eq=(t,s,o)=>bg()+head(o.cap,o.c)+(o.bx||[]).map(b=>g(seg(s,b[0]),box(b[1],b[2],b[3],b[4],b[5]||"#fff3c4",b[6]||GOLD,3))).join("")+(o.ar||[]).map(a=>g(seg(s,a[0]),arrow(a[1],a[2],a[3],a[4],a[5]||GRAY,a[6]||5))).join("")+o.it.map(a=>g(a[0]<0?1:seg(s,a[0]),f(a[1],a[2],a[3],{s:a[4]||26,c:a[5],a:a[6]}))).join("");
  return {INK,RED,BLUE,GREEN,PURPLE,PINK,GRAY,GOLD,ORANGE,EL,clamp,ease,mix,n,seg,bg,g,mv,text,f,tw,tag,head,line,arrow,box,dot,ball,elec,em,shells,beaker,flame,bubbles,burst,glow,cross,maru};
})();
(function(){
  const base=(document.currentScript&&document.currentScript.src||"").replace(/ugoku\.js.*$/,"");
  const red=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  const fx=s=>s.replace(/\^([−-](?:[0-9]+|n)|[0-9]*[+\-−]|[0-9]+|n)/g,(m,a)=>`<sup>${a.replace("-","−")}</sup>`).replace(/([A-Za-z)])(\d+)/g,"$1<sub>$2</sub>");
  const show=t=>t.replace(/@/g,"").replace(/\{([^|}]+)\|[^}]*\}/g,(m,a)=>fx(a)).replace(/\[\[(.+?)\]\]/g,"<b>$1</b>");
  const say=t=>t.replace(/@/g,"").replace(/\{[^|}]+\|([^}]*)\}/g,"$1").replace(/\[\[(.+?)\]\]/g,"$1");
  const au=new Audio();au.preload="auto";let v=null,root=null,wake=null,opener=null;
  const awake=async()=>{if(!navigator.wakeLock)return;try{if(v&&!wake){const w=await navigator.wakeLock.request("screen");if(!v||wake)return w.release();wake=w;w.onrelease=()=>{if(wake===w)wake=null}}else if(!v&&wake)wake.release()}catch(e){}};
  document.addEventListener("visibilitychange",()=>{if(v&&!document.hidden)awake()});
  /* 文 i のはじめの s と、@ の時刻から、いまの s を求める */
  function starts(m){let p=null,s=0;m.lines.forEach(l=>{l.c=(l.t.match(/@/g)||[]).length;l.s0=l.s!=null?l.s:p===l.sc&&!/^(eq|cards)$/.test(p)?s:0;s=l.s0+l.c;p=l.sc})}
  const prog=(l,T,t)=>{let s=l.s0;for(let i=0;i<l.c;i++){const a=(T&&T[i]!=null?T[i]:.6+i*1.5),b=i+1<l.c&&T&&T[i+1]!=null?T[i+1]:1e9,d=Math.min(l.d||.9,Math.max(.3,b-a));s+=AN.clamp((t-a)/d)}return s};
  const paint=()=>{const l=v.m.lines[v.i],t=red()?99:v.at;return `<svg viewBox="0 0 480 340" role="img" aria-label="${(l.o&&l.o.cap||v.m.title).replace(/["<>^]/g,"")}">${DRAW[l.sc](red()?0:v.clock,prog(l,(UGTIME[v.k]||[])[v.i],t),l.o||{})}</svg>`};
  function render(){const m=v.m,N=m.lines.length,end=v.i>=N;
    root.innerHTML=`<div class="ug-in"><div class="ug-head"><h2>🎬 ${m.title}</h2><button class="ug-c" data-ug="close">とじる</button></div><div class="ug-bar"><i style="width:${Math.min(v.i,N)/N*100}%"></i></div>`+
     (end?`<h3>📋 大事な言葉のまとめ</h3><table class="ug-t"><thead><tr><th>言葉</th><th>ポイント</th></tr></thead><tbody>${m.sum.map(([a,b])=>`<tr><td>${show(a)}</td><td>${show(b)}</td></tr>`).join("")}</tbody></table><div class="ug-ctl"><button class="ug-c ug-m" data-ug="again">▶ もう一度見る</button><button class="ug-c" data-ug="close">とじて学習へ</button></div>`
      :`<div class="ug-fig">${paint()}</div><div class="ug-sub" aria-live="polite">${show(m.lines[v.i].t)}</div><div class="ug-ctl"><button class="ug-c" data-ug="prev" aria-label="前の文">⏮</button><button class="ug-c ug-m" data-ug="toggle">${v.on?"⏸ 一時停止":"▶ 再生"}</button><button class="ug-c" data-ug="next" aria-label="次の文">⏭</button><button class="ug-c" data-ug="redo">🔁 もう一度</button><button class="ug-c" data-ug="rate">速さ ${v.rate===1?"ふつう":v.rate<1?"ゆっくり":"はやい"}</button></div>`)+
     `<p class="ug-cr">音声：VOICEVOX:四国めたん</p></div>`}
  function halt(){if(!v)return;v.on=false;clearTimeout(v.tm);v.tk++;v.wait=false;au.pause();if(window.speechSynthesis)speechSynthesis.cancel()}
  function speak(){if(!v||!v.on)return;const m=v.m;if(v.i>=m.lines.length){v.on=false;render();return}
    v.at=0;render();const l=m.lines[v.i],tk=++v.tk,tx=say(l.t),dur=Math.max(1500,tx.length*150/v.rate);let ended=false;
    const ok=()=>v&&v.on&&v.tk===tk;
    const next=()=>{if(!ok()||ended)return;ended=true;v.tm=setTimeout(()=>{if(!ok())return;v.i++;speak()},l.hold||450)};
    let ng=false;const bad=()=>{if(!ok()||ng)return;ng=true;v.wait=false;v.snd=false;v.tm=setTimeout(next,dur)}; /* 音が出ないときは、文字と絵だけで進む */
    v.wait=true;v.snd=true;au.src=base+"audio/"+v.k+"_"+v.i+".mp3";au.defaultPlaybackRate=au.playbackRate=v.rate;au.onplaying=()=>{if(ok())v.wait=false};au.onended=next;au.onerror=bad;au.play().catch(e=>{if(e.name!=="AbortError")bad()})}
  function play(){halt();if(v.i>=v.m.lines.length)v.i=0;v.on=true;speak()}
  function loop(){let last=performance.now();const me=v;requestAnimationFrame(function fr(now){if(v!==me)return;requestAnimationFrame(fr);const dt=(now-last)/1000;if(dt<.03)return;last=now;
    if(!v.on||v.wait||v.i>=v.m.lines.length||red())return;const d=Math.min(dt,.2)*v.rate;v.clock+=d;v.at=v.snd&&!au.paused&&!au.ended?Math.max(v.at,au.currentTime):v.at+d;
    const b=root.querySelector(".ug-fig");if(b)b.innerHTML=paint()})}
  function open(k){const m=UGOKU[k];if(!m)return;[].forEach.call(document.querySelectorAll(".koe-play"),b=>{if(/一時停止/.test(b.textContent))b.click()});
    starts(m);let r=1;try{r=+localStorage.getItem("ug-rate")||1}catch(e){}opener=document.activeElement;
    v={k,m,i:0,at:0,clock:0,on:false,rate:r,tk:0,tm:0};root=document.createElement("div");root.className="ug";root.setAttribute("role","dialog");root.setAttribute("aria-label","動く解説 "+m.title);document.body.appendChild(root);document.body.classList.add("ug-on");
    root.addEventListener("click",e=>{const b=e.target.closest("[data-ug]");if(b)act(b.dataset.ug)});awake();play();loop();window.UGV=v}
  function close(){halt();v=null;awake();root.remove();root=null;document.body.classList.remove("ug-on");if(opener&&opener.focus)opener.focus()}
  function act(a){if(!v)return;if(a==="close")return close();
    if(a==="toggle"){if(v.on){halt();render()}else play()}
    else if(a==="again"){v.i=0;play()}else if(a==="redo")play();
    else if(a==="prev"||a==="next"){const on=v.on;halt();v.i=Math.max(0,Math.min(v.m.lines.length-1,v.i+(a==="next"?1:-1)));v.at=on?0:99;if(on)play();else render()}
    else if(a==="rate"){v.rate=v.rate===1?1.25:v.rate>1?.8:1;try{localStorage.setItem("ug-rate",v.rate)}catch(e){}const on=v.on;if(on)play();else render()}
    const b=root&&root.querySelector('[data-ug="'+a+'"]');if(b)b.focus({preventScroll:true})}
  document.addEventListener("keydown",e=>{if(v&&e.key==="Escape")close()});
  function init(){[].forEach.call(document.querySelectorAll(".ugoku[data-u]"),b=>{const m=UGOKU[b.dataset.u];if(!m||b.dataset.ok)return;b.dataset.ok=1;b.classList.add("ug-wrap");
    b.innerHTML=`<button class="ug-btn" type="button"><i>▶</i><span><small>動く解説（音が出ます・自動で進みます）</small><b>${m.title}</b><small>${m.sub}</small></span></button>`;b.firstChild.onclick=()=>open(b.dataset.u)})}
  window.UGX={say,starts,prog,open};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
