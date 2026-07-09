import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAEkH_iyNZSjAkovgUlE9Y5ZoBJlfssBpo",
  authDomain: "fast-food-5dd19.firebaseapp.com",
  projectId: "fast-food-5dd19",
  storageBucket: "fast-food-5dd19.firebasestorage.app",
  messagingSenderId: "500389702798",
  appId: "1:500389702798:web:3a3dc77467f4662958eddf",
  measurementId: "G-0P4MLKQWV6",
};

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
