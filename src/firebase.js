// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔥 Nee Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDMqFWWa-iOGqXLfMIGMMqHF2EJHa3-Qi0",
  authDomain: "services-26c28.firebaseapp.com",
  projectId: "services-26c28",
  storageBucket: "services-26c28.firebasestorage.app",
  messagingSenderId: "196768224921",
  appId: "1:196768224921:web:8b9b9fa34a2a40dab7ca08"
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔐 Authentication
export const auth = getAuth(app);

// 📊 Firestore Database
export const db = getFirestore(app);