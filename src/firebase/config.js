import { initializeApp } from "firebase/app"

import { getFirestore } from "firebase/firestore"

import { getAuth } from "firebase/auth"

const firebaseConfig = {

  apiKey: "AIzaSyCQLwYWm2cXsm8d6YfB_PnglswMzixaLTA",

  authDomain: "sekolah-moderen.firebaseapp.com",

  projectId: "sekolah-moderen",

  storageBucket: "sekolah-moderen.firebasestorage.app",

  messagingSenderId: "17172096934",

  appId: "1:17172096934:web:4eba352602f26876e69167",

}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)

export const auth = getAuth(app)