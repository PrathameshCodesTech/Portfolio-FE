import { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoDemo = ({ project }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Static video data for the demo
  const videoDemos = project.videoDemos || [
    {
      id: 1,
      title: 'Coding Process',
      description: 'Watch the development process from start to finish',
      thumbnail: project.featured_image || '/api/placeholder/400/225',
      videoUrl: '#', // Placeholder for actual video URL
      duration: '5:24',
      type: 'coding'
    },
    {
      id: 2,
      title: 'DevOps Pipeline',
      description: 'Deployment workflow and CI/CD process',
      thumbnail: project.featured_image || '/api/placeholder/400/225',
      videoUrl: '#',
      duration: '3:42',
      type: 'devops'
    },
    {
      id: 3,
      title: 'Before/After Comparison',
      description: 'Problem solving journey - before and after',
      thumbnail: project.featured_image || '/api/placeholder/400/225',
      videoUrl: '#',
      duration: '4:18',
      type: 'comparison'
    }
  ];

  const handlePlayPause = (demo) => {
    console.log(`Playing video: ${demo.title}`);
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleReset = () => {
    setCurrentTime(0);
    setIsPlaying(false);
  };

  return (
    <div className="video-demos-section">
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        🎬 Project Video Demos
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videoDemos.map((demo, index) => (
          <motion.div
            key={demo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative group">
              <img
                src={demo.thumbnail}
                alt={demo.title}
                className="w-full h-48 object-cover cursor-pointer"
                onClick={() => handlePlayPause(demo)}
              />
              
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => handlePlayPause(demo)}
                  className="bg-white bg-opacity-90 rounded-full p-4 hover:bg-opacity-100 transition-all duration-300 transform hover:scale-110"
                >
                  <Play className="w-8 h-8 text-gray-800 ml-1" />
                </button>
              </div>
              
              <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                {demo.duration}
              </div>
            </div>
            
            <div className="p-4">
              <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                {demo.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                {demo.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full capitalize">
                  {demo.type}
                </span>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleMuteToggle}
                    className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                    )}
                  </button>
                  <button
                    onClick={handleReset}
                    className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Video Player Modal */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsPlaying(false)}
        >
          <div 
            className="bg-gray-900 rounded-lg overflow-hidden max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative" style={{ paddingBottom: '56.25%' }}>
              <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-12 h-12 text-white ml-1" />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">
                    {videoDemos[0]?.title || 'Video Demo'}
                  </h3>
                  <p className="text-gray-300">
                    Video playback would occur here with actual video content
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-800">
              <h4 className="text-white text-lg font-semibold mb-2">
                {videoDemos[0]?.title || 'Video Demo'}
              </h4>
              <p className="text-gray-300 text-sm mb-4">
                {videoDemos[0]?.description || 'Video description'}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleMuteToggle}
                    className="p-2 rounded hover:bg-gray-700 transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-5 h-5 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-white" />
                    )}
                  </button>
                </div>
                
                <div className="text-gray-300 text-sm">
                  {currentTime} / {duration || '0:00'}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default VideoDemo;