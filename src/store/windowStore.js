import { create } from 'zustand';

const useWindowStore = create((set, get) => ({
  windows: [],
  focusedWindowId: null,
  dockApps: [
    { id: 'home', name: 'Home', icon: 'Home', component: 'Home' },
    { id: 'about', name: 'About', icon: 'User', component: 'About' },
    { id: 'projects', name: 'Projects', icon: 'Briefcase', component: 'Projects' },
    { id: 'skills', name: 'Skills', icon: 'Code', component: 'Skills' },
    { id: 'blog', name: 'Blog', icon: 'FileText', component: 'Blog' },
    { id: 'contact', name: 'Contact', icon: 'Mail', component: 'Contact' },
    { id: 'ai-matching', name: 'AI Match', icon: 'Brain', component: 'AIPoweredMatching' },
  ],
  desktopIcons: [
    { id: 'about', name: 'About Me', icon: 'User', component: 'About', position: { x: 50, y: 80 } },
    { id: 'projects', name: 'Projects', icon: 'Briefcase', component: 'Projects', position: { x: 50, y: 200 } },
    { id: 'skills', name: 'Skills', icon: 'Code', component: 'Skills', position: { x: 50, y: 320 } },
    { id: 'blog', name: 'Blog', icon: 'FileText', component: 'Blog', position: { x: 50, y: 440 } },
    { id: 'contact', name: 'Contact', icon: 'Mail', component: 'Contact', position: { x: 200, y: 80 } },
    { id: 'ai-matching', name: 'AI Match', icon: 'Brain', component: 'AIPoweredMatching', position: { x: 200, y: 200 } },
  ],

  openWindow: (appId) => {
    const { windows, dockApps } = get();
    
    // Check if window already exists
    const existingWindow = windows.find(w => w.appId === appId && !w.isMinimized);
    if (existingWindow) {
      set({ focusedWindowId: existingWindow.id });
      return;
    }

    const app = dockApps.find(a => a.id === appId);
    if (!app) return;

    const newWindow = {
      id: `${appId}-${Date.now()}`,
      appId,
      title: app.name,
      component: app.component,
      position: { 
        x: window.innerWidth / 2 - 400 + windows.length * 30, 
        y: 100 + windows.length * 30 
      },
      size: { width: 800, height: 600 },
      zIndex: Math.max(...windows.map(w => w.zIndex), 0) + 1,
      isMinimized: false,
      isMaximized: false,
    };

    set({ 
      windows: [...windows, newWindow],
      focusedWindowId: newWindow.id 
    });
  },

  closeWindow: (windowId) => {
    set(state => ({
      windows: state.windows.filter(w => w.id !== windowId),
      focusedWindowId: state.focusedWindowId === windowId ? null : state.focusedWindowId
    }));
  },

  minimizeWindow: (windowId) => {
    set(state => ({
      windows: state.windows.map(w => 
        w.id === windowId ? { ...w, isMinimized: true } : w
      ),
      focusedWindowId: null
    }));
  },

  restoreWindow: (windowId) => {
    const { windows } = get();
    const maxZ = Math.max(...windows.map(w => w.zIndex), 0);
    
    set(state => ({
      windows: state.windows.map(w => 
        w.id === windowId 
          ? { ...w, isMinimized: false, zIndex: maxZ + 1 } 
          : w
      ),
      focusedWindowId: windowId
    }));
  },

  maximizeWindow: (windowId) => {
    set(state => ({
      windows: state.windows.map(w => 
        w.id === windowId ? { ...w, isMaximized: !w.isMaximized } : w
      )
    }));
  },

  focusWindow: (windowId) => {
    const { windows } = get();
    const maxZ = Math.max(...windows.map(w => w.zIndex), 0);
    
    set(state => ({
      windows: state.windows.map(w => 
        w.id === windowId ? { ...w, zIndex: maxZ + 1 } : w
      ),
      focusedWindowId: windowId
    }));
  },

  updateWindowPosition: (windowId, position) => {
    set(state => ({
      windows: state.windows.map(w => 
        w.id === windowId ? { ...w, position } : w
      )
    }));
  },

  updateWindowSize: (windowId, size) => {
    set(state => ({
      windows: state.windows.map(w => 
        w.id === windowId ? { ...w, size } : w
      )
    }));
  },

  updateIconPosition: (iconId, position) => {
    set(state => ({
      desktopIcons: state.desktopIcons.map(icon =>
        icon.id === iconId ? { ...icon, position } : icon
      )
    }));
  },
}));

export default useWindowStore;
