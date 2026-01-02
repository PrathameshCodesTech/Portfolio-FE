import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';

export const useProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => portfolioAPI.getPublicProfile().then(res => res.data),
  });
};

export const useHomepage = () => {
  return useQuery({
    queryKey: ['homepage'],
    queryFn: () => portfolioAPI.getHomepageSummary().then(res => res.data),
  });
};

export const useSkills = (params) => {
  return useQuery({
    queryKey: ['skills', params],
    queryFn: () => portfolioAPI.getSkills(params).then(res => res.data),
  });
};

export const useSkillsByCategory = () => {
  return useQuery({
    queryKey: ['skills-by-category'],
    queryFn: () => portfolioAPI.getSkillsByCategory().then(res => res.data),
  });
};

export const useProjects = (params) => {
  return useQuery({
    queryKey: ['projects', params],
    queryFn: () => portfolioAPI.getProjects(params).then(res => res.data),
  });
};

export const useProject = (slug) => {
  return useQuery({
    queryKey: ['project', slug],
    queryFn: () => portfolioAPI.getProjectBySlug(slug).then(res => res.data),
    enabled: !!slug,
  });
};

export const useBlogPosts = (params) => {
  return useQuery({
    queryKey: ['blog-posts', params],
    queryFn: () => portfolioAPI.getBlogPosts(params).then(res => res.data),
  });
};

export const useBlogPost = (slug) => {
  return useQuery({
    queryKey: ['blog-post', slug],
    queryFn: () => portfolioAPI.getBlogPostBySlug(slug).then(res => res.data),
    enabled: !!slug,
  });
};

export const useExperiences = () => {
  return useQuery({
    queryKey: ['experiences'],
    queryFn: () => portfolioAPI.getExperiences().then(res => res.data),
  });
};

export const useEducation = () => {
  return useQuery({
    queryKey: ['education'],
    queryFn: () => portfolioAPI.getEducation().then(res => res.data),
  });
};

export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: () => portfolioAPI.getTestimonials().then(res => res.data),
  });
};

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: () => portfolioAPI.getServices().then(res => res.data),
  });
};

export const useCertifications = () => {
  return useQuery({
    queryKey: ['certifications'],
    queryFn: () => portfolioAPI.getCertifications().then(res => res.data),
  });
};