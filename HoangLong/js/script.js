// Danh sách sản phẩm
const products = [
  { id: 1, name: "[SMAKER] Brown khaki short-sleeved loose-fit shirt - BIG LOGO KHAKI SHIRT IN BROWN", price: 299000, image: "https://localbrandviet.com/cdn/shop/files/sg-11134201-7rdwh-mc3xsd2ha6jy01.jpg?v=1758146544&width=990" },
  { id: 2, name: "Quần jogger cá tính", price: 459000, image: "https://localbrandviet.com/cdn/shop/files/sg-11134201-7rdxw-lxp7zz1ctc3u45.jpg?v=1758145834&width=713" },
  { id: 3, name: "DirtyCoins "Y" Embroidered Khaki Shirt", price: 599000, image: "https://localbrandviet.com/cdn/shop/files/vn-11134207-7ras8-mb3jn37bc7vb72.jpg?v=1750870558&width=990" },
  { id: 4, name: "DirtyCoins Dragon All Print Shirt - Cream", price: 379000, image: "https://localbrandviet.com/cdn/shop/files/vn-11134207-7ras8-mb3jn37bc7vb72.jpg?v=1750870558&width=990" },
  { id: 5, name: "Áo polo Streetwear", price: 329000, image: "https://dirtycoins.vn/cdn/shop/files/polo1.jpg?v=1728119172" },
  { id: 6, name: "Áo khoác bomber", price: 699000, image: "https://dirtycoins.vn/cdn/shop/files/bomber1.jpg?v=1728119172" },
  { id: 7, name: "Quần short thể thao", price: 259000, image: "https://dirtycoins.vn/cdn/shop/files/short1.jpg?v=1728119172" },
  { id: 8, name: "Mũ lưỡi trai DirtyCap", price: 199000, image: "https://dirtycoins.vn/cdn/shop/files/cap1.jpg?v=1728119172" },
  { id: 9, name: "Áo hoodie zip đen", price: 629000, image: "https://dirtycoins.vn/cdn/shop/files/hoodiezip.jpg?v=1728119172" },
  { id: 10, name: "Quần jean rách gối", price: 499000, image: "https://dirtycoins.vn/cdn/shop/files/jean1.jpg?v=1728119172" }

];

let cart = [];

const productList = document.getElementById("product-list");
const cartContainer = document.getElementById("cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total");

function renderProducts() {
  productList.innerHTML = "";
  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price.toLocaleString()}₫</p>
      <button onclick="addToCart(${p.id})">Thêm vào giỏ</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ${item.price.toLocaleString()}₫ 
    <button onclick="removeFromCart(${index})">❌</button>`;
    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalPrice.textContent = `Tổng: ${total.toLocaleString()}₫`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function toggleCart() {
  cartContainer.classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) return alert("Giỏ hàng trống!");
  alert("Cảm ơn bạn đã mua hàng!");
  cart = [];
  updateCart();
  toggleCart();
}

// Modal Đăng nhập / Đăng ký
const modal = document.getElementById("auth-modal");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const authTitle = document.getElementById("auth-title");

function openAuthModal() {
  modal.style.display = "block";
}

function closeAuthModal() {
  modal.style.display = "none";
}

function switchToRegister() {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
  authTitle.textContent = "Đăng ký";
}

function switchToLogin() {
  registerForm.style.display = "none";
  loginForm.style.display = "block";
  authTitle.textContent = "Đăng nhập";
}

window.onclick = function(event) {
  if (event.target == modal) {
    closeAuthModal();
  }
};

renderProducts();
