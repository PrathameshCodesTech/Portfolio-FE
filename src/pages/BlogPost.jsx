import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import BlogCard from '../components/BlogCard';
import { formatDate } from '../utils/helpers';

const BlogPost = ({ isInWindow = false, openWindow }) => {
  const { slug } = useParams();

  const { data: post, isLoading, error } = useQuery({
    queryKey: ['blog-post', slug],
    queryFn: () => portfolioAPI.getBlogPostBySlug(slug).then(res => res.data),
    enabled: !!slug,
  });

  const { data: relatedPosts } = useQuery({
    queryKey: ['related-blog-posts', slug],
    queryFn: () => portfolioAPI.getRelatedBlogPosts(slug).then(res => res.data),
    enabled: !!slug,
  });

  if (isLoading) return <Loading fullScreen />;
  if (error) return <ErrorMessage message="Blog post not found" />;

  return (
    <div className="section">
      <div className="container max-w-4xl">
        {/* Back Button */}
        <button 
          onClick={() => openWindow && openWindow('blog')}
          className="inline-flex items-center text-light-accent-primary dark:text-dark-accent-primary hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </button>

        {/* Post Header */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Category Badge */}
          {post.category_name && (
            <span className="badge mb-4">
              {post.category_name}
            </span>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary mb-6">
              {post.excerpt}
            </p>
          )}

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 text-light-text-secondary dark:text-dark-text-secondary mb-8">
            <div className="flex items-center">
              {post.author_photo && (
                <img
                  src={post.author_photo}
                  alt={post.author_name}
                  className="w-10 h-10 rounded-full mr-3"
                />
              )}
              <div>
                <p className="font-medium text-light-text-primary dark:text-dark-text-primary">
                  {post.author_name}
                </p>
                <p className="text-sm">{formatDate(post.published_date)}</p>
              </div>
            </div>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {post.reading_time} min read
            </span>
            {post.views_count > 0 && (
              <span>{post.views_count} views</span>
            )}
          </div>

          {/* Featured Image */}
          {post.featured_image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12 rounded-xl overflow-hidden"
            >
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-full h-auto"
              />
            </motion.div>
          )}

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="prose prose-lg dark:prose-invert max-w-none mb-12"
          >
            <div className="text-light-text-secondary dark:text-dark-text-secondary whitespace-pre-line leading-relaxed">
              {post.content}
            </div>
          </motion.div>

          {/* Tags */}
          {post.tags_list?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-12"
            >
              <div className="flex items-center flex-wrap gap-2">
                <Tag className="w-5 h-5 text-light-text-muted dark:text-dark-text-muted" />
                {post.tags_list.map((tag, index) => (
                  <span key={index} className="badge">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Share Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card p-8 mb-12 text-center"
          >
            <h3 className="text-xl font-bold mb-4">Enjoyed this article?</h3>
            <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
              Share it with your network or check out more of my content!
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/blog" className="btn-secondary">
                More Articles
              </Link>
              <Link to="/contact" className="btn-primary">
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </motion.article>

        {/* Related Posts */}
        {relatedPosts?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.slice(0, 3).map(relatedPost => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BlogPost;