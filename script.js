/* ══════════════════════════════════════════════════════════
   NEXA E-COMMERCE — script.js
   Next-Gen Shopping Platform | College Major Project
══════════════════════════════════════════════════════════ */

"use strict";

/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const products = [
  {
    id: 1,
    name: "SoundMax Pro ANC",
    category: "electronics",
    emoji: "🎧",
    price: 7199,
    oldPrice: 9999,
    rating: 4.8,
    reviews: 2341,
    tag: "HOT",
    ar: true,
    desc: "Industry-leading active noise cancellation with 40-hour battery life. Premium drivers deliver crystal-clear sound for work and music.",
    tags: ["Wireless", "ANC", "40hr Battery", "Foldable"],
  },
  {
    id: 2,
    name: "Air Cloud Runner X",
    category: "footwear",
    emoji: "👟",
    price: 4299,
    oldPrice: 5999,
    rating: 4.7,
    reviews: 1892,
    tag: "NEW",
    ar: true,
    desc: "Ultra-lightweight running shoe with cloud cushioning technology. Perfect for daily runs and casual wear.",
    tags: ["Lightweight", "Cushioned", "Breathable", "Unisex"],
  },
  {
    id: 3,
    name: "ProWatch Ultra 5",
    category: "electronics",
    emoji: "⌚",
    price: 12499,
    oldPrice: 16999,
    rating: 4.9,
    reviews: 4123,
    tag: "SALE",
    ar: false,
    desc: "Advanced health monitoring with ECG, SpO2, and GPS. AMOLED display with 7-day battery. The complete health companion.",
    tags: ["GPS", "ECG", "AMOLED", "Water-Resistant"],
  },
  {
    id: 4,
    name: "Silk Bloom Dress",
    category: "fashion",
    emoji: "👗",
    price: 2199,
    oldPrice: 3500,
    rating: 4.6,
    reviews: 890,
    tag: "",
    ar: false,
    desc: "Elegant midi dress in premium satin silk with floral print. Perfect for celebrations, parties, and evening outings.",
    tags: ["Midi Length", "Satin Silk", "Floral", "Party Wear"],
  },
  {
    id: 5,
    name: "Wireless Earbuds Z",
    category: "electronics",
    emoji: "🎵",
    price: 2799,
    oldPrice: 3999,
    rating: 4.5,
    reviews: 3201,
    tag: "HOT",
    ar: false,
    desc: "True wireless stereo earbuds with 6-hour playtime and 24-hour charging case. IPX5 water resistant for workouts.",
    tags: ["TWS", "IPX5", "30hr Total", "Compact"],
  },
  {
    id: 6,
    name: "Urban Drift Jacket",
    category: "fashion",
    emoji: "🧥",
    price: 3499,
    oldPrice: 5999,
    rating: 4.7,
    reviews: 654,
    tag: "NEW",
    ar: false,
    desc: "Streetwear-inspired oversized jacket with water-repellent shell. Multiple pockets for the city on the move.",
    tags: ["Oversized", "Water-Repellent", "Streetwear", "Unisex"],
  },
  {
    id: 7,
    name: "HoloLens Shade AR",
    category: "electronics",
    emoji: "🕶️",
    price: 6999,
    oldPrice: 9500,
    rating: 4.8,
    reviews: 1120,
    tag: "",
    ar: true,
    desc: "Smart sunglasses with built-in AR display overlay, UV400 protection, and Bluetooth audio. The future of eyewear.",
    tags: ["AR Display", "UV400", "Bluetooth", "Smart"],
  },
  {
    id: 8,
    name: "Terra Hiker Pro",
    category: "footwear",
    emoji: "🥾",
    price: 5299,
    oldPrice: 7500,
    rating: 4.6,
    reviews: 445,
    tag: "",
    ar: true,
    desc: "All-terrain hiking boot with Gore-Tex waterproofing and Vibram outsole. Built for serious trails and adventures.",
    tags: ["Waterproof", "Vibram Sole", "Ankle Support", "Trail"],
  },
  {
    id: 9,
    name: "Glow Serum Pro",
    category: "beauty",
    emoji: "✨",
    price: 1299,
    oldPrice: 2199,
    rating: 4.7,
    reviews: 2890,
    tag: "HOT",
    ar: false,
    desc: "Vitamin C and hyaluronic acid brightening serum. Clinically tested for radiant, youthful skin in 4 weeks.",
    tags: ["Vitamin C", "Hyaluronic Acid", "Anti-aging", "Brightening"],
  },
  {
    id: 10,
    name: "Smart Lamp Max",
    category: "home",
    emoji: "💡",
    price: 2499,
    oldPrice: 3999,
    rating: 4.5,
    reviews: 780,
    tag: "NEW",
    ar: true,
    desc: "16 million colour smart LED lamp with voice control, app control, and circadian rhythm scheduling.",
    tags: ["Voice Control", "16M Colours", "App Control", "Energy Saving"],
  },
  {
    id: 11,
    name: "PowerCore Elite 20K",
    category: "electronics",
    emoji: "🔋",
    price: 1899,
    oldPrice: 2999,
    rating: 4.6,
    reviews: 5421,
    tag: "SALE",
    ar: false,
    desc: "20,000 mAh power bank with 65W PD fast charge. Charge your laptop, tablet, and phone simultaneously.",
    tags: ["20000mAh", "65W PD", "3 Ports", "Slim Design"],
  },
  {
    id: 12,
    name: "Luxe Silk Kurta Set",
    category: "fashion",
    emoji: "👘",
    price: 4299,
    oldPrice: 6500,
    rating: 4.8,
    reviews: 1230,
    tag: "NEW",
    ar: false,
    desc: "Handcrafted pure silk kurta with matching palazzo pants and dupatta. Embroidered details with premium finish.",
    tags: ["Pure Silk", "Handcrafted", "Ethnic", "Set of 3"],
  },
];

