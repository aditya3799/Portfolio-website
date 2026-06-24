import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ShieldCheck, Zap } from 'lucide-react';

const ExperienceTimeline = () => {
  const [syngentaOpen, setSyngentaOpen] = useState(true);

  return (
    <section id="experience" className="w-full max-w-[1200px] mx-auto px-6 py-24">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-3xl md:text-4xl font-bold mb-12 text-white"
      >
        Professional Trajectory
      </motion.h2>

      <div className="relative pl-8 md:pl-10 border-l border-gray-800 space-y-16">
        
        {/* Syngenta Entry */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -left-[41px] md:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-[#0B0F19] border-2 border-peacock ring-4 ring-[#0B0F19]"></div>
          
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">Software Engineer Intern</h3>
                <p className="font-mono text-peacock text-sm mt-1">Syngenta | July 2025 – Present</p>
              </div>
              
              <div className="flex items-center gap-1.5 bg-olive/10 text-olive px-3 py-1.5 rounded-md border border-olive/20 font-bold text-sm">
                <Zap size={16} />
                85% Efficiency Gain
              </div>
            </div>

            <div className="bg-[#0d1117] border border-gray-800 rounded-lg overflow-hidden">
              <button 
                onClick={() => setSyngentaOpen(!syngentaOpen)}
                className="w-full flex items-center justify-between p-4 text-left font-medium text-gray-300 hover:bg-gray-800/50 transition-colors"
              >
                <span>Core Architecture Achievements</span>
                <motion.div animate={{ rotate: syngentaOpen ? 180 : 0 }}>
                  <ChevronDown size={18} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {syngentaOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-4 pt-0 border-t border-gray-800 text-sm text-gray-400 space-y-3 mt-2">
                      <p>
                        <strong className="text-gray-200">LLM Trade Compliance AI:</strong> Developed automated delta reporting analyzing EU/UK/Swiss amendments, reducing document review time by 85%.
                      </p>
                      <p>
                        <strong className="text-gray-200">AWS Lambda Sync-Engine:</strong> Engineered a synchronization engine for SharePoint and Smartsheet PO renewals achieving absolute 100% data consistency.
                      </p>
                      <p>
                        <strong className="text-gray-200">Database Optimization:</strong> Managed schemas and data integrity for over 700k+ records, executing a flawless migration from Supabase to DynamoDB for high-throughput streaming.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Searchlook Entry */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -left-[41px] md:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-[#0B0F19] border-2 border-gray-600 ring-4 ring-[#0B0F19]"></div>
          
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">Backend Intern</h3>
                <p className="font-mono text-peacock text-sm mt-1">Searchlook | May 2025 – June 2025</p>
              </div>
              
              <div className="flex items-center gap-1.5 bg-blue-900/20 text-blue-400 px-3 py-1.5 rounded-md border border-blue-800 font-bold text-sm">
                <ShieldCheck size={16} />
                100% Auth Accuracy
              </div>
            </div>

            <ul className="list-disc list-outside ml-4 text-sm text-gray-400 space-y-2">
              <li>Engineered Face ID verification APIs, hitting 100% accuracy through precise database status matching.</li>
              <li>Automated missing-field validation schemas using Espera dictionary logic for multilingual real-time translation.</li>
              <li>Orchestrated highly scalable Corporate Legal Risk workflows (BL_Estatal / BL_Nacional).</li>
              <li>Developed end-to-end document ingestion pipelines utilizing MongoDB OCR extraction microservices.</li>
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ExperienceTimeline;
