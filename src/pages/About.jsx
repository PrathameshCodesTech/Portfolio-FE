import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { Mail, MapPin, Briefcase, Calendar, Award, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { formatDuration } from '../utils/helpers';
import AdvancedNavigation from '../components/enhancements/AdvancedNavigation';

const About = ({ isInWindow = false }) => {
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => portfolioAPI.getPublicProfile().then(res => res.data),
  });

  const { data: experiences, isLoading: expLoading } = useQuery({
    queryKey: ['experiences'],
    queryFn: () => portfolioAPI.getExperiences().then(res => res.data),
  });

  const { data: education, isLoading: eduLoading } = useQuery({
    queryKey: ['education'],
    queryFn: () => portfolioAPI.getEducation().then(res => res.data),
  });

  const { data: certifications, isLoading: certLoading } = useQuery({
    queryKey: ['certifications'],
    queryFn: () => portfolioAPI.getCertifications().then(res => res.data),
  });

  if (profileLoading) return <Loading fullScreen={!isInWindow} />;

  return (
    <div className="section">
      {!isInWindow && <AdvancedNavigation isInWindow={isInWindow} />}
      <div className="container">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 card p-8">
            {profile.profile_image && (
              <img
                src={profile.profile_image}
                alt={profile.full_name}
                className="w-48 h-48 rounded-full object-cover border-4 border-light-accent-primary dark:border-dark-accent-primary"
              />
            )}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold mb-2">{profile.full_name}</h1>
              <p className="text-xl text-light-accent-primary dark:text-dark-accent-primary mb-4">
                {profile.tagline}
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center md:justify-start text-light-text-secondary dark:text-dark-text-secondary mb-4">
                {profile.location && (
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {profile.location}
                  </span>
                )}
                {profile.email && (
                  <a href={`mailto:${profile.email}`} className="flex items-center hover:text-light-accent-primary dark:hover:text-dark-accent-primary">
                    <Mail className="w-4 h-4 mr-1" />
                    {profile.email}
                  </a>
                )}
                {profile.current_position && (
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {profile.current_position}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {profile.available_for_work && (
                  <span className="badge bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300">
                    Available for Work
                  </span>
                )}
                {profile.available_for_freelance && (
                  <span className="badge bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                    Open to Freelance
                  </span>
                )}
              </div>

              {profile.resume && (
                <a href={profile.resume} download className="btn-primary mt-4 inline-flex items-center">
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* About/Bio Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="section-title text-center">About Me</h2>
          <div className="max-w-3xl mx-auto">
            <div className="card p-8">
              <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary leading-relaxed whitespace-pre-line">
                {profile.bio}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Experience Section */}
        {!expLoading && experiences?.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-8">Work Experience</h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="card p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      {exp.company_logo && (
                        <img
                          src={exp.company_logo}
                          alt={exp.company_name}
                          className="w-12 h-12 rounded object-contain"
                        />
                      )}
                      <div>
                        <h3 className="text-xl font-semibold">{exp.job_title}</h3>
                        <p className="text-light-accent-primary dark:text-dark-accent-primary">
                          {exp.company_name}
                        </p>
                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                          {exp.location} • {exp.employment_type_display}
                        </p>
                      </div>
                    </div>
                    {exp.is_current && (
                      <span className="badge bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300">
                        Current
                      </span>
                    )}
                  </div>

                  <div className="flex items-center text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(exp.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    {' - '}
                    {exp.end_date 
                      ? new Date(exp.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                      : 'Present'
                    }
                    <span className="mx-2">•</span>
                    {formatDuration(exp.start_date, exp.end_date)}
                  </div>

                  <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4 whitespace-pre-line">
                    {exp.description}
                  </p>

                  {exp.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map(tech => (
                        <span key={tech.id} className="badge">
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Education Section */}
        {!eduLoading && education?.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-8">Education</h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="card p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      {edu.institution_logo && (
                        <img
                          src={edu.institution_logo}
                          alt={edu.institution}
                          className="w-12 h-12 rounded object-contain"
                        />
                      )}
                      <div>
                        <h3 className="text-xl font-semibold">{edu.degree}</h3>
                        {edu.field_of_study && (
                          <p className="text-light-accent-primary dark:text-dark-accent-primary">
                            {edu.field_of_study}
                          </p>
                        )}
                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                          {edu.institution}
                          {edu.location && ` • ${edu.location}`}
                        </p>
                      </div>
                    </div>
                    {edu.grade && (
                      <span className="badge">{edu.grade}</span>
                    )}
                  </div>

                  <div className="flex items-center text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(edu.start_date).getFullYear()}
                    {' - '}
                    {edu.end_date ? new Date(edu.end_date).getFullYear() : 'Present'}
                  </div>

                  {edu.description && (
                    <p className="text-light-text-secondary dark:text-dark-text-secondary whitespace-pre-line">
                      {edu.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Certifications Section */}
        {!certLoading && certifications?.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="section-title text-center mb-8">Certifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                  className="card p-6"
                >
                  <div className="flex items-start mb-4">
                    <Award className="w-6 h-6 text-light-accent-primary dark:text-dark-accent-primary mr-3 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">{cert.name}</h3>
                      <p className="text-sm text-light-accent-primary dark:text-dark-accent-primary">
                        {cert.issuing_organization}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
                    Issued: {new Date(cert.issue_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    {!cert.does_not_expire && cert.expiry_date && (
                      <> • Expires: {new Date(cert.expiry_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</>
                    )}
                  </p>

                  {cert.credential_id && (
                    <p className="text-xs text-light-text-muted dark:text-dark-text-muted mb-3">
                      Credential ID: {cert.credential_id}
                    </p>
                  )}

                  {cert.credential_url && (
                    <a
                      href={cert.credential_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm link"
                    >
                      View Credential →
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default About;