const $=id=>document.getElementById(id),all=Object.fromEntries(SHOP.items.map(i=>[i[0],i]));
let q={};try{const s=JSON.parse(localStorage.getItem("sp-cart2"))||{};for(const k in s)if(all[k]&&s[k]>0)q[k]=s[k]}catch(e){}
const addBtn=(id,name)=>`<button class="add" type="button" data-add="${id}" aria-label="Add ${name}">+</button>`;
for(const [id,n,p,d,pic,g] of SHOP.items){
const R={plate:"r-saag",roti:"r-roti",combo:"r-meal",lassi:"r-lassi"}[id],src=R?`images/${R}.webp`:g==="main"?`images/${pic}.webp`:`images/items/${id}.webp`;
$(g).insertAdjacentHTML("beforeend",`<article class="item card"><img src="${src}" alt="${n}" loading="lazy"><h4>${n}</h4><p>${d}</p><div><b>PKR ${p}</b>${addBtn(id,n)}</div></article>`)}
document.querySelectorAll("[data-name]").forEach(e=>e.textContent=SHOP.name);
const wa=t=>`https://wa.me/${SHOP.wa}?text=${encodeURIComponent(t)}`;
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa||"Hello Saag Point, I would like to order.");a.target="_blank";a.rel="noopener"});
const total=()=>Object.keys(q).reduce((s,k)=>s+all[k][2]*q[k],0);
function draw(){document.querySelector(".cartf").hidden=!total();$("n").textContent=Object.values(q).reduce((a,b)=>a+b,0);
$("cart").innerHTML=total()?Object.keys(q).map(k=>`<div><span>${all[k][1]} × ${q[k]}</span><span><button class="add" type="button" data-del="${k}" aria-label="Remove one ${all[k][1]}">−</button>${addBtn(k,all[k][1])}</span></div>`).join("")+`<div><b>Total</b><b>PKR ${total()}</b></div>`:"<p>Your order is empty. Add something from the menu.</p>";
try{localStorage.setItem("sp-cart2",JSON.stringify(q))}catch(e){}}
let timer;function toast(m){$("toast").textContent=m;$("toast").classList.add("on");clearTimeout(timer);timer=setTimeout(()=>$("toast").classList.remove("on"),1600)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
if(d.add){q[d.add]=(q[d.add]||0)+1;draw();if(!b.closest("#sheet"))toast("Added to your order")}
if(d.del){if(!--q[d.del])delete q[d.del];draw()}
if(b.classList.contains("open"))$("sheet").showModal();
if(b.id==="x")$("sheet").close();
if(d.copy)(navigator.clipboard?navigator.clipboard.writeText(d.copy):Promise.reject()).then(()=>toast("Number copied"),()=>toast("Number: "+d.copy))});
$("send").onclick=()=>{const n=$("nm").value.trim(),a=$("ad").value.trim(),p=$("ph").value.trim();
if(!total()||!n||!p||!a){$("err").textContent="Add an item, then enter your name, phone number and address.";return}
$("err").textContent="";open(wa(`Order:\n${Object.keys(q).map(k=>all[k][1]+" x"+q[k]).join("\n")}\nTotal: PKR ${total()}\nName: ${n}\nPhone: ${p}\nAddress: ${a}`),"_blank")};
draw();
document.querySelectorAll(".zoom").forEach(b=>b.onclick=()=>{const i=b.firstElementChild,z=$("big").firstElementChild;z.src=i.src;z.alt=i.alt;$("big").showModal()});
$("big").onclick=()=>$("big").close();

const links=[...document.querySelectorAll("nav a")];
document.body.classList.add("athome");
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.body.classList.toggle("athome",e.target.id==="home");if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>spy.observe(s));
