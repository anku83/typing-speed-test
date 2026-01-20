import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiClock, FiAward, FiSettings } from 'react-icons/fi';
import Auth from './Auth';
import Settings from './Settings';

const Layout = ({ children, user, theme, settings, onThemeChange, onSettingsChange }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: FiHome },
    { path: '/history', label: 'History', icon: FiClock },
    { path: '/leaderboard', label: 'Leaderboard', icon: FiAward },
  ];

  return (
    <div className="min-h-screen bg-[#ECE7E1] transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-[#5A7D7C]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-3xl font-bold bg-gradient-to-r from-[#C75C5C] to-[#5A7D7C] bg-clip-text text-transparent"
              >
                ⚡ Typing Speed Test
              </motion.h1>
            </Link>
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#C75C5C] to-[#5A7D7C] text-white shadow-lg'
                          : 'text-[#2B2B2B] hover:bg-[#ECE7E1]'
                      }`}
                    >
                      <Icon />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
              <Auth user={user} />
            </div>
          </div>
          
          {/* Mobile Navigation */}
          <nav className="md:hidden flex items-center justify-center gap-2 mt-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-[#C75C5C] to-[#5A7D7C] text-white'
                      : 'text-[#2B2B2B] hover:bg-[#ECE7E1]'
                  }`}
                >
                  <Icon />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-screen">
        {children}
      </main>

      {/* Settings */}
      <Settings onThemeChange={onThemeChange} onSettingsChange={onSettingsChange} />

      {/* Footer */}
      <footer className="bg-white/90 backdrop-blur-md border-t border-[#5A7D7C] mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p className="font-semibold">Built with React, Tailwind CSS, and Firebase</p>
          <p className="text-sm mt-2 text-[#5A7D7C]">Press ESC to reset • Start typing to begin</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

