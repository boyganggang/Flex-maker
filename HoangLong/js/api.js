let PRODUCTS = [];
const API_KEY_UPSPLASH = "Lx9zxTE9tjzzngzb9wfj7GAw0E5bQK8P0OQNM6e2vKY";

// Hàm lấy ảnh quần áo từ Unsplash (random)
async function getRandomClothesImage() {
  try {
    // gọi API Unsplash để lấy danh sách ảnh có từ khóa "clothes" (tối đa 10 ảnh)
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=tshirt&per_page=20&client_id=${API_KEY_UPSPLASH}`
    );
    const data = await res.json();

    // nếu có danh sách ảnh → chọn ngẫu nhiên 1 tấm
    if (data.results && data.results.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.results.length);
      return data.results[randomIndex].urls.small;
    } else {
      // nếu không có ảnh nào → fallback sang ảnh mặc định
      return "https://picsum.photos/400/400?random";
    }
  } catch (err) {
    console.warn("Không lấy được ảnh từ Unsplash:", err);
    // fallback nếu lỗi mạng hoặc hết giới hạn API
    return "https://picsum.photos/400/400?random";
  }
}

// 🔄 Đoạn trong loadProducts
async function loadProducts() {
  try {
    const res = await fetch("https://api.escuelajs.co/api/v1/products");
    const data = await res.json();

    PRODUCTS = await Promise.all(
      data.slice(0, 20).map(async (p) => {
        // kiểm tra ảnh có hợp lệ không
        let img = await getRandomClothesImage();

        return {
          id: p.id,
          title: p.title,
          price: p.price * 25000,
          img,
          category: p.category?.name?.toLowerCase().includes("men")
            ? "ao-nam"
            : p.category?.name?.toLowerCase().includes("women")
            ? "ao-nu"
            : "quan-nam",
        };
      })
    );

    renderNewArrivals();
    renderShopGrid("all");
  } catch (err) {
    console.error("Lỗi tải sản phẩm:", err);
  }
}

// helpers
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const fmt = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "₫";
const CART_KEY = "flexmaker_cart_v1";

// render new arrivals on index
function renderNewArrivals() {
  const grid = $("#newGrid");
  if (!grid) return;
  grid.innerHTML = "";
  PRODUCTS.slice(0, 6).forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-media"><img src="${p.img}" alt="${p.title}"/></div>
      <div class="card-body">
        <div class="card-title">${p.title}</div>
        <div class="card-price">${fmt(p.price)}</div>
        <div class="card-actions">
          <button class="btn small" data-id="${
            p.id
          }" data-act="add">THÊM</button>
          <button class="btn small" data-id="${
            p.id
          }" data-act="view">XEM</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}
// render shop grid (all or category)
function renderShopGrid(filter = "all") {
  const grid = $("#shopGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const list =
    filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-media"><img src="${p.img}" alt="${p.title}"></div>
      <div class="card-body">
        <div class="card-title">${p.title}</div>
        <div class="card-price">${fmt(p.price)}</div>
        <div class="card-actions">
          <button class="btn small" data-id="${
            p.id
          }" data-act="add">THÊM</button>
          <button class="btn small" data-id="${
            p.id
          }" data-act="view">XEM</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===============================
// === CART FUNCTIONS CẬP NHẬT ===
// ===============================

// Hàm lấy người dùng hiện tại từ localStorage
function getCurrentUser() {
  return localStorage.getItem("currentUser") || null;
}

// Lấy key giỏ hàng theo người dùng (đăng nhập riêng)
function getUserCartKey() {
  const user = getCurrentUser();
  return user ? `flexmaker_cart_${user}` : CART_KEY;
}

// Lấy giỏ hàng hiện tại
function getCart() {
  return JSON.parse(localStorage.getItem(getUserCartKey()) || "[]");
}

// Lưu giỏ hàng hiện tại
function saveCart(c) {
  localStorage.setItem(getUserCartKey(), JSON.stringify(c));
}

// Cập nhật số lượng hiển thị ở icon giỏ hàng
function updateCartCount() {
  const count = getCart().reduce((s, i) => s + i.qty, 0);
  const el = $("#cartCount");
  if (el) el.textContent = count;
  const el2 = $("#cartCountProduct");
  if (el2) el2.textContent = count;
}

// Thêm sản phẩm vào giỏ
function addToCart(id) {
  // nếu chưa đăng nhập thì chặn
  const user = getCurrentUser();
  if (!user) {
    alert("Vui lòng đăng nhập trước khi thêm sản phẩm vào giỏ hàng!");
    return;
  }

  const cart = getCart();
  const it = cart.find((x) => x.id === id);
  if (it) it.qty++;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  updateCartCount();
  alert("Đã thêm vào giỏ");
}

// ===============================
// === MODAL GIỎ HÀNG CẬP NHẬT ===
// ===============================

function openCartModal() {
  const user = getCurrentUser();
  if (!user) {
    alert("Bạn cần đăng nhập để xem giỏ hàng!");
    return;
  }

  const modal = $("#cartModal");
  const wrap = $("#cartItems");
  if (!modal || !wrap) return;

  const cart = getCart();
  wrap.innerHTML = "";

  if (cart.length === 0) {
    wrap.innerHTML = "<p>Giỏ hàng trống</p>";
    $("#cartTotal").textContent = "0₫"; // ✅ reset tổng tiền khi giỏ rỗng
  } else {
    let total = 0;
    cart.forEach((ci) => {
      const p = PRODUCTS.find((x) => x.id === ci.id);
      if (!p) return;
      const sub = p.price * ci.qty;
      total += sub;
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div>
          <strong>${p.title}</strong>
          <div style="color:#666">${fmt(p.price)} × ${ci.qty}</div>
        </div>
        <div>
          <button class="small dec" data-id="${ci.id}">-</button>
          <button class="small inc" data-id="${ci.id}">+</button>
        </div>`;
      wrap.appendChild(row);
    });
    $("#cartTotal").textContent = fmt(total);
  }

  modal.style.display = "flex";
}

