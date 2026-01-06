import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion } from 'framer-motion';
import { Search, Filter, ExternalLink, Github, Grid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import BlogCard from '../components/BlogCard';
import AdvancedNavigation from '../components/enhancements/AdvancedNavigation';

const Blog = ({ isInWindow = false, openWindow }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['blog-posts'],
    queryFn: () => portfolioAPI.getBlogPosts().then(res => res.data),
  });

  const { data: categories } = useQuery({
    queryKey: ['blog-categories'],
    queryFn: () => portfolioAPI.getBlogCategories().then(res => res.data),
  });

  const { data: featuredPosts } = useQuery({
    queryKey: ['featured-blog-posts'],
    queryFn: () => portfolioAPI.getFeaturedBlogPosts().then(res => res.data),
  });

  if (isLoading) return <Loading fullScreen={!isInWindow} />;
  if (error) return <ErrorMessage message="Failed to load blog posts" />;

  // Filter posts
  const filteredPosts = posts?.results?.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
                         post.excerpt?.toLowerCase().includes(search.toLowerCase()) ||
                         post.tags_list?.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category_name === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="section">
      {!isInWindow && <AdvancedNavigation isInWindow={isInWindow} />}
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-title">Blog</h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Thoughts, tutorials, and insights on web development and technology
          </p>
        </motion.div>

        {/* Featured Posts */}
        {featuredPosts?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold mb-6">Featured Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPosts.slice(0, 3).map(post => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="card p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-text-muted dark:text-dark-text-muted" />
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input pl-10"
                />
              </div>

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input"
              >
                <option value="all">All Categories</option>
                {categories?.results?.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Categories */}
        {categories?.results?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`badge cursor-pointer transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-light-accent-primary dark:bg-dark-accent-primary text-white'
                    : 'hover:bg-light-accent-primary/10 dark:hover:bg-dark-accent-primary/10'
                }`}
              >
                All Posts
              </button>
              {categories.results.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`badge cursor-pointer transition-colors ${
                    selectedCategory === cat.name
                      ? 'bg-light-accent-primary dark:bg-dark-accent-primary text-white'
                      : 'hover:bg-light-accent-primary/10 dark:hover:bg-dark-accent-primary/10'
                  }`}
                >
                  {cat.name} ({cat.posts_count})
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Results Count */}
        <div className="mb-6 text-light-text-secondary dark:text-dark-text-secondary">
          Showing {filteredPosts?.length || 0} of {posts?.results?.length || 0} posts
        </div>

        {/* Posts Grid */}
        {filteredPosts?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary">
              No posts found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;