# Firebase Setup Instructions

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard

## Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Get Started**
3. Enable **Google** as a sign-in provider
4. Add your domain to authorized domains if needed

## Step 3: Create Firestore Database

1. Go to **Firestore Database**
2. Click **Create database**
3. Start in **test mode** (for development) or **production mode**
4. Choose a location for your database

## Step 4: Enable Analytics

1. Go to **Analytics** (if not already enabled)
2. Follow the setup wizard
3. Analytics will be automatically enabled

## Step 5: Get Your Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll down to **Your apps**
3. Click the **Web** icon (`</>`)
4. Register your app with a nickname
5. Copy the Firebase configuration object

## Step 6: Update Config File

Replace the values in `src/firebase/config.js` with your Firebase configuration:

```javascript
export const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id"
};
```

## Firestore Security Rules

For development, you can use these rules (update for production):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /testResults/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Important Notes

- Never commit your Firebase config with sensitive data to public repositories
- Use environment variables for production
- Set up proper Firestore security rules for production
- Enable App Check for additional security in production


