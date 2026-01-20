import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiDownload, FiTrash2 } from 'react-icons/fi';
import { getHistory, clearHistory } from '../utils/storage';
import { getUserHistory } from '../firebase/firestore';
import Papa from 'papaparse';

const History = ({ user }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      let data = [];
      if (user) {
        try {
          // Fetch from Firebase if user is logged in
          data = await getUserHistory(user.uid);
        } catch (error) {
          console.error('Error fetching from Firebase, using localStorage:', error);
          // Fallback to localStorage if Firebase fails
          data = getHistory();
        }
      } else {
        // Fetch from LocalStorage
        data = getHistory();
      }
      setHistory(data);
    } catch (error) {
      console.error('Error fetching history:', error);
      // Fallback to empty array
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchHistory();
  }, [user]);

  // Refresh history when storage changes (polling approach)
  useEffect(() => {
    const interval = setInterval(() => {
      fetchHistory();
    }, 1000); // Check every second

    return () => clearInterval(interval);
  }, [user, fetchHistory]);

  const handleDownloadCSV = () => {
    const csv = Papa.unparse(history.map((item) => ({
      WPM: item.wpm,
      Accuracy: item.accuracy,
      Mistakes: item.mistakes,
      Duration: item.duration,
      Date: item.timestamp || item.date,
    })));
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `typing-test-history-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      clearHistory();
      setHistory([]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FiClock className="text-purple-500 text-2xl" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">History</h2>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownloadCSV}
            disabled={history.length === 0}
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiDownload className="text-xl" />
          </motion.button>
          {!user && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClearHistory}
              disabled={history.length === 0}
              className="p-2 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiTrash2 className="text-xl" />
            </motion.button>
          )}
        </div>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto scrollbar-hide">
        {loading ? (
          <div className="text-center py-8 text-gray-600 dark:text-gray-400">
            Loading...
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-8 text-gray-600 dark:text-gray-400">
            No history yet
          </div>
        ) : (
          history.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">
                  {item.wpm} WPM - {item.accuracy}% accuracy
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.mistakes} mistakes · {item.duration.toFixed(1)}s
                </p>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {new Date(item.timestamp || item.date).toLocaleDateString()}
              </p>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default History;

