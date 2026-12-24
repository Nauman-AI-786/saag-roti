const cfg=window.SAAG_POINT;
const menu=[
 {id:1,name:"2 Makki Roti + Saag + Makhan + Achar (Makhan wala)",price:600,icon:"combo",image:"assets/saag-roti-hero.webp",desc:"Full Punjabi plate"},
 {id:2,name:"2 Makki Roti + Saag + Makhan Pera + Achar",price:450,icon:"combo",image:"assets/family-combo.webp",desc:"Classic saag combo"},
 {id:3,name:"Saag Plate + Makhan Pera + Achar",price:300,icon:"saag",image:"assets/sarson-ka-saag.webp",desc:"Rich, slow-cooked saag"},
 {id:4,name:"Makki Roti (Makhan wali)",price:150,icon:"roti",image:"assets/makki-ki-roti.webp",desc:"Warm with butter"},
 {id:5,name:"Makki Roti",price:100,icon:"roti",desc:"Fresh from the tawa"},
 {id:6,name:"Lassi",price:200,icon:"lassi",image:"assets/lassi.webp",desc:"Cool & refreshing"},
 {id:7,name:"Lemon Soda",price:120,icon:"drink",desc:"Fresh fizzy lemon"},
 {id:8,name:"Apple Shake",price:250,icon:"drink",desc:"Creamy apple shake"},
 {id:9,name:"Banana Shake",price:250,icon:"drink",desc:"Classic banana shake"},
 {id:10,name:"Mango Shake",price:250,icon:"drink",desc:"Mango goodness"},
 {id:11,name:"Strawberry Shake",price:300,icon:"drink",desc:"Sweet strawberry shake"},
 {id:12,name:"Cream Chaat",price:270,icon:"chaat",desc:"Sweet & creamy"},
 {id:13,name:"Chana Chaat",price:200,icon:"chaat",desc:"Tangy chickpea chaat"},
 {id:14,name:"Dahi Bhallay",price:200,icon:"chaat",desc:"Cool yogurt & spices"}
];
const byId=id=>menu.find(x=>x.id===id);
let cart=JSON.parse(localStorage.getItem("saagpoint-cart")||"{}");
const money=n=>"Rs. "+n.toLocaleString("en-PK");
const iconPath={saag:"icon-saag.svg",roti:"icon-roti.svg",lassi:"icon-lassi.svg",drink:"icon-drink.svg",chaat:"icon-chaat.svg",combo:"icon-combo.svg"};
function thumb(item){return item.image?`<img src="${item.image}" alt="">`:`<img class="icon" src="assets/${iconPath[item.icon]}" alt="">`}
function add(id){cart[id]=(cart[id]||0)+1;save();renderCart()}
function change(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();renderCart()}
function save(){localStorage.setItem("saagpoint-cart",JSON.stringify(cart));}
function renderMenu(){
 document.getElementById("menuGrid").innerHTML=menu.map(m=>`<article class="menu-card"><div class="menu-thumb">${thumb(m)}</div><h3>${m.name}</h3><div class="price">${money(m.price)}</div><button class="add-btn" data-add="${m.id}" aria-label="Add ${m.name}">+</button></article>`).join("");
 document.getElementById("dealGrid").innerHTML=menu.slice(0,3).map(m=>`<article class="deal-card"><div class="deal-thumb">${thumb(m)}</div><div><h3>${m.name}</h3><p>${m.desc}</p><div class="deal-bottom"><b>${money(m.price)}</b><button data-add="${m.id}">Add to order +</button></div></div></article>`).join("");
}
function renderCart(){
 const ids=Object.keys(cart).filter(id=>cart[id]>0),count=ids.reduce((s,id)=>s+cart[id],0),total=ids.reduce((s,id)=>s+byId(+id).price*cart[id],0);
 document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartTotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=ids.length?ids.map(id=>{let m=byId(+id);return `<div class="cart-item"><div><h4>${m.name}</h4><small>${money(m.price)} each</small></div><div class="qty"><button data-change="${id}" data-delta="-1">−</button><b>${cart[id]}</b><button data-change="${id}" data-delta="1">+</button></div></div>`}).join(""):`<div class="empty-cart">Your cart is waiting for something delicious. 🌿</div>`;
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
document.addEventListener("click",e=>{
 const addBtn=e.target.closest("[data-add]");if(addBtn){add(+addBtn.dataset.add);openCart()}
 const changeBtn=e.target.closest("[data-change]");if(changeBtn)change(+changeBtn.dataset.change,+changeBtn.dataset.delta);
});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.getElementById("hamb").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("show"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("show")));
document.getElementById("checkout").addEventListener("click",()=>{
 const ids=Object.keys(cart).filter(id=>cart[id]>0);
 if(!ids.length){alert("Please add an item to your cart first.");return}
 const name=document.getElementById("customerName").value.trim(),address=document.getElementById("customerAddress").value.trim();
 if(!name||!address){alert("Please enter your name and delivery address or pickup note.");return}
 const total=ids.reduce((s,id)=>s+byId(+id).price*cart[id],0);
 const lines=ids.map(id=>`${cart[id]} x ${byId(+id).name} — ${money(byId(+id).price*cart[id])}`);
 const message=`Assalam-o-Alaikum Saag Point! I would like to place an order.\n\nName: ${name}\nAddress / pickup: ${address}\n\n${lines.join("\n")}\n\nTotal: ${money(total)}\n\nPlease confirm my order.`;
 window.open(`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("year").textContent=new Date().getFullYear();
renderMenu();renderCart();
