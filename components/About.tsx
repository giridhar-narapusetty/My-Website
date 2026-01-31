
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="aspect-[4/5] liquid-glass rounded-3xl overflow-hidden relative group">
             <img 
               src="https://picsum.photos/seed/giridhar/1200/1500" 
               alt="Giridhar" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </motion.div>

        <div className="space-y-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold tracking-tight"
          >
            Engineering <br /> with Precision.
          </motion.h2>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="space-y-6 text-xl md:text-2xl font-light text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            <p>
              I am Giridhar Narapusetty, a detail-oriented Computer Science graduate specializing in Python development and data analytics.
            </p>
            <p>
              My focus lies at the intersection of powerful backend logic and meaningful data visualization. I believe in clarity, performance, and the elegance of code.
            </p>
            <p className="text-base text-indigo-500 font-medium tracking-widest uppercase">
              Available for innovative projects 2026
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
