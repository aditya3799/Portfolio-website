import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, UserCircle, AtSign } from 'lucide-react';

const StickySocials = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
      className="hidden lg:flex fixed left-8 bottom-0 z-40 flex-col items-center gap-6"
    >
      <a 
        href="https://github.com/aditya3799" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-peacock transition-colors hover:-translate-y-1 duration-300"
      >
        <GitBranch size={22} />
      </a>
      <a 
        href="https://www.linkedin.com/in/adityaa-kudale-b59591203/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-peacock transition-colors hover:-translate-y-1 duration-300"
      >
        <UserCircle size={22} />
      </a>
      <a 
        href="https://x.com/KudaleAdit77859" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-peacock transition-colors hover:-translate-y-1 duration-300"
      >
        <AtSign size={22} />
      </a>
      
      {/* Vertical Line */}
      <div className="w-px h-24 bg-gradient-to-b from-gray-800 to-transparent mt-2"></div>
    </motion.div>
  );
};

export default StickySocials;
