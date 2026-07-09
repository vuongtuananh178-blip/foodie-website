import { db } from "./firebase-config.js";
import { registerUser } from "./auth-service.js";

import {
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

const inpUsername = document.querySelector("#username");
const inpEmail = document.querySelector("#email");
const inpPwd = document.querySelector("#password");
const inpConfirmPwd = document.querySelector("#confirm-password");
const registerForm = document.querySelector("#register-form");

async function handleRegister(event) {
  event.preventDefault();

  const username = inpUsername.value.trim();
  const email = inpEmail.value.trim();
  const password = inpPwd.value;
  const confirmPassword = inpConfirmPwd.value;

  const role_id = 2;

  if (!username || !email || !password || !confirmPassword) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (password.length < 6) {
    alert("Mật khẩu phải có ít nhất 6 ký tự!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Mật khẩu xác nhận không khớp!");
    return;
  }

  try {
    // Đăng ký tài khoản Firebase
    const userCredential = await registerUser(email, password);

    const user = userCredential.user;

    // Lưu hồ sơ người dùng
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      username,
      email,
      role_id,
      balance: 0,
      createdAt: new Date().toISOString(),
    });

    alert("Đăng ký thành công!");

    window.location.href = "./login.html";
  } catch (error) {
    switch (error.code) {
      case "auth/email-already-in-use":
        alert("Email đã được sử dụng.");
        break;

      case "auth/invalid-email":
        alert("Email không hợp lệ.");
        break;

      case "auth/weak-password":
        alert("Mật khẩu quá yếu.");
        break;

      default:
        alert(error.message);
    }
  }
}

registerForm.addEventListener("submit", handleRegister);
