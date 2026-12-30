// Configuration Firebase — I.B.I.A.M. (ibiam-benin)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyC0BeS69L_3zcUOCvyekxH7YeK_Q7e9Ze4",
  authDomain: "ibiam-benin.firebaseapp.com",
  projectId: "ibiam-benin",
  storageBucket: "ibiam-benin.firebasestorage.app",
  messagingSenderId: "548485768685",
  appId: "1:548485768685:web:e95d17bd2312ccd02273e4",
  measurementId: "G-VQNLSESE4N"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