// ===============================
// === CHECKOUT CẬP NHẬT ===
// ===============================

document.addEventListener("click", (e) => {
  // ...giữ nguyên phần xử lý khác...

  // mở giỏ
  if (e.target.id === "cartBtn") openCartModal();
  if (e.target.id === "closeCart") $("#cartModal").style.display = "none";

  // nút thanh toán
  if (e.target.id === "checkoutBtn") {
    const user = getCurrentUser();
    if (!user) {
      alert("Bạn cần đăng nhập để thanh toán!");
      return;
    }

    const cart = getCart();
    if (cart.length === 0) {
      alert("Giỏ hàng của bạn đang trống!");
      return;
    }

    // lưu đơn hàng vào tài khoản người dùng
    const userData = JSON.parse(localStorage.getItem(user));
    if (userData) {
      userData.orders = userData.orders || [];
      userData.orders.push({
        id: Date.now(),
        items: cart,
        date: new Date().toLocaleString(),
      });
      localStorage.setItem(user, JSON.stringify(userData));
    }

    alert("Thanh toán demo thành công!");
    localStorage.removeItem(getUserCartKey()); // xóa giỏ của user
    updateCartCount();
    $("#cartModal").style.display = "none";
  }

  // ...phần xử lý inc/dec giữ nguyên...
});

// handlers
document.addEventListener("click", (e) => {
  // add/view buttons
  const btn = e.target.closest("button");
  if (btn && btn.dataset && btn.dataset.act) {
    const id = Number(btn.dataset.id);
    if (btn.dataset.act === "add") addToCart(id);
    if (btn.dataset.act === "view") openQuickView(id);
  }

  // category cards
  if (e.target.matches(".cat-card")) {
    const cat = e.target.dataset.cat;
    renderShopGrid(cat);
    window.scrollTo({
      top: document.getElementById("shop").offsetTop - 80,
      behavior: "smooth",
    });
  }

  // see more => show all
  if (e.target.id === "seeMoreNew") {
    renderShopGrid("all");
    window.scrollTo({
      top: document.getElementById("shop").offsetTop - 80,
      behavior: "smooth",
    });
  }

  // open cart
  if (e.target.id === "cartBtn") openCartModal();
  if (e.target.id === "closeCart") $("#cartModal").style.display = "none";
  if (e.target.id === "checkoutBtn") {
    alert("Thanh toán demo thành công");
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    $("#cartModal").style.display = "none";
  }

  // modal close
  if (e.target.id === "closeQuick") $("#quickView").style.display = "none";

  // inc/dec in cart
  if (
    e.target.classList.contains("inc") ||
    e.target.classList.contains("dec")
  ) {
    const id = Number(e.target.dataset.id);
    const delta = e.target.classList.contains("inc") ? 1 : -1;
    const cart = getCart();
    const it = cart.find((x) => x.id === id);
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) {
      const idx = cart.findIndex((x) => x.id === id);
      cart.splice(idx, 1);
    }
    saveCart(cart);
    updateCartCount();
    openCartModal();
  }
});

// init
window.addEventListener("DOMContentLoaded", async () => {
  await loadProducts(); // <== gọi API
  updateCartCount();
  const y = document.getElementById("year");
  if (y) y.innerText = new Date().getFullYear();
});
