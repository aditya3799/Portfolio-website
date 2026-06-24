import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Activity, Cpu, Bot, Zap, Database, Lightbulb, ExternalLink } from 'lucide-react';

const TiltCard = ({ children, className, href, bgIcon }) => {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);
  
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "0%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "0%"]);
  const glareOpacity = useTransform(mouseXSpring, [-0.5, 0, 0.5], [0.15, 0, 0.15]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? motion.a : motion.div;
  const props = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Component
      {...props}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", display: 'block' }}
      className={`relative overflow-hidden bg-[#0d1117] border border-gray-800 rounded-xl p-8 cursor-pointer group h-full ${className}`}
    >
      <motion.div 
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 rounded-xl mix-blend-overlay"
        style={{
          backgroundPosition: `${glareX} ${glareY}`,
          opacity: glareOpacity
        }}
      />
      <div style={{ transform: "translateZ(20px)" }} className="h-full flex flex-col relative">
        {href && (
          <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-white z-30">
            <ExternalLink size={20} />
          </div>
        )}
        {bgIcon && (
          <div className="absolute inset-0 z-0 pointer-events-none">
            {bgIcon}
          </div>
        )}
        <div className="relative z-10 h-full flex flex-col">
          {children}
        </div>
      </div>
    </Component>
  );
};

