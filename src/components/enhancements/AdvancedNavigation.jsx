import { useState, useEffect } from 'react';
import { Search, Home, User, Briefcase, Code, FileText, Mail, ChevronRight, X, Menu, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const AdvancedNavigation = ({ isInWindow = false }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentPath, setCurrentPath] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  // Navigation structure
  const navigationItems = [
    { id: 'home', title: 'Home', path: '/home', icon: Home, category: 'main' },
    { id: 'about', title: 'About', path: '/about', icon: User, category: 'main' },
    { id: 'projects', title: 'Projects', path: '/projects', icon: Briefcase, category: 'main' },
    { id: 'skills', title: 'Skills', path: '/skills', icon: Code, category: 'main' },
    { id: 'blog', title: 'Blog', path: '/blog', icon: FileText, category: 'main' },
    { id: 'contact', title: 'Contact', path: '/contact', icon: Mail, category: 'main' },
  ];

  const sidebarItems = [
    { category: 'main', items: [
      { id: 'dashboard', title: 'Dashboard', path: '/home', icon: Home },
      { id: 'profile', title: 'Profile', path: '/about', icon: User },
      { id: 'portfolio', title: 'Portfolio', path: '/projects', icon: Briefcase },
    ]},
    { category: 'skills', items: [
      { id: 'technical', title: 'Technical Skills', path: '/skills', icon: Code },
      { id: 'certifications', title: 'Certifications', path: '/skills#certifications', icon: Code },
    ]},
    { category: 'content', items: [
      { id: 'blog', title: 'Blog', path: '/blog', icon: FileText },
      { id: 'projects', title: 'Projects', path: '/projects', icon: Briefcase },
    ]},
    { category: 'contact', items: [
      { id: 'contact', title: 'Contact', path: '/contact', icon: Mail },
      { id: 'networking', title: 'Networking', path: '/contact#networking', icon: Mail },
    ]}
  ];

  // Sample search data
  const searchData = [
    { id: 1, title: 'React Portfolio Project', type: 'Project', path: '/projects/react-portfolio', category: 'web' },
    { id: 2, title: 'JavaScript Mastery', type: 'Skill', path: '/skills', category: 'frontend' },
    { id: 3, title: 'About My Journey', type: 'Page', path: '/about', category: 'info' },
    { id: 4, title: 'Node.js Backend Development', type: 'Project', path: '/projects/node-backend', category: 'backend' },
    { id: 5, title: 'My Blog Posts', type: 'Content', path: '/blog', category: 'content' },
    { id: 6, title: 'Contact Information', type: 'Page', path: '/contact', category: 'info' },
  ];

  // Update breadcrumbs based on current path
  useEffect(() => {
    const pathParts = location.pathname.split('/').filter(part => part);
    const breadcrumbs = pathParts.map((part, index) => {
      const path = '/' + pathParts.slice(0, index + 1).join('/');
      const navItem = navigationItems.find(item => item.path === path);
      return {
        name: navItem ? navItem.title : part.charAt(0).toUpperCase() + part.slice(1),
        path: path
      };
    });
    
    setCurrentPath([{ name: 'Home', path: '/' }, ...breadcrumbs]);
  }, [location.pathname]);

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.length > 0) {
      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.type.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  };

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (showSearchResults) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showSearchResults]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="advanced-navigation">
      {/* Top Navigation Bar */}
      <div className={`flex items-center justify-between p-4 ${isInWindow ? 'bg-white dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} border-b border-gray-200 dark:border-gray-700`}>
        {/* Mobile Menu Button */}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumbs */}
        <div className="hidden md:flex items-center gap-2 text-sm">
          {currentPath.map((crumb, index) => (
            <div key={index} className="flex items-center">
              {index > 0 && <ChevronRight className="w-4 h-4 mx-1 text-gray-400" />}
              <Link
                to={crumb.path}
                className={`hover:text-blue-600 dark:hover:text-blue-400 ${
                  index === currentPath.length - 1 ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {crumb.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects, skills, blog posts..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Search Results Dropdown */}
          <AnimatePresence>
            {showSearchResults && searchResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto"
              >
                {searchResults.map((result) => (
                  <Link
                    key={result.id}
                    to={result.path}
                    onClick={() => {
                      setShowSearchResults(false);
                      setSearchQuery('');
                    }}
                    className="block p-3 hover:bg-gray-100 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                  >
                    <div className="font-medium text-sm">{result.title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {result.type} • {result.category}
                    </div>
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            title="Back to Desktop"
          >
            <Home className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <AnimatePresence>
        {(sidebarOpen || !isInWindow) && (
          <>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                onClick={closeSidebar}
              />
            )}
            
            <motion.div
              initial={{ x: isInWindow ? 0 : -300 }}
              animate={{ x: isInWindow ? 0 : 0 }}
              exit={{ x: isInWindow ? 0 : -300 }}
              className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-50 transform ${
                sidebarOpen ? 'translate-x-0' : isInWindow ? 'translate-x-0' : '-translate-x-full'
              } lg:translate-x-0 lg:static lg:h-auto lg:shadow-none lg:border-r lg:border-gray-200 dark:lg:border-gray-700 transition-transform duration-300 ease-in-out`}
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Navigation</h3>
                  <button
                    onClick={closeSidebar}
                    className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Collapsible Categories */}
                {sidebarItems.map((categoryGroup) => (
                  <CollapsibleCategory 
                    key={categoryGroup.category} 
                    group={categoryGroup} 
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    navigate={navigate}
                    closeSidebar={closeSidebar}
                  />
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

// Collapsible Category Component
const CollapsibleCategory = ({ group, activeCategory, setActiveCategory, navigate, closeSidebar }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleCategory = () => {
    if (activeCategory === group.category) {
      setActiveCategory('all');
      setIsExpanded(false);
    } else {
      setActiveCategory(group.category);
      setIsExpanded(true);
    }
  };

  return (
    <div className="mb-4">
      <button
        onClick={toggleCategory}
        className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-left"
      >
        <span className="font-medium capitalize">{group.category}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pl-4 mt-2 space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      navigate(item.path);
                      closeSidebar();
                    }}
                    className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                  >
                    <Icon className="w-4 h-4" />
                    {item.title}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdvancedNavigation;