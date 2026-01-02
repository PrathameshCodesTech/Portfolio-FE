import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';

const BlogCard = ({ post }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Link to={`/blog/${post.slug}`} className="card-hover overflow-hidden group">
      {post.featured_image && (
        <div className="aspect-video overflow-hidden bg-light-bg dark:bg-dark-bg">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        {post.category_name && (
          <span className="badge mb-3">
            {post.category_name}
          </span>
        )}
        
        <h3 className="text-xl font-semibold mb-2 group-hover:text-light-accent-primary dark:group-hover:text-dark-accent-primary transition-colors">
          {post.title}
        </h3>
        
        <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags_list?.slice(0, 3).map((tag, index) => (
            <span key={index} className="text-xs px-2 py-1 rounded bg-light-bg dark:bg-dark-bg">
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-sm text-light-text-secondary dark:text-dark-text-secondary">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {formatDate(post.published_date)}
            </span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {post.reading_time} min read
            </span>
          </div>
          {post.views_count > 0 && (
            <span>{post.views_count} views</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;