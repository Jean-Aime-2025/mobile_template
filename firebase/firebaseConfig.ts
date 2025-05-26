import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDj3mSqrh5uyX4cXXjwIMOf2WbhogEEzCU",
  authDomain: "ne-auth-mobile.firebaseapp.com",
  projectId: "ne-auth-mobile",
  storageBucket: "ne-auth-mobile.appspot.com",
  messagingSenderId: "358428965968",
  appId: "1:358428965968:web:bebdb728b7a89886d32555",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);