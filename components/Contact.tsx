
import React from 'react';
import { motion } from 'framer-motion';

const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/n-giridhar', icon: 'L' },
  { name: 'GitHub', url: 'https://github.com/giridhar-narapusetty', icon: 'G' }
];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="min-h-screen py-24 px-6 flex items-center justify-center bg-white dark:bg-black overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute -bottom-40 -right-40 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-5xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.5em] text-indigo-500 mb-8 block">Project Inquiry</span>
          <h2 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-16">
            Let's build <br />
            <span className="text-indigo-500 italic">Something</span> <br />
            Great.
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:giridharnarapusetty@gmail.com"
              className="px-10 py-5 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 flex items-center gap-4"
            >
              Email Me
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </motion.a>

            <div className="flex gap-4">
               {SOCIAL_LINKS.map((social) => (
                 <motion.a
                   key={social.name}
                   whileHover={{ y: -5 }}
                   href={social.url}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="w-16 h-16 rounded-full liquid-glass flex items-center justify-center text-sm font-bold uppercase tracking-widest hover:text-indigo-500 transition-colors"
                 >
                   {social.icon}
                 </motion.a>
               ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
