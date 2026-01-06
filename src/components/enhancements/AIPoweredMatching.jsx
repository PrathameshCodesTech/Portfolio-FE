import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Sparkles, Search, User, Heart, TrendingUp, Filter, X, Check } from 'lucide-react';

const AIPoweredMatching = ({ profile, projects = [] }) => {
  const [userPreferences, setUserPreferences] = useState({
    technologies: [],
    projectType: '',
    experienceLevel: '',
    interests: []
  });
  
  const [matches, setMatches] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [currentMatch, setCurrentMatch] = useState(null);
  
  // Mock technologies data
  const technologies = [
    'React', 'Node.js', 'Python', 'JavaScript', 'TypeScript', 'Java', 
    'C#', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes',
    'GraphQL', 'REST', 'Next.js', 'Express', 'TensorFlow', 'PyTorch'
  ];
  
  // Mock interests data
  const interests = [
    'Web Development', 'Mobile Apps', 'AI/ML', 'Data Science', 
    'DevOps', 'UI/UX', 'Backend', 'Frontend', 'Full Stack',
    'Blockchain', 'IoT', 'Cybersecurity', 'Game Development'
  ];
  
  // Mock project types
  const projectTypes = [
    'Web Application', 'Mobile App', 'API Service', 
    'Data Analysis', 'Machine Learning', 'DevOps Tool'
  ];
  
  // Mock experience levels
  const experienceLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  // Analyze user preferences and find matches
  const analyzePreferences = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const matchedProjects = projects.filter(project => {
        // Simple matching logic based on user preferences
        const techMatch = userPreferences.technologies.some(tech => 
          project.technologies?.includes(tech)
        );
        
        const typeMatch = !userPreferences.projectType || 
          project.category === userPreferences.projectType;
          
        const interestMatch = userPreferences.interests.some(interest => 
          project.description?.toLowerCase().includes(interest.toLowerCase()) ||
          project.tags?.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
        );
        
        return techMatch || typeMatch || interestMatch;
      });
      
      setMatches(matchedProjects.slice(0, 5)); // Top 5 matches
      setIsAnalyzing(false);
    }, 2000);
  };

  // Get initial matches based on common preferences
  useEffect(() => {
    if (projects.length > 0 && matches.length === 0) {
      // Set default preferences based on popular technologies
      setUserPreferences({
        technologies: ['React', 'JavaScript', 'Node.js'],
        projectType: 'Web Application',
        experienceLevel: 'Intermediate',
        interests: ['Web Development', 'Full Stack']
      });
    }
  }, [projects, matches.length]);

  const updatePreference = (category, value) => {
    setUserPreferences(prev => ({
      ...prev,
      [category]: Array.isArray(prev[category]) 
        ? prev[category].includes(value)
          ? prev[category].filter(item => item !== value)
          : [...prev[category], value]
        : value
    }));
  };

  const getMatchScore = (project) => {
    let score = 0;
    
    // Technology match
    if (userPreferences.technologies.length > 0) {
      const techMatch = userPreferences.technologies.filter(tech => 
        project.technologies?.includes(tech)
      ).length;
      score += (techMatch / userPreferences.technologies.length) * 40;
    }
    
    // Type match
    if (userPreferences.projectType && project.category === userPreferences.projectType) {
      score += 20;
    }
    
    // Interest match
    if (userPreferences.interests.length > 0) {
      const interestMatch = userPreferences.interests.filter(interest => 
        project.description?.toLowerCase().includes(interest.toLowerCase()) ||
        project.tags?.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
      ).length;
      score += (interestMatch / userPreferences.interests.length) * 40;
    }
    
    return Math.min(100, Math.round(score));
  };

  const renderPreferencesPanel = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Target className="w-5 h-5" />
            Your Preferences
          </h3>
          <button
            onClick={() => setShowPreferences(false)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="space-y-6">
          {/* Technologies */}
          <div>
            <label className="block text-sm font-medium mb-3">Technologies</label>
            <div className="flex flex-wrap gap-2">
              {technologies.slice(0, 12).map(tech => (
                <button
                  key={tech}
                  onClick={() => updatePreference('technologies', tech)}
                  className={`px-3 py-2 rounded-full text-sm transition-colors ${
                    userPreferences.technologies.includes(tech)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
          
          {/* Project Type */}
          <div>
            <label className="block text-sm font-medium mb-3">Project Type</label>
            <div className="grid grid-cols-2 gap-2">
              {projectTypes.map(type => (
                <button
                  key={type}
                  onClick={() => updatePreference('projectType', type)}
                  className={`p-3 rounded-lg text-left transition-colors ${
                    userPreferences.projectType === type
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          
          {/* Experience Level */}
          <div>
            <label className="block text-sm font-medium mb-3">Experience Level</label>
            <div className="grid grid-cols-2 gap-2">
              {experienceLevels.map(level => (
                <button
                  key={level}
                  onClick={() => updatePreference('experienceLevel', level)}
                  className={`p-3 rounded-lg text-left transition-colors ${
                    userPreferences.experienceLevel === level
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
          
          {/* Interests */}
          <div>
            <label className="block text-sm font-medium mb-3">Interests</label>
            <div className="flex flex-wrap gap-2">
              {interests.slice(0, 8).map(interest => (
                <button
                  key={interest}
                  onClick={() => updatePreference('interests', interest)}
                  className={`px-3 py-2 rounded-full text-sm transition-colors ${
                    userPreferences.interests.includes(interest)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={analyzePreferences}
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Find Matches
              </>
            )}
          </button>
        </div>
      </motion.div>
    );
  };

  const renderMatches = () => {
    if (isAnalyzing) {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-medium">AI is analyzing your preferences...</p>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Finding the perfect projects for you</p>
        </motion.div>
      );
    }

    if (matches.length === 0) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No matches yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Set your preferences to find projects that match your interests
          </p>
          <button
            onClick={() => setShowPreferences(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 mx-auto"
          >
            <Target className="w-4 h-4" />
            Set Preferences
          </button>
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Recommended Projects
          </h3>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {matches.length} matches found
          </span>
        </div>
        
        <div className="space-y-4">
          {matches.map((project, index) => (
            <motion.div
              key={project.id || index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all cursor-pointer"
              onClick={() => setCurrentMatch(project)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold">{project.title}</h4>
                    <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                      <Heart className="w-3 h-3" />
                      <span>{getMatchScore(project)}%</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {(project.technologies || []).slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full ml-2"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  };

  const renderMatchDetails = (project) => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        onClick={() => setCurrentMatch(null)}
      >
        <div
          className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-96 overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <button
              onClick={() => setCurrentMatch(null)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="font-medium mb-2">Technologies</h5>
                <div className="flex flex-wrap gap-1">
                  {(project.technologies || []).map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h5 className="font-medium mb-2">Match Score</h5>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${getMatchScore(project)}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium">{getMatchScore(project)}%</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                View Project
              </button>
              <button className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                Save for Later
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="ai-powered-matching">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Brain className="w-5 h-5" />
          AI-Powered Project Matching
        </h3>
        <button
          onClick={() => setShowPreferences(!showPreferences)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          <Filter className="w-4 h-4" />
          Preferences
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          {showPreferences ? renderPreferencesPanel() : (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5" />
                <h4 className="font-semibold">Your Profile</h4>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400">Technologies</label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {userPreferences.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {userPreferences.technologies.length > 3 && (
                      <span className="text-xs text-gray-500">+{userPreferences.technologies.length - 3}</span>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400">Project Type</label>
                  <p className="font-medium">{userPreferences.projectType || 'Not specified'}</p>
                </div>
                
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400">Experience Level</label>
                  <p className="font-medium">{userPreferences.experienceLevel || 'Not specified'}</p>
                </div>
                
                <button
                  onClick={() => setShowPreferences(true)}
                  className="w-full mt-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Target className="w-4 h-4" />
                  Update Preferences
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="lg:col-span-2">
          {renderMatches()}
        </div>
      </div>
      
      {currentMatch && renderMatchDetails(currentMatch)}
    </div>
  );
};

export default AIPoweredMatching;