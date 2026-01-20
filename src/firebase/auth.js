import { 
  signInWithPopup, 
  signOut as firebaseSignOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, googleProvider } from './config';
import { logEvent } from './analytics';

export const signInWithGoogle = async () => {
  if (!auth || !googleProvider) {
    throw new Error('Firebase is not configured. Please update src/firebase/config.js with your Firebase credentials.');
  }
  
  try {
    const result = await signInWithPopup(auth, googleProvider);
    await logEvent('user_signed_in', {
      method: 'google',
      user_id: result.user.uid
    });
    return result.user;
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
};

export const signOut = async () => {
  if (!auth) {
    return;
  }
  
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

export const onAuthChange = (callback) => {
  if (!auth) {
    // If Firebase is not configured, call callback with null user
    callback(null);
    return () => {}; // Return empty unsubscribe function
  }
  
  return onAuthStateChanged(auth, callback);
};

