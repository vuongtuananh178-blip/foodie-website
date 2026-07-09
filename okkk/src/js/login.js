import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";
import {
  collection,
  query,
  where,
  getDocs,
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

const inpEmail = document.querySelector("#email");
const inpPwd = document.querySelector("#password");
const loginform = document.querySelector("#login-form");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");

const clearErrors = () => {
  emailError.textContent = "";
  passwordError.textContent = "";

  inpEmail.classList.remove("input-error");
  inpPwd.classList.remove("input-error");
};

const showError = (input, element, message) => {
  input.classList.add("input-error");

  element.textContent = message;
};

const handleLogin = function (event) {
  event.preventDefault();

  let email = inpEmail.value.trim();
  let password = inpPwd.value.trim();

  clearErrors();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;

  if (!email) {
    showError(inpEmail, emailError, "Vui lòng nhập Email.");

    isValid = false;
  } else if (!emailRegex.test(email)) {
    showError(inpEmail, emailError, "Email không đúng định dạng.");

    isValid = false;
  }

  if (!password) {
    showError(inpPwd, passwordError, "Vui lòng nhập mật khẩu.");

    isValid = false;
  } else if (password.length < 6) {
    showError(inpPwd, passwordError, "Mật khẩu phải có ít nhất 6 ký tự.");

    isValid = false;
  }

  if (!isValid) return;

  signInWithEmailAndPassword(auth, email, password)
    .then(async (userCredential) => {
      const user = userCredential.user;

      // Tìm tài khoản trong Firestore
      const q = query(
        collection(db, "users"),
        where("email", "==", user.email),
      );

      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        alert("Không tìm thấy thông tin người dùng!");
        return;
      }

      const userData = querySnapshot.docs[0].data();

      // Lưu session
      const userSession = {
        user: {
          email: user.email,

          username: userData.username,
        },

        expiry: new Date().getTime() + 2 * 60 * 60 * 1000,
      };

      localStorage.setItem("user_session", JSON.stringify(userSession));

      alert("Đăng nhập thành công!");

      window.location.href = "index.html";
    })
    .catch((e) => {
      alert("Lỗi: " + e.message);
    });
};

loginform.addEventListener("submit", handleLogin);

// =============================
// Hiện / Ẩn mật khẩu
// =============================

const togglePassword = document.querySelector("#togglePassword");

if (togglePassword) {
  togglePassword.addEventListener("click", () => {
    const icon = togglePassword.querySelector("i");

    if (inpPwd.type === "password") {
      inpPwd.type = "text";
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      inpPwd.type = "password";
      icon.classList.remove("fa-eye-slash");
      icon.style.color = "#ff9800";
      icon.classList.add("fa-eye");
      icon.style.color = "";
    }
  });
}
