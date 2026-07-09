const authBtn = document.getElementById("authBtn");
const authText = document.getElementById("authText");
const authIcon = document.getElementById("authIcon");

const dropdownMenu = document.getElementById("dropdownMenu");
const loginLink = document.getElementById("loginLink");
const dropdownUsername = document.getElementById("dropdownUsername");

const session = JSON.parse(localStorage.getItem("user_session"));

function renderUser(user) {
  authText.textContent = user.username;

  dropdownUsername.textContent = user.username;

  authBtn.style.cursor = "pointer";

  loginLink.textContent = "Đăng xuất";

  loginLink.href = "#";
}

function renderGuest() {
  authText.textContent = "Sign in";

  dropdownUsername.textContent = "Khách";

  loginLink.textContent = "Đăng nhập";

  loginLink.href = "./login.html";
}

function bindDropdown() {
  authBtn.addEventListener("click", function (e) {
    if (!session) return;

    e.preventDefault();

    dropdownMenu.classList.toggle("show");
  });

  document.addEventListener("click", function (e) {
    if (!authBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove("show");
    }
  });
}

function bindLogout() {
  if (!session) return;

  loginLink.addEventListener("click", function (e) {
    e.preventDefault();

    localStorage.removeItem("user_session");

    window.location.reload();
  });
}

// =========================
// Dropdown User
// =========================

authBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (session) {
    dropdownMenu.classList.toggle("show");
  }
});

document.addEventListener("click", function (e) {
  if (!authBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove("show");
  }
});
