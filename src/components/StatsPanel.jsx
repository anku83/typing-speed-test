import { motion } from 'framer-motion';
import { FiTrendingUp, FiTarget, FiClock, FiAward } from 'react-icons/fi';

const StatsPanel = ({ stats, highScores }) => {
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white rounded-xl p-6 shadow-lg border border-[#5A7D7C]/20"
      >
            <h2 className="text-2xl font-bold mb-4 text-[#2B2B2B]">Your Stats</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FiTrendingUp className="text-[#C75C5C] text-xl" />
              <span className="text-[#5A7D7C]">Average WPM</span>
            </div>
            <span className="text-2xl font-bold text-[#2B2B2B]">
              {stats.averageWPM || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FiTarget className="text-[#4CAF50] text-xl" />
              <span className="text-[#5A7D7C]">Average Accuracy</span>
            </div>
            <span className="text-2xl font-bold text-[#2B2B2B]">
              {stats.averageAccuracy || 0}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FiClock className="text-[#5A7D7C] text-xl" />
              <span className="text-[#5A7D7C]">Tests Completed</span>
            </div>
            <span className="text-2xl font-bold text-[#2B2B2B]">
              {stats.testsCompleted || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FiAward className="text-[#C75C5C] text-xl" />
              <span className="text-[#5A7D7C]">Best WPM</span>
            </div>
            <span className="text-2xl font-bold text-[#2B2B2B]">
              {stats.bestWPM || 0}
            </span>
          </div>
        </div>
      </motion.div>

      {highScores && highScores.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-lg border border-[#5A7D7C]/20"
        >
          <h2 className="text-2xl font-bold mb-4 text-[#2B2B2B]">Top Scores</h2>
          <div className="space-y-2">
            {highScores.slice(0, 5).map((score, index) => (
              <div
                key={score.id}
                className="flex items-center justify-between p-3 bg-[#ECE7E1] rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-gray-500 dark:text-gray-400">
                    #{index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-[#2B2B2B]">
                      {score.wpm} WPM
                    </p>
                    <p className="text-sm text-[#5A7D7C]">
                      {score.accuracy}% accuracy
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default StatsPanel;


