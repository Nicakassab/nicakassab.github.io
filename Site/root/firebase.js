import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD1ZFxzOUJ5UjXgQwd9kfrGRD1Ic_WHnww",
  authDomain: "spotify-dmd.firebaseapp.com",
  projectId: "spotify-dmd",
  storageBucket: "spotify-dmd.firebasestorage.app",
  messagingSenderId: "222512352675",
  appId: "1:222512352675:web:90b67c6432ed3b9e651e16"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);