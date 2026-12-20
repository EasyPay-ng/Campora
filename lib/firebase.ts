import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";
import { getDownloadURL, getStorage, ref, uploadString } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.storageBucket && firebaseConfig.appId,
);

function services() {
  if (!isFirebaseConfigured) {
    throw new Error("Firebase is not configured. Add your NEXT_PUBLIC_FIREBASE values to .env.local first.");
  }
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return { auth: getAuth(app), db: getFirestore(app), storage: getStorage(app) };
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("We could not read that image."));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

export type NewProperty = {
  title: string;
  purpose: "Buy" | "Rent";
  propertyType: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
  contactName: string;
  contactPhone: string;
};

/** Uploads each data:image Base64 string directly to Firebase Storage. */
export async function publishProperty(property: NewProperty, imageDataUrls: string[]) {
  const { auth, db, storage } = services();
  const credential = auth.currentUser ? null : await signInAnonymously(auth);
  const ownerId = auth.currentUser?.uid ?? credential?.user.uid;
  if (!ownerId) throw new Error("Unable to authenticate this listing submission.");

  const uploadedImages = await Promise.all(
    imageDataUrls.map(async (image, index) => {
      const path = `properties/${ownerId}/${crypto.randomUUID()}-${index}.jpg`;
      const storageRef = ref(storage, path);
      // data_url tells Firebase that this is a Base64 data URI rather than a remote URL.
      await uploadString(storageRef, image, "data_url");
      return { path, url: await getDownloadURL(storageRef) };
    }),
  );

  const listing = await addDoc(collection(db, "properties"), {
    ...property,
    ownerId,
    images: uploadedImages,
    status: "pending",
    createdAt: serverTimestamp(),
  });
  return listing.id;
}
