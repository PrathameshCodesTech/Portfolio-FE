import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useWindowStore from '../../store/windowStore';
import MenuBar from './MenuBar';
import Dock from './Dock';
import DesktopIcon from './DesktopIcon';
import Window from './Window';
import ParticleBackground from './ParticleBackground';
import CommandPalette from './CommandPalette';
import HelpOverlay from './HelpOverlay';
import { useKeyboardShortcuts, useKonamiCode, useSecretCommand } from '../../hooks/useKeyboardShortcuts';

const Desktop = () => {
  const { windows, desktopIcons } = useWindowStore();
  const navigate = useNavigate();
  const [easterEggActive, setEasterEggActive] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  // Detect mobile
  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Help overlay shortcut
  React.useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        setHelpOpen(true);
      }
    };
    document.addEventListener('keypress', handleKeyPress);
    return () => document.removeEventListener('keypress', handleKeyPress);
  }, []);

  // Enable keyboard shortcuts (desktop only)
  useKeyboardShortcuts();

  // Konami code easter egg - Matrix mode
  useKonamiCode(() => {
    setMatrixMode(true);
    setEasterEggActive(true);
    setTimeout(() => {
      setMatrixMode(false);
      setEasterEggActive(false);
    }, 5000);
  });

  // Secret command: "awesome" - Confetti effect
  useSecretCommand('awesome', () => {
    setEasterEggActive(true);
    // Trigger confetti if available
    if (window.confetti) {
      window.confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    setTimeout(() => setEasterEggActive(false), 3000);
  });

  return (
    <div className="fixed inset-0 overflow-hidden bg-white dark:bg-black">
      {/* Matrix Mode Effect */}
      {matrixMode && (
        <div 
          className="fixed inset-0 pointer-events-none z-50 animate-matrix-scroll"
          style={{
            background: 'linear-gradient(rgba(0, 255, 0, 0.1), transparent), linear-gradient(90deg, transparent, rgba(0, 255, 0, 0.1), transparent)',
            backgroundSize: '100% 10px, 10px 100%',
          }}
        />
      )}
      
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Easter Egg Notification */}
      {easterEggActive && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[150] bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full shadow-2xl"
        >
          <span className="font-bold">
            {matrixMode ? '🎮 Matrix Mode Activated!' : '✨ You found an Easter Egg!'}
          </span>
        </motion.div>
      )}
      
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Menu Bar */}
      <MenuBar />

      {/* Desktop Area */}
      <div className="absolute inset-0 top-12 bottom-20">
        {/* Desktop Icons */}
        <div className="relative w-full h-full">
          {desktopIcons.map((icon) => (
            <DesktopIcon key={icon.id} icon={icon} navigate={navigate} />
          ))}
        </div>

        {/* Windows */}
        {windows.map((window) => (
          <Window key={window.id} window={window} />
        ))}
      </div>

      {/* Dock */}
      <Dock />

      {/* Command Palette */}
      <CommandPalette />

      {/* Help Overlay */}
      <HelpOverlay isOpen={helpOpen} onClose={() => setHelpOpen(false)} />

      {/* Welcome Animation - First time load */}
      <WelcomeScreen />
    </div>
  );
};

// Welcome screen that shows on first load
const WelcomeScreen = () => {
  const [show, setShow] = React.useState(true);

  React.useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem('hasSeenWelcome');
    if (hasSeenWelcome) {
      setShow(false);
    } else {
      const timer = setTimeout(() => {
        sessionStorage.setItem('hasSeenWelcome', 'true');
        setShow(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      className="fixed inset-0 bg-white dark:bg-black z-[100] flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.h1
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          className="text-6xl font-bold mb-4"
        >
          Portfolio OS
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-1 bg-black dark:bg-white mx-auto"
        />
      </motion.div>
    </motion.div>
  );
};

export default Desktop;
