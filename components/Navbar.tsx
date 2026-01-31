
import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const { scrollY } = useScroll();
  
  // Transform scroll position to scale and opacity
  const scaleRaw = useTransform(scrollY, [0, 150], [1, 0.95]);
  const opacityRaw = useTransform(scrollY, [0, 150], [1, 0.98]);
  
  const scale = useSpring(scaleRaw, { stiffness: 300, damping: 30 });
  const opacity = useSpring(opacityRaw, { stiffness: 300, damping: 30 });

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ scale, opacity }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-center will-change-transform"
    >
      <div className="w-full max-w-5xl flex items-center justify-between liquid-glass rounded-full px-6 md:px-10 py-3 shadow-2xl">
        <div className="flex-1 flex items-center">
          <div className="text-xl font-bold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
              GN.
            </span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 lg:space-x-12 text-sm font-medium">
          {['About', 'Work', 'Experience', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              className="hover:text-indigo-500 transition-colors duration-300 uppercase tracking-[0.2em] text-[10px] font-bold"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex-1 flex justify-end items-center">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-300"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
