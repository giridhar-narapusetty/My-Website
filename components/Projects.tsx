
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "Data Analysis Dashboard",
    tech: "Python, Pandas, Power BI",
    desc: "Interactive sales analysis dashboard improving data quality by 25%. Identifying trends through high-fidelity visualization.",
    image: "https://picsum.photos/seed/dash/1200/800"
  },
  {
    title: "Student Management System",
    tech: "Java, OOP, File Handling",
    desc: "A robust console-based application for managing records with optimized CRUD operations and persistence.",
    image: "https://picsum.photos/seed/student/1200/800"
  },
  {
    title: "Responsive Web Portfolio",
    tech: "HTML, CSS, JavaScript",
    desc: "Modern personal brand showcase emphasizing performance and responsive aesthetics across all devices.",
    image: "https://picsum.photos/seed/web/1200/800"
  }
];

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    let ctx = gsap.context(() => {
      const scrollWidth = container.scrollWidth - window.innerWidth;

      gsap.to(container, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${scrollWidth}`,
          anticipatePin: 1,
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative h-screen bg-black overflow-hidden flex items-center">
      <div className="absolute top-20 left-10 z-20">
        <h2 className="text-white text-7xl font-black opacity-10 uppercase tracking-tighter">Featured Work</h2>
      </div>

      <div ref={containerRef} className="flex px-[10vw] space-x-20 items-center">
        {PROJECTS.map((project, index) => (
          <div key={index} className="flex-shrink-0 w-[80vw] md:w-[60vw] group">
            <div className="relative aspect-video rounded-3xl overflow-hidden liquid-glass">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-xs font-bold text-indigo-400 uppercase tracking-[0.3em] mb-4"
                >
                  {project.tech}
                </motion.span>
                <h3 className="text-white text-3xl md:text-5xl font-bold mb-4">{project.title}</h3>
                <p className="text-gray-300 text-lg font-light max-w-xl mb-8">
                  {project.desc}
                </p>
                <button className="self-start px-8 py-3 rounded-full bg-white text-black text-sm font-bold hover:bg-indigo-500 hover:text-white transition-all duration-300 uppercase tracking-widest">
                  Explore Case Study
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
