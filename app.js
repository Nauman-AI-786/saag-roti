(() => {
  const cfg = window.SHOP_CONFIG;
  if (!cfg) return;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const money = n => Number(n) > 0 ? `PKR ${Number(n).toLocaleString("en-PK")}` : "Price coming soon";
  const STORAGE_KEY = "saag-roti-cart-v2";
  const cart = new Map();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.forEach(row => {
      if (row.type === "deal") {
        const deal = (cfg.deals || []).find(d => d.id === row.id && d.active !== false);
        if (deal && row.qty > 0) cart.set(`deal:${deal.id}`, { item: { id: `deal:${deal.id}`, name: deal.name }, qty: row.qty, unitPrice: deal.price, deal });
      } else {
        const item = (cfg.menu || []).find(i => i.id === row.id);
        if (item && row.qty > 0) cart.set(item.id, { item, qty: row.qty, unitPrice: item.price });
      }
    });
  } catch (_) { /* Ignore invalid or unavailable browser storage. */ }
  const persistCart = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...cart.entries()].map(([id,row]) => ({ type: row.deal ? "deal" : "item", id: row.deal ? row.deal.id : id, qty: row.qty })))); } catch (_) {}
  };
  const imageFor = key => cfg.images[key] || "";
  const safeText = value => String(value ?? "");

  // Populate editable shop details from config.js.
  $$("[data-shop-name]").forEach(el => el.textContent = cfg.shopName);
  $$("[data-address]").forEach(el => el.textContent = cfg.address);
  document.title = `${cfg.shopName} — ${cfg.tagline}`;
  const heroPath = cfg.images.hero || "";
  const hero = $("[data-hero-image]"); if (hero && heroPath) hero.style.backgroundImage = `url("${heroPath}")`;
  $$ ("[data-gallery-image]").forEach(el => {
    const key = el.dataset.galleryImage;
    const path = cfg.images[key] || "";
    if (path) { if (el.tagName === "IMG") el.src = path; else { el.dataset.lightbox = path; const img = el.querySelector("img"); if (img) img.src = path; } }
  });
  $("#year").textContent = new Date().getFullYear();
  $("#hoursText").textContent = (cfg.hours || []).map(h => `${h.days} · ${h.time}`).join("  /  ") || "Please confirm opening hours.";
  $$("[data-image]").forEach(img => {
    const key = img.dataset.image;
    if (cfg.images[key]) img.src = cfg.images[key];
  });
  const waNumber = String(cfg.whatsapp || "").replace(/\D/g, "");
  const phoneReady = waNumber.length >= 10 && !/0{6,}/.test(waNumber);
  const baseMessage = `Assalam-o-Alaikum ${cfg.shopName}! I'd like to place an order.`;
  const phoneNumber = String(cfg.phone || "").replace(/\D/g, "");
  const phoneReadyForCall = phoneNumber.length >= 10 && !/0{6,}/.test(phoneNumber);
  const phoneLink = $("#phoneLink");
  if (phoneReadyForCall) { phoneLink.href = `tel:+${phoneNumber}`; phoneLink.textContent = `Call us · +${phoneNumber}`; phoneLink.hidden = false; }
  const waUrl = message => `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  $$("[data-wa]").forEach(a => {
    if (phoneReady) { a.href = waUrl(baseMessage); }
    else { a.href = "#contact"; a.addEventListener("click", e => { e.preventDefault(); toast("WhatsApp ordering is not available right now."); }); }
  });
  const mapButton = $("#mapButton");
  const mapEmbed = $("#mapEmbed"), mapPlaceholder = $(".map-placeholder");
  if (cfg.mapEmbedUrl && /^https:\/\/(www\.)?google\.com\/maps\/embed/.test(cfg.mapEmbedUrl)) { mapEmbed.src = cfg.mapEmbedUrl; mapEmbed.hidden = false; mapPlaceholder.hidden = true; }
  if (cfg.mapLink) mapButton.href = cfg.mapLink;
  else {
    mapButton.hidden = true;
  }
  const social = $("#socialLinks");
  const socialItems = [["instagram","IG"],["facebook","f"],["tiktok","♪"]];
  socialItems.forEach(([key,label]) => {
    if (cfg.social?.[key]) {
      const a = document.createElement("a"); a.href = cfg.social[key]; a.target = "_blank"; a.rel = "noopener"; a.textContent = label; a.setAttribute("aria-label",key);
      social.append(a);
    }
  });


  // Menu cards.
  const menuGrid = $("#menuGrid");
  (cfg.menu || []).forEach(item => {
    const card = document.createElement("article"); card.className = "menu-card";
    const thumb = document.createElement("div"); thumb.className = "menu-thumb";
    if (item.image && imageFor(item.image)) {
      const img = document.createElement("img"); img.src = imageFor(item.image); img.alt = item.name; img.loading = "lazy"; thumb.append(img);
    } else { thumb.remove(); card.classList.add("menu-card-no-thumb"); }
    const info = document.createElement("div"); info.className = "menu-info";
    const h = document.createElement("h3"); h.textContent = item.name;
    const d = document.createElement("p"); d.textContent = item.detail || "";
    const price = document.createElement("strong"); price.className = "price"; price.textContent = money(item.price);
    info.append(h,d,price);
    const iconKey = item.id === "combo" ? "family" : (item.id === "saag" ? "saag" : item.id);
    const symbol = document.createElement("img"); symbol.className = "menu-symbol"; symbol.src = `images/icons/${iconKey}.svg`; symbol.alt = ""; symbol.setAttribute("aria-hidden", "true");
    if (["saag","roti","butter","lassi","gur","family"].includes(iconKey)) card.append(symbol);
    const add = document.createElement("button"); add.className = "add-button"; add.type = "button"; add.textContent = "+"; add.setAttribute("aria-label",`Add ${item.name} to basket`);
    add.addEventListener("click", () => addToCart(item.id));
    if (thumb.isConnected || thumb.children.length) card.append(thumb);
    card.append(info,add); menuGrid.append(card);
  });

  // Deals are data-driven: active:false hides a deal.
  const dealsGrid = $("#dealsGrid");
  (cfg.deals || []).filter(d => d.active !== false).forEach(deal => {
    const card = document.createElement("article"); card.className = "deal-card";
    const badge = document.createElement("span"); badge.className = "deal-badge"; badge.textContent = deal.badge || "A little something";
    const h = document.createElement("h3"); h.textContent = deal.name;
    const p = document.createElement("p"); p.textContent = deal.description;
    const price = document.createElement("div"); price.className = "deal-price";
    const current = document.createElement("strong"); current.textContent = money(deal.price); price.append(current);
    if (deal.oldPrice && Number(deal.oldPrice) > Number(deal.price)) { const old = document.createElement("del"); old.textContent = money(deal.oldPrice); price.append(old); }
    const button = document.createElement("button"); button.type = "button"; button.textContent = "Add deal to basket ↗";
    button.addEventListener("click", () => addDeal(deal));
    card.append(badge,h,p,price,button); dealsGrid.append(card);
  });
  

  if (!dealsGrid.children.length) dealsGrid.innerHTML = '<p class="empty-cart">New deals coming soon.</p>';

  function addToCart(id, amount=1) {
    const item = cfg.menu.find(x => x.id === id); if (!item) return;
    const current = cart.get(id) || { item, qty: 0, unitPrice: item.price };
    current.qty += amount; cart.set(id,current); persistCart(); renderCart(); toast(`${item.name} added to your basket.`);
  }
  function addDeal(deal) {
    const id = `deal:${deal.id}`;
    const current = cart.get(id) || { item: {id,name:deal.name}, qty:0, unitPrice:deal.price, deal };
    current.qty += 1; cart.set(id,current); persistCart(); renderCart(); toast(`${deal.name} added to your basket.`);
  }
  function changeQty(id, amount) {
    const row = cart.get(id); if (!row) return;
    row.qty += amount; if (row.qty <= 0) cart.delete(id); else cart.set(id,row);
    persistCart(); renderCart();
  }
  function renderCart() {
    const items = $("#cartItems"); items.innerHTML = "";
    const rows = [...cart.entries()];
    const count = rows.reduce((sum,[,r]) => sum+r.qty,0);
    $("#cartCount").textContent = count;
    if (!rows.length) items.innerHTML = '<p class="empty-cart">Your basket is waiting for something delicious.</p>';
    rows.forEach(([id,row]) => {
      const el = document.createElement("div"); el.className = "cart-row";
      const left = document.createElement("div");
      const h = document.createElement("h4"); h.textContent = row.item.name;
      const small = document.createElement("small"); small.textContent = row.deal ? "Deal bundle" : (row.unitPrice > 0 ? `${money(row.unitPrice)} each` : "");
      const qty = document.createElement("div"); qty.className = "qty-controls";
      const minus = document.createElement("button"); minus.textContent = "−"; minus.setAttribute("aria-label","Decrease quantity"); minus.addEventListener("click",()=>changeQty(id,-1));
      const number = document.createElement("span"); number.textContent = row.qty; number.style.fontSize="11px";
      const plus = document.createElement("button"); plus.textContent = "+"; plus.setAttribute("aria-label","Increase quantity"); plus.addEventListener("click",()=>changeQty(id,1));
      qty.append(minus,number,plus); left.append(h,small,qty);
      const amount = document.createElement("strong"); amount.textContent = money(row.unitPrice*row.qty);
      el.append(left,amount); items.append(el);
    });
    const total = rows.reduce((sum,[,r])=>sum+r.unitPrice*r.qty,0);
    $("#cartTotal").textContent = !rows.length ? "PKR 0" : rows.some(([,r])=>!(r.unitPrice>0)) ? "To be confirmed" : money(total);
  }
  function openCart() { $("#cartDrawer").classList.add("open"); $("#cartBackdrop").classList.add("open"); $("#cartDrawer").setAttribute("aria-hidden","false"); document.body.classList.add("locked"); }
  function closeCart() { $("#cartDrawer").classList.remove("open"); $("#cartBackdrop").classList.remove("open"); $("#cartDrawer").setAttribute("aria-hidden","true"); document.body.classList.remove("locked"); }
  $("#cartOpen").addEventListener("click",openCart); $("#cartClose").addEventListener("click",closeCart); $("#cartBackdrop").addEventListener("click",closeCart);
  $("#checkoutButton").addEventListener("click", () => {
    if (!cart.size) { toast("Your basket is empty — add a favourite first."); return; }
    if (!phoneReady) { toast("WhatsApp ordering is not available right now."); return; }
    const lines = [...cart.values()].map(row => `• ${row.item.name} x${row.qty} — ${money(row.unitPrice*row.qty)}`);
    const total = [...cart.values()].reduce((sum,row)=>sum+row.unitPrice*row.qty,0);
    const customerName = $("#customerName").value.trim();
    const customerAddress = $("#customerAddress").value.trim();
    if (!customerName || !customerAddress) { toast("Please enter your name and delivery address."); (!customerName ? $("#customerName") : $("#customerAddress")).focus(); return; }
    const message = `Assalam-o-Alaikum ${cfg.shopName}! I'd like to place this order:\n\n*Name:* ${customerName}\n*Delivery address:* ${customerAddress}\n\n${lines.join("\n")}\n\n*Subtotal: ${[...cart.values()].some(r=>!(r.unitPrice>0)) ? "To be confirmed" : money(total)}*\n\nPlease confirm availability and delivery details.`;
    window.open(waUrl(message),"_blank","noopener");
  });

  // Mobile navigation.
  const toggle = $("#menuToggle"), nav = $("#mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded",String(open));
  });
  $$("#mainNav a").forEach(a => a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));

  // Accessible image lightbox.
  const lightbox = $("#lightbox"), lightboxImage = $("#lightboxImage");
  $$(".gallery-tile").forEach(tile => tile.addEventListener("click",()=>{
    lightboxImage.src = tile.dataset.lightbox; lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden","false"); document.body.classList.add("locked");
  }));
  function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.classList.remove("locked");}
  $("#lightboxClose").addEventListener("click",closeLightbox);
  lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeLightbox();}});

  let toastTimer;
  function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400);}
  // Scroll reveal; gracefully show content if IntersectionObserver is unavailable.
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
    revealEls.forEach(el=>observer.observe(el));
  } else revealEls.forEach(el=>el.classList.add("visible"));
  renderCart();
  persistCart();
})();