const deals = [
  { id: 101, name: "iPad Air 2025", emoji: "📱", newPrice: 34999, oldPrice: 49999, off: 30, sold: 68 },
  { id: 102, name: "Kindle Paperwhite", emoji: "📚", newPrice: 7999, oldPrice: 12999, off: 38, sold: 82 },
  { id: 103, name: "Smart Speaker Max", emoji: "🔊", newPrice: 3499, oldPrice: 5999, off: 42, sold: 55 },
  { id: 104, name: "Running Pro Shoes", emoji: "👟", newPrice: 2199, oldPrice: 4500, off: 51, sold: 91 },
  { id: 105, name: "Fitness Tracker S4", emoji: "💪", newPrice: 1999, oldPrice: 3999, off: 50, sold: 74 },
  { id: 106, name: "Coffee Maker Pro", emoji: "☕", newPrice: 4299, oldPrice: 7999, off: 46, sold: 38 },
];

const reviewsData = [
  {
    stars: 5,
    text: "The AR try-on feature is absolutely mind-blowing! I placed a sofa in my living room virtually before buying — saved me from a terrible mistake. Never shopping any other way again!",
    avatar: "👩",
    name: "Priya Sharma",
    sub: "Mumbai • Verified Buyer",
  },
  {
    stars: 5,
    text: "The AI told me 'you'd love earth-tone sneakers under ₹3000' and IT WAS RIGHT. I didn't even know what I wanted and it nailed it. Genuinely impressed by the recommendation engine.",
    avatar: "👨",
    name: "Rahul Gupta",
    sub: "Delhi • Verified Buyer",
  },
  {
    stars: 5,
    text: "Ordered at 4 PM, delivered by 6 PM. The 2-hour delivery is not a gimmick — it actually works! Plus the live tracking is super smooth. This is how shopping should be.",
    avatar: "👩‍💼",
    name: "Anjali Verma",
    sub: "Bengaluru • Verified Buyer",
  },
  {
    stars: 5,
    text: "The checkout was seamless and I loved the cart experience. Returns were also super easy — they picked up from my door within 24 hours. 10/10 customer experience.",
    avatar: "🧑",
    name: "Arjun Patel",
    sub: "Ahmedabad • Verified Buyer",
  },
  {
    stars: 5,
    text: "Best ecommerce experience in India hands down. The product quality matched exactly what I saw in the AR preview. Very trustworthy platform — will recommend to everyone.",
    avatar: "👩‍🦱",
    name: "Neha Singh",
    sub: "Hyderabad • Verified Buyer",
  },
  {
    stars: 4,
    text: "Flash deals are unreal. Got 50% off on my fitness tracker and it arrived the same day. The AI suggestions are surprisingly accurate too. Wish there were more beauty options.",
    avatar: "🧔",
    name: "Vikram Khanna",
    sub: "Pune • Verified Buyer",
  },
];

