
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCVkBNkkZ7m1ZxAeisU6IDuzQFLTryM_1E",
  authDomain: "harvengers-reto.firebaseapp.com",
  projectId: "harvengers-reto",
  storageBucket: "harvengers-reto.firebasestorage.app",
  messagingSenderId: "52845626710",
  appId: "1:52845626710:web:f9c4f57543bd849c15c2f7",
  measurementId: "G-6MHM8TV2Y1"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);