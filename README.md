# Typing Speed Test 🚀

A fully functional, responsive typing speed test website built with React, Tailwind CSS, and Firebase.

## ✨ Features

### Core Functionalities
- ⚡ **Real-time typing test** with WPM, accuracy, and mistake tracking
- ⏱️ **Customizable timer** (15s, 30s, 60s, 2min, custom)
- 🎯 **Auto-start** when typing begins
- ⏸️ **Pause/Resume/Reset** buttons
- 📊 **Progress bar** showing completion percentage
- ⌨️ **ESC key** resets test
- 🎨 **Character highlighting**: correct (green), incorrect (red), current (blue underline)

### User Interface
- 🎨 **Clean, modern UI** built with Tailwind CSS
- 📱 **Fully responsive** layout (mobile, tablet, desktop)
- 🌓 **Dark/Light mode** toggle
- 🎭 **Smooth animations** using Framer Motion
- 🎨 **Multiple themes**: Dark, Light, Monokai, Dracula, Nord
- 📊 **Dashboard layout**: stats on left, typing area center, history & leaderboard bottom

### Text Options
- 📝 **Sample texts** dropdown (5 built-in options)
- 📋 **Custom text paste** functionality
- 📁 **Upload custom text file** (.txt)

### Data & Storage
- 💾 **LocalStorage** support for:
  - History of last 50 tests
  - High scores (top 10)
  - Theme preference
  - Settings
- 🔥 **Firebase Firestore** integration for:
  - Global leaderboard (sorted by WPM)
  - User profiles and history (synced online)

### Authentication
- 🔐 **Firebase Authentication** with Google Sign-In
- 👤 User's name & profile photo display
- 📊 Scores stored in Firestore under user UID
- 🚪 Sign Out functionality

### Analytics
- 📈 **Firebase Analytics** with custom events:
  - `test_started`
  - `test_completed` (with WPM, accuracy, duration)
  - `user_signed_in`

### Extra Features
- 🔊 **Sound effects** (optional on/off toggle)
  - Success sound for correct characters
  - Error sound for mistakes
- 📳 **Vibration feedback** on mistakes (mobile)
- ⌨️ **On-screen keyboard** highlighting current key (optional)
- 📥 **Download history as CSV**
- 🎨 **Custom themes** (Monokai, Dracula, Nord, Light)

### Leaderboard
- 🏆 **Global leaderboard** (top 10 users by WPM)
- 🔍 **Filters**:
  - Daily / Weekly / All-Time
  - Accuracy > 90% / > 95%

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Firebase account (optional, app works without it using LocalStorage)

### Installation

1. **Clone the repository** (or extract the project files)

2. **Install dependencies**:
```bash
npm install
```

3. **Configure Firebase** (Optional but recommended):
   - See [Firebase Setup Instructions](./src/firebase/README.md)
   - Update `src/firebase/config.js` with your Firebase credentials
   - The app will work with LocalStorage only if Firebase is not configured

4. **Run the development server**:
```bash
npm run dev
```

5. **Open your browser** and navigate to `http://localhost:5173`

## 🔧 Firebase Setup

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Follow the setup wizard

### Step 2: Enable Services
1. **Authentication**: Enable Google Sign-In
2. **Firestore Database**: Create database in test mode (for development)
3. **Analytics**: Will be enabled automatically

### Step 3: Get Configuration
1. Go to Project Settings → Your apps
2. Click Web icon (`</>`)
3. Register your app
4. Copy the configuration object

### Step 4: Update Config
Edit `src/firebase/config.js` and replace the placeholder values:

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

### Firestore Security Rules
For development, use these rules:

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

**Note**: Update these rules for production with proper security!

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
typing-test/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── TypingTest.jsx  # Main typing test component
│   │   ├── StatsPanel.jsx  # Statistics display
│   │   ├── Leaderboard.jsx # Global leaderboard
│   │   ├── History.jsx     # Test history
│   │   ├── Settings.jsx    # Settings panel
│   │   ├── Auth.jsx        # Authentication
│   │   ├── TextSelector.jsx # Text selection
│   │   ├── Keyboard.jsx    # On-screen keyboard
│   │   └── TimerSelector.jsx # Timer selection
│   ├── firebase/           # Firebase configuration
│   │   ├── config.js       # Firebase config
│   │   ├── auth.js         # Authentication functions
│   │   ├── firestore.js    # Firestore functions
│   │   └── analytics.js    # Analytics functions
│   ├── utils/              # Utility functions
│   │   ├── storage.js      # LocalStorage utilities
│   │   ├── textSamples.js  # Sample texts
│   │   ├── sounds.js       # Sound effects
│   │   └── typingTest.js   # Typing test calculations
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── package.json
├── tailwind.config.js      # Tailwind configuration
└── vite.config.js          # Vite configuration
```

## 🎯 Usage

1. **Select a text**: Choose from sample texts, paste custom text, or upload a .txt file
2. **Select duration**: Choose timer duration (15s, 30s, 60s, 2min, or custom)
3. **Start typing**: Click on the text area and start typing (test auto-starts)
4. **View stats**: Real-time WPM, accuracy, and mistakes are displayed
5. **Pause/Resume**: Use the pause button to pause the test
6. **Reset**: Press ESC or click Reset to start over
7. **View results**: After completion, view your stats and history

## 🔒 Privacy & Security

- All data is stored locally in LocalStorage by default
- Firebase is optional - app works without it
- User authentication is handled by Firebase
- Firestore security rules should be configured for production

## 🐛 Troubleshooting

### Firebase Not Working
- Check that you've updated `src/firebase/config.js` with your credentials
- Verify Firebase services are enabled in Firebase Console
- Check browser console for error messages
- The app will work with LocalStorage only if Firebase is not configured

### Sounds Not Playing
- Check browser permissions for audio
- Ensure sounds are enabled in settings
- Some browsers block autoplay audio

### Leaderboard Empty
- Verify Firestore is set up correctly
- Check Firestore security rules
- Ensure you're signed in with Google

## 📝 License

MIT License - feel free to use this project for your own purposes!

## 🙏 Credits

Built with:
- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Firebase](https://firebase.google.com/)
- [React Icons](https://react-icons.github.io/react-icons/)

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📧 Support

If you encounter any issues or have questions, please open an issue on the repository.

