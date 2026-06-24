import React from 'react';
import { motion } from 'framer-motion';

const EducationSection = () => {
  return (
    <section id="education" className="w-full max-w-[1200px] mx-auto px-6 py-24">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-3xl md:text-4xl font-bold mb-12 text-white"
      >
        Formal Education
      </motion.h2>

      <div className="flex flex-col gap-6">
        
        {/* Card 1: University */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-[#0d1117] border border-gray-800 rounded-xl p-8 hover:border-gray-600 hover:shadow-[0_0_20px_rgba(2,132,199,0.1)] transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Bachelor of Technology in Computer Engineering</h3>
            <p className="text-gray-400 text-sm">Pimpri Chinchwad College of Engineering (PCCOE) • 2022-2026</p>
          </div>
          <div className="flex items-center justify-center bg-olive/10 text-olive px-4 py-2 rounded-md border border-olive/20 font-mono font-bold text-sm shrink-0">
            CGPA: 8.7
          </div>
        </motion.div>

        {/* Card 2: High School */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="bg-[#0d1117] border border-gray-800 rounded-xl p-8 hover:border-gray-600 hover:shadow-[0_0_20px_rgba(2,132,199,0.1)] transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Secondary & Higher Secondary Education</h3>
            <p className="text-gray-400 text-sm">SNBP International School • 2020-2022</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default EducationSection;
