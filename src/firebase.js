// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDsqx6ANCEgawTfRasHXrcXoKKcATMUriY",
  authDomain: "proyectofinal-e71c8.firebaseapp.com",
  projectId: "proyectofinal-e71c8",
  storageBucket: "proyectofinal-e71c8.firebasestorage.app",
  messagingSenderId: "126302900063",
  appId: "1:126302900063:web:bb67e9a6030bb0a505b0ea",
  measurementId: "G-3L4F56FY9K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);