// Firebase Configuration
// Replace these values with your Firebase project configuration
// Get your config from: https://console.firebase.google.com/project/_/settings/general

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// TODO: Replace with your Firebase config
export const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id"
};

// Initialize Firebase
let app;
let auth;
let db;
let googleProvider;
let analytics;

try {
  // Check if config is valid (not using placeholder values)
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== 'your-api-key') {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
    
    // Initialize Analytics only in browser environment
    if (typeof window !== 'undefined') {
      try {
        analytics = getAnalytics(app);
      } catch (error) {
        console.warn('Analytics initialization failed:', error);
        analytics = null;
      }
    }
  } else {
    console.warn('Firebase is not configured. Please update src/firebase/config.js with your Firebase credentials.');
    console.warn('The app will work with LocalStorage only. Some features will be limited.');
  }
} catch (error) {
  console.error('Firebase initialization error:', error);
  console.warn('The app will work with LocalStorage only. Some features will be limited.');
}

// Export with fallbacks
export { auth, db, googleProvider, analytics };
export default app;

