import { motion } from 'framer-motion';
import Draggable from 'react-draggable';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import useWindowStore from '../../store/windowStore';
import { Home, User, Briefcase, Code, FileText, Mail, Brain } from 'lucide-react';

const DesktopIcon = ({ icon, navigate }) => {
  const { openWindow, updateIconPosition } = useWindowStore();
  const dragRef = useRef(null);

  const iconMap = {
    Home: Home,
    User: User,
    Briefcase: Briefcase,
    Code: Code,
    FileText: FileText,
    Mail: Mail,
    Brain: Brain,
  };

  const IconComponent = iconMap[icon.icon] || User;

  const handleClick = () => {
    navigateToRoute(icon.id);
  };

  const navigateToRoute = (iconId) => {
    const routeMap = {
      'home': '/home',
      'about': '/about',
      'projects': '/projects',
      'skills': '/skills',
      'blog': '/blog',
      'contact': '/contact',
      'ai-matching': '/ai-matching',
    };
    
    const route = routeMap[iconId];
    if (route && navigate) {
      navigate(route);
    }
  };

  const handleDragStop = (e, data) => {
    updateIconPosition(icon.id, { x: data.x, y: data.y });
  };

  return (
    <Draggable
      position={icon.position}
      onStop={handleDragStop}
      nodeRef={dragRef}
      bounds="parent"
    >
      <div
        ref={dragRef}
        className="absolute"
        style={{ left: 0, top: 0 }}
      >
        <div className="os-desktop-icon w-20">
          <Link 
            to={`/${icon.id}`}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute(icon.id);
            }}
            className="block w-full"
          >
            <motion.div
              className="w-full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-4xl mb-1 flex items-center justify-center">
                <IconComponent className="w-8 h-8" />
              </div>
              <div className="text-xs text-center font-medium text-black dark:text-white line-clamp-2">
                {icon.name}
              </div>
            </motion.div>
          </Link>
        </div>
      </div>
    </Draggable>
  );
};

export default DesktopIcon;
