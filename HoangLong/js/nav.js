// Ẩn / hiện link đăng nhập - đăng xuất và hiển thị tên người dùng
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");

if (loginBtn && logoutBtn) {
  // Lấy thông tin người dùng hiện tại
  const currentUserEmail = localStorage.getItem("currentUser");

  if (currentUserEmail) {
    // Có người dùng đăng nhập → Lấy dữ liệu
    const userData = JSON.parse(localStorage.getItem(currentUserEmail));

    // Ẩn nút đăng nhập, hiện nút đăng xuất với tên người dùng
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";

    logoutBtn.textContent = `Đăng xuất (${userData?.name || "User"})`;

    // Khi bấm vào logout → chỉ reload lại trang
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser"); // xóa trạng thái đăng nhập
      location.reload(); // tải lại trang để cập nhật giao diện
    });
  } else {
    // Chưa đăng nhập
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }
}
