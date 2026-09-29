import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  Activity, 
  Cpu, 
  Bot, 
  Zap, 
  Database, 
  Lightbulb, 
  ExternalLink, 
  ShieldCheck, 
  Mic, 
  Layers, 
  Terminal 
} from 'lucide-react';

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
      className={`relative overflow-hidden bg-[#0d1117] border border-gray-800 rounded-xl p-8 cursor-pointer group h-full hover:border-peacock/50 transition-colors duration-300 ${className}`}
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
          <div className="absolute top-0 right-0 opacity-60 group-hover:opacity-100 group-hover:text-peacock transition-all text-gray-500 z-30 flex items-center gap-1.5 text-xs font-mono">
            <span className="hidden group-hover:inline transition-opacity">Redirect</span>
            <ExternalLink size={18} />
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
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-peacock/10 border border-peacock/20 text-peacock font-mono text-xs uppercase tracking-wider">
            <Terminal size={14} />
            Systems, AI & Infrastructure
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-bold text-white"
          >
            Engineering Portfolio
          </motion.h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)] perspective-[1000px]">
        
        {/* Project 1: LM Inference Efficiency Engine (Double Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="md:col-span-2 h-full"
        >
          <TiltCard 
            href="https://github.com/aditya3799" 
            className="h-full"
            bgIcon={
              <div className="absolute bottom-0 right-0 w-48 h-48 opacity-[0.06]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-peacock transform translate-x-10 translate-y-10">
                  <rect x="10" y="10" width="35" height="35" rx="4" strokeWidth="1.5" />
                  <rect x="55" y="10" width="35" height="35" rx="4" strokeWidth="1.5" />
                  <rect x="10" y="55" width="35" height="35" rx="4" strokeWidth="1.5" />
                  <rect x="55" y="55" width="35" height="35" rx="4" strokeWidth="1.5" />
                  <path d="M45,27 L55,27 M27,45 L27,55 M72,45 L72,55 M45,72 L55,72" strokeWidth="1.5" strokeDasharray="2 2" />
                </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="p-2 w-max rounded-lg bg-peacock/10 text-peacock mb-4">
                    <Cpu size={20} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-peacock transition-colors">
                    LM Inference Efficiency Engine
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                    Built a continuous-batching scheduler from scratch featuring dynamic KV-cache admission and eviction. Evaluated on streaming traffic with mixed-length requests, measuring <span className="text-peacock font-medium">1.50x speedup on T4</span> (17.06s → 11.40s) and <span className="text-peacock font-medium">2.31x on RTX 3050</span>. Achieved 2.0–2.37x KV-cache decoding at 800–1000 tokens on Qwen2.5-0.5B, benchmarked against vLLM 0.28.0 (34.5 → 474 tok/s).
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-peacock/10 text-peacock px-3 py-1.5 rounded-md border border-peacock/20 font-bold text-sm shrink-0">
                  <Zap size={16} />
                  1.5x – 2.31x Speedup
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Python', 'PyTorch', 'Hugging Face', 'KV-Cache', 'Continuous Batching', 'vLLM'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Project 2: Cross-Platform OS Agentic RPA (Single Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="h-full"
        >
          <TiltCard 
            href="https://t.co/13n9UB6jwA" 
            className="h-full"
            bgIcon={
              <div className="absolute top-0 right-0 w-36 h-36 opacity-10">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-white transform translate-x-6 -translate-y-6">
                  <circle cx="50" cy="50" r="40" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="50" cy="50" r="30" strokeWidth="1" />
                  <path d="M50,10 L50,90 M10,50 L90,50 M20,20 L80,80 M20,80 L80,20" strokeWidth="1" opacity="0.5" />
                  <circle cx="50" cy="50" r="10" strokeWidth="2" fill="currentColor" />
                </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div>
                <div className="p-2 w-max rounded-lg bg-purple-500/10 text-purple-400 mb-4">
                  <Bot size={20} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  Cross-Platform OS Agentic RPA
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  OS-level control system bridging a high-performance Rust core (Win32/CoreGraphics) with a LangGraph, Gemini & Supermemory driven Python orchestrator.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Rust', 'Python', 'LangGraph', 'Gemini', 'Supermemory'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Project 3: Paged Dual-Cache Speech Serving Engine (Double Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-2 h-full"
        >
          <TiltCard 
            href="https://github.com/aditya3799" 
            className="h-full"
            bgIcon={
              <div className="absolute bottom-0 right-0 w-48 h-48 opacity-[0.06]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-olive transform translate-x-10 translate-y-10">
                  <path d="M10,50 Q25,20 40,50 T70,50 T100,50" strokeWidth="2" />
                  <path d="M10,65 Q25,35 40,65 T70,65 T100,65" strokeWidth="1.5" strokeDasharray="3 3" />
                  <circle cx="40" cy="50" r="4" fill="currentColor" />
                  <circle cx="70" cy="50" r="4" fill="currentColor" />
                </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="p-2 w-max rounded-lg bg-olive/10 text-olive mb-4">
                    <Layers size={20} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-olive transition-colors">
                    Paged Dual-Cache Speech Serving Engine
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                    Engineered a PagedAttention-style continuous-batching engine tailored for encoder-decoder speech models, maintaining distinct cache pools for non-causal encoder and causal decoder KV states. Integrated SHA-256 mel-spectrogram prefix hashing with reference-counted block sharing, achieving <span className="text-olive font-medium">1.44x throughput on Whisper-Base (FP16)</span> with verified zero memory leaks.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-olive/10 text-olive px-3 py-1.5 rounded-md border border-olive/20 font-bold text-sm shrink-0">
                  <Zap size={16} />
                  1.44x Whisper Throughput
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Python', 'PyTorch', 'CUDA', 'PagedAttention', 'Whisper-Base', 'Audio Serving'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Project 4: IoT Spatial Awareness System (Single Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="h-full"
        >
          <TiltCard 
            href="https://github.com/aditya3799"
            className="h-full"
            bgIcon={
              <div className="absolute top-1/2 right-0 w-32 h-32 opacity-10 -translate-y-1/2">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-white transform translate-x-8">
                  <rect x="30" y="30" width="40" height="40" strokeWidth="2" />
                  <path d="M20,40 L30,40 M20,50 L30,50 M20,60 L30,60" strokeWidth="2" />
                  <path d="M70,40 L80,40 M70,50 L80,50 M70,60 L80,60" strokeWidth="2" />
                  <circle cx="50" cy="50" r="8" strokeWidth="2" />
                </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="p-2 w-max rounded-lg bg-yellow-500/10 text-yellow-500 mb-4">
                    <Lightbulb size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                    IoT Spatial Awareness System
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Engineered a patent-pending IoT assistive device for the visually impaired. Architected hardware-software integration, rigorous testing metrics, and novelty pillars.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-yellow-500/10 text-yellow-500 px-3 py-1.5 rounded-md border border-yellow-500/20 font-bold text-xs shrink-0">
                  <Lightbulb size={14} />
                  Patent Pending
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['C++', 'Hardware', 'Spatial Computing', 'Embedded'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Project 5: AI Database Command Guard (Single Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
          className="h-full"
        >
          <TiltCard 
            href="https://www.loom.com/share/dedf8d5f361f402c9481b4724c315293" 
            className="h-full"
            bgIcon={
              <div className="absolute bottom-0 right-0 w-32 h-32 opacity-[0.08]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-emerald-400 transform translate-x-6 translate-y-6">
                  <path d="M50,15 L80,28 L80,60 C80,75 50,88 50,88 C50,88 20,75 20,60 L20,28 Z" strokeWidth="2" />
                  <path d="M40,50 L48,58 L62,42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="p-2 w-max rounded-lg bg-emerald-500/10 text-emerald-400 mb-4">
                    <ShieldCheck size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    AI Database Command Guard
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    A published NPX package acting as an automated runtime guard against hallucinated or destructive AI-generated database commands, preventing accidental table drops and schema corruption.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-md border border-emerald-500/20 font-bold text-xs shrink-0">
                  <ExternalLink size={14} />
                  Live Loom Demo
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['NPX Package', 'AI Guardrails', 'Database Safety', 'Loom Demo', 'Node.js'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Project 6: Voice-Affect Anomaly Flagger (Double Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
          className="md:col-span-2 h-full"
        >
          <TiltCard 
            href="https://github.com/aditya3799" 
            className="h-full"
            bgIcon={
              <div className="absolute bottom-0 right-0 w-48 h-48 opacity-[0.06]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-cyan-400 transform translate-x-10 translate-y-10">
                  <circle cx="50" cy="40" r="18" strokeWidth="2" />
                  <path d="M25,45 C25,60 40,70 50,70 C60,70 75,60 75,45" strokeWidth="2" />
                  <path d="M50,70 L50,85 M35,85 L65,85" strokeWidth="2" />
                </svg>
              </div>
            }
          >
            <div className="flex flex-col h-full justify-between gap-6 pr-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="p-2 w-max rounded-lg bg-cyan-500/10 text-cyan-400 mb-4">
                    <Mic size={20} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    Voice-Affect Anomaly Flagger
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                    Constructed a detector for scripted reading in AI video interviews combining acoustic heuristics with Wav2Vec2 mid-layer embeddings. Trained a logistic-regression probe on 309 real clips (ALLSSTAR); on 69 held-out speakers, detection increased from 6.1% to <span className="text-cyan-400 font-medium">100% with 0% false positives</span>. Integrated fairness guardrails for ESL and neurodivergent candidates.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-cyan-500/10 text-cyan-400 px-3 py-1.5 rounded-md border border-cyan-500/20 font-bold text-sm shrink-0">
                  <Zap size={16} />
                  100% Detection / 0% FP
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Python', 'PyTorch', 'Wav2Vec2', 'Speech AI', 'Fairness Guardrails'].map(tag => (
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
