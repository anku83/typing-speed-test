// LocalStorage utilities

const STORAGE_KEYS = {
  HISTORY: 'typing_test_history',
  HIGH_SCORES: 'typing_test_high_scores',
  THEME: 'typing_test_theme',
  SETTINGS: 'typing_test_settings',
};

// History management
export const saveToHistory = (testResult) => {
  try {
    const history = getHistory();
    history.unshift({
      ...testResult,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    });
    
    // Keep only last 50 tests
    const limitedHistory = history.slice(0, 50);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(limitedHistory));
    return limitedHistory;
  } catch (error) {
    console.error('Error saving to history:', error);
    return [];
  }
};

export const getHistory = () => {
  try {
    const history = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
};

export const clearHistory = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    return true;
  } catch (error) {
    console.error('Error clearing history:', error);
    return false;
  }
};

// High scores management
export const saveHighScore = (testResult) => {
  try {
    const highScores = getHighScores();
    highScores.push({
      ...testResult,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    });
    
    // Sort by WPM and keep top 10
    highScores.sort((a, b) => b.wpm - a.wpm);
    const topScores = highScores.slice(0, 10);
    localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(topScores));
    return topScores;
  } catch (error) {
    console.error('Error saving high score:', error);
    return [];
  }
};

export const getHighScores = () => {
  try {
    const highScores = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES);
    return highScores ? JSON.parse(highScores) : [];
  } catch (error) {
    console.error('Error getting high scores:', error);
    return [];
  }
};

// Theme management
export const saveTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    return true;
  } catch (error) {
    console.error('Error saving theme:', error);
    return false;
  }
};

export const getTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  } catch (error) {
    console.error('Error getting theme:', error);
    return 'dark';
  }
};

// Settings management
export const saveSettings = (settings) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
};

export const getSettings = () => {
  try {
    const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settings ? JSON.parse(settings) : {
      sounds: true,
      vibration: true,
      showKeyboard: false,
      theme: 'dark',
    };
  } catch (error) {
    console.error('Error getting settings:', error);
    return {
      sounds: true,
      vibration: true,
      showKeyboard: false,
      theme: 'dark',
    };
  }
};