const aiReplies = {
  default: [
    "I'll find that for you right away! 🔍 Checking our entire catalog for the best matches...",
    "Great question! Based on current trends and your query, let me suggest some top picks for you.",
    "Our AI recommends checking the Electronics and Footwear sections — they have excellent deals right now! ⚡",
  ],
  shoe: [
    "I found 8 amazing shoe options for you! 👟 The Air Cloud Runner X (₹4,299) is our top pick with AR try-on available. Want me to filter by size?",
    "For casual shoes under ₹3000, our Terra collection is perfect. The Air Cloud Runner is lightweight and AR-enabled for virtual try-on!",
  ],
  budget: [
    "Smart shopping! 🧠 I'm filtering products within your budget with the highest ratings. Check our Flash Deals section for even better value!",
    "Great budget choice! You'll find premium quality in our Flash Deals section right now — up to 51% off today only! ⚡",
  ],
  electronics: [
    "Top electronics right now: SoundMax Pro ANC (₹7,199) and ProWatch Ultra 5 (₹12,499) — both rated 4.8★+ and highly reviewed! 🎧⌚",
    "Our electronics section has amazing deals! The PowerCore Elite 20K is a bestseller at ₹1,899 with 65W fast charging. Want to see more?",
  ],
  fashion: [
    "Trending in fashion this season: Urban Drift Jacket (₹3,499) and the stunning Luxe Silk Kurta Set (₹4,299) with hand embroidery! 👗🧥",
    "For party outfits, our Silk Bloom Dress is perfect at ₹2,199! Great for celebrations and evening events. Shall I add it to your wishlist?",
  ],
  beauty: [
    "Our bestselling Glow Serum Pro is only ₹1,299 — down from ₹2,199! Clinically tested with Vitamin C and Hyaluronic Acid. ✨ Rated 4.7★ by 2,890 buyers!",
  ],
  home: [
    "For home decor, the Smart Lamp Max is incredible at ₹2,499 — 16 million colours with voice and app control! Also AR-enabled so you can preview it in your room. 💡",
  ],
  greeting: [
    "Hi there! 👋 I'm your NEXA AI Stylist. Tell me what you're looking for — occasion, budget, style preference — and I'll find the perfect products for you!",
  ],
};

/* ══════════════════════════════════════
   STATE
══════════════════════════════════════ */
let cart = [];
let wishlist = [];
let currentFilter = "all";
let toastTimer = null;

