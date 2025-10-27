// app/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    // Pastikan nilai-nilai ini diapit tanda kutip
    apiKey: "AIzaSyDR_62EbGl9H17D8FMAlnA-DhbI8uMIWtU", 
    
    // 💡 INI SANGAT KRUSIAL untuk Autentikasi
    authDomain: "gloriacareers-f6134.firebaseapp.com",
    
    projectId: "gloriacareers-f6134",
    storageBucket: "gloriacareers-f6134.firebasestorage.app",
    messagingSenderId: 1047115770981, 
    appId: "1:1047115770981:android:c00b3118ee4abb87e96a8c", 
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
// 💡 Pastikan getAuth(app) dipanggil dengan benar
const auth = getAuth(app); 
const db = getFirestore(app);

// Export modul
export { app, auth, db };
export default app;