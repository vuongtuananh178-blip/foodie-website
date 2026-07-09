import { auth } from "./firebase-config.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

/* =========================
   REGISTER
========================= */

export async function registerUser(email, password) {
  return await createUserWithEmailAndPassword(auth, email, password);
}

/* =========================
   LOGIN
========================= */

export async function loginUser(email, password) {
  return await signInWithEmailAndPassword(auth, email, password);
}

/* =========================
   LOGOUT
========================= */

export async function logoutUser() {
  return await signOut(auth);
}

/* =========================
   AUTH STATE
========================= */

export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
