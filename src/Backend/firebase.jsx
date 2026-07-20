// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcu0_Kz4-8L_giy1coE3UHoc_WL5OwJ2M",
  authDomain: "ecart-23360.firebaseapp.com",
  projectId: "ecart-23360",
  storageBucket: "ecart-23360.firebasestorage.app",
  messagingSenderId: "82157743650",
  appId: "1:82157743650:web:54510925f1fdc1927ee47b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export let _auth=getAuth(app)