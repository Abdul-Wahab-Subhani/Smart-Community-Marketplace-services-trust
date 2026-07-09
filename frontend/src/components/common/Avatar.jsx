import React from 'react';
import { initials } from '../../utils/formatters';

const sizeMap = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-16 h-16 text-lg', xl: 'w-24 h-24 text-2xl' };

const Avatar = ({ src, name = '', size = 'md', className = '' }) => {
  if (src) {
    return <img src={src} alt={name} className={`${sizeMap[size]} rounded-full object-cover ring-2 ring-white dark:ring-pine-800 ${className}`} />;
  }
  return (
    <div className={`${sizeMap[size]} rounded-full bg-gradient-to-br from-pine-400 to-pine-600 text-white flex items-center justify-center font-semibold ring-2 ring-white dark:ring-pine-800 ${className}`}>
      {initials(name) || '?'}
    </div>
  );
};

export default Avatar;
