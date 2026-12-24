const $=i=>document.getElementById(i),all=[...SHOP.main,...SHOP.extra];
let q={};try{q=JSON.parse(localStorage.getItem("sp-cart"))||{}}catch(e){}
$("list").innerHTML=SHOP.main.map(([n,p,m],i)=>`<article class="item"><img src="images/${m}.webp" alt="${n}"><h3>${n}</h3><div><b>Rs ${p}</b><button class="add" data-add="${i}" aria-label="${n} add karein">+</button></div></article>`).join("");
$("extra").innerHTML=SHOP.extra.map(([n,p],i)=>`<div><span>${n}</span><b>Rs ${p}</b><button class="add" data-add="${i+SHOP.main.length}" aria-label="${n} add karein">+</button></div>`).join("");
const wa=t=>`https://wa.me/${SHOP.wa}?text=${encodeURIComponent(t)}`;
document.querySelectorAll(".wa").forEach(a=>{a.href=wa("Assalam o Alaikum Saag Point! Order karna hai.");a.target="_blank"});
const tot=()=>Object.keys(q).reduce((s,i)=>s+all[i][1]*q[i],0);
function draw(){$("n").textContent=Object.values(q).reduce((a,b)=>a+b,0);
$("cart").innerHTML=Object.keys(q).map(i=>`<div><span>${all[i][0]} × ${q[i]}</span><span><button class="add" data-del="${i}">−</button> <button class="add" data-add="${i}">+</button></span></div>`).join("")+`<div><b>Total</b><b>Rs ${tot()}</b></div>`;
try{localStorage.setItem("sp-cart",JSON.stringify(q))}catch(e){}}
document.addEventListener("click",e=>{const t=e.target,d=t.dataset;
if(d.add){q[d.add]=(q[d.add]||0)+1;draw()}
if(d.del){if(!--q[d.del])delete q[d.del];draw()}
if(t.closest("#open"))$("sheet").showModal();
if(t.id=="x")$("sheet").close();
if(t.matches(".gal img")){$("zoom").firstChild.src=t.src;$("zoom").showModal()}
if(t.closest("#zoom"))$("zoom").close()});
$("send").onclick=()=>{const n=$("nm").value.trim(),a=$("ad").value.trim();
if(!tot()||!n||!a){$("err").textContent="Item chunein, phir naam aur address likhein.";return}
$("err").textContent="";open(wa(`Order:\n${Object.keys(q).map(i=>all[i][0]+" x"+q[i]).join("\n")}\nTotal: Rs ${tot()}\nNaam: ${n}\nAddress: ${a}`),"_blank")};
draw();

function theme(t){document.documentElement.dataset.theme=t;document.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));try{localStorage.setItem("sp-theme",t)}catch(e){}}
document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>theme(b.dataset.t));theme(document.documentElement.dataset.theme);
