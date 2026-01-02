const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="card p-6">
      <div className="flex items-center mb-4">
        {testimonial.client_photo && (
          <img
            src={testimonial.client_photo}
            alt={testimonial.client_name}
            className="w-12 h-12 rounded-full mr-4 object-cover"
          />
        )}
        <div>
          <h4 className="font-semibold">{testimonial.client_name}</h4>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            {testimonial.client_position}
            {testimonial.client_company && ` at ${testimonial.client_company}`}
          </p>
        </div>
      </div>
      
      <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4 italic">
        "{testimonial.content}"
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex">
          {[...Array(testimonial.rating)].map((_, i) => (
            <span key={i} className="text-yellow-400 text-lg">★</span>
          ))}
          {[...Array(5 - testimonial.rating)].map((_, i) => (
            <span key={i} className="text-gray-300 dark:text-gray-600 text-lg">★</span>
          ))}
        </div>
        
        {testimonial.project_title && (
          <span className="text-xs text-light-text-muted dark:text-dark-text-muted">
            Project: {testimonial.project_title}
          </span>
        )}
      </div>
      
      {testimonial.client_linkedin && (
        <a
          href={testimonial.client_linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm link mt-3 inline-block"
        >
          View on LinkedIn →
        </a>
      )}
    </div>
  );
};

export default TestimonialCard;