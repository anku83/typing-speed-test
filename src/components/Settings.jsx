import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSettings, FiVolume2, FiVolumeX, FiPhone } from 'react-icons/fi';
import { getSettings, saveSettings } from '../utils/storage';
import { setSoundsEnabled } from '../utils/sounds';

const Settings = ({ onThemeChange, onSettingsChange }) => {
  const [settings, setSettingsState] = useState(getSettings());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = getSettings();
    setSettingsState(saved);
    setSoundsEnabled(saved.sounds);
  }, []);

  useEffect(() => {
    saveSettings(settings);
    setSoundsEnabled(settings.sounds);
    if (onSettingsChange) {
      onSettingsChange(settings);
    }
  }, [settings, onSettingsChange]);

  const updateSetting = (key, value) => {
    setSettingsState((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const themes = [
    { id: 'dark', name: 'Dark', color: '#1f2937' },
    { id: 'light', name: 'Light', color: '#f9fafb' },
    { id: 'ocean', name: 'Ocean Blue', color: '#0a1929' },
    { id: 'sunset', name: 'Sunset', color: '#1a1a2e' },
    { id: 'forest', name: 'Forest Green', color: '#1b4332' },
    { id: 'purple', name: 'Purple Dream', color: '#2d1b69' },
    { id: 'monokai', name: 'Monokai', color: '#272822' },
    { id: 'dracula', name: 'Dracula', color: '#282a36' },
    { id: 'nord', name: 'Nord', color: '#2e3440' },
  ];

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 p-4 bg-blue-500 text-white rounded-full shadow-lg z-50 hover:bg-blue-600 transition-colors"
      >
        <FiSettings className="text-2xl" />
      </motion.button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-24 right-6 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-2xl z-50 w-80"
        >
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
            <FiSettings />
            Settings
          </h2>

          <div className="space-y-4">
            {/* Theme Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Theme
              </label>
              <div className="grid grid-cols-3 gap-2">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      updateSetting('theme', theme.id);
                      if (onThemeChange) {
                        onThemeChange(theme.id);
                      }
                    }}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      (settings.theme || 'dark') === theme.id
                        ? 'border-blue-500 ring-2 ring-blue-300'
                        : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: theme.color }}
                    title={theme.name}
                  >
                    <div className="text-white text-xs font-semibold">{theme.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {settings.sounds ? (
                  <FiVolume2 className="text-gray-700 dark:text-gray-300" />
                ) : (
                  <FiVolumeX className="text-gray-700 dark:text-gray-300" />
                )}
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Sound Effects
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.sounds}
                  onChange={(e) => updateSetting('sounds', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Vibration Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FiPhone className="text-gray-700 dark:text-gray-300" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Vibration
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.vibration}
                  onChange={(e) => updateSetting('vibration', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Keyboard Highlight Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Show Keyboard
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.showKeyboard}
                  onChange={(e) => updateSetting('showKeyboard', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Settings;

