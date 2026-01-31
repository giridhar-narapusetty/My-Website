
import React from 'react';
import { motion } from 'framer-motion';

const ROADMAP = [
  {
    type: "Experience",
    role: "Smart Intern",
    company: "Smart Bridge Edu Service Pvt Ltd",
    period: "Jun 2023 – Aug 2023",
    location: "Remote",
    points: [
      "Participated in comprehensive training focused on emerging technologies.",
      "Collaborated with cross-functional teams on real-world projects.",
      "Applied agile development methodologies and data analysis workflows."
    ]
  },
  {
    type: "Education",
    role: "B.Com (Computer Applications)",
    company: "Sree Vidyanikethan Degree College",
    period: "2021 – 2024",
    location: "Tirupati, AP",
    points: [
      "Specialized in software development and commercial data analytics.",
      "Developed strong proficiency in Java, Python, and SQL.",
      "Focused on bridging the gap between business logic and technical implementation."
    ]
  },
  {
    type: "Education",
    role: "Intermediate (MPC)",
    company: "Bhashyam Junior College",
    period: "2019 – 2021",
    location: "Tirupati, AP",
    points: [
      "Completed higher secondary education with a focus on Mathematics, Economics, and Commerce.",
      "Achieved distinguished academic performance across all core subjects.",
      "Foundation in computer applications and business mathematics."
    ]
  },
  {
    type: "Education",
    role: "Bhashyam High School",
    company: "High School",
    period: "2018 – 2019",
    location: "Tirupati, AP",
    points: [
      "Achieved a 93% score achievement during the high school phase.",
      "Recipient of academic excellence awards for consistent performance.",
      "Active participation in technical workshops and science exhibitions."
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          <span className="text-indigo-500 font-bold text-xs uppercase tracking-[0.4em]">Chronology</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-2">Roadmap & Legacy</h2>
        </motion.div>

        <div className="space-y-16 relative">
          {/* Timeline center line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gray-200 dark:bg-gray-800 -translate-x-1/2 hidden md:block" />
          
          {ROADMAP.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-white dark:border-black z-10 -translate-x-1/2 hidden md:block" />
              
              <div className="w-full md:w-[45%]">
                <div className="liquid-glass p-8 rounded-[2.5rem] hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest px-3 py-1 bg-indigo-500/10 rounded-full">
                      {item.type}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.period}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-1 group-hover:text-indigo-500 transition-colors duration-300">{item.role}</h3>
                  <p className="text-gray-500 font-medium mb-6 text-sm">{item.company} <span className="mx-2">•</span> {item.location}</p>
                  
                  <ul className="space-y-3">
                    {item.points.map((p, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        <span className="mr-3 text-indigo-500/50 mt-1">•</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
