import { motion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';

const TimerSelector = ({ duration, onDurationChange }) => {
  const durations = [
    { value: 15, label: '15s' },
    { value: 30, label: '30s' },
    { value: 60, label: '60s' },
    { value: 120, label: '2min' },
    { value: null, label: 'Custom' },
  ];

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <FiClock className="text-[#5A7D7C]" />
        <span className="text-sm font-medium text-[#2B2B2B]">
          Duration:
        </span>
      </div>
      <div className="flex gap-2">
        {durations.map((dur) => (
          <motion.button
            key={dur.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDurationChange(dur.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              duration === dur.value
                ? 'bg-[#C75C5C] text-white shadow-lg'
                : 'bg-white text-[#2B2B2B] border-2 border-[#5A7D7C]/30 hover:border-[#C75C5C] hover:bg-[#ECE7E1]'
            }`}
          >
            {dur.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default TimerSelector;


