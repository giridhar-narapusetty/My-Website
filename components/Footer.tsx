
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-black transition-colors duration-500">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xs font-medium uppercase tracking-widest text-gray-400">
          &copy; 2026 Giridhar Narapusetty. Designed for the Future.
        </div>
        
        <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500">
           <a href="#hero" className="hover:text-indigo-500 transition-colors">Top</a>
           <a href="#about" className="hover:text-indigo-500 transition-colors">Biography</a>
           <a href="#work" className="hover:text-indigo-500 transition-colors">Legacy</a>
        </div>

        <div className="text-xs text-gray-400 italic">
          Built with React & Passion.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
