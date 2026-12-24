// ============================================================
// DESI SAAG & ROTI — EDITABLE SHOP SETTINGS
// Change shop details, prices, deals, hours and image paths here.
// Phone numbers must use international format without + or spaces.
// Example Pakistan number: 923001234567
// ============================================================

window.SHOP_CONFIG = {
  shopName: "Saag & Roti",
  tagline: "Desi swad, dil se.",
  shortTagline: "Gaon ka swaad, shehar tak.",
  phone: "", // Replace with your call number
  whatsapp: "", // Replace with your WhatsApp number
  address: "", // Add the complete shop address
  mapLink: "", // Public Google Maps directions/share URL
  mapEmbedUrl: "", // Optional Google Maps embed URL (iframe src)
  hours: [
    { days: "Monday – Sunday", time: "11:00 AM – 10:00 PM" }
  ],
  social: {
    instagram: "",
    facebook: "",
    tiktok: ""
  },
  images: {
    hero: "images/saag-roti-hero.webp",
    saag: "images/sarson-ka-saag.webp",
    roti: "images/makki-ki-roti.webp",
    butter: "images/makhan-ghee.webp",
    fields: "images/mustard-fields.webp",
    tandoor: "images/tandoor-kitchen.webp",
    lassi: "images/lassi.webp",
    gur: "images/gur.webp",
    family: "images/family-combo.webp"
  },
  // Price daalne ke liye 0 ki jagah raqam likhein. 0 par "Price coming soon" dikhega.
  menu: [
    { id: "saag", name: "Sarson ka Saag", detail: "Slow-cooked seasonal greens", price: 0, category: "Signature", image: "saag" },
    { id: "roti", name: "Makki ki Roti", detail: "Hand-patted, tandoor-kissed · 1 pc", price: 0, category: "Signature", image: "roti" },
    { id: "butter", name: "Desi Makhan", detail: "A generous golden dollop", price: 0, category: "Sides", image: "butter" },
    { id: "lassi", name: "Meethi Lassi", detail: "Chilled, creamy & refreshing", price: 0, category: "Drinks", image: "lassi" },
    { id: "gur", name: "Desi Gur", detail: "Traditional jaggery · serving", price: 0, category: "Sides", image: "gur" },
    { id: "combo", name: "Saag + Roti Combo", detail: "Saag bowl + 2 makki rotis", price: 0, category: "Combos", image: "saag" },
    { id: "family", name: "Family Dastarkhwan", detail: "Saag + 4 rotis + lassi + gur", price: 0, category: "Combos", image: "family" }
  ],
  // Deal dikhane ke liye price/oldPrice theek karein aur active: true karein.
  deals: [
    { id: "winter", name: "Winter comfort", description: "Saag + 2 Makki ki Rotis + Lassi", price: 699, oldPrice: 830, badge: "Seasonal favourite", active: false, items: [{ id: "saag", qty: 1 }, { id: "roti", qty: 2 }, { id: "lassi", qty: 1 }] },
    { id: "family-deal", name: "Family wali deal", description: "Saag + 4 Makki ki Rotis + Gur", price: 899, oldPrice: 950, badge: "For sharing", active: false, items: [{ id: "saag", qty: 1 }, { id: "roti", qty: 4 }, { id: "gur", qty: 1 }] },
    { id: "dastarkhwan", name: "Family Dastarkhwan", description: "Saag + 4 Makki ki Rotis + Lassi + Gur", price: 1099, oldPrice: 1130, badge: "Family favourite", active: false, items: [{ id: "saag", qty: 1 }, { id: "roti", qty: 4 }, { id: "lassi", qty: 1 }, { id: "gur", qty: 1 }] }
  ]
};
