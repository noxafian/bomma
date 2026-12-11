import { initializeApp } from 'firebase/app';
import { getFirestore, initializeFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBf7hCHr2pPDR9WK-U1eDwfq5N_YjnoyNU',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'bomma-c7661.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'bomma-c7661',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'bomma-c7661.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '473841167803',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:473841167803:web:7bdf1a8fdec768d70de89e',
};

const app = initializeApp(firebaseConfig);

function createFirestoreClient() {
  try {
    return initializeFirestore(app, {
      experimentalAutoDetectLongPolling: true,
    });
  } catch {
    return getFirestore(app);
  }
}

export const db = createFirestoreClient();
