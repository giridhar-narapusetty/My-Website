
import React from 'react';
import { motion } from 'framer-motion';

const SKILLS = [
  { name: 'Python', category: 'Programming', icon: '🐍' },
  { name: 'Java', category: 'Programming', icon: '☕' },
  { name: 'Power BI', category: 'Analysis', icon: '📊' },
  { name: 'SQL', category: 'Database', icon: '🗄️' },
  { name: 'Pandas', category: 'Libraries', icon: '🐼' },
  { name: 'React', category: 'Frontend', icon: '⚛️' },
  { name: 'Git', category: 'Tools', icon: '🌿' },
  { name: 'Data Viz', category: 'Analysis', icon: '📈' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-[#f5f5f7] dark:bg-[#0a0a0a] transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">Technical Arsenal</h2>
          <div className="w-16 h-[2px] bg-indigo-500 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="liquid-glass p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group cursor-default"
            >
              <span className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-500">
                {skill.icon}
              </span>
              <h3 className="text-lg font-bold mb-1">{skill.name}</h3>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-indigo-500 transition-colors">
                {skill.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
