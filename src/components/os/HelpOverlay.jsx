import { motion, AnimatePresence } from 'framer-motion';
import { X, Keyboard } from 'lucide-react';

const HelpOverlay = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Cmd/Ctrl + K', description: 'Open command palette' },
    { key: 'Cmd/Ctrl + 1-6', description: 'Open apps (1=Home, 2=About, etc.)' },
    { key: 'Cmd/Ctrl + W', description: 'Close focused window' },
    { key: 'Cmd/Ctrl + M', description: 'Minimize focused window' },
    { key: 'Cmd/Ctrl + Shift + W', description: 'Close all windows' },
    { key: 'ESC', description: 'Close command palette' },
  ];

  const easterEggs = [
    { name: 'Konami Code', description: '↑ ↑ ↓ ↓ ← → ← → B A' },
    { name: 'Secret Command', description: 'Type "awesome" anywhere' },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[250] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-os-gray-900 rounded-2xl shadow-2xl border border-os-gray-200 dark:border-os-gray-800 max-w-2xl w-full max-h-[80vh] overflow-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-os-gray-200 dark:border-os-gray-800">
            <div className="flex items-center gap-3">
              <Keyboard className="w-6 h-6" />
              <h2 className="text-2xl font-bold">Keyboard Shortcuts & Tips</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Shortcuts Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Keyboard Shortcuts</h3>
              <div className="space-y-3">
                {shortcuts.map((shortcut, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-os-gray-50 dark:bg-os-gray-800"
                  >
                    <span className="text-sm text-os-gray-600 dark:text-os-gray-400">
                      {shortcut.description}
                    </span>
                    <kbd className="px-3 py-1.5 text-xs font-mono bg-white dark:bg-os-gray-900 border border-os-gray-200 dark:border-os-gray-700 rounded">
                      {shortcut.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>

            {/* Easter Eggs Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Easter Eggs</h3>
              <div className="space-y-3">
                {easterEggs.map((egg, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-os-gray-50 dark:bg-os-gray-800"
                  >
                    <span className="text-sm font-medium">{egg.name}</span>
                    <span className="text-xs font-mono text-os-gray-600 dark:text-os-gray-400">
                      {egg.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Tips</h3>
              <ul className="space-y-2 text-sm text-os-gray-600 dark:text-os-gray-400">
                <li>• Double-click desktop icons to open apps</li>
                <li>• Drag windows by their title bar</li>
                <li>• Click dock icons to open or restore minimized windows</li>
                <li>• Windows can be resized by dragging edges</li>
                <li>• Use the command palette (Cmd+K) for quick navigation</li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-os-gray-200 dark:border-os-gray-800 text-center">
            <p className="text-sm text-os-gray-500">
              Press <kbd className="px-2 py-1 bg-os-gray-100 dark:bg-os-gray-800 rounded text-xs">?</kbd> anytime to open this help
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default HelpOverlay;
