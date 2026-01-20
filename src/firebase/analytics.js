import { analytics } from './config';
import { logEvent as firebaseLogEvent } from 'firebase/analytics';

export const logEvent = async (eventName, eventParams = {}) => {
  if (analytics && typeof window !== 'undefined') {
    try {
      firebaseLogEvent(analytics, eventName, eventParams);
    } catch (error) {
      // Silently fail if analytics is not configured
      if (process.env.NODE_ENV === 'development') {
        console.log('Analytics event:', eventName, eventParams);
      }
    }
  }
};

