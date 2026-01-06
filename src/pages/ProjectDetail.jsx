import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Calendar, Users, ArrowLeft } from 'lucide-react';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';
import InteractiveTimeline from '../components/enhancements/InteractiveTimeline';

const ProjectDetail = ({ isInWindow = false, openWindow }) => {
  const { slug } = useParams();

  const { data: project, isLoading, error } = useQuery({
    queryKey: ['project', slug],
    queryFn: () => portfolioAPI.getProjectBySlug(slug).then(res => res.data),
    enabled: !!slug,
  });

  const { data: relatedProjects } = useQuery({
    queryKey: ['related-projects', slug],
    queryFn: () => portfolioAPI.getRelatedProjects(slug).then(res => res.data),
    enabled: !!slug,
  });

  if (isLoading) return <Loading fullScreen />;
  if (error) return <ErrorMessage message="Project not found" />;

  return (
    <div className="section">
      <div className="container">
        {/* Back Button */}
        <button 
          onClick={() => openWindow && openWindow('projects')}
          className="inline-flex items-center text-light-accent-primary dark:text-dark-accent-primary hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </button>

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex flex-wrap items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
              {project.tagline && (
                <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary mb-4">
                  {project.tagline}
                </p>
              )}
            </div>
            <div className="flex gap-3">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 text-light-text-secondary dark:text-dark-text-secondary mb-6">
            {project.category_name && (
              <span className="badge">{project.category_name}</span>
            )}
            <span className="badge bg-light-accent-primary/10 dark:bg-dark-accent-primary/10 text-light-accent-primary dark:text-dark-accent-primary">
              {project.status_display}
            </span>
            {project.start_date && (
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {new Date(project.start_date).getFullYear()}
                {project.end_date && ` - ${new Date(project.end_date).getFullYear()}`}
              </span>
            )}
            {project.team_size && (
              <span className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                Team of {project.team_size}
              </span>
            )}
            {project.duration && (
              <span>{project.duration}</span>
            )}
          </div>

          {/* Technologies */}
          {project.technologies?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <span key={tech.id} className="badge">
                  {tech.name}
                </span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Featured Image */}
        {project.featured_image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12 rounded-xl overflow-hidden"
          >
            <img
              src={project.featured_image}
              alt={project.title}
              className="w-full h-auto"
            />
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-4">About This Project</h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-light-text-secondary dark:text-dark-text-secondary whitespace-pre-line">
                  {project.description}
                </p>
              </div>
            </motion.div>

            {/* Interactive Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-8"
            >
              <InteractiveTimeline project={project} />
            </motion.div>

            {/* Features */}
            {project.features?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.features.map(feature => (
                    <div key={feature.id} className="flex items-start">
                      {feature.icon && (
                        <span className="text-2xl mr-3 flex-shrink-0">{feature.icon}</span>
                      )}
                      <div>
                        <h3 className="font-semibold mb-1">{feature.title}</h3>
                        {feature.description && (
                          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                            {feature.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Gallery */}
            {project.images?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-2xl font-bold mb-6">Project Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.images.map(image => (
                    <div key={image.id} className="card overflow-hidden group">
                      <img
                        src={image.image}
                        alt={image.caption || project.title}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {image.caption && (
                        <div className="p-4">
                          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                            {image.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Video */}
            {project.video_url && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h2 className="text-2xl font-bold mb-6">Project Demo</h2>
                <div className="card overflow-hidden aspect-video">
                  <iframe
                    src={project.video_url}
                    title={project.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              </motion.div>
            )}

            {/* Testimonials */}
            {project.testimonials?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <h2 className="text-2xl font-bold mb-6">Client Feedback</h2>
                <div className="space-y-4">
                  {project.testimonials.map(testimonial => (
                    <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-6"
            >
              <h3 className="font-bold mb-4">Project Info</h3>
              <div className="space-y-3 text-sm">
                {project.client && (
                  <div>
                    <span className="text-light-text-muted dark:text-dark-text-muted">Client:</span>
                    <p className="font-medium">{project.client}</p>
                  </div>
                )}
                {project.category_name && (
                  <div>
                    <span className="text-light-text-muted dark:text-dark-text-muted">Category:</span>
                    <p className="font-medium">{project.category_name}</p>
                  </div>
                )}
                <div>
                  <span className="text-light-text-muted dark:text-dark-text-muted">Status:</span>
                  <p className="font-medium">{project.status_display}</p>
                </div>
                {project.views_count > 0 && (
                  <div>
                    <span className="text-light-text-muted dark:text-dark-text-muted">Views:</span>
                    <p className="font-medium">{project.views_count}</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-6"
            >
              <h3 className="font-bold mb-4">Project Links</h3>
              <div className="space-y-2">
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-light-bg dark:hover:bg-dark-bg transition-colors"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-light-bg dark:hover:bg-dark-bg transition-colors"
                  >
                    <span>Source Code</span>
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {project.demo_url && (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-light-bg dark:hover:bg-dark-bg transition-colors"
                  >
                    <span>Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-16"
          >
            <h2 className="text-3xl font-bold mb-8">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.slice(0, 3).map(relatedProject => (
                <ProjectCard key={relatedProject.id} project={relatedProject} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;