/* ══════════════════════════════════════
   UTILITY
══════════════════════════════════════ */
function fmt(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/* ══════════════════════════════════════
   RENDER PRODUCTS
══════════════════════════════════════ */
function renderProducts(filter = "all") {
  currentFilter = filter;

  // update filter button states
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  const activeId = filter === "all" ? "f-all" : "f-" + filter;
  const activeBtn = document.getElementById(activeId);
  if (activeBtn) activeBtn.classList.add("active");

  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);
  const grid = document.getElementById("products-grid");

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px;color:var(--muted)">
      <div style="font-size:48px;margin-bottom:16px">🔍</div>
      <div style="font-size:18px;font-weight:600;margin-bottom:8px;">No products found</div>
      <div style="font-size:14px;">Try a different category or search term.</div>
    </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s;" onclick="openQV(${p.id})">
      <div class="product-img">
        <span>${p.emoji}</span>
        <div class="product-actions">
          <div class="p-action" onclick="event.stopPropagation(); addWishlist(${p.id})" title="Add to Wishlist">❤️</div>
          ${p.ar ? `<div class="p-action" onclick="event.stopPropagation(); openAR('${p.emoji}')" title="AR Try-On">🔮</div>` : ""}
          <div class="p-action" onclick="event.stopPropagation(); openQV(${p.id})" title="Quick View">👁️</div>
        </div>
        ${p.tag ? `<div class="product-tag">${p.tag}</div>` : ""}
        ${p.ar ? `<div class="ar-badge">🔮 AR</div>` : ""}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <div class="stars">${"★".repeat(Math.floor(p.rating))}${"☆".repeat(5 - Math.floor(p.rating))}</div>
          <span style="font-size:13px;font-weight:700;">${p.rating}</span>
          <span class="rating-count">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${fmt(p.price)}
            ${p.oldPrice ? `<span class="old">${fmt(p.oldPrice)}</span>` : ""}
          </div>
          <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})">Add +</button>
        </div>
      </div>
    </div>`
    )
    .join("");
}

/* ══════════════════════════════════════
   RENDER DEALS
══════════════════════════════════════ */
function renderDeals() {
  document.getElementById("deals-grid").innerHTML = deals
    .map(
      (d) => `
    <div class="deal-card">
      <div class="deal-img">${d.emoji}</div>
      <div class="deal-info">
        <div class="deal-name">${d.name}</div>
        <div class="deal-prices">
          <span class="deal-new">${fmt(d.newPrice)}</span>
          <span class="deal-old">${fmt(d.oldPrice)}</span>
          <span class="deal-off">-${d.off}%</span>
        </div>
        <div class="deal-progress">
          <div class="deal-progress-bar" style="width:${d.sold}%"></div>
        </div>
        <div class="deal-sold">${d.sold}% sold</div>
      </div>
    </div>`
    )
    .join("");
}

/* ══════════════════════════════════════
   RENDER REVIEWS
══════════════════════════════════════ */
function renderReviews() {
  document.getElementById("reviews-grid").innerHTML = reviewsData
    .map(
      (r, i) => `
    <div class="review-card" style="animation-delay:${i * 0.1}s;">
      <div class="review-stars">${"★".repeat(r.stars)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <div class="review-avatar">${r.avatar}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-sub">${r.sub}</div>
        </div>
      </div>
    </div>`
    )
    .join("");
}

/* ══════════════════════════════════════
   CART FUNCTIONS
══════════════════════════════════════ */
function addToCart(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  const existing = cart.find((x) => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  updateCartUI();
  openCart();
  showToast(`🛒 ${p.name} added to cart!`);
}

function changeQty(id, delta) {
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((x) => x.id !== id);
  }
  updateCartUI();
}

function removeItem(id) {
  const item = cart.find((x) => x.id === id);
  if (item) showToast(`🗑️ ${item.name} removed from cart`);
  cart = cart.filter((x) => x.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((a, b) => a + b.qty, 0);
  const subtotal = cart.reduce((a, b) => a + b.price * b.qty, 0);
  const delivery = subtotal >= 999 ? 0 : 99;
  const grand = subtotal + delivery;

  // badge
  document.getElementById("cart-count").textContent = totalQty;
  document.getElementById("cart-badge-drawer").textContent = `(${totalQty})`;
  document.getElementById("cart-total").textContent = fmt(subtotal);
  document.getElementById("cart-grand-total").textContent = fmt(grand);
  document.getElementById("delivery-text").textContent = delivery === 0 ? "FREE 🎉" : fmt(delivery);

  const list = document.getElementById("cart-items-list");
  if (cart.length === 0) {
    list.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon">🛒</div>
      <div>Your cart is empty</div>
      <p>Add some products to get started!</p>
    </div>`;
  } else {
    list.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${fmt(item.price * item.qty)}</div>
          <div class="qty-control">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeItem(${item.id})" title="Remove">✕</button>
      </div>`
      )
      .join("");
  }
}

function openCart() {
  document.getElementById("cart-overlay").classList.add("open");
  document.getElementById("cart-drawer").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cart-overlay").classList.remove("open");
  document.getElementById("cart-drawer").classList.remove("open");
  document.body.style.overflow = "";
}

function checkout() {
  if (cart.length === 0) {
    showToast("🛒 Your cart is empty! Add some products first.");
    return;
  }
  closeCart();
  showToast("✅ Order placed! Delivering within 2 hours 🚀");
  cart = [];
  updateCartUI();
}

/* ══════════════════════════════════════
   WISHLIST FUNCTIONS
══════════════════════════════════════ */
function addWishlist(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  if (!wishlist.find((x) => x.id === id)) {
    wishlist.push(p);
    document.getElementById("wishlist-count").textContent = wishlist.length;
    showToast(`❤️ ${p.name} added to wishlist!`);
  } else {
    wishlist = wishlist.filter((x) => x.id !== id);
    document.getElementById("wishlist-count").textContent = wishlist.length;
    showToast(`💔 ${p.name} removed from wishlist`);
  }
  updateWishlistUI();
}

function updateWishlistUI() {
  const list = document.getElementById("wishlist-items-list");
  if (wishlist.length === 0) {
    list.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon">❤️</div>
      <div>No wishlist items yet</div>
      <p>Click ❤️ on any product to save it here.</p>
    </div>`;
  } else {
    list.innerHTML = wishlist
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${fmt(item.price)}</div>
        </div>
        <button class="add-to-cart" onclick="addToCart(${item.id});closeWishlistDrawer();" style="font-size:12px;padding:8px 14px;">Add to Cart</button>
      </div>`
      )
      .join("");
  }
}

function openWishlistDrawer() {
  document.getElementById("wishlist-overlay").classList.add("open");
  document.getElementById("wishlist-drawer").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeWishlistDrawer() {
  document.getElementById("wishlist-overlay").classList.remove("open");
  document.getElementById("wishlist-drawer").classList.remove("open");
  document.body.style.overflow = "";
}

/* ══════════════════════════════════════
   QUICK VIEW MODAL
══════════════════════════════════════ */
function openQV(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;

  document.getElementById("qv-img").textContent = p.emoji;
  document.getElementById("qv-cat").textContent = p.category;
  document.getElementById("qv-name").textContent = p.name;
  document.getElementById("qv-price").textContent = fmt(p.price) + (p.oldPrice ? `  ` : "");
  document.getElementById("qv-desc").textContent = p.desc;
  document.getElementById("qv-rating").innerHTML = `
    <div class="stars">${"★".repeat(Math.floor(p.rating))}${"☆".repeat(5 - Math.floor(p.rating))}</div>
    <span style="font-size:13px;font-weight:700;">${p.rating}</span>
    <span class="rating-count">(${p.reviews.toLocaleString()} reviews)</span>`;
  document.getElementById("qv-tags").innerHTML = (p.tags || [])
    .map((t) => `<span class="qv-tag">${t}</span>`)
    .join("");

  const addBtn = document.getElementById("qv-add-btn");
  addBtn.onclick = () => { addToCart(id); closeQV(); };

  const wishBtn = document.getElementById("qv-wish-btn");
  wishBtn.onclick = () => addWishlist(id);

  document.getElementById("qv-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeQV() {
  document.getElementById("qv-modal").classList.remove("open");
  document.body.style.overflow = "";
}

/* ══════════════════════════════════════
   AR MODAL
══════════════════════════════════════ */
function openAR(emoji) {
  document.getElementById("ar-product-emoji").textContent = emoji;
  document.getElementById("ar-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeAR() {
  document.getElementById("ar-modal").classList.remove("open");
  document.body.style.overflow = "";
}

function captureAR() {
  showToast("📸 AR snapshot saved to your gallery!");
  closeAR();
}

/* ══════════════════════════════════════
   SEARCH
══════════════════════════════════════ */
function searchProducts(q) {
  const resultBox = document.getElementById("search-results");

  if (!q || q.trim().length < 2) {
    resultBox.classList.remove("visible");
    renderProducts(currentFilter);
    return;
  }

  const query = q.toLowerCase().trim();
  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      (p.tags || []).some((t) => t.toLowerCase().includes(query))
  );

  if (results.length > 0) {
    resultBox.innerHTML = results
      .slice(0, 5)
      .map(
        (p) => `
      <div class="search-result-item" onclick="openQV(${p.id}); document.getElementById('search-input').value=''; document.getElementById('search-results').classList.remove('visible');">
        <span class="sr-emoji">${p.emoji}</span>
        <span class="sr-name">${p.name}</span>
        <span class="sr-price">${fmt(p.price)}</span>
      </div>`
      )
      .join("");
    resultBox.classList.add("visible");
  } else {
    resultBox.innerHTML = `<div style="padding:16px;text-align:center;color:var(--muted);font-size:13px;">No results for "${q}"</div>`;
    resultBox.classList.add("visible");
  }

  // also filter the main grid
  const grid = document.getElementById("products-grid");
  grid.innerHTML = results
    .map(
      (p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s;" onclick="openQV(${p.id})">
      <div class="product-img">
        <span>${p.emoji}</span>
        ${p.ar ? `<div class="ar-badge">🔮 AR</div>` : ""}
        ${p.tag ? `<div class="product-tag">${p.tag}</div>` : ""}
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <div class="product-price">${fmt(p.price)}</div>
          <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})">Add +</button>
        </div>
      </div>
    </div>`
    )
    .join("");

  if (results.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px;color:var(--muted)">
      <div style="font-size:48px;margin-bottom:16px">🔍</div>
      <div style="font-size:18px;font-weight:600;margin-bottom:8px;">No results found</div>
      <div>Try searching for "shoes", "watch", "jacket" etc.</div>
    </div>`;
  }
}

/* ══════════════════════════════════════
   FILTER FUNCTIONS
══════════════════════════════════════ */
function filterAll() {
  renderProducts("all");
  scrollTo("products");
}

function filterCategory(cat) {
  renderProducts(cat);
  scrollTo("products");
}

/* ══════════════════════════════════════
   AI CHAT
══════════════════════════════════════ */
function sendAI() {
  const input = document.getElementById("ai-input");
  const msg = input.value.trim();
  if (!msg) return;
  sendAIMsg(msg);
  input.value = "";
}

function sendAIMsg(msg) {
  // Remove suggestion chips if present
  const chips = document.querySelector(".ai-suggestions");
  if (chips) chips.remove();

  addAIMsg(msg, "user");

  // Show typing indicator
  setTimeout(() => {
    addAIMsg("", "typing");

    setTimeout(() => {
      // Remove typing
      const typing = document.querySelector(".msg.typing");
      if (typing) typing.remove();

      // Pick reply
      const lower = msg.toLowerCase();
      let reply;
      if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) {
        reply = aiReplies.greeting[0];
      } else if (lower.includes("shoe") || lower.includes("footwear") || lower.includes("sneaker") || lower.includes("boot")) {
        reply = aiReplies.shoe[Math.floor(Math.random() * aiReplies.shoe.length)];
      } else if (lower.includes("budget") || lower.includes("₹") || /\d{3,}/.test(msg) || lower.includes("cheap") || lower.includes("affordable")) {
        reply = aiReplies.budget[Math.floor(Math.random() * aiReplies.budget.length)];
      } else if (lower.includes("electron") || lower.includes("phone") || lower.includes("watch") || lower.includes("earb") || lower.includes("headphone") || lower.includes("gadget")) {
        reply = aiReplies.electronics[Math.floor(Math.random() * aiReplies.electronics.length)];
      } else if (lower.includes("fashion") || lower.includes("dress") || lower.includes("jacket") || lower.includes("outfit") || lower.includes("cloth") || lower.includes("kurta") || lower.includes("party")) {
        reply = aiReplies.fashion[Math.floor(Math.random() * aiReplies.fashion.length)];
      } else if (lower.includes("beauty") || lower.includes("serum") || lower.includes("skin") || lower.includes("makeup")) {
        reply = aiReplies.beauty[0];
      } else if (lower.includes("home") || lower.includes("lamp") || lower.includes("decor") || lower.includes("furniture")) {
        reply = aiReplies.home[0];
      } else {
        reply = aiReplies.default[Math.floor(Math.random() * aiReplies.default.length)];
      }

      addAIMsg(reply, "bot");
    }, 1600);
  }, 200);
}

function addAIMsg(text, type) {
  const msgs = document.getElementById("ai-messages");
  const div = document.createElement("div");
  div.className = `msg ${type}`;
  if (type === "typing") {
    div.innerHTML = `<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>`;
  } else {
    div.textContent = text;
  }
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

/* ══════════════════════════════════════
   FLASH DEALS TIMER
══════════════════════════════════════ */
const endTime = Date.now() + (8 * 3600 + 34 * 60 + 12) * 1000;

function updateTimer() {
  const diff = Math.max(0, endTime - Date.now());
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("t-h").textContent = String(h).padStart(2, "0");
  document.getElementById("t-m").textContent = String(m).padStart(2, "0");
  document.getElementById("t-s").textContent = String(s).padStart(2, "0");
}

setInterval(updateTimer, 1000);
updateTimer();

/* ══════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════ */
const cursorDot = document.getElementById("cursor");
const cursorRing = document.getElementById("cursor-ring");

document.addEventListener("mousemove", (e) => {
  cursorDot.style.left = e.clientX + "px";
  cursorDot.style.top = e.clientY + "px";
  cursorRing.style.left = e.clientX + "px";
  cursorRing.style.top = e.clientY + "px";
});

document.querySelectorAll("button, a, .product-card, .cat-card, .deal-card, .icon-btn, .ai-chip, .filter-btn").forEach((el) => {
  el.addEventListener("mouseenter", () => cursorDot.classList.add("hover"));
  el.addEventListener("mouseleave", () => cursorDot.classList.remove("hover"));
});

/* ══════════════════════════════════════
   TOAST
══════════════════════════════════════ */
function showToast(msg) {
  if (toastTimer) clearTimeout(toastTimer);
  document.getElementById("toast-msg").textContent = msg;
  const t = document.getElementById("toast");
  t.classList.add("show");
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ══════════════════════════════════════
   NEWSLETTER
══════════════════════════════════════ */
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById("nl-email").value;
  if (email) {
    showToast("🎉 Subscribed! 15% off code sent to " + email);
    document.getElementById("nl-email").value = "";
  }
}

/* ══════════════════════════════════════
   COUNTER ANIMATION
══════════════════════════════════════ */
function animateCount(el, target, suffix = "") {
  let curr = 0;
  const duration = 1800;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    curr = Math.min(curr + step, target);
    el.textContent = Math.floor(curr).toLocaleString("en-IN") + suffix;
    if (curr >= target) clearInterval(timer);
  }, 16);
}

/* ══════════════════════════════════════
   SCROLL REVEAL (Intersection Observer)
══════════════════════════════════════ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ══════════════════════════════════════
   NAVBAR SCROLL EFFECT
══════════════════════════════════════ */
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* ══════════════════════════════════════
   CLOSE DROPDOWNS ON OUTSIDE CLICK
══════════════════════════════════════ */
document.addEventListener("click", (e) => {
  const resultBox = document.getElementById("search-results");
  if (!e.target.closest(".search-bar")) {
    resultBox.classList.remove("visible");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    closeWishlistDrawer();
    closeAR();
    closeQV();
  }
});

/* ══════════════════════════════════════
   LOADING SCREEN → INIT
══════════════════════════════════════ */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");

    // Animate counters after loader hides
    animateCount(document.getElementById("count1"), 10000, "+");
    animateCount(document.getElementById("count2"), 250000, "+");
    animateCount(document.getElementById("count3"), 500, "+");
  }, 2100);
});

/* ══════════════════════════════════════
   INIT — render all sections
══════════════════════════════════════ */
renderProducts("all");
renderDeals();
renderReviews();
