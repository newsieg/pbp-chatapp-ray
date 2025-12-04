// firebase.ts

import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged 
} from "firebase/auth";

import { 
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

import { getStorage } from "firebase/storage"; 

const firebaseConfig = {
  apiKey: "AIzaSyA7LTwxoIpYCPVoNx-DlJ_GzzzR3U9I-kA",
  authDomain: "com.chatapp",
  projectId: "chatapp-8e43d",
  storageBucket: "chatapp-8e43d.firebasestorage.app",
  messagingSenderId: "718442504018",
  appId: "1:718442504018:android:f9b4e356bacf9d1750a48b",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app); // ✔ setelah initialization

export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
};
