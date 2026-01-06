import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { ArrowRight, Download, Code, Briefcase, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import AdvancedNavigation from '../components/enhancements/AdvancedNavigation';

const Home = ({ isInWindow = false, openWindow }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['homepage'],
    queryFn: () => portfolioAPI.getHomepageSummary().then(res => res.data),
  });

  if (isLoading) return <Loading fullScreen={!isInWindow} />;
  if (error) return <ErrorMessage message="Failed to load homepage data" />
  
  const { profile, featured_projects, featured_skills, testimonials } = data;
  
  return (
    <div>
      {!isInWindow && <AdvancedNavigation isInWindow={isInWindow} />}
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Hi, I'm <span className="gradient-text">{profile.full_name}</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-light-text-secondary dark:text-dark-text-secondary mb-4"
            >
              {profile.tagline}
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-8 max-w-2xl mx-auto"
            >
              {profile.bio?.substring(0, 200)}...
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <button 
                onClick={() => openWindow && openWindow('projects')}
                className="btn-primary"
              >
                View My Work <ArrowRight className="w-5 h-5 ml-2 inline" />
              </button>
              <button 
                onClick={() => openWindow && openWindow('contact')}
                className="btn-secondary"
              >
                Get In Touch
              </button>
              {profile.resume && (
                <a href={profile.resume} download className="btn-ghost">
                  <Download className="w-5 h-5 mr-2 inline" />
                  Resume
                </a>
              )}
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16">
              <div className="card p-6">
                <Code className="w-8 h-8 mx-auto mb-2 text-light-accent-primary dark:text-dark-accent-primary" />
                <div className="text-3xl font-bold mb-1">{profile.years_of_experience}+</div>
                <div className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  Years Experience
                </div>
              </div>
              <div className="card p-6">
                <Briefcase className="w-8 h-8 mx-auto mb-2 text-light-accent-primary dark:text-dark-accent-primary" />
                <div className="text-3xl font-bold mb-1">{featured_projects.length}+</div>
                <div className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  Projects Completed
                </div>
              </div>
              <div className="card p-6 col-span-2 md:col-span-1">
                <Award className="w-8 h-8 mx-auto mb-2 text-light-accent-primary dark:text-dark-accent-primary" />
                <div className="text-3xl font-bold mb-1">{testimonials.length}+</div>
                <div className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  Happy Clients
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Skills & Technologies</h2>
            <p className="section-subtitle">Technologies I work with</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured_skills.map((skill) => (
              <div key={skill.id} className="card-hover p-6 text-center">
                <div className="text-4xl mb-3">{skill.icon || '💻'}</div>
                <h3 className="font-semibold mb-2">{skill.name}</h3>
                <div className="w-full bg-light-bg dark:bg-dark-bg rounded-full h-2">
                  <div
                    className="bg-light-accent-primary dark:bg-dark-accent-primary h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.proficiency_percentage}%` }}
                  />
                </div>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-2">
                  {skill.proficiency_percentage}%
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button 
              onClick={() => openWindow && openWindow('skills')}
              className="btn-secondary"
            >
              View All Skills
            </button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section bg-light-surface dark:bg-dark-surface">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Check out my recent work</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured_projects.slice(0, 6).map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="card-hover overflow-hidden group"
              >
                {project.featured_image && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.featured_image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4">
                    {project.tagline}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies?.slice(0, 3).map((tech) => (
                      <span key={tech.id} className="badge">
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <button 
              onClick={() => openWindow && openWindow('projects')}
              className="btn-primary"
            >
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="section-title">What Clients Say</h2>
              <p className="section-subtitle">Testimonials from people I've worked with</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((testimonial) => (
                <div key={testimonial.id} className="card p-6">
                  <div className="flex items-center mb-4">
                    {testimonial.client_photo && (
                      <img
                        src={testimonial.client_photo}
                        alt={testimonial.client_name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                    )}
                    <div>
                      <h4 className="font-semibold">{testimonial.client_name}</h4>
                      <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                        {testimonial.client_position} at {testimonial.client_company}
                      </p>
                    </div>
                  </div>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    "{testimonial.content}"
                  </p>
                  <div className="flex mt-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section bg-light-accent-primary dark:bg-dark-accent-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl mb-8 opacity-90">
            Have a project in mind? Let's make it happen!
          </p>
          <button 
            onClick={() => openWindow && openWindow('contact')}
            className="btn-secondary !text-white !border-white hover:!bg-white hover:!text-light-accent-primary dark:hover:!text-dark-accent-primary">
            Get In Touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;