import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  getDocs,
  where,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';

// Save test result to Firestore
export const saveTestResult = async (userId, userData) => {
  if (!db) {
    console.warn('Firestore is not configured. Test result not saved to Firebase.');
    return null;
  }
  
  try {
    const testResult = {
      userId,
      userName: userData.name,
      userPhoto: userData.photo,
      wpm: userData.wpm,
      accuracy: userData.accuracy,
      mistakes: userData.mistakes,
      duration: userData.duration,
      timestamp: serverTimestamp(),
      date: new Date().toISOString(),
    };
    
    await addDoc(collection(db, 'testResults'), testResult);
    return testResult;
  } catch (error) {
    console.error('Error saving test result:', error);
    throw error;
  }
};

// Get leaderboard
export const getLeaderboard = async (filter = 'all-time', minAccuracy = 0) => {
  if (!db) {
    console.warn('Firestore is not configured. Leaderboard unavailable.');
    return [];
  }
  
  try {
    let q = query(collection(db, 'testResults'));
    
    // Filter by accuracy if specified
    if (minAccuracy > 0) {
      q = query(q, where('accuracy', '>=', minAccuracy));
    }
    
    // Apply time filter
    if (filter === 'daily') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      q = query(q, where('timestamp', '>=', Timestamp.fromDate(today)));
    } else if (filter === 'weekly') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      q = query(q, where('timestamp', '>=', Timestamp.fromDate(weekAgo)));
    }
    
    // Order by WPM and limit to top 10
    q = query(q, orderBy('wpm', 'desc'), limit(10));
    
    const querySnapshot = await getDocs(q);
    const leaderboard = [];
    
    querySnapshot.forEach((doc) => {
      leaderboard.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return leaderboard;
  } catch (error) {
    console.error('Error getting leaderboard:', error);
    return [];
  }
};

// Get user's test history
export const getUserHistory = async (userId, limitCount = 50) => {
  if (!db) {
    console.warn('Firestore is not configured. User history unavailable.');
    return [];
  }
  
  try {
    const q = query(
      collection(db, 'testResults'),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    );
    
    const querySnapshot = await getDocs(q);
    const history = [];
    
    querySnapshot.forEach((doc) => {
      history.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return history;
  } catch (error) {
    console.error('Error getting user history:', error);
    return [];
  }
};

