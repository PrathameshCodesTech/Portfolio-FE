import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ExternalLink, Github, Grid, List } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { Tilt } from 'react-tilt';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import VideoDemo from '../components/enhancements/VideoDemo';
import AdvancedNavigation from '../components/enhancements/AdvancedNavigation';

const Projects = ({ isInWindow = false }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const { data: projects, isLoading, error } = useQuery({
    queryKey: ['projects'],
    queryFn: () => portfolioAPI.getProjects().then(res => res.data),
  });

  const { data: categories } = useQuery({
    queryKey: ['project-categories'],
    queryFn: () => portfolioAPI.getProjectCategories().then(res => res.data),
  });

  if (isLoading) return <Loading fullScreen />;
  if (error) return <ErrorMessage message="Failed to load projects" />;

  // Filter projects
  const filteredProjects = projects?.results?.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) ||
                         project.description?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || project.category_name === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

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
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold">Projects</h1>
              <p className="text-os-gray-600 dark:text-os-gray-400">
                Explore my portfolio showcasing various technologies
              </p>
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex gap-2 bg-os-gray-100 dark:bg-os-gray-800 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-os-gray-700'
                    : 'hover:bg-os-gray-200 dark:hover:bg-os-gray-700'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-os-gray-700'
                    : 'hover:bg-os-gray-200 dark:hover:bg-os-gray-700'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="card p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-os-gray-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input pl-10 py-2"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-os-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input pl-10 py-2 appearance-none"
                >
                  <option value="all">All Categories</option>
                  {categories?.results?.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input py-2"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="in_progress">In Progress</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-os-gray-600 dark:text-os-gray-400">
          Showing {filteredProjects?.length || 0} of {projects?.results?.length || 0} projects
        </div>

        {/* Projects Display */}
        {filteredProjects?.length > 0 ? (
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <BentoGrid projects={filteredProjects} />
            ) : (
              <ListView projects={filteredProjects} />
            )}
          </AnimatePresence>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-os-gray-400">No projects found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Bento Grid Component with 3D Tilt
const BentoGrid = ({ projects }) => {
  return (
    <motion.div
      key="grid"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
    >
      {projects.map((project, index) => (
        <ProjectCard3D key={project.id} project={project} index={index} />
      ))}
    </motion.div>
  );
};

// 3D Tilt Project Card
const ProjectCard3D = ({ project, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [showVideoDemo, setShowVideoDemo] = useState(false);

  const tiltOptions = {
    max: 15,
    scale: 1.05,
    speed: 400,
    glare: true,
    'max-glare': 0.2,
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
    >
      <Tilt options={tiltOptions} className="h-full">
        <div className="card-hover h-full overflow-hidden group cursor-pointer">
          {project.featured_image && (
            <div className={`overflow-hidden ${
              index === 0 ? 'aspect-video' : 'aspect-square'
            }`}>
              <img
                src={project.featured_image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          )}
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-semibold group-hover:text-os-gray-600 dark:group-hover:text-os-gray-300 transition-colors">
                {project.title}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowVideoDemo(!showVideoDemo);
                  }}
                  className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                  title="Show Video Demos"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="23 7 16 12 23 17 23 7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                  </svg>
                </button>
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
            <p className="text-os-gray-600 dark:text-os-gray-400 mb-4 line-clamp-2">
              {project.tagline || project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.slice(0, 4).map((tech) => (
                <span key={tech.id} className="badge text-xs">
                  {tech.name}
                </span>
              ))}
            </div>
            
            {/* Video Demo Section */}
            {showVideoDemo && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-os-gray-200 dark:border-os-gray-700"
              >
                <VideoDemo project={project} />
              </motion.div>
            )}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

// List View Component
// List View Project Card Component
const ListViewCard = ({ project, index }) => {
  const [showVideoDemo, setShowVideoDemo] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="card-hover p-6 group cursor-pointer"
    >
      <div className="flex gap-6">
        {project.featured_image && (
          <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
            <img
              src={project.featured_image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowVideoDemo(!showVideoDemo);
                }}
                className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                title="Show Video Demos"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7"></polygon>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
              </button>
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
          <p className="text-os-gray-600 dark:text-os-gray-400 mb-3">
            {project.tagline || project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies?.slice(0, 6).map((tech) => (
              <span key={tech.id} className="badge text-xs">
                {tech.name}
              </span>
            ))}
          </div>
          
          {/* Video Demo Section */}
          {showVideoDemo && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 pt-4 border-t border-os-gray-200 dark:border-os-gray-700"
            >
              <VideoDemo project={project} />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// List View Component
const ListView = ({ projects }) => {
  return (
    <motion.div
      key="list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      {projects.map((project, index) => (
        <ListViewCard key={project.id} project={project} index={index} />
      ))}
    </motion.div>
  );
};

export default Projects;