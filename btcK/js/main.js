let PRODUCTS = [];
async function loadProducts() {
  try {
    const res = await fetch("https://api.escuelajs.co/api/v1/products");
    const data = await res.json();
    // chỉ lấy khoảng 20 sản phẩm đầu cho gọn
    PRODUCTS = data.slice(0, 20).map(p => ({
      id: p.id,
      title: p.title,      
      price: p.price,
      img: p.images && p.images[0] ? p.images[0] : 'https://i.imgur.com/i8ihdnQ.jpeg',
      category: p.category?.name?.toLowerCase().includes("men")
        ? "ao-nam"
        : p.category?.name?.toLowerCase().includes("women")
        ? "ao-nu"
        : "quan-nam",
    }));
    renderNewArrivals();
    renderShopGrid('all');  
  } catch (err) {
    console.error("Lỗi tải sản phẩm:", err);
  }
}

// helpers
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const fmt = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + '₫';
const CART_KEY = 'flexmaker_cart_v1';

// render new arrivals on index
function renderNewArrivals(){
  const grid = $('#newGrid');
  if(!grid) return;
  grid.innerHTML = '';
  PRODUCTS.slice(0,6).forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-media"><img src="${p.img}" alt="${p.title}"></div>
      <div class="card-body">
        <div class="card-title">${p.title}</div>
        <div class="card-price">${fmt(p.price)}</div>
        <div class="card-actions">
          <button class="btn small" data-id="${p.id}" data-act="add">THÊM</button>
          <button class="btn small" data-id="${p.id}" data-act="view">XEM</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
} 
// render shop grid (all or category)
function renderShopGrid(filter='all'){
  const grid = $('#shopGrid');
  if(!grid) return;
  grid.innerHTML = '';
  const list = (filter==='all') ? PRODUCTS : PRODUCTS.filter(p=>p.category===filter);
  list.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-media"><img src="${p.img}" alt="${p.title}"></div>
      <div class="card-body">
        <div class="card-title">${p.title}</div>
        <div class="card-price">${fmt(p.price)}</div>
        <div class="card-actions">
          <button class="btn small" data-id="${p.id}" data-act="add">THÊM</button>
          <button class="btn small" data-id="${p.id}" data-act="view">XEM</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// cart functions
function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); }
function updateCartCount(){
  const count = getCart().reduce((s,i)=>s+i.qty,0);
  const el = $('#cartCount'); if(el) el.textContent = count;
  const el2 = $('#cartCountProduct'); if(el2) el2.textContent = count;
}
function addToCart(id){
  const cart = getCart();
  const it = cart.find(x=>x.id===id);
  if(it) it.qty++;
  else cart.push({id, qty:1});
  saveCart(cart);
  updateCartCount();
  alert('Đã thêm vào giỏ');
}

// open product quick view (modal)
function openQuickView(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const modal = $('#quickView');
  const wrap = $('#quickContent');
  if(!wrap) return;
  wrap.innerHTML = `
    <div style="display:flex;gap:16px;flex-wrap:wrap">
      <div style="flex:1;min-width:220px"><img style="width:100%;border-radius:8px" src="${p.img}" alt="${p.title}"></div>
      <div style="flex:1;min-width:220px">
        <h2>${p.title}</h2>
        <p style="color:#666">Category: ${p.category}</p>
        <h3 style="color:#e63946">${fmt(p.price)}</h3>
        <div style="margin-top:12px;display:flex;gap:8px">
          <button id="qAdd" class="btn primary small">Thêm vào giỏ</button>
          <button id="qClose" class="btn outline small">Đóng</button>
        </div>
      </div>
    </div>
  `;
  modal.style.display = 'flex';
  $('#qAdd').onclick = ()=>{ addToCart(p.id); modal.style.display='none'; }
  $('#qClose').onclick = ()=>{ modal.style.display='none'; }
}

// cart modal open
function openCartModal(){
  const modal = $('#cartModal');
  const wrap = $('#cartItems');
  if(!modal || !wrap) return;
  const cart = getCart();
  if(cart.length === 0) wrap.innerHTML = '<p>Giỏ hàng trống</p>';
  else {
    wrap.innerHTML = '';
    let total = 0;
    cart.forEach(ci=>{
      const p = PRODUCTS.find(x=>x.id===ci.id);
      const sub = p.price * ci.qty; total += sub;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `<div><strong>${p.title}</strong><div style="color:#666">${fmt(p.price)} × ${ci.qty}</div></div>
        <div><button class="small dec" data-id="${ci.id}">-</button><button class="small inc" data-id="${ci.id}">+</button></div>`;
      wrap.appendChild(row);
    });
    $('#cartTotal').textContent = fmt(total);
  }
  modal.style.display = 'flex';
}

// handlers
document.addEventListener('click', (e)=>{
  // add/view buttons
  const btn = e.target.closest('button');
  if(btn && btn.dataset && btn.dataset.act){
    const id = Number(btn.dataset.id);
    if(btn.dataset.act === 'add') addToCart(id);
    if(btn.dataset.act === 'view') openQuickView(id);
  }

  // category cards
  if(e.target.matches('.cat-card')){
    const cat = e.target.dataset.cat;
    renderShopGrid(cat);
    window.scrollTo({top: document.getElementById('shop').offsetTop - 80, behavior:'smooth'});
  }

  // see more => show all
  if(e.target.id === 'seeMoreNew'){
    renderShopGrid('all');
    window.scrollTo({top: document.getElementById('shop').offsetTop - 80, behavior:'smooth'});
  }

  // open cart
  if(e.target.id === 'cartBtn') openCartModal();
  if(e.target.id === 'closeCart') $('#cartModal').style.display = 'none';
  if(e.target.id === 'checkoutBtn'){ alert('Thanh toán demo thành công'); localStorage.removeItem(CART_KEY); updateCartCount(); $('#cartModal').style.display='none'; }

  // modal close
  if(e.target.id === 'closeQuick') $('#quickView').style.display='none';

  // inc/dec in cart
  if(e.target.classList.contains('inc') || e.target.classList.contains('dec')){
    const id = Number(e.target.dataset.id);
    const delta = e.target.classList.contains('inc') ? 1 : -1;
    const cart = getCart();
    const it = cart.find(x=>x.id===id);
    if(!it) return;
    it.qty += delta;
    if(it.qty <= 0){ const idx = cart.findIndex(x=>x.id===id); cart.splice(idx,1); }
    saveCart(cart);
    updateCartCount();
    openCartModal();
  }
});

// init
window.addEventListener('DOMContentLoaded', () => {
  loadProducts(); // <== gọi API
  updateCartCount();
  const y = document.getElementById('year');
  if (y) y.innerText = new Date().getFullYear();
});
