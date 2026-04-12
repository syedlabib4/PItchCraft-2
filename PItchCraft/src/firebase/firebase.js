import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC8zJchLBWv-YuhJDOJi92hfYJfriUx-hE",
  authDomain: "fir-authentication-b6686.firebaseapp.com",
  projectId: "fir-authentication-b6686",
  storageBucket: "fir-authentication-b6686.firebasestorage.app",
  messagingSenderId: "472582818513",
  appId: "1:472582818513:web:d4069ad3757b4d11d753f0",
  measurementId: "G-Y1X5H16MDJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, app, db };
