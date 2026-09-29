import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, UserCircle, FileText, CheckCircle2, AtSign } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Hero = () => {
  return (
    <section className="w-full max-w-[1200px] mx-auto px-6 py-24 min-h-[85vh] flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
        
        {/* Left Column: Typography & CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div>
            <div className="inline-block px-4 py-2 mb-6 rounded-full bg-peacock/10 border border-peacock/30 text-peacock font-mono font-semibold tracking-widest uppercase text-xs shadow-[0_0_15px_rgba(2,132,199,0.15)]">
              HI, I'M ADITYA KUDALE.
            </div>
            <h1 className="text-5xl md:text-[3.5rem] font-bold text-white leading-[1.1] tracking-tight mb-6">
              Building intelligent systems and scalable infrastructure.
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
              I specialize in bridging the gap between complex data and real-world automation. Currently engineering enterprise AI solutions at Syngenta, my focus is on designing robust backend architectures and scalable data pipelines.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a href="https://drive.google.com/file/d/1UWOQ0QDLCvtGHYIEb7SGBC2jpXWLjke7/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <MagneticButton className="bg-peacock hover:bg-peacock-dark text-white px-8 py-3.5 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-peacock/20">
                <FileText size={18} />
                Download Resume
              </MagneticButton>
            </a>
            <a href="#engineering">
              <MagneticButton className="bg-transparent text-white border border-gray-700 hover:border-gray-500 hover:bg-gray-800/50 px-8 py-3.5 rounded-lg font-semibold flex items-center gap-2 transition-colors">
                <GitBranch size={18} />
                Explore Architecture
              </MagneticButton>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Terminal Mockup & Data Nexus */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full relative min-h-[400px] flex items-center justify-center lg:justify-end"
        >
          
          <div className="relative w-full max-w-lg bg-[#0B0F19]/60 backdrop-blur-md rounded-xl border border-gray-800 shadow-[0_0_40px_rgba(2,132,199,0.1)] overflow-hidden font-mono text-sm z-10">
            <div className="flex items-center px-4 py-3 border-b border-gray-800/80 gap-2 bg-[#0d1117]/50 backdrop-blur-sm">
              <div className="w-3 h-3 rounded-full bg-gray-700 hover:bg-red-500 transition-colors"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700 hover:bg-yellow-500 transition-colors"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700 hover:bg-green-500 transition-colors"></div>
              <div className="mx-auto text-xs text-gray-500 tracking-wider">server-metrics.sh</div>
            </div>
            <div className="p-6 text-gray-300 leading-relaxed">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-peacock">root@ak-systems:~$</span>
                <span>./execute_pipeline.sh --optimize</span>
              </div>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 1 }}
                className="text-gray-500 mb-5"
              >
                [System] Initializing tensor operations...<br/>
                [System] Routing traffic to edge nodes...
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: 1.5 }}
                className="flex items-center gap-2 text-olive mb-3"
              >
                <CheckCircle2 size={16} /> Latency reduced by 50%
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: 2 }}
                className="flex items-center gap-2 text-olive mb-5"
              >
                <CheckCircle2 size={16} /> Data consistency at 100%
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 2.5 }}
                className="flex items-center gap-2"
              >
                <span className="text-peacock">root@ak-systems:~$</span>
                <span className="w-2.5 h-4 bg-gray-400 animate-pulse"></span>
              </motion.div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
