import { useQuery } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';
import { motion } from 'framer-motion';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import SkillCard from '../components/SkillCard';

const Skills = () => {
  const { data: skillsByCategory, isLoading, error } = useQuery({
    queryKey: ['skills-by-category'],
    queryFn: () => portfolioAPI.getSkillsByCategory().then(res => res.data),
  });

  if (isLoading) return <Loading fullScreen />;
  if (error) return <ErrorMessage message="Failed to load skills" />;

  return (
    <div className="section">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-title">Skills & Technologies</h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </motion.div>

        {/* Skills by Category */}
        <div className="space-y-12">
          {skillsByCategory?.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <div className="flex items-center mb-6">
                {category.icon && (
                  <span className="text-3xl mr-3">{category.icon}</span>
                )}
                <h2 className="text-3xl font-bold">{category.name}</h2>
                <span className="ml-auto badge">
                  {category.skills.length} skills
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                  >
                    <SkillCard skill={skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="card p-6 text-center">
            <div className="text-4xl font-bold text-light-accent-primary dark:text-dark-accent-primary mb-2">
              {skillsByCategory?.reduce((acc, cat) => acc + cat.skills.length, 0)}
            </div>
            <div className="text-light-text-secondary dark:text-dark-text-secondary">
              Total Skills
            </div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl font-bold text-light-accent-primary dark:text-dark-accent-primary mb-2">
              {skillsByCategory?.length}
            </div>
            <div className="text-light-text-secondary dark:text-dark-text-secondary">
              Categories
            </div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl font-bold text-light-accent-primary dark:text-dark-accent-primary mb-2">
              {skillsByCategory?.reduce((acc, cat) => 
                acc + cat.skills.filter(s => s.proficiency === 'expert').length, 0
              )}
            </div>
            <div className="text-light-text-secondary dark:text-dark-text-secondary">
              Expert Level
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;