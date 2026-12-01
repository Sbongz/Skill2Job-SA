
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBwHVi7Xv__l8i7EMDx3vZlAcYBnA61Y68",
  authDomain: "skill2job-sa.firebaseapp.com",
  projectId: "skill2job-sa",
  storageBucket: "skill2job-sa.firebasestorage.app",
  messagingSenderId: "763620659045",
  appId: "1:763620659045:web:9b1699f2a09c1bcd9b5b8c",
  measurementId: "G-2XHSZ0DS8J"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

