import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle, Github, Linkedin, Twitter, Globe, Filter, ExternalLink, Grid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import AdvancedNavigation from '../components/enhancements/AdvancedNavigation';

const Contact = ({ isInWindow = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    service: '',
    budget_range: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: () => portfolioAPI.getPublicProfile().then(res => res.data),
  });

  const { data: services } = useQuery({
    queryKey: ['services'],
    queryFn: () => portfolioAPI.getServices().then(res => res.data),
  });

  const mutation = useMutation({
    mutationFn: (data) => portfolioAPI.sendContactMessage(data),
    onSuccess: () => {
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: '',
        service: '',
        budget_range: '',
      });
      setTimeout(() => setSubmitted(false), 5000);
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className={isInWindow ? "h-full flex" : "section"}>
      {!isInWindow && <AdvancedNavigation isInWindow={isInWindow} />}
      <div className="container h-full flex flex-col lg:flex-row gap-6">
        {/* Sidebar - Inbox Style */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-80 flex-shrink-0"
        >
          <div className="card h-full p-6">
            <h2 className="text-xl font-bold mb-6">Contact Methods</h2>
            
            <div className="space-y-3">
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors group"
                >
                  <Mail className="w-5 h-5" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">Email</p>
                    <p className="text-xs text-os-gray-600 dark:text-os-gray-400 truncate">
                      {profile.email}
                    </p>
                  </div>
                </a>
              )}

              {profile?.phone && (
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors group"
                >
                  <Phone className="w-5 h-5" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">Phone</p>
                    <p className="text-xs text-os-gray-600 dark:text-os-gray-400">
                      {profile.phone}
                    </p>
                  </div>
                </a>
              )}

              {profile?.location && (
                <div className="flex items-center gap-3 p-3 rounded-lg">
                  <MapPin className="w-5 h-5" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">Location</p>
                    <p className="text-xs text-os-gray-600 dark:text-os-gray-400">
                      {profile.location}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Social Links */}
            {profile?.social_links?.length > 0 && (
              <div className="mt-6 pt-6 border-t border-os-gray-200 dark:border-os-gray-800">
                <h3 className="font-semibold text-sm mb-3">Social</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.social_links.map(social => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-os-gray-100 dark:hover:bg-os-gray-800 transition-colors"
                      aria-label={social.platform_display}
                    >
                      <span className="text-lg">{social.icon || social.platform_display[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Main Form - Mail Compose Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1"
        >
          <div className="card h-full flex flex-col">
            {/* Form Header */}
            <div className="p-6 border-b border-os-gray-200 dark:border-os-gray-800">
              <h1 className="text-2xl font-bold">New Message</h1>
              <p className="text-sm text-os-gray-600 dark:text-os-gray-400 mt-1">
                Send me a message and I'll get back to you soon
              </p>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-auto p-6">
              {mutation.isSuccess || submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="h-full flex items-center justify-center"
                >
                  <div className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                    >
                      <CheckCircle className="w-20 h-20 mx-auto mb-4 text-green-500" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-os-gray-600 dark:text-os-gray-400">
                      Thanks for reaching out. I'll get back to you soon.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-secondary mt-6"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* To Field */}
                  <div className="flex items-center gap-3 pb-3 border-b border-os-gray-200 dark:border-os-gray-800">
                    <label className="text-sm font-medium w-20">To:</label>
                    <div className="flex-1 text-sm text-os-gray-600 dark:text-os-gray-400">
                      {profile?.email || 'your@email.com'}
                    </div>
                  </div>

                  {/* From Field */}
                  <div className="flex items-center gap-3 pb-3 border-b border-os-gray-200 dark:border-os-gray-800">
                    <label className="text-sm font-medium w-20">From:</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                      className="flex-1 bg-transparent outline-none text-sm"
                    />
                  </div>

                  {/* Name Field */}
                  <div className="flex items-center gap-3 pb-3 border-b border-os-gray-200 dark:border-os-gray-800">
                    <label className="text-sm font-medium w-20">Name:</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      className="flex-1 bg-transparent outline-none text-sm"
                    />
                  </div>

                  {/* Subject Field */}
                  <div className="flex items-center gap-3 pb-3 border-b border-os-gray-200 dark:border-os-gray-800">
                    <label className="text-sm font-medium w-20">Subject:</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      required
                      className="flex-1 bg-transparent outline-none text-sm"
                    />
                  </div>

                  {/* Optional Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services?.results && (
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="input py-2 text-sm"
                      >
                        <option value="">Service Interest (Optional)</option>
                        {services.results.map(service => (
                          <option key={service.id} value={service.id}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                    )}

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone (Optional)"
                      className="input py-2 text-sm"
                    />
                  </div>

                  {/* Message Field */}
                  <div className="pt-3">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Type your message here..."
                      required
                      rows="8"
                      className="w-full bg-transparent outline-none text-sm resize-none"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Form Footer */}
            {!submitted && !mutation.isSuccess && (
              <div className="p-6 border-t border-os-gray-200 dark:border-os-gray-800 flex items-center justify-between">
                <div className="text-xs text-os-gray-500">
                  {mutation.isError && (
                    <span className="text-red-500">Failed to send. Please try again.</span>
                  )}
                </div>
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={mutation.isPending}
                  className="btn-primary flex items-center gap-2"
                >
                  {mutation.isPending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
