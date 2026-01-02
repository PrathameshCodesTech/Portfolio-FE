import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle } from 'lucide-react';
import Loading from '../components/Loading';

const Contact = () => {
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
    <div className="section">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Let's talk!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              
              <div className="space-y-4">
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-start space-x-4 p-4 rounded-lg hover:bg-light-bg dark:hover:bg-dark-bg transition-colors group"
                  >
                    <Mail className="w-6 h-6 text-light-accent-primary dark:text-dark-accent-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium mb-1">Email</p>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary group-hover:text-light-accent-primary dark:group-hover:text-dark-accent-primary">
                        {profile.email}
                      </p>
                    </div>
                  </a>
                )}

                {profile?.phone && (
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-start space-x-4 p-4 rounded-lg hover:bg-light-bg dark:hover:bg-dark-bg transition-colors group"
                  >
                    <Phone className="w-6 h-6 text-light-accent-primary dark:text-dark-accent-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium mb-1">Phone</p>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary group-hover:text-light-accent-primary dark:group-hover:text-dark-accent-primary">
                        {profile.phone}
                      </p>
                    </div>
                  </a>
                )}

                {profile?.location && (
                  <div className="flex items-start space-x-4 p-4 rounded-lg">
                    <MapPin className="w-6 h-6 text-light-accent-primary dark:text-dark-accent-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium mb-1">Location</p>
                      <p className="text-light-text-secondary dark:text-dark-text-secondary">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Social Links */}
            {profile?.social_links?.length > 0 && (
              <div className="card p-6">
                <h3 className="font-bold mb-4">Connect With Me</h3>
                <div className="flex flex-wrap gap-3">
                  {profile.social_links.map(social => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg bg-light-bg dark:bg-dark-bg hover:bg-light-accent-primary dark:hover:bg-dark-accent-primary hover:text-white transition-all duration-300"
                      aria-label={social.platform_display}
                    >
                      <span className="text-xl">{social.icon || social.platform_display[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Availability */}
            {(profile?.available_for_work || profile?.available_for_freelance) && (
              <div className="card p-6">
                <h3 className="font-bold mb-4">Availability</h3>
                <div className="space-y-2">
                  {profile.available_for_work && (
                    <div className="flex items-center text-green-600 dark:text-green-400">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span>Available for full-time work</span>
                    </div>
                  )}
                  {profile.available_for_freelance && (
                    <div className="flex items-center text-green-600 dark:text-green-400">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span>Open to freelance projects</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="card p-8">
              <h2 className="text-2xl font-bold mb-6">Send Me a Message</h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    Thank you for reaching out. I'll get back to you soon!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="input"
                        placeholder="Your company"
                      />
                    </div>
                  </div>

                  {services?.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Service Interest</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="input"
                      >
                        <option value="">Select a service</option>
                        {services.map(service => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium mb-2">Budget Range</label>
                    <select
                      name="budget_range"
                      value={formData.budget_range}
                      onChange={handleChange}
                      className="input"
                    >
                      <option value="">Select budget range</option>
                      <option value="< $5,000">Less than $5,000</option>
                      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                      <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                      <option value="$25,000+">$25,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="input resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {mutation.isPending ? (
                      <span className="flex items-center justify-center">
                        <div className="spinner w-5 h-5 mr-2"></div>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </span>
                    )}
                  </button>

                  {mutation.isError && (
                    <p className="text-red-500 text-center">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;