import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export async function createOrUpdateUserProfile(user, extraData = {}) {
  if (!user?.uid) return null;

  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);

  const payload = {
    uid: user.uid,
    email: user.email || "",
    displayName: user.displayName || extraData.displayName || "",
    photoURL: user.photoURL || "",
    provider: extraData.provider || "email",
    role: extraData.role || "customer",
    createdAt: snapshot.exists() ? snapshot.data().createdAt || serverTimestamp() : serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...extraData,
  };

  await setDoc(userRef, payload, { merge: true });
  return payload;
}

export async function getUserProfile(uid) {
  if (!uid) return null;

  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function saveCustomerPersonalInfo(uid, personalInfo) {
  if (!uid) return null;

  const data = {
    ...personalInfo,
    profileComplete: true,
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(db, "users", uid), data, { merge: true });
  return data;
}

