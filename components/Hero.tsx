
import React, { useEffect, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Subtle parallax mouse movement for the background
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 40;
      const y = (clientY / window.innerHeight - 0.5) * 40;
      
      gsap.to(bgRef.current, {
        x,
        y,
        duration: 1.5,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const subVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 1.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-40 pb-20">
      {/* Dynamic Background Decoration */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-20"
      >
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Brand Name Animation */}
          <motion.div 
            variants={lineVariants}
            className="text-lg md:text-2xl font-medium text-gray-400 dark:text-gray-500 tracking-[0.2em] mb-4"
          >
            GIRIDHAR NARAPUSETTY
          </motion.div>
          
          {/* Main Headline Stack */}
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-[9rem] font-black tracking-tight leading-[0.9] mb-12 flex flex-col items-center"
          >
            <motion.div variants={lineVariants} className="block">Designing</motion.div>
            <motion.div variants={lineVariants} className="block italic font-light text-indigo-500/90 dark:text-indigo-400/90">Intelligent</motion.div>
            <motion.div variants={lineVariants} className="block">Experiences.</motion.div>
          </motion.h1>

          <motion.p 
            variants={subVariants}
            className="text-lg md:text-2xl font-light text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed"
          >
            Sophisticated Python development and data analytics for the next generation of digital infrastructure.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-[1px] h-20 bg-gradient-to-b from-indigo-500 to-transparent" />
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold mt-4 text-gray-400">Discover More</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
