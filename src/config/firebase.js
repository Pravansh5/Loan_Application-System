import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCL3SYNkJ5_VB3mYp1kx7G1_3ab6DT8H3o",
  authDomain: "auth-bc0cc.firebaseapp.com",
  projectId: "auth-bc0cc",
  storageBucket: "auth-bc0cc.firebasestorage.app",
  messagingSenderId: "94441011783",
  appId: "1:94441011783:web:c810d3f24e4c3b5a3d8f62",
  measurementId: "G-RN4FTH9TBM"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;