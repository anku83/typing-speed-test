import { useState, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiFile, FiUpload, FiX } from 'react-icons/fi';
import { sampleTexts, getTextsByDifficulty } from '../utils/textSamples';
import { parseTextFile } from '../utils/typingTest';

const TextSelector = ({ onTextChange, currentText }) => {
  const [customText, setCustomText] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const fileInputRef = useRef(null);

  const filteredTexts = useMemo(() => {
    if (difficultyFilter === 'all') {
      return sampleTexts;
    }
    return getTextsByDifficulty(difficultyFilter);
  }, [difficultyFilter]);

  const handleSampleSelect = (text) => {
    onTextChange(text);
    setShowCustomInput(false);
    setCustomText('');
  };

  const handleCustomTextSubmit = () => {
    if (customText.trim()) {
      onTextChange(customText.trim());
      setShowCustomInput(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'text/plain') {
      try {
        const text = await parseTextFile(file);
        onTextChange(text.trim());
        setShowCustomInput(false);
        setCustomText('');
      } catch (error) {
        console.error('Error reading file:', error);
        alert('Failed to read file. Please try again.');
      }
    } else {
      alert('Please upload a .txt file');
    }
  };

  const getCurrentSelection = () => {
    const found = sampleTexts.find((s) => s.text === currentText);
    return found ? found.id.toString() : (currentText ? 'custom' : '');
  };

  return (
    <div className="w-full max-w-5xl mx-auto mb-6" onClick={(e) => e.stopPropagation()}>
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <label className="text-sm font-medium text-[#2B2B2B]">
          Difficulty:
        </label>
        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="px-4 py-2 bg-white text-[#2B2B2B] rounded-lg border-2 border-[#5A7D7C]/30 hover:border-[#C75C5C] transition-colors z-20"
        >
          <option value="all">All Levels</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
      
      <div className="flex flex-wrap items-center gap-4">
        <label className="text-sm font-medium text-[#2B2B2B]">
          Select Text:
        </label>
        
        <select
          value={getCurrentSelection()}
          onChange={(e) => {
            const value = e.target.value;
            if (value === 'custom') {
              setShowCustomInput(true);
            } else if (value === '') {
              // Do nothing for empty selection
            } else {
              const selected = sampleTexts.find((s) => s.id === Number(value));
              if (selected) {
                handleSampleSelect(selected.text);
              }
            }
          }}
          onMouseDown={(e) => {
            // Stop propagation to prevent input focus interference
            e.stopPropagation();
          }}
          onClick={(e) => {
            // Allow dropdown to work even when typing
            e.stopPropagation();
          }}
          onFocus={(e) => {
            e.stopPropagation();
          }}
          className="px-4 py-2 bg-white text-[#2B2B2B] rounded-lg border-2 border-[#5A7D7C]/30 hover:border-[#C75C5C] transition-colors min-w-[250px] z-20"
        >
          <option value="">Choose a sample...</option>
          {filteredTexts.map((sample) => (
            <option key={sample.id} value={sample.id}>
              {sample.name} {sample.difficulty && `(${sample.difficulty})`}
            </option>
          ))}
          <option value="custom">Custom Text / Paste</option>
        </select>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2 bg-[#5A7D7C] text-white rounded-lg hover:bg-[#4A6D6C] transition-colors"
        >
          <FiUpload />
          Upload .txt
        </motion.button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".txt"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>

      {showCustomInput && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600"
        >
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Paste your custom text:
            </label>
            <button
              onClick={() => {
                setShowCustomInput(false);
                setCustomText('');
              }}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <FiX />
            </button>
          </div>
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="Paste your text here..."
            className="w-full h-32 p-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600 resize-none"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCustomTextSubmit}
            disabled={!customText.trim()}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Use This Text
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default TextSelector;

