import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward, FiFilter, FiRefreshCw } from 'react-icons/fi';
import { getLeaderboard } from '../firebase/firestore';

const Leaderboard = ({ user }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all-time');
  const [minAccuracy, setMinAccuracy] = useState(0);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await getLeaderboard(filter, minAccuracy);
      setLeaderboard(data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      // If Firebase is not configured, show empty state
      if (error.code === 'failed-precondition' || error.message?.includes('Firebase')) {
        setLeaderboard([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [filter, minAccuracy]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FiAward className="text-yellow-500 text-2xl" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Leaderboard</h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.05, rotate: 180 }}
          whileTap={{ scale: 0.95 }}
          onClick={fetchLeaderboard}
          disabled={loading}
          className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
        >
          <FiRefreshCw className={`text-xl ${loading ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2">
          <FiFilter className="text-gray-600 dark:text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400">Filter:</span>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600"
        >
          <option value="all-time">All Time</option>
          <option value="weekly">Weekly</option>
          <option value="daily">Daily</option>
        </select>
        <select
          value={minAccuracy}
          onChange={(e) => setMinAccuracy(Number(e.target.value))}
          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600"
        >
          <option value="0">All Accuracy</option>
          <option value="90">Accuracy &gt; 90%</option>
          <option value="95">Accuracy &gt; 95%</option>
        </select>
      </div>

      {/* Leaderboard List */}
      <div className="space-y-2">
        <AnimatePresence>
          {loading ? (
            <div className="text-center py-8 text-gray-600 dark:text-gray-400">
              Loading...
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-8 text-gray-600 dark:text-gray-400">
              No results found
            </div>
          ) : (
            leaderboard.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  entry.userId === user?.uid
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500'
                    : 'bg-gray-50 dark:bg-gray-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      index === 0
                        ? 'bg-yellow-400 text-yellow-900'
                        : index === 1
                        ? 'bg-gray-300 text-gray-700'
                        : index === 2
                        ? 'bg-orange-400 text-orange-900'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {index + 1}
                  </div>
                  {entry.userPhoto && (
                    <img
                      src={entry.userPhoto}
                      alt={entry.userName}
                      className="w-10 h-10 rounded-full"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      {entry.userName || 'Anonymous'}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(entry.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800 dark:text-white">
                    {entry.wpm} WPM
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {entry.accuracy}% accuracy
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Leaderboard;

