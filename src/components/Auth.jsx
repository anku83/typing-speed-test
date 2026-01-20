import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiLogIn, FiLogOut, FiUser } from 'react-icons/fi';
import { signInWithGoogle, signOut } from '../firebase/auth';

const Auth = ({ user, onAuthChange }) => {
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Error signing in:', error);
      // Check if Firebase is configured
      if (error.message && error.message.includes('Firebase is not configured')) {
        alert('Firebase is not configured. The app will work with LocalStorage only. Some features like leaderboard and cloud sync will be limited.');
      } else {
        alert('Failed to sign in. Please try again. Note: If Firebase is not configured, you can still use the app with LocalStorage.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-4"
      >
        <div className="flex items-center gap-3">
          {user.photoURL && (
            <img
              src={user.photoURL}
              alt={user.displayName}
              className="w-10 h-10 rounded-full border-2 border-blue-500"
            />
          )}
          <div className="hidden md:block">
            <p className="font-semibold text-gray-800 dark:text-white">
              {user.displayName}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSignOut}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 transition-colors"
        >
          <FiLogOut />
          <span className="hidden sm:inline">Sign Out</span>
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSignIn}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 bg-[#C75C5C] text-white rounded-lg hover:bg-[#B04A4A] disabled:opacity-50 transition-colors"
      >
        <FiLogIn />
        {loading ? 'Signing in...' : 'Sign in'}
      </motion.button>
      <Link
        to="/signup"
        className="flex items-center gap-2 px-4 py-2 bg-[#5A7D7C] text-white rounded-lg hover:bg-[#4A6D6C] transition-colors"
      >
        <FiUser />
        Sign Up
      </Link>
    </div>
  );
};

export default Auth;


