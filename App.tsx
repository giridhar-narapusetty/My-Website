
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.replace('bg-white', 'bg-black');
      document.body.classList.replace('text-[#1d1d1f]', 'text-[#f5f5f7]');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.replace('bg-black', 'bg-white');
      document.body.classList.replace('text-[#f5f5f7]', 'text-[#1d1d1f]');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  return (
    <div className={`min-h-screen selection:bg-indigo-500 selection:text-white transition-colors duration-700`}>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
