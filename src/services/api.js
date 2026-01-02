import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if exists
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const portfolioAPI = {
  // Profile
  getPublicProfile: () => api.get('/profiles/public/'),
  getProfileStats: (id) => api.get(`/profiles/${id}/stats/`),
  
  // Skills
  getSkills: (params) => api.get('/skills/', { params }),
  getFeaturedSkills: () => api.get('/skills/featured/'),
  getSkillsByCategory: () => api.get('/skills/by_category/'),
  getSkillCategories: () => api.get('/skill-categories/'),
  
  // Experience
  getExperiences: () => api.get('/experiences/'),
  getCurrentExperience: () => api.get('/experiences/current/'),
  
  // Education
  getEducation: () => api.get('/education/'),
  
  // Projects
  getProjects: (params) => api.get('/projects/', { params }),
  getProjectBySlug: (slug) => api.get(`/projects/${slug}/`),
  getFeaturedProjects: () => api.get('/projects/featured/'),
  getRecentProjects: () => api.get('/projects/recent/'),
  getRelatedProjects: (slug) => api.get(`/projects/${slug}/related/`),
  getProjectCategories: () => api.get('/project-categories/'),
  
  // Blog
  getBlogPosts: (params) => api.get('/blog-posts/', { params }),
  getBlogPostBySlug: (slug) => api.get(`/blog-posts/${slug}/`),
  getFeaturedBlogPosts: () => api.get('/blog-posts/featured/'),
  getRecentBlogPosts: () => api.get('/blog-posts/recent/'),
  getRelatedBlogPosts: (slug) => api.get(`/blog-posts/${slug}/related/`),
  getBlogCategories: () => api.get('/blog-categories/'),
  
  // Services
  getServices: () => api.get('/services/'),
  
  // Testimonials
  getTestimonials: () => api.get('/testimonials/'),
  getFeaturedTestimonials: () => api.get('/testimonials/featured/'),
  
  // Certifications
  getCertifications: () => api.get('/certifications/'),
  getActiveCertifications: () => api.get('/certifications/active/'),
  
  // Achievements
  getAchievements: () => api.get('/achievements/'),
  
  // Contact
  sendContactMessage: (data) => api.post('/contact-messages/', data),
  
  // Dashboard & Summary
  getDashboardStats: () => api.get('/dashboard/stats/'),
  getHomepageSummary: () => api.get('/summary/homepage/'),
};

export default api;