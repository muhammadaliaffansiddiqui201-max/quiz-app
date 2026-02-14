// config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBcbrUys2i7t0E-rtV8S2tII7jj8GE0q3s",
  authDomain: "quiz-app-9009b.firebaseapp.com",
  projectId: "quiz-app-9009b",
  databaseURL: "https://quiz-app-9009b-default-rtdb.firebaseio.com",
  storageBucket: "quiz-app-9009b.firebasestorage.app",
  messagingSenderId: "574994670384",
  appId: "1:574994670384:web:6ca2490c9d0dfad8201ef5"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);