import { useEffect, useCallback } from 'react';
import useWindowStore from '../store/windowStore';

// Keyboard shortcuts hook
export const useKeyboardShortcuts = () => {
  const { openWindow, windows, closeWindow, minimizeWindow, focusedWindowId } = useWindowStore();

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ignore if typing in input
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      
      // Don't capture keys that are part of Konami code
      const konamiKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
      if (konamiKeys.includes(e.key.toLowerCase())) {
        console.log('Skipping secret command for Konami key:', e.key);
        return;
      }

      console.log('Key pressed:', e.key, 'Meta/Ctrl:', e.metaKey || e.ctrlKey);

      // Cmd/Ctrl + 1-6 to open apps
      if ((e.metaKey || e.ctrlKey) && e.key >= '1' && e.key <= '6') {
        e.preventDefault();
        const appIds = ['home', 'about', 'projects', 'skills', 'blog', 'contact'];
        const appId = appIds[parseInt(e.key) - 1];
        if (appId) openWindow(appId);
      }

      // Cmd/Ctrl + W to close focused window
      if ((e.metaKey || e.ctrlKey) && e.key === 'w') {
        e.preventDefault();
        if (focusedWindowId) {
          closeWindow(focusedWindowId);
        }
      }

      // Cmd/Ctrl + M to minimize focused window
      if ((e.metaKey || e.ctrlKey) && e.key === 'm') {
        e.preventDefault();
        if (focusedWindowId) {
          minimizeWindow(focusedWindowId);
        }
      }

      // Cmd/Ctrl + Shift + W to close all windows
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'W') {
        e.preventDefault();
        windows.forEach(window => closeWindow(window.id));
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [openWindow, closeWindow, minimizeWindow, windows, focusedWindowId]);
};

// Konami code easter egg
export const useKonamiCode = (callback) => {
  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    const handleKeyPress = (e) => {
      // Check for Cmd+P as an alternative
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'p') {
        console.log('Cmd/Ctrl+P activated - Konami alternative');
        callback();
        return;
      }
      
      // Check if this key is part of Konami code
      if (e.key === konamiCode[konamiIndex]) {
        console.log('Konami code key matched:', e.key, 'Index:', konamiIndex + 1, '/10');
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          console.log('Konami code sequence completed!');
          callback();
          konamiIndex = 0;
        }
      } else {
        // Reset if it's not the expected key
        konamiIndex = 0;
        console.log('Konami sequence reset');
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [callback]);
};

// Secret command: typing "portfolio" anywhere
export const useSecretCommand = (command, callback) => {
  useEffect(() => {
    let typed = '';
    let timeout;

    const handleKeyPress = (e) => {
      // Ignore if typing in input
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      
      // Don't capture keys that are part of Konami code
      const konamiKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
      if (konamiKeys.includes(e.key.toLowerCase())) return;

      clearTimeout(timeout);
      typed += e.key.toLowerCase();
      console.log('Typed sequence:', typed);

      if (typed.includes(command.toLowerCase())) {
        console.log('Secret command detected:', command);
        callback();
        typed = '';
      }

      timeout = setTimeout(() => {
        typed = '';
        console.log('Typed sequence reset');
      }, 2000);
    };

    document.addEventListener('keypress', handleKeyPress);
    return () => {
      document.removeEventListener('keypress', handleKeyPress);
      clearTimeout(timeout);
    };
  }, [command, callback]);
};
