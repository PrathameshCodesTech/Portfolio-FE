import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palette, Moon, Sun, Contrast, Accessibility, Keyboard, Monitor, Smartphone, Tablet, Maximize2, Minimize2, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const UIUXImprovements = ({ profile }) => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('themes');
  const [currentTheme, setCurrentTheme] = useState('system');
  const [fontSize, setFontSize] = useState(16);
  const [contrast, setContrast] = useState('normal');
  const [keyboardNavigation, setKeyboardNavigation] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showFocusIndicators, setShowFocusIndicators] = useState(true);
  const [themePreview, setThemePreview] = useState('system');

  // Theme options
  const themes = [
    { id: 'light', name: 'Light', description: 'Classic light theme', icon: Sun },
    { id: 'dark', name: 'Dark', description: 'Dark mode for low light', icon: Moon },
    { id: 'system', name: 'System', description: 'Follow system preference', icon: Monitor },
    { id: 'blue', name: 'Ocean Blue', description: 'Soothing blue tones', icon: Palette },
    { id: 'green', name: 'Forest Green', description: 'Nature-inspired theme', icon: Palette },
    { id: 'purple', name: 'Purple Haze', description: 'Creative purple theme', icon: Palette }
  ];

  // Font size options
  const fontSizes = [
    { value: 14, label: 'Small', description: 'Compact view' },
    { value: 16, label: 'Medium', description: 'Standard view' },
    { value: 18, label: 'Large', description: 'Easier to read' },
    { value: 20, label: 'Extra Large', description: 'Maximum readability' }
  ];

  // Contrast options
  const contrastOptions = [
    { id: 'normal', name: 'Normal', description: 'Standard contrast' },
    { id: 'high', name: 'High', description: 'Enhanced contrast' },
    { id: 'custom', name: 'Custom', description: 'Personalized contrast' }
  ];

  // Apply theme changes
  useEffect(() => {
    // Use the theme from context
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.fontSize = `${fontSize}px`;
    
    if (reducedMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
    
    if (showFocusIndicators) {
      document.documentElement.classList.remove('hide-focus');
    } else {
      document.documentElement.classList.add('hide-focus');
    }
  }, [theme, fontSize, reducedMotion, showFocusIndicators]);

  const applyTheme = (themeId) => {
    // Set the theme in context
    if (themeId === 'dark' || themeId === 'light') {
      // For light/dark themes, we can set directly
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(themeId);
      localStorage.setItem('theme', themeId);
      setCurrentTheme(themeId);
    } else if (themeId === 'system') {
      // For system theme, use system preference
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(systemTheme);
      localStorage.setItem('theme', systemTheme);
      setCurrentTheme(themeId);
    } else {
      // For custom themes, we'll add CSS variables
      document.documentElement.setAttribute('data-custom-theme', themeId);
      setCurrentTheme(themeId);
    }
    setThemePreview(themeId);
  };

  const resetSettings = () => {
    // Reset to system theme
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(systemTheme);
    localStorage.setItem('theme', systemTheme);
    setCurrentTheme('system');
    setFontSize(16);
    setContrast('normal');
    setKeyboardNavigation(true);
    setReducedMotion(false);
    setShowFocusIndicators(true);
  };

  const renderThemesTab = () => {
    return (
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold mb-4">Theme Options</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((theme) => {
              const Icon = theme.icon;
              return (
                <motion.div
                  key={theme.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => applyTheme(theme.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    currentTheme === theme.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{theme.name}</span>
                    {currentTheme === theme.id && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto"></div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{theme.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
          <h5 className="font-medium mb-3">Theme Preview</h5>
          <div className="grid grid-cols-3 gap-2">
            <div className={`h-20 rounded ${themePreview === 'dark' ? 'bg-gray-800' : 'bg-white'} border border-gray-300`}></div>
            <div className={`h-20 rounded ${themePreview === 'dark' ? 'bg-gray-700' : 'bg-gray-100'} border border-gray-300`}></div>
            <div className={`h-20 rounded ${themePreview === 'dark' ? 'bg-gray-600' : 'bg-gray-200'} border border-gray-300`}></div>
          </div>
        </div>
      </div>
    );
  };

  const renderAccessibilityTab = () => {
    return (
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold mb-4">Text Size</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {fontSizes.map((size) => (
              <motion.button
                key={size.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setFontSize(size.value)}
                className={`p-3 rounded-lg border text-center transition-all ${
                  fontSize === size.value
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                style={{ fontSize: `${size.value}px` }}
              >
                <div className="font-medium">{size.label}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{size.description}</div>
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contrast Level</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {contrastOptions.map((option) => (
              <motion.button
                key={option.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setContrast(option.id)}
                className={`p-4 rounded-lg border text-left transition-all ${
                  contrast === option.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="font-medium">{option.name}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{option.description}</div>
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Accessibility Features</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Keyboard className="w-5 h-5" />
                <div>
                  <div className="font-medium">Keyboard Navigation</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Enhanced keyboard support</div>
                </div>
              </div>
              <button
                onClick={() => setKeyboardNavigation(!keyboardNavigation)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  keyboardNavigation ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    keyboardNavigation ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Contrast className="w-5 h-5" />
                <div>
                  <div className="font-medium">Reduced Motion</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Minimize animations</div>
                </div>
              </div>
              <button
                onClick={() => setReducedMotion(!reducedMotion)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  reducedMotion ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    reducedMotion ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                {showFocusIndicators ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                <div>
                  <div className="font-medium">Focus Indicators</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Show keyboard focus</div>
                </div>
              </div>
              <button
                onClick={() => setShowFocusIndicators(!showFocusIndicators)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showFocusIndicators ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showFocusIndicators ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderResponsiveTab = () => {
    return (
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold mb-4">Responsive Preview</h4>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-8 mb-2 flex items-center justify-center" style={{ height: '200px' }}>
                <Smartphone className="w-12 h-12 text-gray-500" />
              </div>
              <h5 className="font-medium">Mobile</h5>
              <p className="text-sm text-gray-600 dark:text-gray-400">320px - 768px</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-8 mb-2 flex items-center justify-center" style={{ height: '150px' }}>
                <Tablet className="w-12 h-12 text-gray-500" />
              </div>
              <h5 className="font-medium">Tablet</h5>
              <p className="text-sm text-gray-600 dark:text-gray-400">768px - 1024px</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-8 mb-2 flex items-center justify-center" style={{ height: '120px' }}>
                <Monitor className="w-12 h-12 text-gray-500" />
              </div>
              <h5 className="font-medium">Desktop</h5>
              <p className="text-sm text-gray-600 dark:text-gray-400">1024px+</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Layout Options</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-gray-300 dark:hover:border-gray-600"
            >
              <div className="flex items-center gap-3 mb-2">
                <Maximize2 className="w-5 h-5" />
                <span className="font-medium">Full Width</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Single column layout</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-gray-300 dark:hover:border-gray-600"
            >
              <div className="flex items-center gap-3 mb-2">
                <Minimize2 className="w-5 h-5" />
                <span className="font-medium">Compact</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Multi-column layout</p>
            </motion.div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Typography</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Heading Font</label>
              <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700">
                <option>Inter</option>
                <option>Roboto</option>
                <option>Open Sans</option>
                <option>Merriweather</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Body Font</label>
              <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700">
                <option>Inter</option>
                <option>Roboto</option>
                <option>Open Sans</option>
                <option>Merriweather</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="ui-ux-improvements">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Palette className="w-5 h-5" />
          UI/UX Improvements
        </h3>
        <button
          onClick={resetSettings}
          className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
        {[
          { id: 'themes', label: 'Themes', icon: Palette },
          { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
          { id: 'responsive', label: 'Responsive', icon: Smartphone }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 font-medium text-sm flex items-center gap-2 ${
              activeTab === tab.id
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'themes' && renderThemesTab()}
        {activeTab === 'accessibility' && renderAccessibilityTab()}
        {activeTab === 'responsive' && renderResponsiveTab()}
      </div>

      {/* Current Settings Summary */}
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h4 className="font-semibold mb-4">Current Settings</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400">Theme</h5>
            <p className="font-medium capitalize">{currentTheme}</p>
          </div>
          <div>
            <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400">Font Size</h5>
            <p className="font-medium">{fontSize}px</p>
          </div>
          <div>
            <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400">Contrast</h5>
            <p className="font-medium capitalize">{contrast}</p>
          </div>
          <div>
            <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400">Keyboard Nav</h5>
            <p className="font-medium">{keyboardNavigation ? 'Enabled' : 'Disabled'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UIUXImprovements;