const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const state = {
  lang: "en",
  currency: "USD",
  view: "grid",
  page: 1,
  selected: 0,
  qty: 1,
  cart: JSON.parse(localStorage.getItem("noura-cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("noura-wishlist") || "[]"),
  compare: [],
  recent: JSON.parse(localStorage.getItem("noura-recent") || "[]"),
  filters: {
    search: "",
    category: "All",
    material: "All",
    origin: "All",
    color: "All",
    price: 12000
  }
};

const copy = {
  en: {
    nav: ["Home", "Catalog", "Wholesale", "About", "Journal", "Contact"],
    heroTitle: "Where Tradition Meets Home",
    heroBody: "Hand-knotted rugs, artisan decor, textiles, and cultural gifts curated for collectors, designers, and global homes.",
    shop: "Explore Collection",
    trade: "Wholesale Inquiry",
    catalog: "Export Catalog",
    catalogBody: "Browse 120 heritage pieces with filters for category, origin, material, size, color, and export-ready pricing.",
    why: "Why Buyers Choose Us",
    selected: "Curator's Selection",
    detail: "Featured Piece",
    newsletter: "A Welcome Gift From Our Atelier",
    email: "Email address"
  },
  ar: {
    nav: ["الرئيسية", "المعرض", "الجملة", "عن الدار", "المجلة", "تواصل"],
    heroTitle: "حيث يلتقي التراث بالبيت",
    heroBody: "سجاد معقود يدويا وديكور حرفي ومنسوجات وهدايا ثقافية مختارة للمصممين والجامعين والبيوت حول العالم.",
    shop: "استكشف المجموعة",
    trade: "استفسار الجملة",
    catalog: "كتالوج التصدير",
    catalogBody: "تصفح 120 قطعة تراثية مع فلاتر للفئة والمنشأ والخامة واللون وسعر التصدير.",
    why: "لماذا يختارنا المشترون",
    selected: "اختيارات القيّم",
    detail: "قطعة مختارة",
    newsletter: "هدية ترحيبية من الدار",
    email: "البريد الإلكتروني"
  }
};

const rates = { USD: 1, GBP: 0.79, EUR: 0.93, AED: 3.67, PKR: 278 };
const symbols = { USD: "$", GBP: "£", EUR: "€", AED: "AED ", PKR: "Rs " };
const categories = [
  "Persian Rugs & Carpets",
  "Floor Mats & Prayer Rugs",
  "Handmade Decorative Items",
  "Traditional Clothing & Textiles",
  "Cultural Gifts & Souvenirs",
  "Home Decor & Furniture Accents"
];
const materials = ["Silk", "Wool", "Cotton", "Brass", "Ceramic", "Walnut Wood", "Linen", "Natural Dyes"];
const origins = ["Isfahan", "Shiraz", "Tabriz", "Kashan", "Muscat", "Riyadh", "Lahore", "Bukhara"];
const colors = ["Burgundy", "Navy", "Ivory", "Gold", "Terracotta", "Sage"];
const images = [
  "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=82"
];
const categoryImages = [
  images[0],
  "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82"
];

const productNames = [
  "Isfahan Medallion Rug", "Shiraz Garden Runner", "Tabriz Silk Carpet", "Kashan Prayer Mat",
  "Brass Moon Lantern", "Ceramic Palm Vase", "Embroidered Bisht Textile", "Walnut Mashrabiya Panel",
  "Bukhara Wool Kilim", "Terracotta Incense Set", "Hand-Hammered Coffee Dallah", "Pearl Inlay Side Table"
];

const products = Array.from({ length: 120 }, (_, i) => {
  const category = categories[i % categories.length];
  const material = materials[(i * 2) % materials.length];
  const origin = origins[(i * 3) % origins.length];
  const color = colors[(i * 5) % colors.length];
  const rugLike = category.includes("Rugs") || category.includes("Mats");
  const base = rugLike ? 620 : 90;
  const price = base + ((i * 173) % (rugLike ? 5200 : 950));
  return {
    id: i + 1,
    sku: `NH-${String(i + 1).padStart(4, "0")}`,
    name: `${productNames[i % productNames.length]} ${i + 1}`,
    category,
    material,
    origin,
    color,
    price,
    size: rugLike ? `${4 + (i % 6)}' x ${6 + (i % 8)}'` : `${22 + i % 28} cm`,
    weight: rugLike ? `${8 + (i % 14)} kg` : `${1 + (i % 5)} kg`,
    image: images[i % images.length],
    featured: i % 9 === 0,
    bestseller: i % 7 === 0,
    newest: 120 - i,
    stock: 4 + (i % 18),
    story: `Hand-finished in ${origin}, this piece carries the quiet rhythm of centuries-old tradition. ${material} work, ${color.toLowerCase()} tones, and patient finishing make each item distinct for refined global interiors.`
  };
});

function money(amount) {
  const converted = amount * rates[state.currency];
  const rounded = state.currency === "PKR" ? Math.round(converted) : Math.round(converted * 100) / 100;
  return `${symbols[state.currency]}${rounded.toLocaleString()}`;
}

function t(key) {
  return copy[state.lang][key];
}

function save() {
  localStorage.setItem("noura-cart", JSON.stringify(state.cart));
  localStorage.setItem("noura-wishlist", JSON.stringify(state.wishlist));
}

function render() {
  document.body.classList.toggle("rtl", state.lang === "ar");
  const featured = products.find(p => p.featured) || products[0];
  $("#app").innerHTML = `
    <div class="app-shell">
      <nav class="nav">
        <div class="brand"><span class="brand-mark">NH</span><span>Noura Heritage</span></div>
        <div class="nav-links">${t("nav").map((n, i) => `<a href="#${["home","catalog","wholesale","about","journal","contact"][i]}">${n}</a>`).join("")}</div>
        <div class="nav-actions">
          <select id="currency" class="icon-btn" title="Currency">${Object.keys(rates).map(c => `<option ${state.currency === c ? "selected" : ""}>${c}</option>`).join("")}</select>
          <button id="lang" class="icon-btn" title="Language">${state.lang === "en" ? "AR" : "EN"}</button>
          <button id="openCart" class="icon-btn" title="Cart">Bag<span class="cart-count">${cartCount()}</span></button>
        </div>
      </nav>
      <header id="home" class="hero">
        <div class="hero-inner">
          <span class="eyebrow">Certified export atelier</span>
          <h1>${t("heroTitle")}</h1>
          <p>${t("heroBody")}</p>
          <div class="hero-actions">
            <a class="solid-btn" href="#catalog">${t("shop")}</a>
            <a class="pill-btn" href="#wholesale">${t("trade")}</a>
          </div>
          <div class="hero-stats">
            <div class="stat"><strong>120</strong><span>Curated export pieces</span></div>
            <div class="stat"><strong>38</strong><span>Artisan families</span></div>
            <div class="stat"><strong>42</strong><span>Countries served</span></div>
            <div class="stat"><strong>24h</strong><span>Trade response promise</span></div>
          </div>
        </div>
      </header>
      ${categoriesSection()}
      ${whySection()}
      ${catalogSection()}
      ${detailSection(featured)}
      ${formsSection()}
      ${journalSection()}
      ${adminSection()}
      ${newsletterSection()}
      ${footerSection()}
      ${cartDrawer()}
      ${modal()}
      ${compareBar()}
      <a class="whatsapp" href="https://wa.me/971555010200?text=Hello%20Noura%20Heritage%2C%20I%20would%20like%20to%20discuss%20an%20export%20order." title="WhatsApp">WA</a>
      <div id="discount" class="discount-pop">
        <h3>First collector gift</h3>
        <p>Receive 10% off your first order and a printed care guide with code <strong>MAJLIS10</strong>.</p>
        <button class="ghost-btn" data-close-discount>Close</button>
      </div>
      <div id="toast" class="toast"></div>
    </div>
  `;
  bindEvents();
}

function categoriesSection() {
  return `
    <section id="about">
      <div class="section-head">
        <div><span class="eyebrow">Heritage categories</span><h2>${t("selected")}</h2></div>
        <p>Every object is chosen for provenance, craft quality, and its ability to bring a refined cultural story into contemporary spaces.</p>
      </div>
      <div class="category-grid">
        ${["Rugs", "Prayer Mats", "Handmade Decor", "Textiles"].map((name, i) => `
          <article class="category-card">
            <img src="${categoryImages[i]}" alt="${name}" loading="lazy">
            <div><h3>${name}</h3><p>${["Hand-knotted by master artisans", "Soft devotional textiles", "Lanterns, pottery, brass work", "Clothing and woven heirlooms"][i]}</p></div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function whySection() {
  const items = [
    ["✦", "Certified Authentic", "Documented origin, artisan notes, and export paperwork accompany qualifying pieces."],
    ["◆", "Worldwide Shipping", "Careful crating, insurance options, and air or sea freight support for B2B orders."],
    ["◈", "Design Trade Ready", "Swatches, room styling notes, custom sourcing, and invoicing in major currencies."]
  ];
  return `
    <section class="pattern-band">
      <div class="section-head"><div><span class="eyebrow">Trust and craft</span><h2>${t("why")}</h2></div></div>
      <div class="why-grid">${items.map(item => `<article class="why-card"><div class="symbol">${item[0]}</div><h3>${item[1]}</h3><p>${item[2]}</p></article>`).join("")}</div>
    </section>
  `;
}

function filteredProducts() {
  const f = state.filters;
  return products
    .filter(p => f.category === "All" || p.category === f.category)
    .filter(p => f.material === "All" || p.material === f.material)
    .filter(p => f.origin === "All" || p.origin === f.origin)
    .filter(p => f.color === "All" || p.color === f.color)
    .filter(p => p.price <= Number(f.price))
    .filter(p => !f.search || `${p.name} ${p.sku} ${p.story}`.toLowerCase().includes(f.search.toLowerCase()));
}

function catalogSection() {
  const pageSize = 12;
  const filtered = sortProducts(filteredProducts());
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  state.page = Math.min(state.page, pages);
  const slice = filtered.slice((state.page - 1) * pageSize, state.page * pageSize);
  return `
    <section id="catalog" class="catalog">
      <div class="section-head">
        <div><span class="eyebrow">120 pieces</span><h2>${t("catalog")}</h2></div>
        <p>${t("catalogBody")}</p>
      </div>
      <div class="catalog-layout">
        <aside class="filters">
          <div class="filter-title">Filters <button class="ghost-btn" id="resetFilters">Reset</button></div>
          ${filterInput("search", "Search SKU or story", "input")}
          ${filterInput("category", "Category", "select", ["All", ...categories])}
          ${filterInput("material", "Material", "select", ["All", ...materials])}
          ${filterInput("origin", "Origin", "select", ["All", ...origins])}
          ${filterInput("color", "Color", "select", ["All", ...colors])}
          <label>Max price <input type="range" id="filter-price" min="120" max="12000" step="100" value="${state.filters.price}"><span>${money(state.filters.price)}</span></label>
        </aside>
        <main>
          <div class="toolbar">
            <strong>${filtered.length} products ready for retail or export</strong>
            <div class="row">
              <select id="sort"><option value="featured" ${sortMode === "featured" ? "selected" : ""}>Featured</option><option value="newest" ${sortMode === "newest" ? "selected" : ""}>Newest</option><option value="low" ${sortMode === "low" ? "selected" : ""}>Price low-high</option><option value="best" ${sortMode === "best" ? "selected" : ""}>Bestsellers</option></select>
              <div class="segmented"><button data-view="grid" class="${state.view === "grid" ? "active" : ""}">Grid</button><button data-view="list" class="${state.view === "list" ? "active" : ""}">List</button></div>
            </div>
          </div>
          <div class="product-grid ${state.view === "list" ? "list" : ""}">
            ${slice.map(productCard).join("")}
          </div>
          <div class="pagination">${Array.from({ length: pages }, (_, i) => `<button class="${state.page === i + 1 ? "active" : ""}" data-page="${i + 1}">${i + 1}</button>`).slice(0, 8).join("")}</div>
        </main>
      </div>
    </section>
  `;
}

let sortMode = "featured";
function sortProducts(items) {
  return [...items].sort((a, b) => {
    if (sortMode === "low") return a.price - b.price;
    if (sortMode === "newest") return b.newest - a.newest;
    if (sortMode === "best") return Number(b.bestseller) - Number(a.bestseller);
    return Number(b.featured) - Number(a.featured) || b.price - a.price;
  });
}

function filterInput(id, label, type, options = []) {
  if (type === "input") return `<label>${label}<input id="filter-${id}" value="${state.filters[id]}" placeholder="Isfahan, brass, NH-0001"></label>`;
  return `<label>${label}<select id="filter-${id}">${options.map(o => `<option ${state.filters[id] === o ? "selected" : ""}>${o}</option>`).join("")}</select></label>`;
}

function productCard(p) {
  const wished = state.wishlist.includes(p.id);
  return `
    <article class="product-card ${state.view === "list" ? "list-card" : ""}">
      <div class="product-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="badge">${p.bestseller ? "Bestseller" : p.origin}</span>
        <button class="wishlist" data-wish="${p.id}" title="Wishlist">${wished ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="meta">${p.sku} · ${p.origin} · ${p.material} · ${p.size}</div>
        <p class="meta">${p.story}</p>
        <div class="price-row"><span class="price">${money(p.price)}</span><span class="swatches"><i class="swatch" style="background:${swatch(p.color)}"></i><i class="swatch" style="background:#c99b3b"></i></span></div>
        <div class="card-actions">
          <button class="ghost-btn" data-quick="${p.id}">Quick view</button>
          <button class="solid-btn" data-add="${p.id}">Add to cart</button>
        </div>
        <button class="ghost-btn" data-compare="${p.id}" style="width:100%;margin-top:8px">Compare rug</button>
      </div>
    </article>
  `;
}

function swatch(color) {
  return { Burgundy: "#6f1d2f", Navy: "#101832", Ivory: "#fff1cf", Gold: "#c99b3b", Terracotta: "#b76342", Sage: "#6f7f62" }[color] || "#999";
}

function detailSection(p) {
  return `
    <section id="product">
      <div class="section-head"><div><span class="eyebrow">${t("detail")}</span><h2>Crafted with Centuries of Mastery</h2></div></div>
      <div class="detail">
        <div>
          <div class="gallery-main"><img id="detailImg" src="${p.image}" alt="${p.name}"><span class="view-360">360° view</span></div>
          <div class="thumbs">${images.slice(0,4).map((img, i) => `<button class="${i === 0 ? "active" : ""}" data-thumb="${img}"><img src="${img}" alt="Gallery ${i + 1}"></button>`).join("")}</div>
        </div>
        <div class="detail-copy">
          <h2>${p.name}</h2>
          <div class="sku">${p.sku} · ${p.origin}</div>
          <p>${p.story} Natural dyes sourced from the region enrich the surface, while careful finishing preserves the character expected by collectors and interior designers.</p>
          <div class="spec-grid">
            <div class="spec"><span>Material</span>${p.material}</div>
            <div class="spec"><span>Dimensions</span>${p.size}</div>
            <div class="spec"><span>Weight</span>${p.weight}</div>
            <div class="spec"><span>Stock</span>${p.stock} pieces</div>
          </div>
          <p><strong>Care:</strong> Rotate seasonally, avoid harsh sunlight, use professional cleaning for wool and silk, and store textiles in breathable cotton wrapping.</p>
          <div class="row"><span class="price">${money(p.price)}</span><span class="qty"><button data-qty="-">-</button><input id="qty" value="${state.qty}" readonly><button data-qty="+">+</button></span></div>
          <div class="row" style="margin-top:16px"><button class="solid-btn" data-add="${p.id}">Add to Cart</button><a class="ghost-btn" href="#wholesale">Export Inquiry</a></div>
        </div>
      </div>
    </section>
  `;
}

function formsSection() {
  return `
    <section id="wholesale" class="forms-section">
      <div class="forms-grid">
        <form class="form-panel" data-form="wholesale">
          <h3>Export & Wholesale Inquiry</h3>
          <label>Company name<input required placeholder="Studio, showroom, or importing company"></label>
          <label>Country<select>${["USA","United Kingdom","Germany","UAE","Saudi Arabia","Singapore","Malaysia","Other"].map(x => `<option>${x}</option>`).join("")}</select></label>
          <label>Product interest<select>${categories.map(x => `<option>${x}</option>`).join("")}</select></label>
          <label>Quantity<input type="number" min="1" value="12"></label>
          <label>Budget<input placeholder="USD 10,000 - 25,000"></label>
          <label>Message<textarea placeholder="Tell us about sizes, colors, deadlines, and destination port."></textarea></label>
          <button class="solid-btn">Send export inquiry</button>
        </form>
        <form id="contact" class="form-panel" data-form="contact">
          <h3>Contact Our Atelier</h3>
          <label>Name<input required></label>
          <label>Email<input type="email" required></label>
          <label>Subject<input value="Private sourcing consultation"></label>
          <label>Message<textarea></textarea></label>
          <p class="meta">We reply within 24 hours. Showroom: Al Fahidi Heritage District, Dubai. Email: trade@nouraheritage.example</p>
          <iframe title="Map" width="100%" height="180" style="border:0;border-radius:8px" loading="lazy" src="https://maps.google.com/maps?q=Al%20Fahidi%20Dubai&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
          <button class="solid-btn">Send message</button>
        </form>
      </div>
    </section>
  `;
}

function journalSection() {
  const posts = [
    ["Reading the Garden in a Persian Rug", "Learn how medallions, vines, and borders carry stories of paradise gardens and regional craft schools.", images[0]],
    ["Care Notes for Silk and Wool", "A practical guide for rotation, cleaning, sun exposure, and long-term storage of heirloom textiles.", images[2]],
    ["Designing a Majlis-Inspired Interior", "Layer brass light, carved wood, warm ivory walls, and one commanding rug for a room with presence.", images[5]]
  ];
  return `
    <section id="journal">
      <div class="section-head"><div><span class="eyebrow">Cultural journal</span><h2>Stories Behind the Craft</h2></div></div>
      <div class="journal-grid">${posts.map(p => `<article class="journal-card"><img src="${p[2]}" alt="${p[0]}" loading="lazy"><div><h3>${p[0]}</h3><p>${p[1]}</p><a href="#journal">Read article</a></div></article>`).join("")}</div>
    </section>
  `;
}

function adminSection() {
  return `
    <section>
      <div class="section-head"><div><span class="eyebrow">Operations preview</span><h2>Admin Dashboard</h2></div><p>A production build would connect these modules to Sanity or Strapi, PostgreSQL orders, Stripe, PayPal, and bank-transfer workflows.</p></div>
      <div class="admin-grid">
        <article class="admin-card"><strong>120</strong><span>Products managed</span></article>
        <article class="admin-card"><strong>${state.cart.length}</strong><span>Cart line items</span></article>
        <article class="admin-card"><strong>18</strong><span>Open B2B inquiries</span></article>
        <article class="admin-card"><strong>4.9</strong><span>Buyer rating</span></article>
      </div>
    </section>
  `;
}

function newsletterSection() {
  const recentItems = state.recent.map(id => products.find(p => p.id === id)).filter(Boolean).slice(0, 3);
  return `
    <section>
      <div class="testimonials">
        <blockquote class="quote"><p>“The Kashan rug arrived with documentation and impeccable crating. It became the anchor of our London project.”</p><span>Amelia R., Interior Designer, UK</span></blockquote>
        <blockquote class="quote"><p>“Their trade team understood scale, customs documents, and the cultural value of every piece.”</p><span>Hassan M., Collector, UAE</span></blockquote>
      </div>
    </section>
    ${recentItems.length ? `<section><div class="section-head"><div><span class="eyebrow">Recently viewed</span><h2>Pieces You Considered</h2></div></div><div class="journal-grid">${recentItems.map(productCard).join("")}</div></section>` : ""}
    <section>
      <div class="newsletter">
        <h2>${t("newsletter")}</h2>
        <p>Join our private list for new arrivals, care notes, and a first-order cultural welcome gift.</p>
        <form data-form="newsletter"><input type="email" placeholder="${t("email")}" required><button class="solid-btn">Join list</button></form>
      </div>
    </section>
  `;
}

function footerSection() {
  return `
    <footer class="footer">
      <div><h3>Noura Heritage</h3><p>Authentic Arabian and Persian cultural goods for international buyers, private collectors, and design trade professionals.</p></div>
      <div><h4>Shop</h4><a href="#catalog">Rugs</a><a href="#catalog">Prayer mats</a><a href="#catalog">Decor</a></div>
      <div><h4>Trade</h4><a href="#wholesale">Wholesale</a><a href="#product">Custom rug quote</a><a href="#contact">Shipping</a></div>
      <div><h4>Trust</h4><a>Secure checkout</a><a>30-day returns</a><a>GDPR cookie policy</a></div>
    </footer>
  `;
}

function cartDrawer() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 1500 ? 0 : 95;
  return `
    <aside id="cart" class="drawer">
      <div class="row" style="justify-content:space-between"><h2>Your Cart</h2><button class="icon-btn" id="closeCart">×</button></div>
      <div>${state.cart.length ? state.cart.map(cartItem).join("") : `<p class="meta">Your cart is ready for something beautiful.</p>`}</div>
      <div class="cart-panel" style="padding:16px;margin-top:16px">
        <div class="price-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
        <div class="price-row"><span>Estimated shipping</span><strong>${shipping ? money(shipping) : "Complimentary"}</strong></div>
        <label>Coupon code<input id="coupon" placeholder="MAJLIS10"></label>
        <form class="checkout" data-form="checkout">
          <label>Checkout as<select><option>Guest checkout</option><option>Create account</option></select></label>
          <label>Payment<select><option>Stripe card payment</option><option>PayPal</option><option>B2B bank transfer</option></select></label>
          <label>Destination country<input placeholder="United States"></label>
          <button class="solid-btn">Confirm order</button>
        </form>
      </div>
    </aside>
  `;
}

function cartItem(item) {
  return `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><span class="meta">${item.sku}</span><div class="qty"><button data-cart-qty="${item.id}" data-delta="-1">-</button><input value="${item.qty}" readonly><button data-cart-qty="${item.id}" data-delta="1">+</button></div></div>
      <strong>${money(item.price * item.qty)}</strong>
    </div>
  `;
}

function modal() {
  return `<div id="modal" class="modal"><button class="modal-close" data-close-modal>×</button><div id="modalBody"></div></div>`;
}

function compareBar() {
  if (!state.compare.length) return "";
  const items = state.compare.map(id => products.find(p => p.id === id)).filter(Boolean);
  return `
    <div class="compare-bar">
      <div class="compare-chips">${items.map(p => `<span>${p.name}</span>`).join("")}</div>
      <div class="row">
        <button class="ghost-btn" id="clearCompare">Clear</button>
        <button class="solid-btn" id="viewCompare">Compare ${items.length}/3</button>
      </div>
    </div>
  `;
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(id, qty = 1) {
  const product = products.find(p => p.id === Number(id));
  const existing = state.cart.find(item => item.id === product.id);
  if (existing) existing.qty += qty;
  else state.cart.push({ ...product, qty });
  save();
  toast(`${product.name} added to cart`);
  render();
  $("#cart").classList.add("open");
}

function quickView(id) {
  const p = products.find(item => item.id === Number(id));
  state.recent = [p.id, ...state.recent.filter(x => x !== p.id)].slice(0, 6);
  localStorage.setItem("noura-recent", JSON.stringify(state.recent));
  $("#modalBody").innerHTML = `
    <div class="quick-view">
      <img src="${p.image}" alt="${p.name}">
      <div class="detail-copy">
        <h2>${p.name}</h2>
        <div class="sku">${p.sku} · ${p.origin} · ${p.material}</div>
        <p>${p.story}</p>
        <div class="spec-grid"><div class="spec"><span>Size</span>${p.size}</div><div class="spec"><span>Weight</span>${p.weight}</div><div class="spec"><span>Origin</span>${p.origin}</div><div class="spec"><span>SKU</span>${p.sku}</div></div>
        <div class="row"><span class="price">${money(p.price)}</span><button class="solid-btn" data-add="${p.id}">Add to cart</button></div>
      </div>
    </div>
  `;
  $("#modal").classList.add("open");
}

function showComparison() {
  const items = state.compare.map(id => products.find(p => p.id === id)).filter(Boolean);
  $("#modalBody").innerHTML = `
    <div class="quick-view" style="display:block;padding:26px;background:white">
      <h2>Rug Comparison</h2>
      <div style="overflow:auto;margin-top:16px">
        <table style="width:100%;border-collapse:collapse;min-width:680px">
          <thead><tr>${items.map(p => `<th style="text-align:left;padding:12px;border-bottom:1px solid var(--line)">${p.name}</th>`).join("")}</tr></thead>
          <tbody>
            <tr>${items.map(p => `<td style="padding:12px"><img src="${p.image}" alt="${p.name}" style="height:160px;width:100%;object-fit:cover;border-radius:8px"></td>`).join("")}</tr>
            <tr>${items.map(p => `<td style="padding:12px"><strong>${money(p.price)}</strong></td>`).join("")}</tr>
            <tr>${items.map(p => `<td style="padding:12px">${p.origin}</td>`).join("")}</tr>
            <tr>${items.map(p => `<td style="padding:12px">${p.material}</td>`).join("")}</tr>
            <tr>${items.map(p => `<td style="padding:12px">${p.size}</td>`).join("")}</tr>
            <tr>${items.map(p => `<td style="padding:12px">${p.story}</td>`).join("")}</tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
  $("#modal").classList.add("open");
}

function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1800);
}

function bindEvents() {
  $("#currency").addEventListener("change", e => { state.currency = e.target.value; render(); });
  $("#lang").addEventListener("click", () => { state.lang = state.lang === "en" ? "ar" : "en"; render(); });
  $("#openCart").addEventListener("click", () => $("#cart").classList.add("open"));
  $("#closeCart").addEventListener("click", () => $("#cart").classList.remove("open"));
  $("[data-close-discount]")?.addEventListener("click", () => $("#discount").classList.add("hidden"));
  $("[data-close-modal]")?.addEventListener("click", () => $("#modal").classList.remove("open"));
  $("#modal")?.addEventListener("click", e => { if (e.target.id === "modal") e.currentTarget.classList.remove("open"); });

  ["search", "category", "material", "origin", "color", "price"].forEach(key => {
    const el = $(`#filter-${key}`);
    if (el) el.addEventListener("input", e => { state.filters[key] = e.target.value; state.page = 1; render(); });
  });
  $("#resetFilters")?.addEventListener("click", () => {
    state.filters = { search: "", category: "All", material: "All", origin: "All", color: "All", price: 12000 };
    state.page = 1;
    render();
  });
  $("#sort")?.addEventListener("change", e => { sortMode = e.target.value; render(); });
  $$("[data-view]").forEach(btn => btn.addEventListener("click", () => { state.view = btn.dataset.view; render(); }));
  $$("[data-page]").forEach(btn => btn.addEventListener("click", () => { state.page = Number(btn.dataset.page); render(); location.hash = "catalog"; }));
  $$("[data-add]").forEach(btn => btn.addEventListener("click", () => addToCart(btn.dataset.add, state.qty)));
  $$("[data-quick]").forEach(btn => btn.addEventListener("click", () => quickView(btn.dataset.quick)));
  $$("[data-wish]").forEach(btn => btn.addEventListener("click", () => {
    const id = Number(btn.dataset.wish);
    state.wishlist = state.wishlist.includes(id) ? state.wishlist.filter(x => x !== id) : [...state.wishlist, id];
    save();
    render();
  }));
  $$("[data-compare]").forEach(btn => btn.addEventListener("click", () => {
    const id = Number(btn.dataset.compare);
    if (!state.compare.includes(id) && state.compare.length < 3) state.compare.push(id);
    render();
    toast(`Comparison: ${state.compare.length}/3 pieces selected`);
  }));
  $("#viewCompare")?.addEventListener("click", showComparison);
  $("#clearCompare")?.addEventListener("click", () => { state.compare = []; render(); });
  $$("[data-thumb]").forEach(btn => btn.addEventListener("click", () => {
    $("#detailImg").src = btn.dataset.thumb;
    $$(".thumbs button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }));
  $$("[data-qty]").forEach(btn => btn.addEventListener("click", () => {
    state.qty = Math.max(1, state.qty + (btn.dataset.qty === "+" ? 1 : -1));
    $("#qty").value = state.qty;
  }));
  $$("[data-cart-qty]").forEach(btn => btn.addEventListener("click", () => {
    const item = state.cart.find(x => x.id === Number(btn.dataset.cartQty));
    item.qty += Number(btn.dataset.delta);
    state.cart = state.cart.filter(x => x.qty > 0);
    save();
    render();
    $("#cart").classList.add("open");
  }));
  $$("[data-form]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    if (form.dataset.form === "checkout") state.cart = [];
    save();
    render();
    toast("Thank you. A confirmation email workflow is queued in the production plan.");
  }));
}

render();
