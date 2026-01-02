const SkillCard = ({ skill }) => {
  return (
    <div className="card-hover p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {skill.icon && <span className="text-3xl">{skill.icon}</span>}
          <h3 className="font-semibold text-lg">{skill.name}</h3>
        </div>
        <span className="badge">{skill.proficiency_display}</span>
      </div>
      
      <div className="mb-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-light-text-secondary dark:text-dark-text-secondary">
            Proficiency
          </span>
          <span className="font-medium">{skill.proficiency_percentage}%</span>
        </div>
        <div className="w-full bg-light-bg dark:bg-dark-bg rounded-full h-2">
          <div
            className="bg-light-accent-primary dark:bg-dark-accent-primary h-2 rounded-full transition-all duration-1000"
            style={{ width: `${skill.proficiency_percentage}%` }}
          />
        </div>
      </div>
      
      {skill.years_of_experience > 0 && (
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-2">
          {skill.years_of_experience} years experience
        </p>
      )}
    </div>
  );
};

export default SkillCard;