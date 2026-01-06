import { Rnd } from 'react-rnd';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Maximize2, X, ArrowLeft, ExternalLink, MoreHorizontal, Copy, Columns, Square, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import useWindowStore from '../../store/windowStore';

// Window content components
import Home from '../../pages/Home';
import About from '../../pages/About';
import Projects from '../../pages/Projects';
import Skills from '../../pages/Skills';
import Blog from '../../pages/Blog';
import Contact from '../../pages/Contact';
import AIPoweredMatching from '../../components/enhancements/AIPoweredMatching';

const componentMap = {
  Home,
  About,
  Projects,
  Skills,
  Blog,
  Contact,
  AIPoweredMatching,
};

const Window = ({ window }) => {
  const navigate = useNavigate();
  const [tabs, setTabs] = useState([{ id: `${window.id}-main`, component: window.component, title: window.title }]);
  const [activeTab, setActiveTab] = useState(`${window.id}-main`);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isSplitScreen, setIsSplitScreen] = useState(false);
  
  const { 
    closeWindow, 
    minimizeWindow, 
    maximizeWindow, 
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
    focusedWindowId,
    openWindow
  } = useWindowStore();

  const isFocused = focusedWindowId === window.id;
  const Component = componentMap[window.component];

  const handleDragStop = (e, d) => {
    updateWindowPosition(window.id, { x: d.x, y: d.y });
  };

  const handleResizeStop = (e, direction, ref, delta, position) => {
    updateWindowSize(window.id, {
      width: ref.offsetWidth,
      height: ref.offsetHeight,
    });
    updateWindowPosition(window.id, position);
  };

  if (window.isMinimized) return null;

  const position = window.isMaximized 
    ? { x: 0, y: 48 } 
    : window.position;

  const size = window.isMaximized
    ? { width: '100vw', height: 'calc(100vh - 48px - 80px)' }
    : window.size;

  return (
    <AnimatePresence>
      <Rnd
        position={position}
        size={size}
        onDragStop={handleDragStop}
        onResizeStop={handleResizeStop}
        minWidth={400}
        minHeight={300}
        bounds="parent"
        dragHandleClassName="window-drag-handle"
        disableDragging={window.isMaximized}
        enableResizing={!window.isMaximized}
        style={{ zIndex: window.zIndex }}
        onMouseDown={() => focusWindow(window.id)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          className={`os-window h-full flex flex-col ${
            isFocused ? 'shadow-window-hover' : 'shadow-window opacity-90'
          }`}
        >
          {/* Title Bar */}
          <div className="os-window-titlebar window-drag-handle flex flex-col">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                {/* Window Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => closeWindow(window.id)}
                    className="window-control window-control-close"
                    aria-label="Close"
                  />
                  <button
                    onClick={() => minimizeWindow(window.id)}
                    className="window-control window-control-minimize"
                    aria-label="Minimize"
                  />
                  <button
                    onClick={() => maximizeWindow(window.id)}
                    className="window-control window-control-maximize"
                    aria-label="Maximize"
                  />
                </div>

                {/* Window Title */}
                <span className="text-sm font-medium text-black dark:text-white select-none">
                  {window.title}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    // Toggle split screen mode
                    setIsSplitScreen(!isSplitScreen);
                  }}
                  className="window-control"
                  aria-label={isSplitScreen ? "Exit Split Screen" : "Enter Split Screen"}
                  title={isSplitScreen ? "Exit Split Screen" : "Enter Split Screen"}
                >
                  <Columns className={`w-4 h-4 ${isSplitScreen ? 'text-blue-500' : ''}`} />
                </button>
                <button
                  onClick={() => {
                    // Navigate back to the desktop view
                    navigate('/');
                  }}
                  className="window-control"
                  aria-label="Back to Desktop"
                  title="Back to Desktop"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    // Open the content in a new full-screen tab
                    window.open(`${window.location.origin}/${window.appId}`, '_blank');
                  }}
                  className="window-control"
                  aria-label="Open in Full Screen"
                  title="Open in Full Screen"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className="window-control"
                  aria-label="More Options"
                  title="More Options"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Tab Bar */}
            <div className="flex items-center gap-1 mt-2 px-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1 text-xs rounded-t ${activeTab === tab.id ? 'bg-white dark:bg-gray-700 border-t border-l border-r border-gray-300 dark:border-gray-600' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                >
                  {tab.title}
                </button>
              ))}
              <button
                onClick={() => {
                  const newTabId = `${window.id}-tab-${Date.now()}`;
                  setTabs([...tabs, { id: newTabId, component: window.component, title: `${window.title} (Copy)` }]);
                  setActiveTab(newTabId);
                }}
                className="ml-2 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
                title="New Tab"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            
            {/* More Menu */}
            {showMoreMenu && (
              <div className="absolute top-full right-0 mt-1 bg-white dark:bg-gray-800 shadow-lg rounded border border-gray-200 dark:border-gray-700 z-50">
                <button
                  onClick={() => {
                    const newTabId = `${window.id}-tab-${Date.now()}`;
                    setTabs([...tabs, { id: newTabId, component: window.component, title: `${window.title} (Copy)` }]);
                    setActiveTab(newTabId);
                    setShowMoreMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  New Tab
                </button>
                <button
                  onClick={() => {
                    setIsSplitScreen(!isSplitScreen);
                    setShowMoreMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {isSplitScreen ? 'Exit Split Screen' : 'Enter Split Screen'}
                </button>
                <button
                  onClick={() => {
                    window.open(`${window.location.origin}/${window.appId}`, '_blank');
                    setShowMoreMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Open in Full Screen
                </button>
              </div>
            )}
          </div>

          {/* Window Content */}
          <div className={`os-window-content flex-1 custom-scrollbar ${isSplitScreen ? 'flex' : ''}`}>
            {/* First panel (or full panel when not in split screen) */}
            <div className={`${isSplitScreen ? 'w-1/2' : 'w-full'} h-full border-r ${isSplitScreen ? 'border-gray-300 dark:border-gray-600' : ''}`}>
              {tabs.map((tab) => {
                const TabComponent = componentMap[tab.component];
                return (
                  activeTab === tab.id && (
                    <div key={tab.id} className="h-full">
                      {TabComponent ? (
                        <TabComponent 
                          isInWindow 
                          openWindow={openWindow} 
                        />
                      ) : (
                        <div>Content not found</div>
                      )}
                    </div>
                  )
                );
              })}
            </div>
            
            {/* Second panel (only in split screen) */}
            {isSplitScreen && (
              <div className="w-1/2 h-full">
                {/* Placeholder for second content panel */}
                <div className="p-8 text-center text-gray-500 dark:text-gray-400 h-full flex flex-col items-center justify-center">
                  <div className="mb-4">
                    <Columns className="w-12 h-12 mx-auto text-gray-400" />
                  </div>
                  <p>Second panel content</p>
                  <p className="text-sm mt-2">You can open another project or view here</p>
                  <button 
                    onClick={() => openWindow && openWindow('projects')}
                    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
                  >
                    Open Projects
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </Rnd>
    </AnimatePresence>
  );
};

export default Window;
