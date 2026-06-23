import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAqsk1rWEovQcNszK_Pr7boRw2YT-DrYTo",
  authDomain: "finca-victorina1.firebaseapp.com",
  projectId: "finca-victorina1",
  storageBucket: "finca-victorina1.firebasestorage.app",
  messagingSenderId: "931500847696",
  appId: "1:931500847696:web:4ff658a511de6e77f11755"
};

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);
const DOC = "jeancarloscampos/data";

export async function dbGet(key) {
  try {
    const ref  = doc(db, "finca-victorina", key);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data().value : null;
  } catch(e) {
    console.error("dbGet error:", e);
    return null;
  }
}

export async function dbSet(key, value) {
  try {
    const ref = doc(db, "finca-victorina", key);
    await setDoc(ref, { value, updatedAt: new Date().toISOString() });
  } catch(e) {
    console.error("dbSet error:", e);
  }
}
