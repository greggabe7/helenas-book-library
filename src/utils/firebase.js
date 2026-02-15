import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDtTjMsWyMfjwFKlPHtnfrNOsl0n1eFB2o",
  authDomain: "helenas-book-library.firebaseapp.com",
  projectId: "helenas-book-library",
  storageBucket: "helenas-book-library.firebasestorage.app",
  messagingSenderId: "180916333756",
  appId: "1:180916333756:web:6ac0cddfc93ce41ea2b4b9",
  measurementId: "G-GKNS42GZP4",
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
