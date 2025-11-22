import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  CollectionReference,
  DocumentData,
} from "firebase/firestore";

import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA7LTwxoIpYCPVoNx-DlJ_GzzzR3U9I-kA",
  authDomain: "com.chatapp",
  projectId: "chatapp-8e43d",
  storageBucket: "chatapp-8e43d.firebasestorage.app",
  messagingSenderId: "718442504018",
  appId: "1:718442504018:android:f9b4e356bacf9d1750a48b",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const messagesCollection =
  collection(db, "messages") as CollectionReference<DocumentData>;

export {
  auth,
  db,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  signInAnonymously,
  onAuthStateChanged,
};
