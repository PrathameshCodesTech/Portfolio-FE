import { useEffect, useState, useCallback } from 'react';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, User, Briefcase, Code, Mail, FileText, Moon, Sun } from 'lucide-react';
import useWindowStore from '../../store/windowStore';
import { useTheme } from '../../contexts/ThemeContext';

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { openWindow, dockApps } = useWindowStore();
  const { theme, toggleTheme } = useTheme();

  // Toggle command palette with Cmd+K or Ctrl+K
  useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  // Close on escape
  useEffect(() => {
    const down = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleOpenApp = useCallback((appId) => {
    openWindow(appId);
    setOpen(false);
  }, [openWindow]);

  const handleToggleTheme = useCallback(() => {
    toggleTheme();
    setOpen(false);
  }, [toggleTheme]);

  const iconMap = {
    home: Home,
    about: User,
    projects: Briefcase,
    skills: Code,
    blog: FileText,
    contact: Mail,
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      >
        <div className="fixed top-[20%] left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4">
          <motion.div
            initial={{ scale: 0.95, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -20 }}
            transition={{ type: 'spring', duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-os-gray-900 rounded-2xl shadow-2xl border border-os-gray-200 dark:border-os-gray-800 overflow-hidden"
          >
            <Command value={search} onValueChange={setSearch}>
              {/* Search Input */}
              <div className="flex items-center gap-3 p-4 border-b border-os-gray-200 dark:border-os-gray-800">
                <Search className="w-5 h-5 text-os-gray-400" />
                <Command.Input
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent outline-none text-base"
                  autoFocus
                />
                <kbd className="px-2 py-1 text-xs bg-os-gray-100 dark:bg-os-gray-800 rounded">
                  ESC
                </kbd>
              </div>

              {/* Command List */}
              <Command.List className="max-h-96 overflow-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-os-gray-400">
                  No results found.
                </Command.Empty>

                {/* Apps Group */}
                <Command.Group heading="Applications" className="px-2 pt-2 pb-1 text-xs font-semibold text-os-gray-500">
                  {dockApps.map((app) => {
                    const Icon = iconMap[app.id] || Home;
                    return (
                      <Command.Item
                        key={app.id}
                        value={`${app.name} ${app.id}`}
                        onSelect={() => handleOpenApp(app.id)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                      >
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-os-gray-100 dark:bg-os-gray-800">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{app.name}</div>
                          <div className="text-xs text-os-gray-500">Open {app.name}</div>
                        </div>
                        <kbd className="px-2 py-1 text-xs bg-os-gray-100 dark:bg-os-gray-800 rounded">
                          {app.icon}
                        </kbd>
                      </Command.Item>
                    );
                  })}
                </Command.Group>

                {/* Actions Group */}
                <Command.Group heading="Actions" className="px-2 pt-2 pb-1 text-xs font-semibold text-os-gray-500">
                  <Command.Item
                    value="toggle theme dark light mode"
                    onSelect={handleToggleTheme}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-os-gray-100 dark:bg-os-gray-800">
                      {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">Toggle Theme</div>
                      <div className="text-xs text-os-gray-500">
                        Switch to {theme === 'light' ? 'dark' : 'light'} mode
                      </div>
                    </div>
                  </Command.Item>

                  <Command.Item
                    value="refresh reload"
                    onSelect={() => window.location.reload()}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-os-gray-100 dark:bg-os-gray-800">
                      <span className="text-sm">🔄</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">Refresh</div>
                      <div className="text-xs text-os-gray-500">Reload the page</div>
                    </div>
                  </Command.Item>
                </Command.Group>
              </Command.List>

              {/* Footer */}
              <div className="flex items-center justify-between p-3 border-t border-os-gray-200 dark:border-os-gray-800 text-xs text-os-gray-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <kbd className="px-2 py-1 bg-os-gray-100 dark:bg-os-gray-800 rounded">↑</kbd>
                    <kbd className="px-2 py-1 bg-os-gray-100 dark:bg-os-gray-800 rounded">↓</kbd>
                    navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-2 py-1 bg-os-gray-100 dark:bg-os-gray-800 rounded">↵</kbd>
                    select
                  </span>
                </div>
                <div>
                  <kbd className="px-2 py-1 bg-os-gray-100 dark:bg-os-gray-800 rounded">⌘K</kbd>
                  {' '}or{' '}
                  <kbd className="px-2 py-1 bg-os-gray-100 dark:bg-os-gray-800 rounded">Ctrl K</kbd>
                </div>
              </div>
            </Command>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CommandPalette;
