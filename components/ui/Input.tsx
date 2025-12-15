import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: boolean;
}

export default function Input({
  label,
  error,
  success,
  className = '',
  ...props
}: InputProps) {
  const baseStyles = 'w-full px-4 py-2 bg-white/5 border rounded-lg text-white placeholder-gray-500 transition-all duration-200 focus:outline-none focus:ring-2';

  const borderStyles = error
    ? 'border-red-500 focus:ring-red-500/50'
    : success
    ? 'border-green-500 focus:ring-green-500/50'
    : 'border-white/10 focus:ring-primary-500/50 focus:border-primary-500';

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          {label}
        </label>
      )}
      <input
        className={`${baseStyles} ${borderStyles} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-sm text-red-400 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
}
