import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBnhC0XmTCquA-I3ZiWxXoWdWJnK9W1qts",
  authDomain: "caja-de-ideas-para-el-au-74c70.firebaseapp.com",
  projectId: "caja-de-ideas-para-el-au-74c70",
  storageBucket: "caja-de-ideas-para-el-au-74c70.firebasestorage.app",
  messagingSenderId: "664069976407",
  appId: "1:664069976407:web:97fcc24183321d296ce12e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
