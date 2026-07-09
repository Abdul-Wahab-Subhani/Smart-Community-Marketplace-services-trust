import React from 'react';
import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-pine-600 hover:bg-pine-700 text-white shadow-glow',
  secondary: 'bg-amber-400 hover:bg-amber-500 text-ink',
  outline: 'border-2 border-pine-600 text-pine-700 dark:text-pine-200 hover:bg-pine-50 dark:hover:bg-pine-800',
  ghost: 'text-pine-700 dark:text-pine-200 hover:bg-pine-50 dark:hover:bg-pine-800/60',
  danger: 'bg-clay-500 hover:bg-clay-600 text-white',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

const Button = ({
  children, variant = 'primary', size = 'md', loading = false, disabled = false,
  className = '', icon: Icon, type = 'button', ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200
        active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : Icon ? <Icon className="w-4 h-4" /> : null}
      {children}
    </button>
  );
};

export default Button;
