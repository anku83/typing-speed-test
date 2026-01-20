import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TypingTest from '../components/TypingTest';
import StatsPanel from '../components/StatsPanel';
import TextSelector from '../components/TextSelector';
import TimerSelector from '../components/TimerSelector';
import Keyboard from '../components/Keyboard';
import { getHistory, getHighScores } from '../utils/storage';
import { sampleTexts } from '../utils/textSamples';

const Home = ({ user, settings, theme, onTestComplete }) => {
  const [text, setText] = useState(sampleTexts && sampleTexts.length > 0 ? sampleTexts[0].text : 'Start typing to begin your test...');
  const [duration, setDuration] = useState(60);
  const [stats, setStats] = useState({
    averageWPM: 0,
    averageAccuracy: 0,
    testsCompleted: 0,
    bestWPM: 0,
  });
  const [highScores, setHighScores] = useState([]);
  const [currentKey, setCurrentKey] = useState(null);

  // Calculate stats from history
  useEffect(() => {
    const history = getHistory();
    const scores = getHighScores();
    setHighScores(scores);

    if (history.length > 0) {
      const totalWPM = history.reduce((sum, test) => sum + test.wpm, 0);
      const totalAccuracy = history.reduce((sum, test) => sum + test.accuracy, 0);
      const bestWPM = Math.max(...history.map((test) => test.wpm));

      setStats({
        averageWPM: Math.round(totalWPM / history.length),
        averageAccuracy: Math.round((totalAccuracy / history.length) * 100) / 100,
        testsCompleted: history.length,
        bestWPM,
      });
    }
  }, []);

  // Keyboard tracking for on-screen keyboard
  useEffect(() => {
    if (!settings?.showKeyboard) {
      setCurrentKey(null);
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key.length === 1 || e.key === ' ') {
        setCurrentKey(e.key.toLowerCase());
        setTimeout(() => setCurrentKey(null), 300);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings?.showKeyboard]);

  const handleTestComplete = (result) => {
    setTimeout(() => {
      const history = getHistory();
      const scores = getHighScores();
      setHighScores(scores);

      if (history.length > 0) {
        const totalWPM = history.reduce((sum, test) => sum + test.wpm, 0);
        const totalAccuracy = history.reduce((sum, test) => sum + test.accuracy, 0);
        const bestWPM = Math.max(...history.map((test) => test.wpm));

        setStats({
          averageWPM: Math.round(totalWPM / history.length),
          averageAccuracy: Math.round((totalAccuracy / history.length) * 100) / 100,
          testsCompleted: history.length,
          bestWPM,
        });
      }
    }, 100);
    
    if (onTestComplete) {
      onTestComplete(result);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Sidebar - Stats */}
        <aside className="lg:col-span-1">
          <StatsPanel stats={stats} highScores={highScores} />
        </aside>

        {/* Center - Typing Test */}
        <section className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Timer Selector */}
            <TimerSelector duration={duration} onDurationChange={setDuration} />

            {/* Text Selector */}
            <TextSelector onTextChange={setText} currentText={text} />

            {/* Typing Test */}
            <TypingTest
              text={text}
              duration={duration}
              onComplete={handleTestComplete}
              user={user}
              settings={settings}
              theme={theme}
            />

            {/* Keyboard Display */}
            {settings?.showKeyboard && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Keyboard currentKey={currentKey} />
              </motion.div>
            )}
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Home;

