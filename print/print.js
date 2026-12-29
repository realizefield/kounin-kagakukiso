const $=s=>document.querySelector(s),T=$("#text"),Q=$("#test"),cv=$("#cv"),an=$("#an"),ab=$("#ab"),no=$("#no");
function pr(t,q){T.dataset.p=t?"y":"n";Q.dataset.p=q?"y":"n";cv.hidden=!no.checked;window.print()}
addEventListener("beforeprint",()=>{cv.hidden=!no.checked});addEventListener("afterprint",()=>{T.dataset.p=Q.dataset.p="y";cv.hidden=false});
$("#p2").onclick=()=>pr(1,1);$("#pt").onclick=()=>pr(1,0);$("#pq").onclick=()=>pr(0,1);
ab.onclick=()=>{an.hidden=!an.hidden;ab.textContent=an.hidden?"答えを見る":"答えをかくす";ab.setAttribute("aria-expanded",!an.hidden)};
document.querySelectorAll(".bg").forEach(b=>b.onclick=()=>{const on=b.closest(".sheet").classList.toggle("big");b.textContent=on?"もとの大きさにもどす":"字を大きくして見る"});