const ProjectsBento = () => {
  return (
    <section id="engineering" className="w-full max-w-[1200px] mx-auto px-6 py-24">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-3xl md:text-4xl font-bold mb-12 text-white"
      >
        Engineering Portfolio
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)] perspective-[1000px]">
        
        {/* Playto Engine (Single Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="h-full"
        >
          <TiltCard 
            href="http://16.171.208.126/" 
            className="h-full"
            bgIcon={
              <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10 overflow-hidden rounded-br-xl">
                 <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-white transform translate-x-4 translate-y-4">
                   <path d="M20,80 L50,65 L80,80 L50,95 Z" strokeWidth="2" />
                   <path d="M20,60 L50,45 L80,60 L50,75 Z" strokeWidth="2" />
                   <path d="M20,40 L50,25 L80,40 L50,55 Z" strokeWidth="2" />
                   <path d="M20,40 L20,80 M50,25 L50,65 M80,40 L80,80" strokeWidth="2" />
                 </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div>
                <div className="p-2 w-max rounded-lg bg-olive/10 text-olive mb-4">
                  <Database size={20} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Playto Payout Engine</h3>
                <p className="text-gray-400 text-sm">
                  High-integrity payout engine with atomic double-entry ledgers and pessimistic concurrency locking.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Django', 'React', 'Celery'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* RPA (Double Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="md:col-span-2 h-full"
        >
          <TiltCard 
            href="https://t.co/13n9UB6jwA" 
            className="h-full"
            bgIcon={
              <div className="absolute top-0 right-0 w-40 h-40 opacity-10">
                 <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-white transform translate-x-8 -translate-y-8">
                   <circle cx="50" cy="50" r="40" strokeWidth="1" strokeDasharray="4 4" />
                   <circle cx="50" cy="50" r="30" strokeWidth="1" />
                   <path d="M50,10 L50,90 M10,50 L90,50 M20,20 L80,80 M20,80 L80,20" strokeWidth="1" opacity="0.5" />
                   <circle cx="50" cy="50" r="10" strokeWidth="2" fill="currentColor" />
                 </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="p-2 w-max rounded-lg bg-purple-500/10 text-purple-400 mb-4">
                    <Bot size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Cross-Platform OS Agentic RPA</h3>
                  <p className="text-gray-400 text-sm max-w-md">
                    OS-level control system bridging a high-performance Rust core (Win32/CoreGraphics) with a LangGraph, Gemini & Supermemory driven Python orchestrator.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Rust', 'Python', 'LangGraph', 'Gemini', 'Supermemory'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* CDSS (Double Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-2 h-full"
        >
          <TiltCard 
            href="https://github.com/aditya3799/Eternals_AB2_03" 
            className="h-full"
            bgIcon={
              <div className="absolute bottom-0 right-0 w-48 h-48 opacity-[0.05]">
                 <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-white transform translate-x-10 translate-y-10">
                   <path d="M10,10 L30,30 L70,30 L90,10" strokeWidth="2" />
                   <path d="M10,50 L30,50 L70,50 L90,50" strokeWidth="2" />
                   <path d="M10,90 L30,70 L70,70 L90,90" strokeWidth="2" />
                   <path d="M30,30 L30,70 M70,30 L70,70" strokeWidth="2" />
                   <circle cx="30" cy="30" r="4" fill="currentColor" />
                   <circle cx="70" cy="30" r="4" fill="currentColor" />
                   <circle cx="30" cy="70" r="4" fill="currentColor" />
                   <circle cx="70" cy="70" r="4" fill="currentColor" />
                 </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">AIsculapius: RAG CDSS</h3>
                  <p className="text-gray-400 text-sm max-w-md">
                    Clinical Decision Support System leveraging Qdrant Hybrid (BM25 + Vector) search, BioBERT query expansion, and Groq LPU inference.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-olive/10 text-olive px-3 py-1.5 rounded-md border border-olive/20 font-bold text-sm">
                  <Zap size={16} />
                  30k+ Data Points
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Python', 'Qdrant', 'BioBERT', 'Groq'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* IoT (Single Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="h-full"
        >
          <TiltCard 
            className="h-full"
            bgIcon={
              <div className="absolute top-1/2 right-0 w-32 h-32 opacity-10 -translate-y-1/2">
                 <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-white transform translate-x-8">
                   <rect x="30" y="30" width="40" height="40" strokeWidth="2" />
                   <path d="M20,40 L30,40 M20,50 L30,50 M20,60 L30,60" strokeWidth="2" />
                   <path d="M70,40 L80,40 M70,50 L80,50 M70,60 L80,60" strokeWidth="2" />
                   <path d="M40,20 L40,30 M50,20 L50,30 M60,20 L60,30" strokeWidth="2" />
                   <path d="M40,70 L40,80 M50,70 L50,80 M60,70 L60,80" strokeWidth="2" />
                   <circle cx="50" cy="50" r="8" strokeWidth="2" />
                 </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">IoT Spatial Awareness System</h3>
                  <p className="text-gray-400 text-sm mt-2 max-w-sm">
                    Engineered a patent-pending IoT assistive device for the visually impaired. Architected the hardware-software integration, defined rigorous software testing metrics, and established the core novelty pillars for the formal patent application.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-yellow-500/10 text-yellow-500 px-3 py-1.5 rounded-md border border-yellow-500/20 font-bold text-sm">
                  <Lightbulb size={16} />
                  Patent Pending
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['C++', 'Hardware'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Trading Model (Span 3 Width - Moved to bottom) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
          className="md:col-span-3 h-full"
        >
          <TiltCard 
            className="h-full"
            bgIcon={
              <div className="absolute bottom-0 left-0 w-full h-32 opacity-10 overflow-hidden rounded-b-xl">
                 <svg viewBox="0 0 200 50" fill="none" stroke="currentColor" className="w-full h-full text-white" preserveAspectRatio="none">
                   <path d="M20,40 L20,10 M15,30 L25,30 M15,20 L25,20 M15,20 L15,30 M25,20 L25,30" strokeWidth="1" />
                   <path d="M50,45 L50,25 M45,40 L55,40 M45,30 L55,30 M45,30 L45,40 M55,30 L55,40" strokeWidth="1" />
                   <path d="M80,30 L80,5 M75,25 L85,25 M75,10 L85,10 M75,10 L75,25 M85,10 L85,25" strokeWidth="1" />
                   <path d="M110,50 L110,20 M105,40 L115,40 M105,25 L115,25 M105,25 L105,40 M115,25 L115,40" strokeWidth="1" />
                   <path d="M140,25 L140,5 M135,20 L145,20 M135,10 L145,10 M135,10 L135,20 M145,10 L145,20" strokeWidth="1" />
                   <path d="M170,35 L170,15 M165,30 L175,30 M165,20 L175,20 M165,20 L165,30 M175,20 L175,30" strokeWidth="1" />
                 </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Quantitative Trading Model</h3>
                  <p className="text-gray-400 text-sm max-w-2xl">
                    High-frequency data ingestion and backtesting engine for algorithmic trading (IMC Prosperity). Optimized vectorized operations reducing historical processing latency.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-peacock/10 text-peacock shrink-0">
                  <Activity size={24} />
                </div>
              </div>
              
              <div className="w-full h-16 mt-auto">
                <svg viewBox="0 0 100 30" className="w-full h-full stroke-peacock fill-none" preserveAspectRatio="none">
                  <path d="M0,25 Q10,20 20,28 T40,15 T60,20 T80,5 T100,2" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M0,25 Q10,20 20,28 T40,15 T60,20 T80,5 T100,2 L100,30 L0,30 Z" className="fill-peacock/10 stroke-none" />
                </svg>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-4">
                {['Python', 'Pandas', 'Data Analytics'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

      </div>
    </section>
  );
};

export default ProjectsBento;
