import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { Grid3x3, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import AdvancedNavigation from '../components/enhancements/AdvancedNavigation';

const Skills = ({ isInWindow = false }) => {
  const [viewMode, setViewMode] = useState('galaxy'); // 'galaxy' or 'grid'
  const { data: skillsByCategory, isLoading, error } = useQuery({
    queryKey: ['skills-by-category'],
    queryFn: () => portfolioAPI.getSkillsByCategory().then(res => res.data),
  });

  if (isLoading) return <Loading fullScreen={!isInWindow} />;
  if (error) return <ErrorMessage message="Failed to load skills" />;

  return (
    <div className={isInWindow ? "h-full" : "section"}>
      {!isInWindow && <AdvancedNavigation isInWindow={isInWindow} />}
      <div className="container h-full flex flex-col">
        {/* Header with View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Skills & Technologies</h1>
              <p className="text-os-gray-600 dark:text-os-gray-400">
                Technical skills and proficiency levels
              </p>
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex gap-2 bg-os-gray-100 dark:bg-os-gray-800 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('galaxy')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'galaxy'
                    ? 'bg-white dark:bg-os-gray-700'
                    : 'hover:bg-os-gray-200 dark:hover:bg-os-gray-700'
                }`}
              >
                <Network className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-os-gray-700'
                    : 'hover:bg-os-gray-200 dark:hover:bg-os-gray-700'
                }`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* View Content */}
        <AnimatePresence mode="wait">
          {viewMode === 'galaxy' ? (
            <GalaxyView key="galaxy" skillsByCategory={skillsByCategory} />
          ) : (
            <GridView key="grid" skillsByCategory={skillsByCategory} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Galaxy Constellation View
const GalaxyView = ({ skillsByCategory }) => {
  const containerRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    if (containerRef.current) {
      const updateDimensions = () => {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      };
      updateDimensions();
      window.addEventListener('resize', updateDimensions);
      return () => window.removeEventListener('resize', updateDimensions);
    }
  }, []);

  // Flatten skills and calculate positions
  const allSkills = skillsByCategory?.flatMap(cat => 
    cat.skills.map(skill => ({
      ...skill,
      category: cat.name,
      categoryIcon: cat.icon,
    }))
  ) || [];

  // Position skills in circular orbit patterns
  const skillsWithPositions = allSkills.map((skill, index) => {
    const angle = (index / allSkills.length) * Math.PI * 2;
    const radius = 150 + (skill.proficiency_percentage / 100) * 100;
    const x = dimensions.width / 2 + Math.cos(angle) * radius;
    const y = dimensions.height / 2 + Math.sin(angle) * radius;
    return { ...skill, x, y, angle };
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      ref={containerRef}
      className="flex-1 relative bg-os-gray-50 dark:bg-os-gray-900 rounded-xl overflow-hidden"
    >
      <svg className="absolute inset-0 w-full h-full">
        {/* Connection Lines */}
        {skillsWithPositions.map((skill, i) => {
          const nearbySkills = skillsWithPositions.filter((other, j) => {
            if (i === j) return false;
            const dist = Math.hypot(skill.x - other.x, skill.y - other.y);
            return dist < 200;
          });
          
          return nearbySkills.map((other, j) => (
            <motion.line
              key={`${i}-${j}`}
              x1={skill.x}
              y1={skill.y}
              x2={other.x}
              y2={other.y}
              stroke="currentColor"
              strokeWidth="1"
              className="text-os-gray-300 dark:text-os-gray-700"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.2 }}
              transition={{ duration: 1, delay: i * 0.02 }}
            />
          ));
        })}
      </svg>

      {/* Skill Nodes */}
      {skillsWithPositions.map((skill, index) => (
        <SkillNode
          key={skill.id}
          skill={skill}
          index={index}
          isHovered={hoveredSkill === skill.id}
          onHover={() => setHoveredSkill(skill.id)}
          onLeave={() => setHoveredSkill(null)}
        />
      ))}

      {/* Center Info */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="text-6xl font-bold text-os-gray-200 dark:text-os-gray-800"
        >
          {allSkills.length}
        </motion.div>
        <div className="text-os-gray-400 dark:text-os-gray-600">Skills</div>
      </div>
    </motion.div>
  );
};

// Skill Node Component
const SkillNode = ({ skill, index, isHovered, onHover, onLeave }) => {
  const springProps = useSpring({
    scale: isHovered ? 1.3 : 1,
    config: { tension: 300, friction: 20 },
  });

  const size = 30 + (skill.proficiency_percentage / 100) * 20;

  return (
    <animated.div
      style={{
        position: 'absolute',
        left: skill.x,
        top: skill.y,
        transform: springProps.scale.to(s => `translate(-50%, -50%) scale(${s})`),
        zIndex: isHovered ? 10 : 1,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="cursor-pointer"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: index * 0.03, type: 'spring' }}
        className="relative"
      >
        {/* Skill Circle */}
        <div
          className="rounded-full bg-white dark:bg-os-gray-800 border-2 border-os-gray-300 dark:border-os-gray-600 flex items-center justify-center shadow-lg"
          style={{ width: size, height: size }}
        >
          <span className="text-xs">{skill.icon || skill.categoryIcon || '💡'}</span>
        </div>

        {/* Hover Tooltip */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
          >
            <div className="bg-black dark:bg-white text-white dark:text-black px-3 py-2 rounded-lg text-sm shadow-xl">
              <div className="font-semibold">{skill.name}</div>
              <div className="text-xs opacity-75">{skill.proficiency_percentage}% proficiency</div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </animated.div>
  );
};

// Grid View (Traditional)
const GridView = ({ skillsByCategory }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 overflow-auto space-y-8"
    >
      {skillsByCategory?.map((category, categoryIndex) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: categoryIndex * 0.1 }}
        >
          <div className="flex items-center mb-4">
            {category.icon && (
              <span className="text-2xl mr-2">{category.icon}</span>
            )}
            <h2 className="text-2xl font-bold">{category.name}</h2>
            <span className="ml-auto badge">
              {category.skills.length} skills
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.skills.map((skill, skillIndex) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                className="card-hover p-4"
              >
                <div className="flex items-center mb-3">
                  {skill.icon && <span className="text-2xl mr-2">{skill.icon}</span>}
                  <h3 className="font-semibold">{skill.name}</h3>
                </div>
                <div className="relative">
                  <div className="w-full bg-os-gray-200 dark:bg-os-gray-800 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency_percentage}%` }}
                      transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.2, duration: 0.8 }}
                      className="bg-black dark:bg-white h-2 rounded-full"
                    />
                  </div>
                  <p className="text-sm text-os-gray-600 dark:text-os-gray-400 mt-2">
                    {skill.proficiency_percentage}% proficiency
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Skills;