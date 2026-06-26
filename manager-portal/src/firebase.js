import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  // TODO: Replace with actual Surya Technologies Firebase config
  apiKey: "AIzaSyMockKeyForSuryaTechDemo12345",
  authDomain: "suryatechnologies-demo.firebaseapp.com",
  projectId: "suryatechnologies-demo",
  storageBucket: "suryatechnologies-demo.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:mockappid12345"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
