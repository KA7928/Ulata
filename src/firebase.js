import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBvDdZn3AkWn_TF0Sr_ATUt2Bz6FjLhUAA",
    authDomain: "ulataloginsystem.firebaseapp.com",
    projectId: "ulataloginsystem",
    storageBucket: "ulataloginsystem.firebasestorage.app",
    messagingSenderId: "1069939792134",
    appId: "1:1069939792134:web:c72f08b4cb7e1c89e96687"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
