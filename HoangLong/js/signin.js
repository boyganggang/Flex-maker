// Lấy các phần tử DOM cần dùng
const signinBtn = document.getElementById("signin-btn");
const signupBtn = document.getElementById("signup-btn");
const formTitle = document.getElementById("form-title");

const signinForm = document.getElementById("signin-form");
const signupForm = document.getElementById("signup-form");

// --- 1️⃣ Chuyển đổi giữa form Đăng nhập và Đăng ký ---
signinBtn.addEventListener("click", () => {
  formTitle.textContent = "Sign In";
  signinForm.style.display = "block";
  signupForm.style.display = "none";
  signinBtn.classList.add("active");
  signupBtn.classList.remove("active");
});

signupBtn.addEventListener("click", () => {
  formTitle.textContent = "Sign Up";
  signinForm.style.display = "none";
  signupForm.style.display = "block";
  signupBtn.classList.add("active");
  signinBtn.classList.remove("active");
});

// --- 2️⃣ Xử lý sự kiện Đăng ký ---
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("signupUsername").value.trim();
  const email = document
    .getElementById("signupEmail")
    .value.trim()
    .toLowerCase();
  const password = document.getElementById("signupPassword").value.trim();
  const confirmPassword = document
    .getElementById("confirmPassword")
    .value.trim();

  // Kiểm tra xác nhận mật khẩu
  if (password !== confirmPassword) {
    alert("Mật khẩu xác nhận không khớp!");
    return;
  }

  // Kiểm tra xem email đã tồn tại chưa
  if (localStorage.getItem(email)) {
    alert("Email này đã được đăng ký. Vui lòng đăng nhập!");
    return;
  }

  // Tạo đối tượng người dùng
  const userData = {
    name,
    password,
    cart: [],
    orders: [],
  };

  // Lưu vào localStorage (chuyển sang JSON)
  localStorage.setItem(email, JSON.stringify(userData));

  alert("Đăng ký thành công! Bạn có thể đăng nhập ngay bây giờ.");

  // Reset form và chuyển sang form đăng nhập
  signupForm.reset();
  signinBtn.click();
});

// --- 3️⃣ Xử lý sự kiện Đăng nhập ---
signinForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document
    .getElementById("signinEmail")
    .value.trim()
    .toLowerCase();
  const password = document.getElementById("signinPassword").value.trim();

  // Lấy dữ liệu người dùng từ localStorage
  const storedData = localStorage.getItem(email);

  if (!storedData) {
    alert("Tài khoản không tồn tại. Vui lòng đăng ký trước!");
    return;
  }

  const user = JSON.parse(storedData);

  // Kiểm tra mật khẩu
  if (user.password !== password) {
    alert("Sai mật khẩu! Vui lòng thử lại.");
    return;
  }

  // Lưu trạng thái đăng nhập (tùy chọn)
  localStorage.setItem("currentUser", email);

  alert(`Xin chào ${user.name}! Đăng nhập thành công.`);

  // Điều hướng về trang chủ (index.html)
  window.location.href = "../index.html";
});
