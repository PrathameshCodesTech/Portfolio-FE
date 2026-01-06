import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitCommit, Clock, Server, Code, GitBranch, Play, Pause, RotateCcw } from 'lucide-react';

const InteractiveTimeline = ({ project }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  // Static timeline data for the demo
  const timelineData = project.timeline || [
    {
      id: 1,
      type: 'commit',
      title: 'Initial commit',
      description: 'Created project structure and basic setup',
      timestamp: '2024-01-15 10:30:00',
      codeSnippet: 'mkdir portfolio-project\ncd portfolio-project\nnpm create vite@latest',
      tech: ['React', 'Vite'],
      duration: 1000
    },
    {
      id: 2,
      type: 'commit',
      title: 'Added routing system',
      description: 'Implemented React Router for navigation',
      timestamp: '2024-01-15 14:20:00',
      codeSnippet: 'npm install react-router-dom\n// Setup routes in App.jsx',
      tech: ['React', 'Router'],
      duration: 1500
    },
    {
      id: 3,
      type: 'commit',
      title: 'Styling with Tailwind',
      description: 'Integrated Tailwind CSS for styling',
      timestamp: '2024-01-16 09:15:00',
      codeSnippet: 'npm install -D tailwindcss postcss autoprefixer\nnpx tailwindcss init -p',
      tech: ['Tailwind', 'CSS'],
      duration: 2000
    },
    {
      id: 4,
      type: 'deployment',
      title: 'First deployment',
      description: 'Deployed to Vercel for initial preview',
      timestamp: '2024-01-16 16:45:00',
      codeSnippet: 'git add .\ngit commit -m "Deploy to Vercel"\ngit push origin main',
      tech: ['Git', 'Vercel'],
      duration: 500
    },
    {
      id: 5,
      type: 'commit',
      title: 'Added 3D effects',
      description: 'Integrated react-tilt for 3D project cards',
      timestamp: '2024-01-17 11:30:00',
      codeSnippet: 'npm install react-tilt\n// Add 3D effect to project cards',
      tech: ['React', '3D'],
      duration: 1800
    },
    {
      id: 6,
      type: 'deployment',
      title: 'Production deployment',
      description: 'Final production deployment with optimizations',
      timestamp: '2024-01-18 14:20:00',
      codeSnippet: '# Optimized build\ngit push origin main\n# Auto-deployed to production',
      tech: ['Optimization', 'Deployment'],
      duration: 1200
    }
  ];

  const gitHistory = [
    { commit: 'a1b2c3d', message: 'Initial commit', date: '2024-01-15', author: 'You' },
    { commit: 'e4f5g6h', message: 'Add routing system', date: '2024-01-15', author: 'You' },
    { commit: 'i7j8k9l', message: 'Style with Tailwind', date: '2024-01-16', author: 'You' },
    { commit: 'm0n1o2p', message: 'Deploy to Vercel', date: '2024-01-16', author: 'You' },
    { commit: 'q3r4s5t', message: 'Add 3D effects', date: '2024-01-17', author: 'You' },
    { commit: 'u6v7w8x', message: 'Production ready', date: '2024-01-18', author: 'You' }
  ];

  const deploymentLogs = [
    { id: 1, time: '14:20:01', status: 'info', message: 'Build started' },
    { id: 2, time: '14:20:05', status: 'info', message: 'Installing dependencies' },
    { id: 3, time: '14:20:12', status: 'info', message: 'Running build' },
    { id: 4, time: '14:20:25', status: 'success', message: 'Build completed successfully' },
    { id: 5, time: '14:20:30', status: 'info', message: 'Deploying to production' },
    { id: 6, time: '14:20:45', status: 'success', message: 'Successfully deployed' }
  ];

  const handleStepClick = (index) => {
    setActiveStep(index);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setActiveStep(0);
    setIsPlaying(false);
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
  };

  // Auto-advance if playing
  if (isPlaying) {
    setTimeout(() => {
      setActiveStep(prev => (prev < timelineData.length - 1 ? prev + 1 : 0));
    }, 2000 / playbackSpeed);
  }

  return (
    <div className="interactive-timeline-section">
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        📅 Interactive Project Timeline
      </h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-lg">Development Journey</h4>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePlayPause}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  ) : (
                    <Play className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title="Reset"
                >
                  <RotateCcw className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </button>
                <select
                  value={playbackSpeed}
                  onChange={(e) => handleSpeedChange(Number(e.target.value))}
                  className="text-sm border rounded px-2 py-1"
                >
                  <option value={0.5}>0.5x</option>
                  <option value={1}>1x</option>
                  <option value={2}>2x</option>
                  <option value={4}>4x</option>
                </select>
              </div>
            </div>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
              
              <div className="space-y-4">
                {timelineData.map((step, index) => (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative pl-12 ${index === activeStep ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-300'}`}
                  >
                    {/* Timeline dot */}
                    <div 
                      className={`absolute left-0 top-2 w-8 h-8 rounded-full border-4 flex items-center justify-center cursor-pointer ${
                        index === activeStep 
                          ? 'border-blue-500 bg-blue-500 text-white' 
                          : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'
                      }`}
                      onClick={() => handleStepClick(index)}
                    >
                      {step.type === 'commit' ? (
                        <GitCommit className="w-3 h-3" />
                      ) : (
                        <Server className="w-3 h-3" />
                      )}
                    </div>
                    
                    <div 
                      className={`p-4 rounded-lg cursor-pointer ${
                        index === activeStep 
                          ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800' 
                          : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700/70'
                      }`}
                      onClick={() => handleStepClick(index)}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-semibold">{step.title}</h5>
                          <p className="text-sm opacity-75 mt-1">{step.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs">{step.timestamp}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {step.tech.map((tech, techIndex) => (
                              <span 
                                key={techIndex} 
                                className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                        {index === activeStep && (
                          <div className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                            Active
                          </div>
                        )}
                      </div>
                      
                      {index === activeStep && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          className="mt-3 p-3 bg-gray-100 dark:bg-gray-600/50 rounded text-sm font-mono whitespace-pre-wrap"
                        >
                          {step.codeSnippet}
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Additional Timeline Info */}
        <div className="space-y-6">
          {/* Git History */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <GitBranch className="w-5 h-5" />
              Git History
            </h4>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {gitHistory.map((commit, index) => (
                <div 
                  key={commit.commit} 
                  className={`p-3 rounded border-l-4 ${
                    index <= activeStep 
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                      : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50'
                  }`}
                >
                  <div className="flex justify-between">
                    <code className="text-xs font-mono text-gray-600 dark:text-gray-300">
                      {commit.commit.substring(0, 7)}
                    </code>
                    <span className="text-xs text-gray-500">{commit.date}</span>
                  </div>
                  <p className="text-sm mt-1">{commit.message}</p>
                  <div className="text-xs text-gray-500 mt-1">by {commit.author}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Deployment Logs */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Server className="w-5 h-5" />
              Deployment Logs
            </h4>
            <div className="space-y-1 max-h-64 overflow-y-auto font-mono text-xs">
              {deploymentLogs.map((log) => (
                <div 
                  key={log.id} 
                  className={`p-2 rounded ${
                    log.status === 'success' 
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                      : log.status === 'info'
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                  }`}
                >
                  <span className="text-gray-500">[{log.time}]</span> {log.message}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveTimeline;