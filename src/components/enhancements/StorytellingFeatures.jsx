import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Target, TrendingUp, AlertTriangle, RotateCcw, Users, Clock, Award, Heart } from 'lucide-react';

const StorytellingFeatures = ({ project }) => {
  const [activeStory, setActiveStory] = useState(0);
  const [viewMode, setViewMode] = useState('chronological'); // chronological, impact, challenge

  // Static project journey stories
  const projectJourneys = [
    {
      id: 1,
      title: 'E-commerce Platform Transformation',
      problem: {
        title: 'The Challenge',
        description: 'A traditional retail company was losing customers to online competitors. Their existing e-commerce platform was slow, difficult to navigate, and couldn\'t handle high traffic during sales events.',
        impact: '25% of customers abandoned their carts due to slow loading times',
        context: 'The client was losing $50K monthly in potential sales and customer satisfaction was at an all-time low.'
      },
      solution: {
        title: 'Our Approach',
        description: 'We redesigned the entire platform using modern React architecture with server-side rendering, implemented a microservices backend with Node.js, and optimized for performance with CDN and caching strategies.',
        approach: [
          'Implemented headless CMS for content management',
          'Created responsive design for all devices',
          'Optimized images and assets for faster loading',
          'Implemented real-time inventory management'
        ],
        technologies: ['React', 'Node.js', 'MongoDB', 'Redis', 'AWS']
      },
      impact: {
        title: 'The Results',
        description: 'The new platform transformed their business, resulting in significant improvements across all key metrics.',
        metrics: [
          { label: 'Conversion Rate', value: '35% increase', before: '2.1%', after: '2.8%' },
          { label: 'Page Load Speed', value: '60% faster', before: '4.2s', after: '1.7s' },
          { label: 'Customer Satisfaction', value: '40% improvement', before: '6.2/10', after: '8.7/10' },
          { label: 'Revenue', value: '$200K additional monthly', before: '$800K', after: '$1M' }
        ],
        testimonials: [
          'The new platform has completely changed our business. We\'ve seen unprecedented growth.',
          'Customer complaints about site performance have dropped to almost zero.'
        ]
      },
      challenges: {
        title: 'Key Challenges Overcome',
        items: [
          {
            challenge: 'Legacy System Integration',
            solution: 'Created API layer to gradually migrate data without downtime',
            lesson: 'Plan migrations carefully and always have rollback strategies'
          },
          {
            challenge: 'High Traffic During Sales',
            solution: 'Implemented auto-scaling and CDN for global distribution',
            lesson: 'Performance optimization is not just about code, but architecture'
          },
          {
            challenge: 'Team Knowledge Transfer',
            solution: 'Conducted workshops and created comprehensive documentation',
            lesson: 'Invest in team education for long-term success'
          }
        ]
      },
      lessons: {
        title: 'Lessons Learned',
        items: [
          'User experience should always drive technical decisions',
          'Performance optimization requires a holistic approach',
          'Clear communication with stakeholders prevents scope creep',
          'Investing in proper testing saves time in the long run'
        ]
      },
      future: {
        title: 'Future Improvements',
        items: [
          'Implement AI-powered product recommendations',
          'Add augmented reality product visualization',
          'Integrate with IoT for inventory tracking',
          'Develop progressive web app for mobile experience'
        ]
      }
    },
    {
      id: 2,
      title: 'Healthcare Management System',
      problem: {
        title: 'The Challenge',
        description: 'A regional hospital network was struggling with inefficient patient management, leading to long wait times, scheduling conflicts, and poor patient satisfaction.',
        impact: 'Patient complaints increased by 40% and staff overtime costs were 30% above budget',
        context: 'The existing system was a mix of paper records and incompatible software, causing frequent errors and delays.'
      },
      solution: {
        title: 'Our Approach',
        description: 'We developed a comprehensive patient management system with real-time scheduling, electronic health records, and integrated communication tools.',
        approach: [
          'Designed HIPAA-compliant data architecture',
          'Created intuitive interface for medical staff',
          'Implemented automated appointment reminders',
          'Built reporting dashboard for management'
        ],
        technologies: ['React', 'PostgreSQL', 'Python', 'Django', 'Twilio', 'AWS']
      },
      impact: {
        title: 'The Results',
        description: 'The system revolutionized patient care and operational efficiency across the network.',
        metrics: [
          { label: 'Wait Times', value: '50% reduction', before: '45 min', after: '22 min' },
          { label: 'Scheduling Errors', value: '90% decrease', before: '5/day', after: '0.5/day' },
          { label: 'Patient Satisfaction', value: '60% improvement', before: '6.8/10', after: '9.2/10' },
          { label: 'Staff Overtime', value: '25% reduction', before: '15%', after: '11%' }
        ],
        testimonials: [
          'The system has transformed how we care for our patients. Wait times are dramatically reduced.',
          'Staff can now focus on patient care instead of paperwork.'
        ]
      },
      challenges: {
        title: 'Key Challenges Overcome',
        items: [
          {
            challenge: 'HIPAA Compliance',
            solution: 'Implemented end-to-end encryption and access controls',
            lesson: 'Security must be built in from the ground up, not added later'
          },
          {
            challenge: 'Staff Adoption',
            solution: 'Provided extensive training and created user-friendly interface',
            lesson: 'Technology is only effective if users embrace it'
          },
          {
            challenge: 'Integration with Existing Systems',
            solution: 'Created API layer to connect with legacy systems',
            lesson: 'Change management requires patience and clear communication'
          }
        ]
      },
      lessons: {
        title: 'Lessons Learned',
        items: [
          'Healthcare projects require extra attention to security and compliance',
          'User training is as important as the technical solution',
          'Incremental deployment reduces risk and improves adoption'
        ]
      },
      future: {
        title: 'Future Improvements',
        items: [
          'Integrate with wearable health devices',
          'Add predictive analytics for resource planning',
          'Implement telemedicine capabilities',
          'Develop mobile app for patients'
        ]
      }
    }
  ];

  const currentStory = projectJourneys[activeStory];

  const navigateStory = (direction) => {
    if (direction === 'next') {
      setActiveStory((prev) => (prev + 1) % projectJourneys.length);
    } else {
      setActiveStory((prev) => (prev - 1 + projectJourneys.length) % projectJourneys.length);
    }
  };

  return (
    <div className="storytelling-features">
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <BookOpen className="w-5 h-5" />
        Project Journey Stories
      </h3>
      
      {/* Story Navigation */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {projectJourneys.map((story, index) => (
            <button
              key={story.id}
              onClick={() => setActiveStory(index)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                activeStory === index
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {story.title.split(' ')[0]}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateStory('prev')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            ←
          </button>
          <span className="text-sm">
            {activeStory + 1} of {projectJourneys.length}
          </span>
          <button
            onClick={() => navigateStory('next')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            →
          </button>
        </div>
      </div>

      {/* View Mode Selector */}
      <div className="flex gap-2 mb-6">
        {[
          { id: 'chronological', label: 'Timeline', icon: Clock },
          { id: 'impact', label: 'Impact', icon: TrendingUp },
          { id: 'challenge', label: 'Challenges', icon: AlertTriangle }
        ].map((mode) => {
          const Icon = mode.icon;
          return (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm ${
                viewMode === mode.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* Story Content */}
      <motion.div
        key={activeStory}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-8"
      >
        {/* Problem Section */}
        {(viewMode === 'chronological' || viewMode === 'challenge') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                <Target className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h4 className="text-lg font-semibold">{currentStory.problem.title}</h4>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 mb-4">{currentStory.problem.description}</p>
            
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-r">
              <p className="text-red-800 dark:text-red-200 font-medium">Impact: {currentStory.problem.impact}</p>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 italic">
              {currentStory.problem.context}
            </p>
          </motion.div>
        )}

        {/* Solution Section */}
        {(viewMode === 'chronological') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold">{currentStory.solution.title}</h4>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 mb-4">{currentStory.solution.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Our Approach</h5>
                <ul className="space-y-2">
                  {currentStory.solution.approach.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h5 className="font-medium mb-2">Technologies Used</h5>
                <div className="flex flex-wrap gap-2">
                  {currentStory.solution.technologies.map((tech, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Impact Section */}
        {(viewMode === 'chronological' || viewMode === 'impact') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h4 className="text-lg font-semibold">{currentStory.impact.title}</h4>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 mb-6">{currentStory.impact.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {currentStory.impact.metrics.map((metric, index) => (
                <div key={index} className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                  <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">{metric.label}</h5>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">{metric.value}</div>
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>Before: {metric.before}</span>
                    <span>After: {metric.after}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div>
              <h5 className="font-medium mb-3">Client Feedback</h5>
              <div className="space-y-3">
                {currentStory.impact.testimonials.map((testimonial, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                    <Heart className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 italic">"{testimonial}"</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Challenges Section */}
        {(viewMode === 'chronological' || viewMode === 'challenge') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h4 className="text-lg font-semibold">{currentStory.challenges.title}</h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentStory.challenges.items.map((challenge, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <h5 className="font-medium mb-2 text-sm">Challenge #{index + 1}</h5>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{challenge.challenge}</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 mb-2 font-medium">Solution: {challenge.solution}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Lesson: {challenge.lesson}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Lessons Learned Section */}
        {(viewMode === 'chronological') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h4 className="text-lg font-semibold">{currentStory.lessons.title}</h4>
            </div>
            
            <ul className="space-y-3">
              {currentStory.lessons.items.map((lesson, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700 dark:text-gray-300">{lesson}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Future Improvements Section */}
        {(viewMode === 'chronological') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h4 className="text-lg font-semibold">{currentStory.future.title}</h4>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {currentStory.future.items.map((item, index) => (
                <span 
                  key={index} 
                  className="px-3 py-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-lg text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Story Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xl font-bold mb-2">{currentStory.title}</h4>
            <p className="opacity-90">A comprehensive journey from problem identification to solution implementation and measurable impact</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>Team: 5 developers</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>Duration: 6 months</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StorytellingFeatures;