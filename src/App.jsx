import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { onAuthChange } from './firebase/auth';
import { getTheme, getSettings, saveTheme } from './utils/storage';
import { logEvent } from './firebase/analytics';
import Layout from './components/Layout';
import Home from './pages/Home';
import HistoryPage from './pages/HistoryPage';
import LeaderboardPage from './pages/LeaderboardPage';
import SignUp from './pages/SignUp';

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      return getTheme();
    } catch (error) {
      console.error('Error getting theme:', error);
      return 'dark';
    }
  });
  const [settings, setSettings] = useState(() => {
    try {
      return getSettings();
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        sounds: true,
        vibration: true,
        showKeyboard: false,
        theme: 'dark',
      };
    }
  });

  // Define applyCustomTheme function
  const applyCustomTheme = (themeName) => {
    const root = document.documentElement;
    const themes = {
      ocean: {
        '--bg-primary': '#0a1929',
        '--bg-secondary': '#132f4c',
        '--text-primary': '#e3f2fd',
        '--text-secondary': '#90caf9',
        '--accent': '#2196f3',
      },
      sunset: {
        '--bg-primary': '#1a1a2e',
        '--bg-secondary': '#16213e',
        '--text-primary': '#ffe5b4',
        '--text-secondary': '#ffa07a',
        '--accent': '#ff6b6b',
      },
      forest: {
        '--bg-primary': '#1b4332',
        '--bg-secondary': '#2d5016',
        '--text-primary': '#d8f3dc',
        '--text-secondary': '#95d5b2',
        '--accent': '#52b788',
      },
      purple: {
        '--bg-primary': '#2d1b69',
        '--bg-secondary': '#3d2a8f',
        '--text-primary': '#e9d5ff',
        '--text-secondary': '#c084fc',
        '--accent': '#a855f7',
      },
      monokai: {
        '--bg-primary': '#272822',
        '--bg-secondary': '#3e3d32',
        '--text-primary': '#f8f8f2',
        '--text-secondary': '#75715e',
        '--accent': '#a6e22e',
      },
      dracula: {
        '--bg-primary': '#282a36',
        '--bg-secondary': '#44475a',
        '--text-primary': '#f8f8f2',
        '--text-secondary': '#6272a4',
        '--accent': '#bd93f9',
      },
      nord: {
        '--bg-primary': '#2e3440',
        '--bg-secondary': '#3b4252',
        '--text-primary': '#d8dee9',
        '--text-secondary': '#616e88',
        '--accent': '#5e81ac',
      },
    };

    if (themes[themeName]) {
      Object.entries(themes[themeName]).forEach(([key, value]) => {
        root.style.setProperty(key, value);
      });
    }
  };

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light', 'ocean', 'sunset', 'forest', 'purple', 'monokai', 'dracula', 'nord');
    
    if (theme === 'dark' || theme === 'light') {
      root.classList.add(theme);
    } else {
      root.classList.add('dark');
      applyCustomTheme(theme);
    }
  }, [theme]);

  // Initialize theme on mount
  useEffect(() => {
    const savedTheme = getTheme();
    if (savedTheme && savedTheme !== theme) {
      setTheme(savedTheme);
      const savedSettings = getSettings();
      setSettings({ ...savedSettings, theme: savedTheme });
    }
  }, []);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      setUser(user);
      if (user) {
        logEvent('user_signed_in', { user_id: user.uid });
      }
    });

    return () => unsubscribe();
  }, []);

  const handleTestComplete = (result) => {
    // Handle test completion if needed
    console.log('Test completed:', result);
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    const newSettings = { ...settings, theme: newTheme };
    setSettings(newSettings);
    saveTheme(newTheme);
  };

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings);
  };

  return (
    <Router>
      <Layout
        user={user}
        theme={theme}
        settings={settings}
        onThemeChange={handleThemeChange}
        onSettingsChange={handleSettingsChange}
      >
        <Routes>
          <Route
            path="/"
            element={
              <Home
                user={user}
                settings={settings}
                theme={theme}
                onTestComplete={handleTestComplete}
              />
            }
          />
          <Route
            path="/history"
            element={<HistoryPage user={user} />}
          />
          <Route
            path="/leaderboard"
            element={<LeaderboardPage user={user} />}
          />
          <Route
            path="/signup"
            element={<SignUp onSignIn={() => window.location.reload()} />}
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
