import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// 2. Cấu hình Firebase của bạn (Lấy từ Firebase Console > Project Settings)
const firebaseConfig = {
  apiKey: "AIzaSyDztt0DifTWt9wasN-64EsIwHEZZWkRkbs",
  authDomain: "fast-food-57e01.firebaseapp.com",
  projectId: "fast-food-57e01",
  storageBucket: "fast-food-57e01.firebasestorage.app",
  messagingSenderId: "966989470701",
  appId: "1:966989470701:web:0f6115f1c3c03a6a80a5e4",
  measurementId: "G-YNP6G3EZ4P",
};

// 3. Khởi tạo Firebase và Firestore
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// 4. Lấy các phần tử DOM giao diện
const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

const registerSubmit = document.getElementById("registerSubmit");
const loginSubmit = document.getElementById("loginSubmit");

// Hiệu ứng chuyển đổi qua lại giữa Đăng ký / Đăng nhập
registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

// ==========================================
// CHỨC NĂNG ĐĂNG KÝ (LƯU LÊN FIRESTORE)
// ==========================================
registerSubmit.addEventListener("click", async () => {
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();

  console.log("Đã bấm Sign Up");

  // Kiểm tra xem đã điền đủ thông tin chưa
  if (name === "" || email === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  try {
    // Tham chiếu tới collection 'users' trên Firestore
    const usersRef = collection(db, "users");

    // Kiểm tra xem email này đã tồn tại trên Firestore chưa
    const q = query(usersRef, where("email", "==", email));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      alert("Email already registered!");
      return;
    }

    // Nếu chưa tồn tại, tiến hành thêm tài khoản mới vào Firestore
    await addDoc(usersRef, {
      username: name,
      email: email,
      password: password, // Lưu ý: thực tế nên mã hóa mật khẩu, tạm thời lưu text để test
      createdAt: new Date().toISOString(),
    });

    alert("Register successful! You can now login.");

    // Reset form đăng ký và chuyển sang tab đăng nhập
    document.getElementById("registerName").value = "";
    document.getElementById("registerEmail").value = "";
    document.getElementById("registerPassword").value = "";
    container.classList.remove("active");
  } catch (error) {
    console.error("Error adding document: ", error);
    alert("Registration failed. Please try again.");
  }
});

// ==========================================
// CHỨC NĂNG ĐĂNG NHẬP (KIỂM TRA TRÊN FIRESTORE)
// ==========================================
loginSubmit.addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  console.log("Đã bấm Sign In");

  if (email === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  try {
    const usersRef = collection(db, "users");

    // Tìm user có email và password trùng khớp trên Firestore
    const q = query(
      usersRef,
      where("email", "==", email),
      where("password", "==", password),
    );
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      alert("Invalid email or password!");
      return;
    }

    // Lấy thông tin user tìm thấy
    let userData = {};
    querySnapshot.forEach((doc) => {
      userData = doc.data();
      userData.id = doc.id; // Lưu lại ID tài liệu nếu cần
    });

    // Lưu thông tin đăng nhập hiện tại vào localStorage để các trang sau biết ai đang đăng nhập
    localStorage.setItem("currentUser", JSON.stringify(userData));

    alert("Login successful!");
    window.location.href = "index.html";
  } catch (error) {
    console.error("Error logging in: ", error);
    alert("Login failed. Please try again.");
  }
});
