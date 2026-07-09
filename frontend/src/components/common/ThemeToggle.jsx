import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative w-11 h-6 rounded-full bg-pine-200 dark:bg-pine-700 transition-colors"
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white dark:bg-pine-900 shadow flex items-center justify-center transition-transform ${
          theme === 'dark' ? 'translate-x-5' : ''
        }`}
      >
        {theme === 'dark' ? <Moon className="w-3 h-3 text-amber-300" /> : <Sun className="w-3 h-3 text-amber-500" />}
      </span>
    </button>
  );
};

export default ThemeToggle;
