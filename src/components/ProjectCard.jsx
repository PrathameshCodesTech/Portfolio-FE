import { Link } from 'react-router-dom';
import { ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="card-hover overflow-hidden group">
      {project.featured_image && (
        <div className="aspect-video overflow-hidden bg-light-bg dark:bg-dark-bg">
          <img
            src={project.featured_image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <Link to={`/projects/${project.slug}`}>
            <h3 className="text-xl font-semibold hover:text-light-accent-primary dark:hover:text-dark-accent-primary transition-colors">
              {project.title}
            </h3>
          </Link>
          <div className="flex space-x-2">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-light-bg dark:hover:bg-dark-bg rounded-lg transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-light-bg dark:hover:bg-dark-bg rounded-lg transition-colors"
                aria-label="Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
        
        <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4 line-clamp-2">
          {project.tagline || project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies?.slice(0, 4).map((tech) => (
            <span key={tech.id} className="badge">
              {tech.name}
            </span>
          ))}
          {project.technologies?.length > 4 && (
            <span className="badge">+{project.technologies.length - 4} more</span>
          )}
        </div>
        
        {project.status && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              {project.status_display}
            </span>
            {project.views_count > 0 && (
              <span className="text-sm text-light-text-muted dark:text-dark-text-muted">
                {project.views_count} views
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;