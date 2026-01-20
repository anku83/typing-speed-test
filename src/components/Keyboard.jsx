import { motion } from 'framer-motion';

const Keyboard = ({ currentKey }) => {
  const keyboardLayout = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  ];

  const getKeyClass = (key) => {
    const normalizedCurrent = currentKey?.toLowerCase();
    const normalizedKey = key.toLowerCase();
    
    if (normalizedCurrent === normalizedKey) {
      return 'bg-blue-500 text-white scale-110 shadow-lg';
    }
    return 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white';
  };

  return (
    <div className="flex flex-col items-center gap-2 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
      {keyboardLayout.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-2">
          {row.map((key) => (
            <motion.div
              key={key}
              animate={currentKey?.toLowerCase() === key.toLowerCase() ? { scale: 1.1 } : { scale: 1 }}
              className={`w-10 h-10 flex items-center justify-center rounded-lg font-semibold transition-all ${getKeyClass(key)}`}
            >
              {key.toUpperCase()}
            </motion.div>
          ))}
        </div>
      ))}
      <div className="flex gap-2 mt-2">
        <motion.div className="w-20 h-10 flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold">
          SPACE
        </motion.div>
      </div>
    </div>
  );
};

export default Keyboard;


