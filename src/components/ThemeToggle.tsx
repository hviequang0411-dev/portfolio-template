import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-9 h-9 rounded-lg hover:bg-slate-200/70 dark:hover:bg-[#1D3461] text-slate-700 dark:text-[#CCD6F6] hover:text-[#0D9488] dark:hover:text-[#64FFDA] transition-all duration-200 cursor-pointer active:scale-95"
      aria-label="Toggle Theme"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4 text-[#64FFDA] hover:rotate-45 transition-transform duration-300" />
      ) : (
        <Moon className="h-4 w-4 text-[#0D9488] hover:-rotate-12 transition-transform duration-300" />
      )}
    </button>
  );
};
