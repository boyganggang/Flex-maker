// product.js — load product by ?id=...
const PROD_KEY = 'flexmaker_products';


function $ (s) { return document.querySelector(s); }

function getIdFromURL(){
  const params = new URLSearchParams(location.search);
  return Number(params.get('id') || 1);
}

function renderProductDetail(){
  const id = getIdFromURL();
  const p = PRODUCTS.find(x=>x.id === id) || PRODUCTS[0];
  const wrap = $('#productWrap');
  if(!wrap) return;
  wrap.innerHTML = `
    <div class="product-grid">
      <div class="product-media">
        <img src="${p.img}" alt="${p.title}">
        <div class="thumbs">
          <img src="${p.img}" alt="${p.title}">
          <img src="${p.img}" alt="${p.title}">
          <img src="${p.img}" alt="${p.title}">
        </div>
      </div>
      <div class="product-info">
        <h1>${p.title}</h1>
        <div class="price">${p.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}₫</div>
        <div class="meta">
          <p><strong>Thông tin sản phẩm</strong></p>
          <ul>
            <li>Unisex</li>
            <li>Washed</li>
            <li>100% Cotton</li>
          </ul>
        </div>
        <div class="selectors">
          <div>Size:
            <button class="size-btn">M</button>
            <button class="size-btn">L</button>
            <button class="size-btn">XL</button>
          </div>
          <div>Color:
            <button class="color-dot" style="background:#000"></button>
            <button class="color-dot" style="background:#c0c0c0"></button>
          </div>
          <div>Quantity:
            <button id="decQty" class="small">-</button>
            <input id="qtyInput" value="1" style="width:40px;text-align:center" />
            <button id="incQty" class="small">+</button>
          </div>
        </div>
        <div style="margin-top:12px">
          <button id="addToCartProduct" class="btn primary">THÊM VÀO GIỎ HÀNG</button>
        </div>
      </div>
    </div>
  `;

  // attach handlers
  $('#incQty').onclick = ()=>{ $('#qtyInput').value = Number($('#qtyInput').value||1) + 1; };
  $('#decQty').onclick = ()=>{ $('#qtyInput').value = Math.max(1, Number($('#qtyInput').value||1) - 1); };
  $('#addToCartProduct').onclick = ()=>{
    const qty = Number($('#qtyInput').value||1);
    const cart = JSON.parse(localStorage.getItem('flexmaker_cart_v1') || '[]');
    const it = cart.find(x=>x.id===p.id);
    if(it) it.qty += qty; else cart.push({id:p.id, qty});
    localStorage.setItem('flexmaker_cart_v1', JSON.stringify(cart));
    alert('Đã thêm vào giỏ');
    // update cart count on header if main.js loaded
    if(window.updateCartCount) window.updateCartCount();
  };

  // render other products
  const other = document.getElementById('otherGrid');
  if(other){
    other.innerHTML = '';
    PRODUCTS.filter(x=>x.id !== p.id).slice(0,4).forEach(op=>{
      const c = document.createElement('div'); c.className = 'card';
      c.innerHTML = `<div class="card-media"><img src="${op.img}"></div><div class="card-body"><div class="card-title">${op.title}</div><div class="card-price">${op.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}₫</div></div>`;
      other.appendChild(c);
    });
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderProductDetail();
  const y2 = document.getElementById('year2'); if(y2) y2.textContent = new Date().getFullYear();
});
                        