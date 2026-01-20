import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { calculateWPM, calculateAccuracy, getCharacterStatus } from '../utils/typingTest';
import { playSound, vibrate } from '../utils/sounds';
import { saveToHistory, saveHighScore } from '../utils/storage';
import { saveTestResult } from '../firebase/firestore';
import { logEvent } from '../firebase/analytics';
import { FiPlay, FiPause, FiRotateCcw } from 'react-icons/fi';

const TypingTest = ({ 
  text, 
  duration, 
  onComplete, 
  user, 
  settings,
  theme 
}) => {
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [startTime, setStartTime] = useState(null);
  
  const inputRef = useRef(null);
  const textRef = useRef(null);
  const timerRef = useRef(null);
  const handleCompleteRef = useRef(null);

  const wpm = calculateWPM(currentIndex, timeElapsed / 60);
  const accuracy = calculateAccuracy(currentIndex, mistakes);
  const progress = text ? (currentIndex / text.length) * 100 : 0;

  const handleReset = useCallback(() => {
    setTypedText('');
    setCurrentIndex(0);
    setMistakes(0);
    setTimeElapsed(0);
    setIsActive(false);
    setIsPaused(false);
    setIsCompleted(false);
    setStartTime(null);
    
    if (inputRef.current) {
      inputRef.current.value = '';
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
    }
    
    clearInterval(timerRef.current);
  }, []);

  // Reset when text changes
  useEffect(() => {
    if (text) {
      handleReset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const handleComplete = useCallback(async () => {
    if (isCompleted) return;
    
    setIsCompleted(true);
    setIsActive(false);
    clearInterval(timerRef.current);

    const finalWPM = calculateWPM(currentIndex, timeElapsed / 60);
    const finalAccuracy = calculateAccuracy(currentIndex, mistakes);
    const wordsTyped = Math.round(currentIndex / 5);
    const charactersPerSecond = timeElapsed > 0 ? (currentIndex / timeElapsed).toFixed(1) : 0;

    const testResult = {
      wpm: finalWPM,
      accuracy: finalAccuracy,
      mistakes,
      duration: timeElapsed,
      characters: currentIndex,
      words: wordsTyped,
      cps: charactersPerSecond,
      text: text.substring(0, currentIndex),
    };

    // Save to localStorage
    saveToHistory(testResult);
    saveHighScore(testResult);

    // Save to Firebase if user is logged in
    if (user) {
      try {
        await saveTestResult(user.uid, {
          name: user.displayName,
          photo: user.photoURL,
          ...testResult,
        });
        await logEvent('test_completed', {
          wpm: finalWPM,
          accuracy: finalAccuracy,
          duration: timeElapsed,
          user_id: user.uid,
        });
      } catch (error) {
        console.error('Error saving to Firebase:', error);
      }
    } else {
      await logEvent('test_completed', {
        wpm: finalWPM,
        accuracy: finalAccuracy,
        duration: timeElapsed,
      });
    }

    if (settings?.sounds) {
      playSound('complete');
    }

    if (onComplete) {
      onComplete(testResult);
    }
  }, [isCompleted, currentIndex, timeElapsed, mistakes, text, user, settings, onComplete]);

  // Store handleComplete in ref for timer
  useEffect(() => {
    handleCompleteRef.current = handleComplete;
  }, [handleComplete]);

  // Timer effect
  useEffect(() => {
    if (isActive && !isPaused && !isCompleted) {
      timerRef.current = setInterval(() => {
        setTimeElapsed((prev) => {
          const newTime = prev + 0.1;
          
          // Check if time is up
          if (duration && newTime >= duration) {
            if (handleCompleteRef.current) {
              handleCompleteRef.current();
            }
            return duration;
          }
          
          return newTime;
        });
      }, 100);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, isPaused, isCompleted, duration]);

  // Auto-focus input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current && !isCompleted && !isPaused) {
        inputRef.current.focus();
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [isCompleted, isPaused, text, currentIndex]);

  // Scroll to current character
  useEffect(() => {
    if (textRef.current) {
      const currentChar = textRef.current.querySelector('.current-char');
      if (currentChar) {
        currentChar.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }
  }, [currentIndex]);

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && inputRef.current !== document.activeElement) {
        handleReset();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [handleReset]);

  const handleInput = (e) => {
    if (isCompleted) return;

    let value = e.target.value;
    
    // Auto-start when user starts typing
    if (!isActive && value.length > 0) {
      setIsActive(true);
      setStartTime(Date.now());
      logEvent('test_started', { duration, text_length: text.length });
    }

    if (isPaused && isActive) {
      // Reset input to current typed text when paused
      if (inputRef.current) {
        inputRef.current.value = typedText;
      }
      return;
    }

    // Prevent typing beyond text length
    if (value.length > text.length) {
      value = value.substring(0, text.length);
      if (inputRef.current) {
        inputRef.current.value = value;
      }
    }

    // Process input changes
    if (value.length !== typedText.length) {
      const newIndex = value.length;
      const previousIndex = typedText.length;
      
      if (value.length > typedText.length) {
        // Character(s) added - check for mistakes
        for (let i = previousIndex; i < newIndex; i++) {
          const currentChar = value[i];
          const expectedChar = text[i];
          
          if (currentChar !== expectedChar) {
            setMistakes((prev) => prev + 1);
            
            if (settings?.sounds) {
              playSound('incorrect');
            }
            
            if (settings?.vibration) {
              vibrate([50]);
            }
          } else {
            if (settings?.sounds) {
              playSound('correct');
            }
          }
        }
      }
      // If backspace, just update the index (mistakes stay the same)
      
      setTypedText(value);
      setCurrentIndex(newIndex);

      // Check if text is completed
      if (newIndex === text.length && text.length > 0) {
        handleComplete();
      }
    }
  };

  const handleKeyDown = (e) => {
    // Prevent default behavior for certain keys
    if (e.key === 'Backspace' && isPaused) {
      e.preventDefault();
    }
    // Allow all other keys to work normally
  };

  const handlePause = () => {
    if (isCompleted || !isActive) return;
    setIsPaused(!isPaused);
    if (inputRef.current && !isPaused) {
      inputRef.current.blur();
    } else if (inputRef.current && isPaused) {
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const remainingTime = duration ? Math.max(0, duration - timeElapsed) : null;

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-[#2B2B2B]">
            Progress: {progress.toFixed(1)}%
          </span>
          {remainingTime !== null && (
            <span className="text-sm font-medium text-[#2B2B2B]">
              Time: {formatTime(remainingTime)}
            </span>
          )}
        </div>
        <div className="w-full bg-[#5A7D7C]/20 rounded-full h-3 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#C75C5C] to-[#5A7D7C]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePause}
          disabled={!isActive || isCompleted}
            className="flex items-center gap-2 px-4 py-2 bg-[#C75C5C] text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#B04A4A] transition-colors"
        >
          {isPaused ? <FiPlay /> : <FiPause />}
          {isPaused ? 'Resume' : 'Pause'}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 bg-[#5A7D7C] text-white rounded-lg hover:bg-[#4A6D6C] transition-colors"
        >
          <FiRotateCcw />
          Reset
        </motion.button>
      </div>

      {/* Text Display */}
      <div className="relative mb-6">
        <div
          ref={textRef}
          onMouseDown={(e) => {
            // Don't prevent default if clicking on a select or button
            if (e.target.closest('select') || e.target.closest('button')) {
              return;
            }
            e.preventDefault();
            if (inputRef.current && !isCompleted && !isPaused) {
              inputRef.current.focus();
            }
          }}
          onClick={() => {
            if (inputRef.current && !isCompleted && !isPaused) {
              inputRef.current.focus();
            }
          }}
          className="relative p-6 bg-[#ECE7E1] rounded-xl border-2 border-[#5A7D7C] min-h-[200px] max-h-[300px] overflow-y-auto scrollbar-hide cursor-text"
        >
          <div className="text-2xl leading-relaxed font-mono select-none">
            {text.split('').map((char, index) => {
              const status = getCharacterStatus(index, currentIndex, typedText, text);
              const isSpace = char === ' ';
              
              return (
                <span
                  key={index}
                  className={`${
                    status === 'correct'
                      ? 'text-[#4CAF50]'
                      : status === 'incorrect'
                      ? 'text-[#D62828] bg-red-100 dark:bg-red-900/30'
                      : status === 'current'
                      ? 'text-[#2B2B2B] underline current-char bg-yellow-100 dark:bg-yellow-900/30'
                      : 'text-[#2B2B2B] opacity-50'
                  } ${isSpace ? 'mx-0.5' : ''}`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              );
            })}
          </div>
          
          {isPaused && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 dark:bg-white/10 rounded-xl pointer-events-none">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white dark:bg-gray-800 px-6 py-3 rounded-lg shadow-lg"
              >
                <p className="text-xl font-bold">Paused</p>
              </motion.div>
            </div>
          )}
        </div>

        {/* Hidden Input */}
        <input
          ref={inputRef}
          type="text"
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          disabled={isCompleted || (isPaused && isActive)}
          className="absolute opacity-0 pointer-events-none"
          style={{ position: 'fixed', top: '-1000px', left: '-1000px', width: '1px', height: '1px' }}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          tabIndex={-1}
          onBlur={(e) => {
            // Refocus if not completed or paused
            if (!isCompleted && !isPaused && !isActive) {
              setTimeout(() => {
                if (inputRef.current) {
                  inputRef.current.focus();
                }
              }, 0);
            }
          }}
        />
      </div>

      {/* Completion Screen */}
      <AnimatePresence>
        {isCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mt-6 p-8 bg-white rounded-xl shadow-xl border-2 border-[#5A7D7C]"
          >
            <h3 className="text-3xl font-bold text-center mb-6 text-[#2B2B2B]">Test Complete! 🎉</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-sm text-[#5A7D7C] mb-1">WPM</p>
                <p className="text-4xl font-bold text-[#C75C5C]">{wpm}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-[#5A7D7C] mb-1">Accuracy</p>
                <p className="text-4xl font-bold text-[#4CAF50]">{accuracy}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-[#5A7D7C] mb-1">Mistakes</p>
                <p className="text-4xl font-bold text-[#D62828]">{mistakes}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-[#5A7D7C] mb-1">Time</p>
                <p className="text-4xl font-bold text-[#5A7D7C]">{formatTime(timeElapsed)}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReset}
                className="px-6 py-3 bg-[#C75C5C] text-white rounded-lg hover:bg-[#B04A4A] transition-colors font-medium"
              >
                Try Again
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Display */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6"
          >
            <div className="text-center p-4 bg-gradient-to-br from-[#C75C5C]/10 to-[#C75C5C]/20 rounded-lg border border-[#C75C5C]/30">
              <p className="text-xs text-[#5A7D7C] mb-1">WPM</p>
              <p className="text-3xl font-bold text-[#C75C5C]">{wpm}</p>
            </div>
            <div             className="text-center p-4 bg-gradient-to-br from-[#4CAF50]/10 to-[#4CAF50]/20 rounded-lg border border-[#4CAF50]/30">
              <p className="text-xs text-[#5A7D7C] mb-1">Accuracy</p>
              <p className="text-3xl font-bold text-[#4CAF50]">{accuracy}%</p>
            </div>
            <div             className="text-center p-4 bg-gradient-to-br from-[#D62828]/10 to-[#D62828]/20 rounded-lg border border-[#D62828]/30">
              <p className="text-xs text-[#5A7D7C] mb-1">Mistakes</p>
              <p className="text-3xl font-bold text-[#D62828]">{mistakes}</p>
            </div>
            <div             className="text-center p-4 bg-gradient-to-br from-[#5A7D7C]/10 to-[#5A7D7C]/20 rounded-lg border border-[#5A7D7C]/30">
              <p className="text-xs text-[#5A7D7C] mb-1">Words</p>
              <p className="text-3xl font-bold text-[#5A7D7C]">{Math.round(currentIndex / 5)}</p>
            </div>
            <div             className="text-center p-4 bg-gradient-to-br from-[#2B2B2B]/10 to-[#2B2B2B]/20 rounded-lg border border-[#2B2B2B]/30">
              <p className="text-xs text-[#5A7D7C] mb-1">Characters</p>
              <p className="text-3xl font-bold text-[#2B2B2B]">{currentIndex}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TypingTest;

