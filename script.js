// ===== Data Produk =====
const products = [
  {
    id: 1,
    name: "Laptop Pro 15",
    category: "Elektronik",
    price: 12500000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Smartphone X1",
    category: "Elektronik",
    price: 4500000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Headphone Wireless",
    category: "Elektronik",
    price: 850000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Kaos Premium Cotton",
    category: "Fashion",
    price: 149000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    name: "Jaket Denim Classic",
    category: "Fashion",
    price: 399000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    name: "Sneakers Urban",
    category: "Fashion",
    price: 599000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Lampu Meja LED",
    category: "Rumah",
    price: 189000,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    name: "Kursi Kerja Ergonomis",
    category: "Rumah",
    price: 1250000,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop"
  },
  {
    id: 9,
    name: "Set Peralatan Dapur",
    category: "Rumah",
    price: 450000,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop"
  },
  {
    id: 10,
    name: "Matras Yoga Premium",
    category: "Olahraga",
    price: 250000,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop"
  },
  {
    id: 11,
    name: "Dumbbell Set 10kg",
    category: "Olahraga",
    price: 350000,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop"
  },
  {
    id: 12,
    name: "Sepatu Lari Pro",
    category: "Olahraga",
    price: 899000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
  }
];

// ===== State =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentFilters = {
  category: "",
  maxPrice: 5000000,
  sort: "default"
};

// ===== Format Rupiah =====
function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

// ===== Render Produk =====
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#94a3b8;padding:40px 0;">Tidak ada produk ditemukan.</p>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <img class="product-img" src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">${formatRupiah(p.price)}</div>
        <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">
          <i class="fas fa-cart-plus"></i> Tambah
        </button>
      </div>
    </div>
  `).join("");
}

// ===== Filter =====
function applyFilters() {
  const category = document.getElementById("filterCategory").value;
  const maxPrice = parseInt(document.getElementById("filterPrice").value);
  const sort = document.getElementById("filterSort").value;

  currentFilters = { category, maxPrice, sort };

  let filtered = products.filter(p => {
    const matchCat = !category || p.category === category;
    const matchPrice = p.price <= maxPrice;
    return matchCat && matchPrice;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  else if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderProducts(filtered);
}

function updatePriceLabel() {
  const val = document.getElementById("filterPrice").value;
  document.getElementById("priceLabel").textContent = formatRupiah(parseInt(val));
}

function resetFilters() {
  document.getElementById("filterCategory").value = "";
  document.getElementById("filterPrice").value = 5000000;
  document.getElementById("filterSort").value = "default";
  updatePriceLabel();
  applyFilters();
}

function filterByCategory(cat) {
  showPage("products");
  document.getElementById("filterCategory").value = cat;
  applyFilters();
}

// ===== Cart Functions =====
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  showToast(`${product.name} ditambahkan ke keranjang`);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  showToast("Produk dihapus dari keranjang");
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  countEl.textContent = totalQty;

  const itemsEl = document.getElementById("cartItems");
  if (!cart.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag" style="font-size:2rem;margin-bottom:8px;display:block;"></i>Keranjang masih kosong</div>`;
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${formatRupiah(item.price)}</p>
          <div class="cart-item-actions">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join("");
  }

  document.getElementById("cartTotal").textContent = formatRupiah(getCartTotal());
  updateSummary();
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("show");
  document.getElementById("cartOverlay").classList.toggle("show");
}

// ===== Checkout Summary =====
function updateSummary() {
  const itemsEl = document.getElementById("summaryItems");
  if (!itemsEl) return;

  if (!cart.length) {
    itemsEl.innerHTML = `<p style="color:#94a3b8;text-align:center;padding:20px 0;">Keranjang kosong</p>`;
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="summary-item">
        <span>${item.name} <span class="qty">x${item.qty}</span></span>
        <span>${formatRupiah(item.price * item.qty)}</span>
      </div>
    `).join("");
  }

  const subtotal = getCartTotal();
  const shipping = cart.length ? 15000 : 0;
  document.getElementById("summarySubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("summaryShipping").textContent = formatRupiah(shipping);
  document.getElementById("summaryTotal").textContent = formatRupiah(subtotal + shipping);
}

// ===== Navigation =====
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));

  if (page === "home") {
    document.getElementById("homePage").classList.add("active");
    document.querySelectorAll(".nav-link")[0]?.classList.add("active");
  } else if (page === "products") {
    document.getElementById("productsPage").classList.add("active");
    document.querySelectorAll(".nav-link")[1]?.classList.add("active");
    applyFilters();
  } else if (page === "checkout") {
    document.getElementById("checkoutPage").classList.add("active");
    document.querySelectorAll(".nav-link")[2]?.classList.add("active");
    updateSummary();
  } else if (page === "success") {
    document.getElementById("successPage").classList.add("active");
  }

  // Close cart if open
  document.getElementById("cartSidebar").classList.remove("show");
  document.getElementById("cartOverlay").classList.remove("show");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToCheckout() {
  if (!cart.length) {
    showToast("Keranjang masih kosong!");
    return;
  }
  showPage("checkout");
}

// ===== Submit Order =====
function submitOrder(e) {
  e.preventDefault();
  if (!cart.length) {
    showToast("Keranjang masih kosong!");
    return;
  }

  const orderId = "TK" + Date.now().toString().slice(-8);
  document.getElementById("orderId").textContent = orderId;

  // Clear cart
  cart = [];
  saveCart();
  document.getElementById("checkoutForm").reset();

  showPage("success");
  showToast("Pesanan berhasil dibuat!");
}

// ===== Toast =====
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
  applyFilters();
});
