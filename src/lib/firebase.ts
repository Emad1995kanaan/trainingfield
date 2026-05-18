import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase only if the config is realistic (not the template)
// to avoid crashing the app with invalid API keys.
const isConfigValid = firebaseConfig.apiKey !== "YOUR_API_KEY";

const app = isConfigValid && getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = isConfigValid ? getAuth(app) : null;
export const db = isConfigValid ? getFirestore(app) : null;
export const storage = isConfigValid ? getStorage(app) : null;
