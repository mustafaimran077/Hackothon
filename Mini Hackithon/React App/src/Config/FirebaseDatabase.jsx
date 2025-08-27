// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBtsNI0QYgVU_NHWGENlITxapcgmODN494",
  authDomain: "lms-project-71a25.firebaseapp.com",
  projectId: "lms-project-71a25",
  storageBucket: "lms-project-71a25.firebasestorage.app",
  messagingSenderId: "1052172331906",
  appId: "1:1052172331906:web:ce5a52b001b853a3e83d9b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {app,auth,db}