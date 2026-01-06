import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Shield, Star, Clock, TrendingUp, Award, ExternalLink, CheckCircle, Globe, Server, BarChart3, Video, X } from 'lucide-react';

const ProfessionalShowcase = ({ profile }) => {
  const [activeTab, setActiveTab] = useState('certifications');
  const [selectedCert, setSelectedCert] = useState(null);

  // Static certification data
  const certifications = [
    {
      id: 1,
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2024-01-15',
      expires: '2026-01-15',
      credentialId: 'AWS-SA-12345',
      credentialUrl: '#',
      description: 'Validates technical expertise in architecting distributed AWS systems',
      skills: ['AWS', 'Cloud Architecture', 'Security', 'Networking'],
      status: 'verified',
      icon: <Shield className="w-6 h-6" />
    },
    {
      id: 2,
      name: 'Google Cloud Professional Developer',
      issuer: 'Google Cloud',
      date: '2023-11-20',
      expires: '2025-11-20',
      credentialId: 'GCP-DEV-67890',
      credentialUrl: '#',
      description: 'Demonstrates ability to design, build, and deploy applications on Google Cloud',
      skills: ['Google Cloud', 'App Engine', 'Cloud Functions', 'BigQuery'],
      status: 'verified',
      icon: <Globe className="w-6 h-6" />
    },
    {
      id: 3,
      name: 'Microsoft Certified: Azure Developer',
      issuer: 'Microsoft',
      date: '2023-08-10',
      expires: '2025-08-10',
      credentialId: 'AZ-204-09876',
      credentialUrl: '#',
      description: 'Validates skills in designing and building cloud applications on Azure',
      skills: ['Azure', 'Functions', 'Cosmos DB', 'DevOps'],
      status: 'verified',
      icon: <Server className="w-6 h-6" />
    },
    {
      id: 4,
      name: 'Certified Kubernetes Administrator',
      issuer: 'Cloud Native Computing Foundation',
      date: '2023-05-05',
      expires: '2025-05-05',
      credentialId: 'CKA-54321',
      credentialUrl: '#',
      description: 'Demonstrates competency in managing Kubernetes clusters',
      skills: ['Kubernetes', 'Container Orchestration', 'DevOps', 'Cloud'],
      status: 'verified',
      icon: <TrendingUp className="w-6 h-6" />
    }
  ];

  // Static project status data
  const projectStatus = [
    {
      id: 1,
      name: 'E-commerce Platform',
      status: 'online',
      uptime: '99.9%',
      responseTime: '120ms',
      lastUpdate: '2024-01-20',
      metrics: {
        requests: '1.2M/day',
        errors: '0.01%',
        latency: '120ms'
      }
    },
    {
      id: 2,
      name: 'Portfolio Website',
      status: 'online',
      uptime: '99.8%',
      responseTime: '80ms',
      lastUpdate: '2024-01-19',
      metrics: {
        requests: '50K/day',
        errors: '0.02%',
        latency: '80ms'
      }
    },
    {
      id: 3,
      name: 'API Gateway Service',
      status: 'online',
      uptime: '99.95%',
      responseTime: '50ms',
      lastUpdate: '2024-01-18',
      metrics: {
        requests: '500K/day',
        errors: '0.005%',
        latency: '50ms'
      }
    }
  ];

  // Static client testimonials
  const testimonials = [
    {
      id: 1,
      client: 'TechCorp Inc.',
      position: 'CTO',
      company: 'TechCorp',
      content: 'Prathmesh delivered exceptional results on our e-commerce platform. The solution exceeded our performance expectations and has been running flawlessly.',
      rating: 5,
      date: '2024-01-15',
      avatar: '/api/placeholder/60/60',
      videoReview: true,
      project: 'E-commerce Platform'
    },
    {
      id: 2,
      client: 'StartupXYZ',
      position: 'Founder',
      company: 'StartupXYZ',
      content: 'Working with Prathmesh was a game-changer for our startup. His technical expertise and problem-solving approach helped us scale rapidly.',
      rating: 5,
      date: '2024-01-10',
      avatar: '/api/placeholder/60/60',
      videoReview: true,
      project: 'SaaS Platform'
    },
    {
      id: 3,
      client: 'Enterprise Solutions',
      position: 'Engineering Director',
      company: 'Enterprise Solutions',
      content: 'The cloud architecture Prathmesh designed for us has reduced costs by 40% while improving performance and reliability.',
      rating: 5,
      date: '2024-01-05',
      avatar: '/api/placeholder/60/60',
      videoReview: false,
      project: 'Cloud Migration'
    }
  ];

  // Static technical documentation
  const technicalDocs = [
    {
      id: 1,
      title: 'API Documentation',
      description: 'Comprehensive API documentation with interactive examples',
      category: 'Backend',
      level: 'Advanced',
      examples: ['REST API', 'GraphQL', 'Webhooks'],
      status: 'up-to-date'
    },
    {
      id: 2,
      title: 'Architecture Patterns',
      description: 'Design patterns and architectural decisions documentation',
      category: 'Architecture',
      level: 'Intermediate',
      examples: ['Microservices', 'Event Sourcing', 'CQRS'],
      status: 'up-to-date'
    },
    {
      id: 3,
      title: 'DevOps Pipeline',
      description: 'CI/CD pipeline configuration and deployment guides',
      category: 'DevOps',
      level: 'Advanced',
      examples: ['Docker', 'Kubernetes', 'Terraform'],
      status: 'up-to-date'
    }
  ];

  const openCertificationModal = (cert) => {
    setSelectedCert(cert);
  };

  const closeCertificationModal = () => {
    setSelectedCert(null);
  };

  return (
    <div className="professional-showcase">
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Award className="w-5 h-5" />
        Professional Showcase
      </h3>
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
        {['certifications', 'status', 'testimonials', 'docs'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium text-sm capitalize ${
              activeTab === tab
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            {tab === 'certifications' && 'Certifications'}
            {tab === 'status' && 'Project Status'}
            {tab === 'testimonials' && 'Testimonials'}
            {tab === 'docs' && 'Documentation'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {/* Certifications Tab */}
        {activeTab === 'certifications' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => openCertificationModal(cert)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg text-blue-600 dark:text-blue-400">
                      {cert.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{cert.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      cert.status === 'verified' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {cert.status}
                    </span>
                    <BadgeCheck className="w-5 h-5 text-blue-500" />
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{cert.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex} 
                      className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Issued: {new Date(cert.date).toLocaleDateString()}</span>
                  <span>Expires: {new Date(cert.expires).toLocaleDateString()}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Project Status Tab */}
        {activeTab === 'status' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {projectStatus.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-lg">{project.name}</h4>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      project.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                    <span className="text-sm capitalize">{project.status}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">{project.uptime}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Uptime</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{project.responseTime}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Response</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{project.metrics.requests}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Requests</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded">
                    <div className="text-2xl font-bold text-red-600 dark:text-red-400">{project.metrics.errors}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Errors</div>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Last update: {new Date(project.lastUpdate).toLocaleDateString()}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Testimonials Tab */}
        {activeTab === 'testimonials' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.client}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{testimonial.client}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {testimonial.position}, {testimonial.company}
                        </p>
                      </div>
                      {testimonial.videoReview && (
                        <span className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400">
                          <Video className="w-4 h-4" />
                          Video Review
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 mb-3">"{testimonial.content}"</p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>Project: {testimonial.project}</span>
                      <span>{new Date(testimonial.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Documentation Tab */}
        {activeTab === 'docs' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {technicalDocs.map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-lg">{doc.title}</h4>
                  <BarChart3 className="w-6 h-6 text-blue-500" />
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{doc.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                    {doc.category}
                  </span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                    {doc.level}
                  </span>
                </div>
                
                <div className="mb-4">
                  <h5 className="text-sm font-medium mb-2">Examples:</h5>
                  <div className="flex flex-wrap gap-2">
                    {doc.examples.map((example, exampleIndex) => (
                      <span 
                        key={exampleIndex} 
                        className="text-xs bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs">
                  <span className={`px-2 py-1 rounded ${
                    doc.status === 'up-to-date' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {doc.status}
                  </span>
                  <button className="text-blue-600 dark:text-blue-400 hover:underline text-sm">
                    View Documentation →
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Certification Modal */}
      {selectedCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={closeCertificationModal}
        >
          <div 
            className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg text-blue-600 dark:text-blue-400">
                    {selectedCert.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedCert.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{selectedCert.issuer}</p>
                  </div>
                </div>
                <button
                  onClick={closeCertificationModal}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6">{selectedCert.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h4 className="font-medium mb-2">Credential ID</h4>
                  <p className="text-sm bg-gray-50 dark:bg-gray-700 p-2 rounded">{selectedCert.credentialId}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Status</h4>
                  <p className="text-sm bg-green-50 dark:bg-green-900/20 p-2 rounded text-green-800 dark:text-green-200">
                    {selectedCert.status}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Issued Date</h4>
                  <p className="text-sm">{new Date(selectedCert.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Expiration Date</h4>
                  <p className="text-sm">{new Date(selectedCert.expires).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="font-medium mb-2">Skills Covered</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3">
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Credential
                </a>
                <button
                  onClick={closeCertificationModal}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ProfessionalShowcase;