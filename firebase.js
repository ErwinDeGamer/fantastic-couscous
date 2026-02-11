// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBmgOjEyeeITC8J4a--oyZwBfeaK9skHwI",
  authDomain: "volvo-klassiekers.firebaseapp.com",
  projectId: "volvo-klassiekers",
  storageBucket: "volvo-klassiekers.firebasestorage.app",
  messagingSenderId: "955097258063",
  appId: "1:955097258063:web:3f4e3cf817c2e839abf23a",
  measurementId: "G-GJ9S87KK0K"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);