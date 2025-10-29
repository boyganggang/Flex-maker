const API_ROOT = "http://localhost:3000/"; // json-server chạy local

async function loadProductsFromAPI() {
  try {
    const res = await fetch(API_ROOT + "products");
    const data = await res.json();
    // ví dụ: hiển thị 24 sản phẩm
    products = data; // gán vào biến products global (nếu bạn dùng global)
    renderProducts(products);
  } catch (err) {
    console.error("Lỗi khi gọi fake API:", err);
  }
}
