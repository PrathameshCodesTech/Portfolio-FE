import { motion } from 'framer-motion';
import { useState } from 'react';
import useWindowStore from '../../store/windowStore';
import { Home, User, Briefcase, Code, FileText, Mail } from 'lucide-react';

const Dock = () => {
  const { dockApps, windows, openWindow, restoreWindow } = useWindowStore();
  const [hoveredApp, setHoveredApp] = useState(null);

  const iconMap = {
    Home: Home,
    User: User,
    Briefcase: Briefcase,
    Code: Code,
    FileText: FileText,
    Mail: Mail,
  };

  const handleAppClick = (appId) => {
    const minimizedWindow = windows.find(
      w => w.appId === appId && w.isMinimized
    );

    if (minimizedWindow) {
      restoreWindow(minimizedWindow.id);
    } else {
      openWindow(appId);
    }
  };

  const isAppOpen = (appId) => {
    return windows.some(w => w.appId === appId && !w.isMinimized);
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
      className="os-dock z-50"
    >
      <div className="flex items-end gap-2">
        {dockApps.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            onHoverStart={() => setHoveredApp(app.id)}
            onHoverEnd={() => setHoveredApp(null)}
            className="relative"
          >
            <motion.button
              onClick={() => handleAppClick(app.id)}
              className="os-dock-item relative group"
              whileHover={{ scale: 1.2, y: -8 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <span className="text-2xl">
                {(() => {
                  const IconComponent = iconMap[app.icon] || User;
                  return <IconComponent className="w-6 h-6" />;
                })()}
              </span>

              {/* Tooltip */}
              {hoveredApp === app.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                >
                  <div className="bg-black dark:bg-white text-white dark:text-black px-3 py-1 rounded text-xs font-medium">
                    {app.name}
                  </div>
                </motion.div>
              )}

              {/* Active Indicator */}
              {isAppOpen(app.id) && (
                <motion.div
                  layoutId={`indicator-${app.id}`}
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-black dark:bg-white rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                />
              )}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Dock;
