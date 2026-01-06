import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { File, Folder, FolderOpen, Terminal, Settings, Bell, Search, Copy, Check, Download, Upload, Trash2, Plus, Code, Image, FileText, Archive, X } from 'lucide-react';

const AdvancedOSFeatures = ({ profile }) => {
  const [activeTab, setActiveTab] = useState('file-system');
  const [currentPath, setCurrentPath] = useState(['/']);
  const [selectedFile, setSelectedFile] = useState(null);
  const [terminalHistory, setTerminalHistory] = useState([]);
  const [terminalInput, setTerminalInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [commandIndex, setCommandIndex] = useState(-1);
  const [showSettings, setShowSettings] = useState(false);
  const terminalRef = useRef(null);

  // Mock file system structure
  const fileSystem = {
    '/': {
      type: 'directory',
      name: 'Home',
      children: {
        'Documents': {
          type: 'directory',
          name: 'Documents',
          children: {
            'portfolio-2024.pdf': { type: 'file', name: 'portfolio-2024.pdf', size: '2.4 MB', modified: '2024-01-20', icon: FileText },
            'resume.pdf': { type: 'file', name: 'resume.pdf', size: '1.2 MB', modified: '2024-01-15', icon: FileText },
            'projects': {
              type: 'directory',
              name: 'projects',
              children: {
                'ecommerce-app.zip': { type: 'file', name: 'ecommerce-app.zip', size: '15.6 MB', modified: '2024-01-18', icon: Archive },
                'api-documentation.pdf': { type: 'file', name: 'api-documentation.pdf', size: '3.1 MB', modified: '2024-01-17', icon: FileText }
              }
            }
          }
        },
        'Projects': {
          type: 'directory',
          name: 'Projects',
          children: {
            'react-portfolio': {
              type: 'directory',
              name: 'react-portfolio',
              children: {
                'src': { type: 'directory', name: 'src', children: {} },
                'package.json': { type: 'file', name: 'package.json', size: '2.1 KB', modified: '2024-01-21', icon: Code },
                'README.md': { type: 'file', name: 'README.md', size: '4.2 KB', modified: '2024-01-20', icon: FileText }
              }
            },
            'node-backend': {
              type: 'directory',
              name: 'node-backend',
              children: {
                'server.js': { type: 'file', name: 'server.js', size: '3.5 KB', modified: '2024-01-19', icon: Code },
                'package.json': { type: 'file', name: 'package.json', size: '1.8 KB', modified: '2024-01-18', icon: Code }
              }
            }
          }
        },
        'Images': {
          type: 'directory',
          name: 'Images',
          children: {
            'profile.jpg': { type: 'file', name: 'profile.jpg', size: '245 KB', modified: '2024-01-10', icon: Image },
            'portfolio-screenshot.png': { type: 'file', name: 'portfolio-screenshot.png', size: '1.2 MB', modified: '2024-01-15', icon: Image }
          }
        },
        'Downloads': {
          type: 'directory',
          name: 'Downloads',
          children: {}
        }
      }
    }
  };

  // Terminal commands
  const commands = {
    help: () => 'Available commands: ls, cd, pwd, cat, clear, history, whoami, date',
    ls: (args) => {
      const path = args[0] || currentPath.join('/');
      const dir = getDirectory(path);
      if (!dir) return `ls: cannot access '${path}': No such file or directory`;
      
      const items = Object.keys(dir.children || {}).map(name => name);
      return items.join('  ');
    },
    cd: (args) => {
      if (!args[0]) {
        setCurrentPath(['/']);
        return '';
      }
      
      const targetPath = args[0];
      if (targetPath === '..') {
        if (currentPath.length > 1) {
          setCurrentPath(currentPath.slice(0, -1));
        }
        return '';
      }
      
      const newPath = [...currentPath];
      if (targetPath.startsWith('/')) {
        newPath.length = 0;
        newPath.push(...targetPath.split('/').filter(p => p));
        if (newPath.length === 0) newPath.push('');
      } else {
        newPath.push(targetPath);
      }
      
      const testPath = '/' + newPath.filter(p => p).join('/');
      const dir = getDirectory(testPath);
      if (dir && dir.type === 'directory') {
        setCurrentPath(newPath);
        return '';
      }
      return `cd: ${targetPath}: No such file or directory`;
    },
    pwd: () => currentPath.join('/') || '/',
    cat: (args) => {
      if (!args[0]) return 'cat: missing file operand';
      return `Content of ${args[0]} would be displayed here...`;
    },
    clear: () => {
      setTerminalHistory([]);
      return '';
    },
    history: () => commandHistory.join('\n'),
    whoami: () => 'portfolio-user',
    date: () => new Date().toString()
  };

  const getDirectory = (path) => {
    if (path === '/') return fileSystem['/'];
    
    const parts = path.split('/').filter(p => p);
    let current = fileSystem['/'];
    
    for (const part of parts) {
      if (current.children && current.children[part]) {
        current = current.children[part];
      } else {
        return null;
      }
    }
    
    return current;
  };

  const getCurrentDirectory = () => {
    return getDirectory(currentPath.join('/') || '/');
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const newCommand = terminalInput.trim();
    setCommandHistory(prev => [...prev, newCommand]);
    
    const [cmd, ...args] = newCommand.split(' ');
    const output = commands[cmd] ? commands[cmd](args) : `Command not found: ${cmd}. Type 'help' for available commands.`;
    
    setTerminalHistory(prev => [
      ...prev,
      { type: 'command', content: `$ ${newCommand}` },
      { type: 'output', content: output }
    ]);
    
    setTerminalInput('');
  };

  const handleTerminalKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = commandIndex >= commandHistory.length - 1 ? 0 : commandIndex + 1;
        setCommandIndex(newIndex);
        setTerminalInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandIndex > 0) {
        const newIndex = commandIndex - 1;
        setCommandIndex(newIndex);
        setTerminalInput(commandIndex === 1 ? '' : commandHistory[commandHistory.length - 1 - newIndex] || '');
      } else {
        setCommandIndex(-1);
        setTerminalInput('');
      }
    }
  };

  const handleFileClick = (item, path) => {
    if (item.type === 'directory') {
      const newPath = [...currentPath, item.name];
      setCurrentPath(newPath);
    } else {
      setSelectedFile({ ...item, path: path + '/' + item.name });
    }
  };

  const handleGoBack = () => {
    if (currentPath.length > 1) {
      setCurrentPath(currentPath.slice(0, -1));
    }
  };

  const renderFileSystem = () => {
    const currentDir = getCurrentDirectory();
    const items = currentDir ? Object.values(currentDir.children || {}) : [];
    
    return (
      <div className="bg-gray-900 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 text-gray-300 text-sm">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4" />
            <span>File System</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-700 rounded">
              <Search className="w-4 h-4" />
            </button>
            <button className="p-1 hover:bg-gray-700 rounded">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={handleGoBack}
              disabled={currentPath.length <= 1}
              className="px-3 py-1 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ..
            </button>
            <div className="flex items-center gap-1 text-sm text-gray-400">
              {currentPath.map((dir, index) => (
                <span key={index}>
                  {index > 0 && <span className="mx-1">/</span>}
                  <button 
                    onClick={() => setCurrentPath(currentPath.slice(0, index + 1))}
                    className="hover:text-gray-200"
                  >
                    {dir || 'Home'}
                  </button>
                </span>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((item, index) => {
              const Icon = item.type === 'directory' ? Folder : item.icon || File;
              const path = currentPath.join('/') + '/' + item.name;
              
              return (
                <div
                  key={index}
                  onClick={() => handleFileClick(item, currentPath.join('/'))}
                  className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer group"
                >
                  <Icon className="w-5 h-5 text-blue-400" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white truncate">{item.name}</div>
                    {item.type === 'file' && (
                      <div className="text-xs text-gray-400">{item.size} • {item.modified}</div>
                    )}
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 flex gap-1">
                    <button className="p-1 hover:bg-gray-600 rounded">
                      <Copy className="w-3 h-3" />
                    </button>
                    <button className="p-1 hover:bg-gray-600 rounded">
                      <Download className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderTerminal = () => {
    return (
      <div className="bg-gray-900 rounded-lg overflow-hidden font-mono text-sm">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 text-gray-300">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            <span>Terminal</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-700 rounded">
              <Plus className="w-4 h-4" />
            </button>
            <button className="p-1 hover:bg-gray-700 rounded">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div 
          ref={terminalRef}
          className="p-4 h-80 overflow-y-auto bg-black text-green-400"
        >
          <div className="mb-2">Welcome to Portfolio Terminal v1.0</div>
          <div className="mb-2">Type 'help' for available commands</div>
          <div className="mb-2">Current directory: {currentPath.join('/') || '/'}</div>
          
          {terminalHistory.map((entry, index) => (
            <div key={index} className={`${entry.type === 'command' ? 'text-white' : 'text-green-400'}`}>
              {entry.content}
            </div>
          ))}
          
          <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2">
            <span className="text-white">{`portfolio@${profile?.full_name || 'user'}:${currentPath.join('/') || '~'} $`}</span>
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              onKeyDown={handleTerminalKeyDown}
              className="flex-1 bg-transparent text-green-400 outline-none"
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        </div>
      </div>
    );
  };

  const renderNotificationCenter = () => {
    const notifications = [
      { id: 1, type: 'info', title: 'Project Updated', message: 'Your portfolio project has been successfully deployed', time: '2 min ago', read: false },
      { id: 2, type: 'success', title: 'File Uploaded', message: 'New project images uploaded to server', time: '15 min ago', read: true },
      { id: 3, type: 'warning', title: 'Low Disk Space', message: 'Only 2GB remaining on your portfolio server', time: '1 hour ago', read: false },
      { id: 4, type: 'info', title: 'New Message', message: 'You have 3 new messages from potential clients', time: '3 hours ago', read: true }
    ];

    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
          <h4 className="font-semibold flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notification Center
          </h4>
          <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">Mark all as read</button>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 ${
                !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  notification.type === 'success' ? 'bg-green-500' :
                  notification.type === 'warning' ? 'bg-yellow-500' :
                  notification.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1">
                  <h5 className="font-medium text-gray-900 dark:text-white">{notification.title}</h5>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{notification.message}</p>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">{notification.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderSettingsPanel = () => {
    if (!showSettings) return null;

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed right-4 top-20 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50"
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Settings</h4>
            <button
              onClick={() => setShowSettings(false)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Theme</label>
            <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700">
              <option>Light</option>
              <option>Dark</option>
              <option>System</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Language</label>
            <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Notifications</span>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-6"></span>
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Auto-save</span>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-6"></span>
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  return (
    <div className="advanced-os-features">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Advanced OS Features
        </h3>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
        {[
          { id: 'file-system', label: 'File System', icon: Folder },
          { id: 'terminal', label: 'Terminal', icon: Terminal },
          { id: 'notifications', label: 'Notifications', icon: Bell }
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
        {activeTab === 'file-system' && renderFileSystem()}
        {activeTab === 'terminal' && renderTerminal()}
        {activeTab === 'notifications' && renderNotificationCenter()}
      </div>

      {renderSettingsPanel()}
    </div>
  );
};

export default AdvancedOSFeatures;