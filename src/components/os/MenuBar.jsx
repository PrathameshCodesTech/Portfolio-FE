import { useState } from 'react';
import { Clock, Sun, Moon, Battery, Wifi } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { motion } from 'framer-motion';

const MenuBar = () => {
  const { theme, toggleTheme } = useTheme();
  const [time, setTime] = useState(new Date());

  // Update clock every minute
  useState(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="os-menubar flex items-center justify-between">
      {/* Left Side */}
      <div className="flex items-center gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="font-bold text-lg cursor-pointer select-none"
        >
          Portfolio OS
        </motion.div>
      </div>

      {/* Right Side - System Icons */}
      <div className="flex items-center gap-4">
        {/* Date & Time */}
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4" />
          <span className="hidden sm:inline">{formatDate(time)}</span>
          <span>{formatTime(time)}</span>
        </div>

        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </motion.button>

        {/* WiFi Icon */}
        <div className="hidden md:block">
          <Wifi className="w-4 h-4" />
        </div>

        {/* Battery Icon */}
        <div className="hidden md:block">
          <Battery className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default MenuBar;
