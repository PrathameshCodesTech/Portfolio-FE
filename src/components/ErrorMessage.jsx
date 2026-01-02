import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message = 'Something went wrong', retry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
      <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-4">
        {message}
      </p>
      {retry && (
        <button onClick={retry} className="btn-primary">
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;